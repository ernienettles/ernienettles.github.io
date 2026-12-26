var Gm=Object.create;var Rf=Object.defineProperty;var Xm=Object.getOwnPropertyDescriptor;var Wm=Object.getOwnPropertyNames;var Ym=Object.getPrototypeOf,qm=Object.prototype.hasOwnProperty;var Zm=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var Jm=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Wm(t))!qm.call(e,s)&&s!==n&&Rf(e,s,{get:()=>t[s],enumerable:!(i=Xm(t,s))||i.enumerable});return e};var Va=(e,t,n)=>(n=e!=null?Gm(Ym(e)):{},Jm(t||!e||!e.__esModule?Rf(n,"default",{value:e,enumerable:!0}):n,e));var xa=Zm((GT,Jc)=>{(function(){"use strict";var e={};e.version="6.4.2.2",e.use_lines=!0,e.use_xyz=!1;var t=!1;typeof Jc<"u"&&Jc.exports?(Jc.exports=e,t=!0):(typeof define=="function"&&define.amd&&define(e),typeof document<"u"?window.ClipperLib=e:self.ClipperLib=e);var n;if(t){var i="chrome";n="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();n=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,e.biginteger_used=null;var r,a=0xdeadbeefcafe,l=(a&16777215)==15715070;function h(o,c,f){e.biginteger_used=1,o!=null&&(typeof o=="number"&&typeof c>"u"?this.fromInt(o):typeof o=="number"?this.fromNumber(o,c,f):c==null&&typeof o!="string"?this.fromString(o,256):this.fromString(o,c))}function u(){return new h(null,void 0,void 0)}function d(o,c,f,_,M,P){for(;--P>=0;){var L=c*this[o++]+f[_]+M;M=Math.floor(L/67108864),f[_++]=L&67108863}return M}function p(o,c,f,_,M,P){for(var L=c&32767,X=c>>15;--P>=0;){var G=this[o]&32767,ft=this[o++]>>15,kt=X*G+ft*L;G=L*G+((kt&32767)<<15)+f[_]+(M&1073741823),M=(G>>>30)+(kt>>>15)+X*ft+(M>>>30),f[_++]=G&1073741823}return M}function m(o,c,f,_,M,P){for(var L=c&16383,X=c>>14;--P>=0;){var G=this[o]&16383,ft=this[o++]>>14,kt=X*G+ft*L;G=L*G+((kt&16383)<<14)+f[_]+M,M=(G>>28)+(kt>>14)+X*ft,f[_++]=G&268435455}return M}l&&n=="Microsoft Internet Explorer"?(h.prototype.am=p,r=30):l&&n!="Netscape"?(h.prototype.am=d,r=26):(h.prototype.am=m,r=28),h.prototype.DB=r,h.prototype.DM=(1<<r)-1,h.prototype.DV=1<<r;var g=52;h.prototype.FV=Math.pow(2,g),h.prototype.F1=g-r,h.prototype.F2=2*r-g;var y="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,v,x;for(v=48,x=0;x<=9;++x)b[v++]=x;for(v=97,x=10;x<36;++x)b[v++]=x;for(v=65,x=10;x<36;++x)b[v++]=x;function T(o){return y.charAt(o)}function A(o,c){var f=b[o.charCodeAt(c)];return f??-1}function E(o){for(var c=this.t-1;c>=0;--c)o[c]=this[c];o.t=this.t,o.s=this.s}function I(o){this.t=1,this.s=o<0?-1:0,o>0?this[0]=o:o<-1?this[0]=o+this.DV:this.t=0}function C(o){var c=u();return c.fromInt(o),c}function S(o,c){var f;if(c==16)f=4;else if(c==8)f=3;else if(c==256)f=8;else if(c==2)f=1;else if(c==32)f=5;else if(c==4)f=2;else{this.fromRadix(o,c);return}this.t=0,this.s=0;for(var _=o.length,M=!1,P=0;--_>=0;){var L=f==8?o[_]&255:A(o,_);if(L<0){o.charAt(_)=="-"&&(M=!0);continue}M=!1,P==0?this[this.t++]=L:P+f>this.DB?(this[this.t-1]|=(L&(1<<this.DB-P)-1)<<P,this[this.t++]=L>>this.DB-P):this[this.t-1]|=L<<P,P+=f,P>=this.DB&&(P-=this.DB)}f==8&&(o[0]&128)!=0&&(this.s=-1,P>0&&(this[this.t-1]|=(1<<this.DB-P)-1<<P)),this.clamp(),M&&h.ZERO.subTo(this,this)}function w(){for(var o=this.s&this.DM;this.t>0&&this[this.t-1]==o;)--this.t}function O(o){if(this.s<0)return"-"+this.negate().toString(o);var c;if(o==16)c=4;else if(o==8)c=3;else if(o==2)c=1;else if(o==32)c=5;else if(o==4)c=2;else return this.toRadix(o);var f=(1<<c)-1,_,M=!1,P="",L=this.t,X=this.DB-L*this.DB%c;if(L-- >0)for(X<this.DB&&(_=this[L]>>X)>0&&(M=!0,P=T(_));L>=0;)X<c?(_=(this[L]&(1<<X)-1)<<c-X,_|=this[--L]>>(X+=this.DB-c)):(_=this[L]>>(X-=c)&f,X<=0&&(X+=this.DB,--L)),_>0&&(M=!0),M&&(P+=T(_));return M?P:"0"}function F(){var o=u();return h.ZERO.subTo(this,o),o}function U(){return this.s<0?this.negate():this}function H(o){var c=this.s-o.s;if(c!=0)return c;var f=this.t;if(c=f-o.t,c!=0)return this.s<0?-c:c;for(;--f>=0;)if((c=this[f]-o[f])!=0)return c;return 0}function z(o){var c=1,f;return(f=o>>>16)!=0&&(o=f,c+=16),(f=o>>8)!=0&&(o=f,c+=8),(f=o>>4)!=0&&(o=f,c+=4),(f=o>>2)!=0&&(o=f,c+=2),(f=o>>1)!=0&&(o=f,c+=1),c}function W(){return this.t<=0?0:this.DB*(this.t-1)+z(this[this.t-1]^this.s&this.DM)}function Y(o,c){var f;for(f=this.t-1;f>=0;--f)c[f+o]=this[f];for(f=o-1;f>=0;--f)c[f]=0;c.t=this.t+o,c.s=this.s}function $(o,c){for(var f=o;f<this.t;++f)c[f-o]=this[f];c.t=Math.max(this.t-o,0),c.s=this.s}function J(o,c){var f=o%this.DB,_=this.DB-f,M=(1<<_)-1,P=Math.floor(o/this.DB),L=this.s<<f&this.DM,X;for(X=this.t-1;X>=0;--X)c[X+P+1]=this[X]>>_|L,L=(this[X]&M)<<f;for(X=P-1;X>=0;--X)c[X]=0;c[P]=L,c.t=this.t+P+1,c.s=this.s,c.clamp()}function ut(o,c){c.s=this.s;var f=Math.floor(o/this.DB);if(f>=this.t){c.t=0;return}var _=o%this.DB,M=this.DB-_,P=(1<<_)-1;c[0]=this[f]>>_;for(var L=f+1;L<this.t;++L)c[L-f-1]|=(this[L]&P)<<M,c[L-f]=this[L]>>_;_>0&&(c[this.t-f-1]|=(this.s&P)<<M),c.t=this.t-f,c.clamp()}function nt(o,c){for(var f=0,_=0,M=Math.min(o.t,this.t);f<M;)_+=this[f]-o[f],c[f++]=_&this.DM,_>>=this.DB;if(o.t<this.t){for(_-=o.s;f<this.t;)_+=this[f],c[f++]=_&this.DM,_>>=this.DB;_+=this.s}else{for(_+=this.s;f<o.t;)_-=o[f],c[f++]=_&this.DM,_>>=this.DB;_-=o.s}c.s=_<0?-1:0,_<-1?c[f++]=this.DV+_:_>0&&(c[f++]=_),c.t=f,c.clamp()}function ot(o,c){var f=this.abs(),_=o.abs(),M=f.t;for(c.t=M+_.t;--M>=0;)c[M]=0;for(M=0;M<_.t;++M)c[M+f.t]=f.am(0,_[M],c,M,0,f.t);c.s=0,c.clamp(),this.s!=o.s&&h.ZERO.subTo(c,c)}function vt(o){for(var c=this.abs(),f=o.t=2*c.t;--f>=0;)o[f]=0;for(f=0;f<c.t-1;++f){var _=c.am(f,c[f],o,2*f,0,1);(o[f+c.t]+=c.am(f+1,2*c[f],o,2*f+1,_,c.t-f-1))>=c.DV&&(o[f+c.t]-=c.DV,o[f+c.t+1]=1)}o.t>0&&(o[o.t-1]+=c.am(f,c[f],o,2*f,0,1)),o.s=0,o.clamp()}function Lt(o,c,f){var _=o.abs();if(!(_.t<=0)){var M=this.abs();if(M.t<_.t){c?.fromInt(0),f!=null&&this.copyTo(f);return}f==null&&(f=u());var P=u(),L=this.s,X=o.s,G=this.DB-z(_[_.t-1]);G>0?(_.lShiftTo(G,P),M.lShiftTo(G,f)):(_.copyTo(P),M.copyTo(f));var ft=P.t,kt=P[ft-1];if(kt!=0){var Pt=kt*(1<<this.F1)+(ft>1?P[ft-2]>>this.F2:0),Ut=this.FV/Pt,le=(1<<this.F1)/Pt,Ae=1<<this.F2,de=f.t,Ie=de-ft,on=c??u();for(P.dlShiftTo(Ie,on),f.compareTo(on)>=0&&(f[f.t++]=1,f.subTo(on,f)),h.ONE.dlShiftTo(ft,on),on.subTo(P,P);P.t<ft;)P[P.t++]=0;for(;--Ie>=0;){var Jn=f[--de]==kt?this.DM:Math.floor(f[de]*Ut+(f[de-1]+Ae)*le);if((f[de]+=P.am(0,Jn,f,Ie,0,ft))<Jn)for(P.dlShiftTo(Ie,on),f.subTo(on,f);f[de]<--Jn;)f.subTo(on,f)}c!=null&&(f.drShiftTo(ft,c),L!=X&&h.ZERO.subTo(c,c)),f.t=ft,f.clamp(),G>0&&f.rShiftTo(G,f),L<0&&h.ZERO.subTo(f,f)}}}function tt(o){var c=u();return this.abs().divRemTo(o,null,c),this.s<0&&c.compareTo(h.ZERO)>0&&o.subTo(c,c),c}function Z(o){this.m=o}function _t(o){return o.s<0||o.compareTo(this.m)>=0?o.mod(this.m):o}function It(o){return o}function zt(o){o.divRemTo(this.m,null,o)}function Ct(o,c,f){o.multiplyTo(c,f),this.reduce(f)}function Yt(o,c){o.squareTo(c),this.reduce(c)}Z.prototype.convert=_t,Z.prototype.revert=It,Z.prototype.reduce=zt,Z.prototype.mulTo=Ct,Z.prototype.sqrTo=Yt;function ae(){if(this.t<1)return 0;var o=this[0];if((o&1)==0)return 0;var c=o&3;return c=c*(2-(o&15)*c)&15,c=c*(2-(o&255)*c)&255,c=c*(2-((o&65535)*c&65535))&65535,c=c*(2-o*c%this.DV)%this.DV,c>0?this.DV-c:-c}function qt(o){this.m=o,this.mp=o.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<o.DB-15)-1,this.mt2=2*o.t}function Kt(o){var c=u();return o.abs().dlShiftTo(this.m.t,c),c.divRemTo(this.m,null,c),o.s<0&&c.compareTo(h.ZERO)>0&&this.m.subTo(c,c),c}function re(o){var c=u();return o.copyTo(c),this.reduce(c),c}function dt(o){for(;o.t<=this.mt2;)o[o.t++]=0;for(var c=0;c<this.m.t;++c){var f=o[c]&32767,_=f*this.mpl+((f*this.mph+(o[c]>>15)*this.mpl&this.um)<<15)&o.DM;for(f=c+this.m.t,o[f]+=this.m.am(0,_,o,c,0,this.m.t);o[f]>=o.DV;)o[f]-=o.DV,o[++f]++}o.clamp(),o.drShiftTo(this.m.t,o),o.compareTo(this.m)>=0&&o.subTo(this.m,o)}function ct(o,c){o.squareTo(c),this.reduce(c)}function At(o,c,f){o.multiplyTo(c,f),this.reduce(f)}qt.prototype.convert=Kt,qt.prototype.revert=re,qt.prototype.reduce=dt,qt.prototype.mulTo=At,qt.prototype.sqrTo=ct;function Vt(){return(this.t>0?this[0]&1:this.s)==0}function xt(o,c){if(o>4294967295||o<1)return h.ONE;var f=u(),_=u(),M=c.convert(this),P=z(o)-1;for(M.copyTo(f);--P>=0;)if(c.sqrTo(f,_),(o&1<<P)>0)c.mulTo(_,M,f);else{var L=f;f=_,_=L}return c.revert(f)}function ne(o,c){var f;return o<256||c.isEven()?f=new Z(c):f=new qt(c),this.exp(o,f)}h.prototype.copyTo=E,h.prototype.fromInt=I,h.prototype.fromString=S,h.prototype.clamp=w,h.prototype.dlShiftTo=Y,h.prototype.drShiftTo=$,h.prototype.lShiftTo=J,h.prototype.rShiftTo=ut,h.prototype.subTo=nt,h.prototype.multiplyTo=ot,h.prototype.squareTo=vt,h.prototype.divRemTo=Lt,h.prototype.invDigit=ae,h.prototype.isEven=Vt,h.prototype.exp=xt,h.prototype.toString=O,h.prototype.negate=F,h.prototype.abs=U,h.prototype.compareTo=H,h.prototype.bitLength=W,h.prototype.mod=tt,h.prototype.modPowInt=ne,h.ZERO=C(0),h.ONE=C(1);function Gt(){var o=u();return this.copyTo(o),o}function fe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function Me(){return this.t==0?this.s:this[0]<<24>>24}function ce(){return this.t==0?this.s:this[0]<<16>>16}function B(o){return Math.floor(Math.LN2*this.DB/Math.log(o))}function bt(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function yt(o){if(o==null&&(o=10),this.signum()==0||o<2||o>36)return"0";var c=this.chunkSize(o),f=Math.pow(o,c),_=C(f),M=u(),P=u(),L="";for(this.divRemTo(_,M,P);M.signum()>0;)L=(f+P.intValue()).toString(o).substr(1)+L,M.divRemTo(_,M,P);return P.intValue().toString(o)+L}function at(o,c){this.fromInt(0),c==null&&(c=10);for(var f=this.chunkSize(c),_=Math.pow(c,f),M=!1,P=0,L=0,X=0;X<o.length;++X){var G=A(o,X);if(G<0){o.charAt(X)=="-"&&this.signum()==0&&(M=!0);continue}L=c*L+G,++P>=f&&(this.dMultiply(_),this.dAddOffset(L,0),P=0,L=0)}P>0&&(this.dMultiply(Math.pow(c,P)),this.dAddOffset(L,0)),M&&h.ZERO.subTo(this,this)}function pt(o,c,f){if(typeof c=="number")if(o<2)this.fromInt(1);else for(this.fromNumber(o,f),this.testBit(o-1)||this.bitwiseTo(h.ONE.shiftLeft(o-1),mt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(c);)this.dAddOffset(2,0),this.bitLength()>o&&this.subTo(h.ONE.shiftLeft(o-1),this);else{var _=new Array,M=o&7;_.length=(o>>3)+1,c.nextBytes(_),M>0?_[0]&=(1<<M)-1:_[0]=0,this.fromString(_,256)}}function oe(){var o=this.t,c=new Array;c[0]=this.s;var f=this.DB-o*this.DB%8,_,M=0;if(o-- >0)for(f<this.DB&&(_=this[o]>>f)!=(this.s&this.DM)>>f&&(c[M++]=_|this.s<<this.DB-f);o>=0;)f<8?(_=(this[o]&(1<<f)-1)<<8-f,_|=this[--o]>>(f+=this.DB-8)):(_=this[o]>>(f-=8)&255,f<=0&&(f+=this.DB,--o)),(_&128)!=0&&(_|=-256),M==0&&(this.s&128)!=(_&128)&&++M,(M>0||_!=this.s)&&(c[M++]=_);return c}function $t(o){return this.compareTo(o)==0}function jt(o){return this.compareTo(o)<0?this:o}function N(o){return this.compareTo(o)>0?this:o}function R(o,c,f){var _,M,P=Math.min(o.t,this.t);for(_=0;_<P;++_)f[_]=c(this[_],o[_]);if(o.t<this.t){for(M=o.s&this.DM,_=P;_<this.t;++_)f[_]=c(this[_],M);f.t=this.t}else{for(M=this.s&this.DM,_=P;_<o.t;++_)f[_]=c(M,o[_]);f.t=o.t}f.s=c(this.s,o.s),f.clamp()}function it(o,c){return o&c}function Et(o){var c=u();return this.bitwiseTo(o,it,c),c}function mt(o,c){return o|c}function Ht(o){var c=u();return this.bitwiseTo(o,mt,c),c}function K(o,c){return o^c}function rt(o){var c=u();return this.bitwiseTo(o,K,c),c}function et(o,c){return o&~c}function Tt(o){var c=u();return this.bitwiseTo(o,et,c),c}function Ft(){for(var o=u(),c=0;c<this.t;++c)o[c]=this.DM&~this[c];return o.t=this.t,o.s=~this.s,o}function V(o){var c=u();return o<0?this.rShiftTo(-o,c):this.lShiftTo(o,c),c}function j(o){var c=u();return o<0?this.lShiftTo(-o,c):this.rShiftTo(o,c),c}function Mt(o){if(o==0)return-1;var c=0;return(o&65535)==0&&(o>>=16,c+=16),(o&255)==0&&(o>>=8,c+=8),(o&15)==0&&(o>>=4,c+=4),(o&3)==0&&(o>>=2,c+=2),(o&1)==0&&++c,c}function Dt(){for(var o=0;o<this.t;++o)if(this[o]!=0)return o*this.DB+Mt(this[o]);return this.s<0?this.t*this.DB:-1}function Xt(o){for(var c=0;o!=0;)o&=o-1,++c;return c}function Zt(){for(var o=0,c=this.s&this.DM,f=0;f<this.t;++f)o+=Xt(this[f]^c);return o}function me(o){var c=Math.floor(o/this.DB);return c>=this.t?this.s!=0:(this[c]&1<<o%this.DB)!=0}function Rt(o,c){var f=h.ONE.shiftLeft(o);return this.bitwiseTo(f,c,f),f}function xe(o){return this.changeBit(o,mt)}function ie(o){return this.changeBit(o,et)}function k(o){return this.changeBit(o,K)}function st(o,c){for(var f=0,_=0,M=Math.min(o.t,this.t);f<M;)_+=this[f]+o[f],c[f++]=_&this.DM,_>>=this.DB;if(o.t<this.t){for(_+=o.s;f<this.t;)_+=this[f],c[f++]=_&this.DM,_>>=this.DB;_+=this.s}else{for(_+=this.s;f<o.t;)_+=o[f],c[f++]=_&this.DM,_>>=this.DB;_+=o.s}c.s=_<0?-1:0,_>0?c[f++]=_:_<-1&&(c[f++]=this.DV+_),c.t=f,c.clamp()}function wt(o){var c=u();return this.addTo(o,c),c}function Bt(o){var c=u();return this.subTo(o,c),c}function Wt(o){var c=u();return this.multiplyTo(o,c),c}function ee(){var o=u();return this.squareTo(o),o}function _e(o){var c=u();return this.divRemTo(o,c,null),c}function Se(o){var c=u();return this.divRemTo(o,null,c),c}function Oe(o){var c=u(),f=u();return this.divRemTo(o,c,f),new Array(c,f)}function Ge(o){this[this.t]=this.am(0,o-1,this,0,0,this.t),++this.t,this.clamp()}function Xe(o,c){if(o!=0){for(;this.t<=c;)this[this.t++]=0;for(this[c]+=o;this[c]>=this.DV;)this[c]-=this.DV,++c>=this.t&&(this[this.t++]=0),++this[c]}}function ln(){}function pi(o){return o}function mi(o,c,f){o.multiplyTo(c,f)}function oi(o,c){o.squareTo(c)}ln.prototype.convert=pi,ln.prototype.revert=pi,ln.prototype.mulTo=mi,ln.prototype.sqrTo=oi;function en(o){return this.exp(o,new ln)}function cn(o,c,f){var _=Math.min(this.t+o.t,c);for(f.s=0,f.t=_;_>0;)f[--_]=0;var M;for(M=f.t-this.t;_<M;++_)f[_+this.t]=this.am(0,o[_],f,_,0,this.t);for(M=Math.min(o.t,c);_<M;++_)this.am(0,o[_],f,_,0,c-_);f.clamp()}function yr(o,c,f){--c;var _=f.t=this.t+o.t-c;for(f.s=0;--_>=0;)f[_]=0;for(_=Math.max(c-this.t,0);_<o.t;++_)f[this.t+_-c]=this.am(c-_,o[_],f,0,0,this.t+_-c);f.clamp(),f.drShiftTo(1,f)}function Yi(o){this.r2=u(),this.q3=u(),h.ONE.dlShiftTo(2*o.t,this.r2),this.mu=this.r2.divide(o),this.m=o}function ka(o){if(o.s<0||o.t>2*this.m.t)return o.mod(this.m);if(o.compareTo(this.m)<0)return o;var c=u();return o.copyTo(c),this.reduce(c),c}function bh(o){return o}function Th(o){for(o.drShiftTo(this.m.t-1,this.r2),o.t>this.m.t+1&&(o.t=this.m.t+1,o.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);o.compareTo(this.r2)<0;)o.dAddOffset(1,this.m.t+1);for(o.subTo(this.r2,o);o.compareTo(this.m)>=0;)o.subTo(this.m,o)}function wh(o,c){o.squareTo(c),this.reduce(c)}function za(o,c,f){o.multiplyTo(c,f),this.reduce(f)}Yi.prototype.convert=ka,Yi.prototype.revert=bh,Yi.prototype.reduce=Th,Yi.prototype.mulTo=za,Yi.prototype.sqrTo=wh;function D(o,c){var f=o.bitLength(),_,M=C(1),P;if(f<=0)return M;f<18?_=1:f<48?_=3:f<144?_=4:f<768?_=5:_=6,f<8?P=new Z(c):c.isEven()?P=new Yi(c):P=new qt(c);var L=new Array,X=3,G=_-1,ft=(1<<_)-1;if(L[1]=P.convert(this),_>1){var kt=u();for(P.sqrTo(L[1],kt);X<=ft;)L[X]=u(),P.mulTo(kt,L[X-2],L[X]),X+=2}var Pt=o.t-1,Ut,le=!0,Ae=u(),de;for(f=z(o[Pt])-1;Pt>=0;){for(f>=G?Ut=o[Pt]>>f-G&ft:(Ut=(o[Pt]&(1<<f+1)-1)<<G-f,Pt>0&&(Ut|=o[Pt-1]>>this.DB+f-G)),X=_;(Ut&1)==0;)Ut>>=1,--X;if((f-=X)<0&&(f+=this.DB,--Pt),le)L[Ut].copyTo(M),le=!1;else{for(;X>1;)P.sqrTo(M,Ae),P.sqrTo(Ae,M),X-=2;X>0?P.sqrTo(M,Ae):(de=M,M=Ae,Ae=de),P.mulTo(Ae,L[Ut],M)}for(;Pt>=0&&(o[Pt]&1<<f)==0;)P.sqrTo(M,Ae),de=M,M=Ae,Ae=de,--f<0&&(f=this.DB-1,--Pt)}return P.revert(M)}function Q(o){var c=this.s<0?this.negate():this.clone(),f=o.s<0?o.negate():o.clone();if(c.compareTo(f)<0){var _=c;c=f,f=_}var M=c.getLowestSetBit(),P=f.getLowestSetBit();if(P<0)return c;for(M<P&&(P=M),P>0&&(c.rShiftTo(P,c),f.rShiftTo(P,f));c.signum()>0;)(M=c.getLowestSetBit())>0&&c.rShiftTo(M,c),(M=f.getLowestSetBit())>0&&f.rShiftTo(M,f),c.compareTo(f)>=0?(c.subTo(f,c),c.rShiftTo(1,c)):(f.subTo(c,f),f.rShiftTo(1,f));return P>0&&f.lShiftTo(P,f),f}function gt(o){if(o<=0)return 0;var c=this.DV%o,f=this.s<0?o-1:0;if(this.t>0)if(c==0)f=this[0]%o;else for(var _=this.t-1;_>=0;--_)f=(c*f+this[_])%o;return f}function ht(o){var c=o.isEven();if(this.isEven()&&c||o.signum()==0)return h.ZERO;for(var f=o.clone(),_=this.clone(),M=C(1),P=C(0),L=C(0),X=C(1);f.signum()!=0;){for(;f.isEven();)f.rShiftTo(1,f),c?((!M.isEven()||!P.isEven())&&(M.addTo(this,M),P.subTo(o,P)),M.rShiftTo(1,M)):P.isEven()||P.subTo(o,P),P.rShiftTo(1,P);for(;_.isEven();)_.rShiftTo(1,_),c?((!L.isEven()||!X.isEven())&&(L.addTo(this,L),X.subTo(o,X)),L.rShiftTo(1,L)):X.isEven()||X.subTo(o,X),X.rShiftTo(1,X);f.compareTo(_)>=0?(f.subTo(_,f),c&&M.subTo(L,M),P.subTo(X,P)):(_.subTo(f,_),c&&L.subTo(M,L),X.subTo(P,X))}if(_.compareTo(h.ONE)!=0)return h.ZERO;if(X.compareTo(o)>=0)return X.subtract(o);if(X.signum()<0)X.addTo(o,X);else return X;return X.signum()<0?X.add(o):X}var lt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],Qt=(1<<26)/lt[lt.length-1];function ue(o){var c,f=this.abs();if(f.t==1&&f[0]<=lt[lt.length-1]){for(c=0;c<lt.length;++c)if(f[0]==lt[c])return!0;return!1}if(f.isEven())return!1;for(c=1;c<lt.length;){for(var _=lt[c],M=c+1;M<lt.length&&_<Qt;)_*=lt[M++];for(_=f.modInt(_);c<M;)if(_%lt[c++]==0)return!1}return f.millerRabin(o)}function te(o){var c=this.subtract(h.ONE),f=c.getLowestSetBit();if(f<=0)return!1;var _=c.shiftRight(f);o=o+1>>1,o>lt.length&&(o=lt.length);for(var M=u(),P=0;P<o;++P){M.fromInt(lt[Math.floor(Math.random()*lt.length)]);var L=M.modPow(_,this);if(L.compareTo(h.ONE)!=0&&L.compareTo(c)!=0){for(var X=1;X++<f&&L.compareTo(c)!=0;)if(L=L.modPowInt(2,this),L.compareTo(h.ONE)==0)return!1;if(L.compareTo(c)!=0)return!1}}return!0}h.prototype.chunkSize=B,h.prototype.toRadix=yt,h.prototype.fromRadix=at,h.prototype.fromNumber=pt,h.prototype.bitwiseTo=R,h.prototype.changeBit=Rt,h.prototype.addTo=st,h.prototype.dMultiply=Ge,h.prototype.dAddOffset=Xe,h.prototype.multiplyLowerTo=cn,h.prototype.multiplyUpperTo=yr,h.prototype.modInt=gt,h.prototype.millerRabin=te,h.prototype.clone=Gt,h.prototype.intValue=fe,h.prototype.byteValue=Me,h.prototype.shortValue=ce,h.prototype.signum=bt,h.prototype.toByteArray=oe,h.prototype.equals=$t,h.prototype.min=jt,h.prototype.max=N,h.prototype.and=Et,h.prototype.or=Ht,h.prototype.xor=rt,h.prototype.andNot=Tt,h.prototype.not=Ft,h.prototype.shiftLeft=V,h.prototype.shiftRight=j,h.prototype.getLowestSetBit=Dt,h.prototype.bitCount=Zt,h.prototype.testBit=me,h.prototype.setBit=xe,h.prototype.clearBit=ie,h.prototype.flipBit=k,h.prototype.add=wt,h.prototype.subtract=Bt,h.prototype.multiply=Wt,h.prototype.divide=_e,h.prototype.remainder=Se,h.prototype.divideAndRemainder=Oe,h.prototype.modPow=D,h.prototype.modInverse=ht,h.prototype.pow=en,h.prototype.gcd=Q,h.prototype.isProbablePrime=ue,h.prototype.square=ee;var Ot=h;Ot.prototype.IsNegative=function(){return this.compareTo(Ot.ZERO)==-1},Ot.op_Equality=function(o,c){return o.compareTo(c)==0},Ot.op_Inequality=function(o,c){return o.compareTo(c)!=0},Ot.op_GreaterThan=function(o,c){return o.compareTo(c)>0},Ot.op_LessThan=function(o,c){return o.compareTo(c)<0},Ot.op_Addition=function(o,c){return new Ot(o,void 0,void 0).add(new Ot(c,void 0,void 0))},Ot.op_Subtraction=function(o,c){return new Ot(o,void 0,void 0).subtract(new Ot(c,void 0,void 0))},Ot.Int128Mul=function(o,c){return new Ot(o,void 0,void 0).multiply(new Ot(c,void 0,void 0))},Ot.op_Division=function(o,c){return o.divide(c)},Ot.prototype.ToDouble=function(){return parseFloat(this.toString())};var ve=function(o,c){var f;if(typeof Object.getOwnPropertyNames>"u"){for(f in c.prototype)(typeof o.prototype[f]>"u"||o.prototype[f]===Object.prototype[f])&&(o.prototype[f]=c.prototype[f]);for(f in c)typeof o[f]>"u"&&(o[f]=c[f]);o.$baseCtor=c}else{for(var _=Object.getOwnPropertyNames(c.prototype),M=0;M<_.length;M++)typeof Object.getOwnPropertyDescriptor(o.prototype,_[M])>"u"&&Object.defineProperty(o.prototype,_[M],Object.getOwnPropertyDescriptor(c.prototype,_[M]));for(f in c)typeof o[f]>"u"&&(o[f]=c[f]);o.$baseCtor=c}};e.Path=function(){return[]},e.Path.prototype.push=Array.prototype.push,e.Paths=function(){return[]},e.Paths.prototype.push=Array.prototype.push,e.DoublePoint=function(){var o=arguments;this.X=0,this.Y=0,o.length===1?(this.X=o[0].X,this.Y=o[0].Y):o.length===2&&(this.X=o[0],this.Y=o[1])},e.DoublePoint0=function(){this.X=0,this.Y=0},e.DoublePoint0.prototype=e.DoublePoint.prototype,e.DoublePoint1=function(o){this.X=o.X,this.Y=o.Y},e.DoublePoint1.prototype=e.DoublePoint.prototype,e.DoublePoint2=function(o,c){this.X=o,this.Y=c},e.DoublePoint2.prototype=e.DoublePoint.prototype,e.PolyNode=function(){this.m_Parent=null,this.m_polygon=new e.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},e.PolyNode.prototype.IsHoleNode=function(){for(var o=!0,c=this.m_Parent;c!==null;)o=!o,c=c.m_Parent;return o},e.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},e.PolyNode.prototype.Contour=function(){return this.m_polygon},e.PolyNode.prototype.AddChild=function(o){var c=this.m_Childs.length;this.m_Childs.push(o),o.m_Parent=this,o.m_Index=c},e.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},e.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},e.PolyNode.prototype.Childs=function(){return this.m_Childs},e.PolyNode.prototype.Parent=function(){return this.m_Parent},e.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},e.PolyTree=function(){this.m_AllPolys=[],e.PolyNode.call(this)},e.PolyTree.prototype.Clear=function(){for(var o=0,c=this.m_AllPolys.length;o<c;o++)this.m_AllPolys[o]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},e.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},e.PolyTree.prototype.Total=function(){var o=this.m_AllPolys.length;return o>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&o--,o},ve(e.PolyTree,e.PolyNode),e.Math_Abs_Int64=e.Math_Abs_Int32=e.Math_Abs_Double=function(o){return Math.abs(o)},e.Math_Max_Int32_Int32=function(o,c){return Math.max(o,c)},s.msie||s.opera||s.safari?e.Cast_Int32=function(o){return o|0}:e.Cast_Int32=function(o){return~~o},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?e.Cast_Int64=function(o){return o<-2147483648||o>2147483647?o<0?Math.ceil(o):Math.floor(o):~~o}:s.firefox&&typeof Number.toInteger=="function"?e.Cast_Int64=function(o){return Number.toInteger(o)}:s.msie7||s.msie8?e.Cast_Int64=function(o){return parseInt(o,10)}:s.msie?e.Cast_Int64=function(o){return o<-2147483648||o>2147483647?o<0?Math.ceil(o):Math.floor(o):o|0}:e.Cast_Int64=function(o){return o<0?Math.ceil(o):Math.floor(o)},e.Clear=function(o){o.length=0},e.PI=3.141592653589793,e.PI2=2*3.141592653589793,e.IntPoint=function(){var o=arguments,c=o.length;if(this.X=0,this.Y=0,e.use_xyz)if(this.Z=0,c===3)this.X=o[0],this.Y=o[1],this.Z=o[2];else if(c===2)this.X=o[0],this.Y=o[1],this.Z=0;else if(c===1)if(o[0]instanceof e.DoublePoint){var f=o[0];this.X=e.Clipper.Round(f.X),this.Y=e.Clipper.Round(f.Y),this.Z=0}else{var _=o[0];typeof _.Z>"u"&&(_.Z=0),this.X=_.X,this.Y=_.Y,this.Z=_.Z}else this.X=0,this.Y=0,this.Z=0;else if(c===2)this.X=o[0],this.Y=o[1];else if(c===1)if(o[0]instanceof e.DoublePoint){var f=o[0];this.X=e.Clipper.Round(f.X),this.Y=e.Clipper.Round(f.Y)}else{var _=o[0];this.X=_.X,this.Y=_.Y}else this.X=0,this.Y=0},e.IntPoint.op_Equality=function(o,c){return o.X===c.X&&o.Y===c.Y},e.IntPoint.op_Inequality=function(o,c){return o.X!==c.X||o.Y!==c.Y},e.IntPoint0=function(){this.X=0,this.Y=0,e.use_xyz&&(this.Z=0)},e.IntPoint0.prototype=e.IntPoint.prototype,e.IntPoint1=function(o){this.X=o.X,this.Y=o.Y,e.use_xyz&&(typeof o.Z>"u"?this.Z=0:this.Z=o.Z)},e.IntPoint1.prototype=e.IntPoint.prototype,e.IntPoint1dp=function(o){this.X=e.Clipper.Round(o.X),this.Y=e.Clipper.Round(o.Y),e.use_xyz&&(this.Z=0)},e.IntPoint1dp.prototype=e.IntPoint.prototype,e.IntPoint2=function(o,c,f){this.X=o,this.Y=c,e.use_xyz&&(typeof f>"u"?this.Z=0:this.Z=f)},e.IntPoint2.prototype=e.IntPoint.prototype,e.IntRect=function(){var o=arguments,c=o.length;if(c===4)this.left=o[0],this.top=o[1],this.right=o[2],this.bottom=o[3];else if(c===1){var f=o[0];this.left=f.left,this.top=f.top,this.right=f.right,this.bottom=f.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},e.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},e.IntRect0.prototype=e.IntRect.prototype,e.IntRect1=function(o){this.left=o.left,this.top=o.top,this.right=o.right,this.bottom=o.bottom},e.IntRect1.prototype=e.IntRect.prototype,e.IntRect4=function(o,c,f,_){this.left=o,this.top=c,this.right=f,this.bottom=_},e.IntRect4.prototype=e.IntRect.prototype,e.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},e.PolyType={ptSubject:0,ptClip:1},e.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},e.JoinType={jtSquare:0,jtRound:1,jtMiter:2},e.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},e.EdgeSide={esLeft:0,esRight:1},e.Direction={dRightToLeft:0,dLeftToRight:1},e.TEdge=function(){this.Bot=new e.IntPoint0,this.Curr=new e.IntPoint0,this.Top=new e.IntPoint0,this.Delta=new e.IntPoint0,this.Dx=0,this.PolyTyp=e.PolyType.ptSubject,this.Side=e.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},e.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new e.IntPoint0},e.MyIntersectNodeSort=function(){},e.MyIntersectNodeSort.Compare=function(o,c){var f=c.Pt.Y-o.Pt.Y;return f>0?1:f<0?-1:0},e.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},e.Scanbeam=function(){this.Y=0,this.Next=null},e.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},e.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},e.OutPt=function(){this.Idx=0,this.Pt=new e.IntPoint0,this.Next=null,this.Prev=null},e.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new e.IntPoint0},e.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},e.ClipperBase.horizontal=-9007199254740992,e.ClipperBase.Skip=-2,e.ClipperBase.Unassigned=-1,e.ClipperBase.tolerance=1e-20,e.ClipperBase.loRange=47453132,e.ClipperBase.hiRange=0xfffffffffffff,e.ClipperBase.near_zero=function(o){return o>-e.ClipperBase.tolerance&&o<e.ClipperBase.tolerance},e.ClipperBase.IsHorizontal=function(o){return o.Delta.Y===0},e.ClipperBase.prototype.PointIsVertex=function(o,c){var f=c;do{if(e.IntPoint.op_Equality(f.Pt,o))return!0;f=f.Next}while(f!==c);return!1},e.ClipperBase.prototype.PointOnLineSegment=function(o,c,f,_){return _?o.X===c.X&&o.Y===c.Y||o.X===f.X&&o.Y===f.Y||o.X>c.X==o.X<f.X&&o.Y>c.Y==o.Y<f.Y&&Ot.op_Equality(Ot.Int128Mul(o.X-c.X,f.Y-c.Y),Ot.Int128Mul(f.X-c.X,o.Y-c.Y)):o.X===c.X&&o.Y===c.Y||o.X===f.X&&o.Y===f.Y||o.X>c.X==o.X<f.X&&o.Y>c.Y==o.Y<f.Y&&(o.X-c.X)*(f.Y-c.Y)===(f.X-c.X)*(o.Y-c.Y)},e.ClipperBase.prototype.PointOnPolygon=function(o,c,f){for(var _=c;;){if(this.PointOnLineSegment(o,_.Pt,_.Next.Pt,f))return!0;if(_=_.Next,_===c)break}return!1},e.ClipperBase.prototype.SlopesEqual=e.ClipperBase.SlopesEqual=function(){var o=arguments,c=o.length,f,_,M,P,L,X,G;return c===3?(f=o[0],_=o[1],G=o[2],G?Ot.op_Equality(Ot.Int128Mul(f.Delta.Y,_.Delta.X),Ot.Int128Mul(f.Delta.X,_.Delta.Y)):e.Cast_Int64(f.Delta.Y*_.Delta.X)===e.Cast_Int64(f.Delta.X*_.Delta.Y)):c===4?(M=o[0],P=o[1],L=o[2],G=o[3],G?Ot.op_Equality(Ot.Int128Mul(M.Y-P.Y,P.X-L.X),Ot.Int128Mul(M.X-P.X,P.Y-L.Y)):e.Cast_Int64((M.Y-P.Y)*(P.X-L.X))-e.Cast_Int64((M.X-P.X)*(P.Y-L.Y))===0):(M=o[0],P=o[1],L=o[2],X=o[3],G=o[4],G?Ot.op_Equality(Ot.Int128Mul(M.Y-P.Y,L.X-X.X),Ot.Int128Mul(M.X-P.X,L.Y-X.Y)):e.Cast_Int64((M.Y-P.Y)*(L.X-X.X))-e.Cast_Int64((M.X-P.X)*(L.Y-X.Y))===0)},e.ClipperBase.SlopesEqual3=function(o,c,f){return f?Ot.op_Equality(Ot.Int128Mul(o.Delta.Y,c.Delta.X),Ot.Int128Mul(o.Delta.X,c.Delta.Y)):e.Cast_Int64(o.Delta.Y*c.Delta.X)===e.Cast_Int64(o.Delta.X*c.Delta.Y)},e.ClipperBase.SlopesEqual4=function(o,c,f,_){return _?Ot.op_Equality(Ot.Int128Mul(o.Y-c.Y,c.X-f.X),Ot.Int128Mul(o.X-c.X,c.Y-f.Y)):e.Cast_Int64((o.Y-c.Y)*(c.X-f.X))-e.Cast_Int64((o.X-c.X)*(c.Y-f.Y))===0},e.ClipperBase.SlopesEqual5=function(o,c,f,_,M){return M?Ot.op_Equality(Ot.Int128Mul(o.Y-c.Y,f.X-_.X),Ot.Int128Mul(o.X-c.X,f.Y-_.Y)):e.Cast_Int64((o.Y-c.Y)*(f.X-_.X))-e.Cast_Int64((o.X-c.X)*(f.Y-_.Y))===0},e.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var o=0,c=this.m_edges.length;o<c;++o){for(var f=0,_=this.m_edges[o].length;f<_;++f)this.m_edges[o][f]=null;e.Clear(this.m_edges[o])}e.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},e.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var o=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=o}this.m_CurrentLM=null},e.ClipperBase.prototype.RangeTest=function(o,c){c.Value?(o.X>e.ClipperBase.hiRange||o.Y>e.ClipperBase.hiRange||-o.X>e.ClipperBase.hiRange||-o.Y>e.ClipperBase.hiRange)&&e.Error("Coordinate outside allowed range in RangeTest()."):(o.X>e.ClipperBase.loRange||o.Y>e.ClipperBase.loRange||-o.X>e.ClipperBase.loRange||-o.Y>e.ClipperBase.loRange)&&(c.Value=!0,this.RangeTest(o,c))},e.ClipperBase.prototype.InitEdge=function(o,c,f,_){o.Next=c,o.Prev=f,o.Curr.X=_.X,o.Curr.Y=_.Y,e.use_xyz&&(o.Curr.Z=_.Z),o.OutIdx=-1},e.ClipperBase.prototype.InitEdge2=function(o,c){o.Curr.Y>=o.Next.Curr.Y?(o.Bot.X=o.Curr.X,o.Bot.Y=o.Curr.Y,e.use_xyz&&(o.Bot.Z=o.Curr.Z),o.Top.X=o.Next.Curr.X,o.Top.Y=o.Next.Curr.Y,e.use_xyz&&(o.Top.Z=o.Next.Curr.Z)):(o.Top.X=o.Curr.X,o.Top.Y=o.Curr.Y,e.use_xyz&&(o.Top.Z=o.Curr.Z),o.Bot.X=o.Next.Curr.X,o.Bot.Y=o.Next.Curr.Y,e.use_xyz&&(o.Bot.Z=o.Next.Curr.Z)),this.SetDx(o),o.PolyTyp=c},e.ClipperBase.prototype.FindNextLocMin=function(o){for(var c;;){for(;e.IntPoint.op_Inequality(o.Bot,o.Prev.Bot)||e.IntPoint.op_Equality(o.Curr,o.Top);)o=o.Next;if(o.Dx!==e.ClipperBase.horizontal&&o.Prev.Dx!==e.ClipperBase.horizontal)break;for(;o.Prev.Dx===e.ClipperBase.horizontal;)o=o.Prev;for(c=o;o.Dx===e.ClipperBase.horizontal;)o=o.Next;if(o.Top.Y!==o.Prev.Bot.Y){c.Prev.Bot.X<o.Bot.X&&(o=c);break}}return o},e.ClipperBase.prototype.ProcessBound=function(o,c){var f,_=o,M;if(_.OutIdx===e.ClipperBase.Skip){if(o=_,c){for(;o.Top.Y===o.Next.Bot.Y;)o=o.Next;for(;o!==_&&o.Dx===e.ClipperBase.horizontal;)o=o.Prev}else{for(;o.Top.Y===o.Prev.Bot.Y;)o=o.Prev;for(;o!==_&&o.Dx===e.ClipperBase.horizontal;)o=o.Next}if(o===_)c?_=o.Next:_=o.Prev;else{c?o=_.Next:o=_.Prev;var P=new e.LocalMinima;P.Next=null,P.Y=o.Bot.Y,P.LeftBound=null,P.RightBound=o,o.WindDelta=0,_=this.ProcessBound(o,c),this.InsertLocalMinima(P)}return _}if(o.Dx===e.ClipperBase.horizontal&&(c?f=o.Prev:f=o.Next,f.Dx===e.ClipperBase.horizontal?f.Bot.X!==o.Bot.X&&f.Top.X!==o.Bot.X&&this.ReverseHorizontal(o):f.Bot.X!==o.Bot.X&&this.ReverseHorizontal(o)),f=o,c){for(;_.Top.Y===_.Next.Bot.Y&&_.Next.OutIdx!==e.ClipperBase.Skip;)_=_.Next;if(_.Dx===e.ClipperBase.horizontal&&_.Next.OutIdx!==e.ClipperBase.Skip){for(M=_;M.Prev.Dx===e.ClipperBase.horizontal;)M=M.Prev;M.Prev.Top.X>_.Next.Top.X&&(_=M.Prev)}for(;o!==_;)o.NextInLML=o.Next,o.Dx===e.ClipperBase.horizontal&&o!==f&&o.Bot.X!==o.Prev.Top.X&&this.ReverseHorizontal(o),o=o.Next;o.Dx===e.ClipperBase.horizontal&&o!==f&&o.Bot.X!==o.Prev.Top.X&&this.ReverseHorizontal(o),_=_.Next}else{for(;_.Top.Y===_.Prev.Bot.Y&&_.Prev.OutIdx!==e.ClipperBase.Skip;)_=_.Prev;if(_.Dx===e.ClipperBase.horizontal&&_.Prev.OutIdx!==e.ClipperBase.Skip){for(M=_;M.Next.Dx===e.ClipperBase.horizontal;)M=M.Next;(M.Next.Top.X===_.Prev.Top.X||M.Next.Top.X>_.Prev.Top.X)&&(_=M.Next)}for(;o!==_;)o.NextInLML=o.Prev,o.Dx===e.ClipperBase.horizontal&&o!==f&&o.Bot.X!==o.Next.Top.X&&this.ReverseHorizontal(o),o=o.Prev;o.Dx===e.ClipperBase.horizontal&&o!==f&&o.Bot.X!==o.Next.Top.X&&this.ReverseHorizontal(o),_=_.Prev}return _},e.ClipperBase.prototype.AddPath=function(o,c,f){e.use_lines?!f&&c===e.PolyType.ptClip&&e.Error("AddPath: Open paths must be subject."):f||e.Error("AddPath: Open paths have been disabled.");var _=o.length-1;if(f)for(;_>0&&e.IntPoint.op_Equality(o[_],o[0]);)--_;for(;_>0&&e.IntPoint.op_Equality(o[_],o[_-1]);)--_;if(f&&_<2||!f&&_<1)return!1;for(var M=new Array,P=0;P<=_;P++)M.push(new e.TEdge);var L=!0;M[1].Curr.X=o[1].X,M[1].Curr.Y=o[1].Y,e.use_xyz&&(M[1].Curr.Z=o[1].Z);var X={Value:this.m_UseFullRange};this.RangeTest(o[0],X),this.m_UseFullRange=X.Value,X.Value=this.m_UseFullRange,this.RangeTest(o[_],X),this.m_UseFullRange=X.Value,this.InitEdge(M[0],M[1],M[_],o[0]),this.InitEdge(M[_],M[0],M[_-1],o[_]);for(var P=_-1;P>=1;--P)X.Value=this.m_UseFullRange,this.RangeTest(o[P],X),this.m_UseFullRange=X.Value,this.InitEdge(M[P],M[P+1],M[P-1],o[P]);for(var G=M[0],ft=G,kt=G;;){if(ft.Curr===ft.Next.Curr&&(f||ft.Next!==G)){if(ft===ft.Next)break;ft===G&&(G=ft.Next),ft=this.RemoveEdge(ft),kt=ft;continue}if(ft.Prev===ft.Next)break;if(f&&e.ClipperBase.SlopesEqual4(ft.Prev.Curr,ft.Curr,ft.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(ft.Prev.Curr,ft.Curr,ft.Next.Curr))){ft===G&&(G=ft.Next),ft=this.RemoveEdge(ft),ft=ft.Prev,kt=ft;continue}if(ft=ft.Next,ft===kt||!f&&ft.Next===G)break}if(!f&&ft===ft.Next||f&&ft.Prev===ft.Next)return!1;f||(this.m_HasOpenPaths=!0,G.Prev.OutIdx=e.ClipperBase.Skip),ft=G;do this.InitEdge2(ft,c),ft=ft.Next,L&&ft.Curr.Y!==G.Curr.Y&&(L=!1);while(ft!==G);if(L){if(f)return!1;ft.Prev.OutIdx=e.ClipperBase.Skip;var Pt=new e.LocalMinima;for(Pt.Next=null,Pt.Y=ft.Bot.Y,Pt.LeftBound=null,Pt.RightBound=ft,Pt.RightBound.Side=e.EdgeSide.esRight,Pt.RightBound.WindDelta=0;ft.Bot.X!==ft.Prev.Top.X&&this.ReverseHorizontal(ft),ft.Next.OutIdx!==e.ClipperBase.Skip;)ft.NextInLML=ft.Next,ft=ft.Next;return this.InsertLocalMinima(Pt),this.m_edges.push(M),!0}this.m_edges.push(M);var Ut,le=null;for(e.IntPoint.op_Equality(ft.Prev.Bot,ft.Prev.Top)&&(ft=ft.Next);ft=this.FindNextLocMin(ft),ft!==le;){le===null&&(le=ft);var Pt=new e.LocalMinima;Pt.Next=null,Pt.Y=ft.Bot.Y,ft.Dx<ft.Prev.Dx?(Pt.LeftBound=ft.Prev,Pt.RightBound=ft,Ut=!1):(Pt.LeftBound=ft,Pt.RightBound=ft.Prev,Ut=!0),Pt.LeftBound.Side=e.EdgeSide.esLeft,Pt.RightBound.Side=e.EdgeSide.esRight,f?Pt.LeftBound.Next===Pt.RightBound?Pt.LeftBound.WindDelta=-1:Pt.LeftBound.WindDelta=1:Pt.LeftBound.WindDelta=0,Pt.RightBound.WindDelta=-Pt.LeftBound.WindDelta,ft=this.ProcessBound(Pt.LeftBound,Ut),ft.OutIdx===e.ClipperBase.Skip&&(ft=this.ProcessBound(ft,Ut));var Ae=this.ProcessBound(Pt.RightBound,!Ut);Ae.OutIdx===e.ClipperBase.Skip&&(Ae=this.ProcessBound(Ae,!Ut)),Pt.LeftBound.OutIdx===e.ClipperBase.Skip?Pt.LeftBound=null:Pt.RightBound.OutIdx===e.ClipperBase.Skip&&(Pt.RightBound=null),this.InsertLocalMinima(Pt),Ut||(ft=Ae)}return!0},e.ClipperBase.prototype.AddPaths=function(o,c,f){for(var _=!1,M=0,P=o.length;M<P;++M)this.AddPath(o[M],c,f)&&(_=!0);return _},e.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(o,c,f){return e.IntPoint.op_Equality(o,f)||e.IntPoint.op_Equality(o,c)||e.IntPoint.op_Equality(f,c)?!1:o.X!==f.X?c.X>o.X==c.X<f.X:c.Y>o.Y==c.Y<f.Y},e.ClipperBase.prototype.RemoveEdge=function(o){o.Prev.Next=o.Next,o.Next.Prev=o.Prev;var c=o.Next;return o.Prev=null,c},e.ClipperBase.prototype.SetDx=function(o){o.Delta.X=o.Top.X-o.Bot.X,o.Delta.Y=o.Top.Y-o.Bot.Y,o.Delta.Y===0?o.Dx=e.ClipperBase.horizontal:o.Dx=o.Delta.X/o.Delta.Y},e.ClipperBase.prototype.InsertLocalMinima=function(o){if(this.m_MinimaList===null)this.m_MinimaList=o;else if(o.Y>=this.m_MinimaList.Y)o.Next=this.m_MinimaList,this.m_MinimaList=o;else{for(var c=this.m_MinimaList;c.Next!==null&&o.Y<c.Next.Y;)c=c.Next;o.Next=c.Next,c.Next=o}},e.ClipperBase.prototype.PopLocalMinima=function(o,c){return c.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===o?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},e.ClipperBase.prototype.ReverseHorizontal=function(o){var c=o.Top.X;o.Top.X=o.Bot.X,o.Bot.X=c,e.use_xyz&&(c=o.Top.Z,o.Top.Z=o.Bot.Z,o.Bot.Z=c)},e.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var o=this.m_MinimaList;o!==null;){this.InsertScanbeam(o.Y);var c=o.LeftBound;c!==null&&(c.Curr.X=c.Bot.X,c.Curr.Y=c.Bot.Y,e.use_xyz&&(c.Curr.Z=c.Bot.Z),c.OutIdx=e.ClipperBase.Unassigned),c=o.RightBound,c!==null&&(c.Curr.X=c.Bot.X,c.Curr.Y=c.Bot.Y,e.use_xyz&&(c.Curr.Z=c.Bot.Z),c.OutIdx=e.ClipperBase.Unassigned),o=o.Next}this.m_ActiveEdges=null}},e.ClipperBase.prototype.InsertScanbeam=function(o){if(this.m_Scanbeam===null)this.m_Scanbeam=new e.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=o;else if(o>this.m_Scanbeam.Y){var c=new e.Scanbeam;c.Y=o,c.Next=this.m_Scanbeam,this.m_Scanbeam=c}else{for(var f=this.m_Scanbeam;f.Next!==null&&o<=f.Next.Y;)f=f.Next;if(o===f.Y)return;var _=new e.Scanbeam;_.Y=o,_.Next=f.Next,f.Next=_}},e.ClipperBase.prototype.PopScanbeam=function(o){return this.m_Scanbeam===null?(o.v=0,!1):(o.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},e.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},e.ClipperBase.prototype.CreateOutRec=function(){var o=new e.OutRec;return o.Idx=e.ClipperBase.Unassigned,o.IsHole=!1,o.IsOpen=!1,o.FirstLeft=null,o.Pts=null,o.BottomPt=null,o.PolyNode=null,this.m_PolyOuts.push(o),o.Idx=this.m_PolyOuts.length-1,o},e.ClipperBase.prototype.DisposeOutRec=function(o){var c=this.m_PolyOuts[o];c.Pts=null,c=null,this.m_PolyOuts[o]=null},e.ClipperBase.prototype.UpdateEdgeIntoAEL=function(o){o.NextInLML===null&&e.Error("UpdateEdgeIntoAEL: invalid call");var c=o.PrevInAEL,f=o.NextInAEL;return o.NextInLML.OutIdx=o.OutIdx,c!==null?c.NextInAEL=o.NextInLML:this.m_ActiveEdges=o.NextInLML,f!==null&&(f.PrevInAEL=o.NextInLML),o.NextInLML.Side=o.Side,o.NextInLML.WindDelta=o.WindDelta,o.NextInLML.WindCnt=o.WindCnt,o.NextInLML.WindCnt2=o.WindCnt2,o=o.NextInLML,o.Curr.X=o.Bot.X,o.Curr.Y=o.Bot.Y,o.PrevInAEL=c,o.NextInAEL=f,e.ClipperBase.IsHorizontal(o)||this.InsertScanbeam(o.Top.Y),o},e.ClipperBase.prototype.SwapPositionsInAEL=function(o,c){if(!(o.NextInAEL===o.PrevInAEL||c.NextInAEL===c.PrevInAEL)){if(o.NextInAEL===c){var f=c.NextInAEL;f!==null&&(f.PrevInAEL=o);var _=o.PrevInAEL;_!==null&&(_.NextInAEL=c),c.PrevInAEL=_,c.NextInAEL=o,o.PrevInAEL=c,o.NextInAEL=f}else if(c.NextInAEL===o){var M=o.NextInAEL;M!==null&&(M.PrevInAEL=c);var P=c.PrevInAEL;P!==null&&(P.NextInAEL=o),o.PrevInAEL=P,o.NextInAEL=c,c.PrevInAEL=o,c.NextInAEL=M}else{var L=o.NextInAEL,X=o.PrevInAEL;o.NextInAEL=c.NextInAEL,o.NextInAEL!==null&&(o.NextInAEL.PrevInAEL=o),o.PrevInAEL=c.PrevInAEL,o.PrevInAEL!==null&&(o.PrevInAEL.NextInAEL=o),c.NextInAEL=L,c.NextInAEL!==null&&(c.NextInAEL.PrevInAEL=c),c.PrevInAEL=X,c.PrevInAEL!==null&&(c.PrevInAEL.NextInAEL=c)}o.PrevInAEL===null?this.m_ActiveEdges=o:c.PrevInAEL===null&&(this.m_ActiveEdges=c)}},e.ClipperBase.prototype.DeleteFromAEL=function(o){var c=o.PrevInAEL,f=o.NextInAEL;c===null&&f===null&&o!==this.m_ActiveEdges||(c!==null?c.NextInAEL=f:this.m_ActiveEdges=f,f!==null&&(f.PrevInAEL=c),o.NextInAEL=null,o.PrevInAEL=null)},e.Clipper=function(o){typeof o>"u"&&(o=0),this.m_PolyOuts=null,this.m_ClipType=e.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=e.PolyFillType.pftEvenOdd,this.m_SubjFillType=e.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,e.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=e.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&o)!==0,this.StrictlySimple=(2&o)!==0,this.PreserveCollinear=(4&o)!==0,e.use_xyz&&(this.ZFillFunction=null)},e.Clipper.ioReverseSolution=1,e.Clipper.ioStrictlySimple=2,e.Clipper.ioPreserveCollinear=4,e.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),e.ClipperBase.prototype.Clear.call(this))},e.Clipper.prototype.InsertMaxima=function(o){var c=new e.Maxima;if(c.X=o,this.m_Maxima===null)this.m_Maxima=c,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(o<this.m_Maxima.X)c.Next=this.m_Maxima,c.Prev=null,this.m_Maxima=c;else{for(var f=this.m_Maxima;f.Next!==null&&o>=f.Next.X;)f=f.Next;if(o===f.X)return;c.Next=f.Next,c.Prev=f,f.Next!==null&&(f.Next.Prev=c),f.Next=c}},e.Clipper.prototype.Execute=function(){var o=arguments,c=o.length,f=o[1]instanceof e.PolyTree;if(c===4&&!f){var _=o[0],M=o[1],P=o[2],L=o[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&e.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,e.Clear(M),this.m_SubjFillType=P,this.m_ClipFillType=L,this.m_ClipType=_,this.m_UsingPolyTree=!1;try{var X=this.ExecuteInternal();X&&this.BuildResult(M)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return X}else if(c===4&&f){var _=o[0],G=o[1],P=o[2],L=o[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=P,this.m_ClipFillType=L,this.m_ClipType=_,this.m_UsingPolyTree=!0;try{var X=this.ExecuteInternal();X&&this.BuildResult2(G)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return X}else if(c===2&&!f){var _=o[0],M=o[1];return this.Execute(_,M,e.PolyFillType.pftEvenOdd,e.PolyFillType.pftEvenOdd)}else if(c===2&&f){var _=o[0],G=o[1];return this.Execute(_,G,e.PolyFillType.pftEvenOdd,e.PolyFillType.pftEvenOdd)}},e.Clipper.prototype.FixHoleLinkage=function(o){if(!(o.FirstLeft===null||o.IsHole!==o.FirstLeft.IsHole&&o.FirstLeft.Pts!==null)){for(var c=o.FirstLeft;c!==null&&(c.IsHole===o.IsHole||c.Pts===null);)c=c.FirstLeft;o.FirstLeft=c}},e.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var o={},c={};if(!this.PopScanbeam(o))return!1;for(this.InsertLocalMinimaIntoAEL(o.v);this.PopScanbeam(c)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(c.v))return!1;this.ProcessEdgesAtTopOfScanbeam(c.v),o.v=c.v,this.InsertLocalMinimaIntoAEL(o.v)}var f,_,M;for(_=0,M=this.m_PolyOuts.length;_<M;_++)f=this.m_PolyOuts[_],!(f.Pts===null||f.IsOpen)&&(f.IsHole^this.ReverseSolution)==this.Area$1(f)>0&&this.ReversePolyPtLinks(f.Pts);for(this.JoinCommonEdges(),_=0,M=this.m_PolyOuts.length;_<M;_++)f=this.m_PolyOuts[_],f.Pts!==null&&(f.IsOpen?this.FixupOutPolyline(f):this.FixupOutPolygon(f));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},e.Clipper.prototype.DisposeAllPolyPts=function(){for(var o=0,c=this.m_PolyOuts.length;o<c;++o)this.DisposeOutRec(o);e.Clear(this.m_PolyOuts)},e.Clipper.prototype.AddJoin=function(o,c,f){var _=new e.Join;_.OutPt1=o,_.OutPt2=c,_.OffPt.X=f.X,_.OffPt.Y=f.Y,e.use_xyz&&(_.OffPt.Z=f.Z),this.m_Joins.push(_)},e.Clipper.prototype.AddGhostJoin=function(o,c){var f=new e.Join;f.OutPt1=o,f.OffPt.X=c.X,f.OffPt.Y=c.Y,e.use_xyz&&(f.OffPt.Z=c.Z),this.m_GhostJoins.push(f)},e.Clipper.prototype.SetZ=function(o,c,f){if(this.ZFillFunction!==null){if(o.Z!==0||this.ZFillFunction===null)return;e.IntPoint.op_Equality(o,c.Bot)?o.Z=c.Bot.Z:e.IntPoint.op_Equality(o,c.Top)?o.Z=c.Top.Z:e.IntPoint.op_Equality(o,f.Bot)?o.Z=f.Bot.Z:e.IntPoint.op_Equality(o,f.Top)?o.Z=f.Top.Z:this.ZFillFunction(c.Bot,c.Top,f.Bot,f.Top,o)}},e.Clipper.prototype.InsertLocalMinimaIntoAEL=function(o){for(var c={},f,_;this.PopLocalMinima(o,c);){f=c.v.LeftBound,_=c.v.RightBound;var M=null;if(f===null?(this.InsertEdgeIntoAEL(_,null),this.SetWindingCount(_),this.IsContributing(_)&&(M=this.AddOutPt(_,_.Bot))):_===null?(this.InsertEdgeIntoAEL(f,null),this.SetWindingCount(f),this.IsContributing(f)&&(M=this.AddOutPt(f,f.Bot)),this.InsertScanbeam(f.Top.Y)):(this.InsertEdgeIntoAEL(f,null),this.InsertEdgeIntoAEL(_,f),this.SetWindingCount(f),_.WindCnt=f.WindCnt,_.WindCnt2=f.WindCnt2,this.IsContributing(f)&&(M=this.AddLocalMinPoly(f,_,f.Bot)),this.InsertScanbeam(f.Top.Y)),_!==null&&(e.ClipperBase.IsHorizontal(_)?(_.NextInLML!==null&&this.InsertScanbeam(_.NextInLML.Top.Y),this.AddEdgeToSEL(_)):this.InsertScanbeam(_.Top.Y)),!(f===null||_===null)){if(M!==null&&e.ClipperBase.IsHorizontal(_)&&this.m_GhostJoins.length>0&&_.WindDelta!==0)for(var P=0,L=this.m_GhostJoins.length;P<L;P++){var X=this.m_GhostJoins[P];this.HorzSegmentsOverlap(X.OutPt1.Pt.X,X.OffPt.X,_.Bot.X,_.Top.X)&&this.AddJoin(X.OutPt1,M,X.OffPt)}if(f.OutIdx>=0&&f.PrevInAEL!==null&&f.PrevInAEL.Curr.X===f.Bot.X&&f.PrevInAEL.OutIdx>=0&&e.ClipperBase.SlopesEqual5(f.PrevInAEL.Curr,f.PrevInAEL.Top,f.Curr,f.Top,this.m_UseFullRange)&&f.WindDelta!==0&&f.PrevInAEL.WindDelta!==0){var G=this.AddOutPt(f.PrevInAEL,f.Bot);this.AddJoin(M,G,f.Top)}if(f.NextInAEL!==_){if(_.OutIdx>=0&&_.PrevInAEL.OutIdx>=0&&e.ClipperBase.SlopesEqual5(_.PrevInAEL.Curr,_.PrevInAEL.Top,_.Curr,_.Top,this.m_UseFullRange)&&_.WindDelta!==0&&_.PrevInAEL.WindDelta!==0){var G=this.AddOutPt(_.PrevInAEL,_.Bot);this.AddJoin(M,G,_.Top)}var ft=f.NextInAEL;if(ft!==null)for(;ft!==_;)this.IntersectEdges(_,ft,f.Curr),ft=ft.NextInAEL}}}},e.Clipper.prototype.InsertEdgeIntoAEL=function(o,c){if(this.m_ActiveEdges===null)o.PrevInAEL=null,o.NextInAEL=null,this.m_ActiveEdges=o;else if(c===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,o))o.PrevInAEL=null,o.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=o,this.m_ActiveEdges=o;else{for(c===null&&(c=this.m_ActiveEdges);c.NextInAEL!==null&&!this.E2InsertsBeforeE1(c.NextInAEL,o);)c=c.NextInAEL;o.NextInAEL=c.NextInAEL,c.NextInAEL!==null&&(c.NextInAEL.PrevInAEL=o),o.PrevInAEL=c,c.NextInAEL=o}},e.Clipper.prototype.E2InsertsBeforeE1=function(o,c){return c.Curr.X===o.Curr.X?c.Top.Y>o.Top.Y?c.Top.X<e.Clipper.TopX(o,c.Top.Y):o.Top.X>e.Clipper.TopX(c,o.Top.Y):c.Curr.X<o.Curr.X},e.Clipper.prototype.IsEvenOddFillType=function(o){return o.PolyTyp===e.PolyType.ptSubject?this.m_SubjFillType===e.PolyFillType.pftEvenOdd:this.m_ClipFillType===e.PolyFillType.pftEvenOdd},e.Clipper.prototype.IsEvenOddAltFillType=function(o){return o.PolyTyp===e.PolyType.ptSubject?this.m_ClipFillType===e.PolyFillType.pftEvenOdd:this.m_SubjFillType===e.PolyFillType.pftEvenOdd},e.Clipper.prototype.IsContributing=function(o){var c,f;switch(o.PolyTyp===e.PolyType.ptSubject?(c=this.m_SubjFillType,f=this.m_ClipFillType):(c=this.m_ClipFillType,f=this.m_SubjFillType),c){case e.PolyFillType.pftEvenOdd:if(o.WindDelta===0&&o.WindCnt!==1)return!1;break;case e.PolyFillType.pftNonZero:if(Math.abs(o.WindCnt)!==1)return!1;break;case e.PolyFillType.pftPositive:if(o.WindCnt!==1)return!1;break;default:if(o.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case e.ClipType.ctIntersection:switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2!==0;case e.PolyFillType.pftPositive:return o.WindCnt2>0;default:return o.WindCnt2<0}case e.ClipType.ctUnion:switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2===0;case e.PolyFillType.pftPositive:return o.WindCnt2<=0;default:return o.WindCnt2>=0}case e.ClipType.ctDifference:if(o.PolyTyp===e.PolyType.ptSubject)switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2===0;case e.PolyFillType.pftPositive:return o.WindCnt2<=0;default:return o.WindCnt2>=0}else switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2!==0;case e.PolyFillType.pftPositive:return o.WindCnt2>0;default:return o.WindCnt2<0}case e.ClipType.ctXor:if(o.WindDelta===0)switch(f){case e.PolyFillType.pftEvenOdd:case e.PolyFillType.pftNonZero:return o.WindCnt2===0;case e.PolyFillType.pftPositive:return o.WindCnt2<=0;default:return o.WindCnt2>=0}else return!0}return!0},e.Clipper.prototype.SetWindingCount=function(o){for(var c=o.PrevInAEL;c!==null&&(c.PolyTyp!==o.PolyTyp||c.WindDelta===0);)c=c.PrevInAEL;if(c===null){var f=o.PolyTyp===e.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;o.WindDelta===0?o.WindCnt=f===e.PolyFillType.pftNegative?-1:1:o.WindCnt=o.WindDelta,o.WindCnt2=0,c=this.m_ActiveEdges}else if(o.WindDelta===0&&this.m_ClipType!==e.ClipType.ctUnion)o.WindCnt=1,o.WindCnt2=c.WindCnt2,c=c.NextInAEL;else if(this.IsEvenOddFillType(o)){if(o.WindDelta===0){for(var _=!0,M=c.PrevInAEL;M!==null;)M.PolyTyp===c.PolyTyp&&M.WindDelta!==0&&(_=!_),M=M.PrevInAEL;o.WindCnt=_?0:1}else o.WindCnt=o.WindDelta;o.WindCnt2=c.WindCnt2,c=c.NextInAEL}else c.WindCnt*c.WindDelta<0?Math.abs(c.WindCnt)>1?c.WindDelta*o.WindDelta<0?o.WindCnt=c.WindCnt:o.WindCnt=c.WindCnt+o.WindDelta:o.WindCnt=o.WindDelta===0?1:o.WindDelta:o.WindDelta===0?o.WindCnt=c.WindCnt<0?c.WindCnt-1:c.WindCnt+1:c.WindDelta*o.WindDelta<0?o.WindCnt=c.WindCnt:o.WindCnt=c.WindCnt+o.WindDelta,o.WindCnt2=c.WindCnt2,c=c.NextInAEL;if(this.IsEvenOddAltFillType(o))for(;c!==o;)c.WindDelta!==0&&(o.WindCnt2=o.WindCnt2===0?1:0),c=c.NextInAEL;else for(;c!==o;)o.WindCnt2+=c.WindDelta,c=c.NextInAEL},e.Clipper.prototype.AddEdgeToSEL=function(o){this.m_SortedEdges===null?(this.m_SortedEdges=o,o.PrevInSEL=null,o.NextInSEL=null):(o.NextInSEL=this.m_SortedEdges,o.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=o,this.m_SortedEdges=o)},e.Clipper.prototype.PopEdgeFromSEL=function(o){if(o.v=this.m_SortedEdges,o.v===null)return!1;var c=o.v;return this.m_SortedEdges=o.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),c.NextInSEL=null,c.PrevInSEL=null,!0},e.Clipper.prototype.CopyAELToSEL=function(){var o=this.m_ActiveEdges;for(this.m_SortedEdges=o;o!==null;)o.PrevInSEL=o.PrevInAEL,o.NextInSEL=o.NextInAEL,o=o.NextInAEL},e.Clipper.prototype.SwapPositionsInSEL=function(o,c){if(!(o.NextInSEL===null&&o.PrevInSEL===null)&&!(c.NextInSEL===null&&c.PrevInSEL===null)){if(o.NextInSEL===c){var f=c.NextInSEL;f!==null&&(f.PrevInSEL=o);var _=o.PrevInSEL;_!==null&&(_.NextInSEL=c),c.PrevInSEL=_,c.NextInSEL=o,o.PrevInSEL=c,o.NextInSEL=f}else if(c.NextInSEL===o){var f=o.NextInSEL;f!==null&&(f.PrevInSEL=c);var _=c.PrevInSEL;_!==null&&(_.NextInSEL=o),o.PrevInSEL=_,o.NextInSEL=c,c.PrevInSEL=o,c.NextInSEL=f}else{var f=o.NextInSEL,_=o.PrevInSEL;o.NextInSEL=c.NextInSEL,o.NextInSEL!==null&&(o.NextInSEL.PrevInSEL=o),o.PrevInSEL=c.PrevInSEL,o.PrevInSEL!==null&&(o.PrevInSEL.NextInSEL=o),c.NextInSEL=f,c.NextInSEL!==null&&(c.NextInSEL.PrevInSEL=c),c.PrevInSEL=_,c.PrevInSEL!==null&&(c.PrevInSEL.NextInSEL=c)}o.PrevInSEL===null?this.m_SortedEdges=o:c.PrevInSEL===null&&(this.m_SortedEdges=c)}},e.Clipper.prototype.AddLocalMaxPoly=function(o,c,f){this.AddOutPt(o,f),c.WindDelta===0&&this.AddOutPt(c,f),o.OutIdx===c.OutIdx?(o.OutIdx=-1,c.OutIdx=-1):o.OutIdx<c.OutIdx?this.AppendPolygon(o,c):this.AppendPolygon(c,o)},e.Clipper.prototype.AddLocalMinPoly=function(o,c,f){var _,M,P;if(e.ClipperBase.IsHorizontal(c)||o.Dx>c.Dx?(_=this.AddOutPt(o,f),c.OutIdx=o.OutIdx,o.Side=e.EdgeSide.esLeft,c.Side=e.EdgeSide.esRight,M=o,M.PrevInAEL===c?P=c.PrevInAEL:P=M.PrevInAEL):(_=this.AddOutPt(c,f),o.OutIdx=c.OutIdx,o.Side=e.EdgeSide.esRight,c.Side=e.EdgeSide.esLeft,M=c,M.PrevInAEL===o?P=o.PrevInAEL:P=M.PrevInAEL),P!==null&&P.OutIdx>=0&&P.Top.Y<f.Y&&M.Top.Y<f.Y){var L=e.Clipper.TopX(P,f.Y),X=e.Clipper.TopX(M,f.Y);if(L===X&&M.WindDelta!==0&&P.WindDelta!==0&&e.ClipperBase.SlopesEqual5(new e.IntPoint2(L,f.Y),P.Top,new e.IntPoint2(X,f.Y),M.Top,this.m_UseFullRange)){var G=this.AddOutPt(P,f);this.AddJoin(_,G,M.Top)}}return _},e.Clipper.prototype.AddOutPt=function(o,c){if(o.OutIdx<0){var f=this.CreateOutRec();f.IsOpen=o.WindDelta===0;var _=new e.OutPt;return f.Pts=_,_.Idx=f.Idx,_.Pt.X=c.X,_.Pt.Y=c.Y,e.use_xyz&&(_.Pt.Z=c.Z),_.Next=_,_.Prev=_,f.IsOpen||this.SetHoleState(o,f),o.OutIdx=f.Idx,_}else{var f=this.m_PolyOuts[o.OutIdx],M=f.Pts,P=o.Side===e.EdgeSide.esLeft;if(P&&e.IntPoint.op_Equality(c,M.Pt))return M;if(!P&&e.IntPoint.op_Equality(c,M.Prev.Pt))return M.Prev;var _=new e.OutPt;return _.Idx=f.Idx,_.Pt.X=c.X,_.Pt.Y=c.Y,e.use_xyz&&(_.Pt.Z=c.Z),_.Next=M,_.Prev=M.Prev,_.Prev.Next=_,M.Prev=_,P&&(f.Pts=_),_}},e.Clipper.prototype.GetLastOutPt=function(o){var c=this.m_PolyOuts[o.OutIdx];return o.Side===e.EdgeSide.esLeft?c.Pts:c.Pts.Prev},e.Clipper.prototype.SwapPoints=function(o,c){var f=new e.IntPoint1(o.Value);o.Value.X=c.Value.X,o.Value.Y=c.Value.Y,e.use_xyz&&(o.Value.Z=c.Value.Z),c.Value.X=f.X,c.Value.Y=f.Y,e.use_xyz&&(c.Value.Z=f.Z)},e.Clipper.prototype.HorzSegmentsOverlap=function(o,c,f,_){var M;return o>c&&(M=o,o=c,c=M),f>_&&(M=f,f=_,_=M),o<_&&f<c},e.Clipper.prototype.SetHoleState=function(o,c){for(var f=o.PrevInAEL,_=null;f!==null;)f.OutIdx>=0&&f.WindDelta!==0&&(_===null?_=f:_.OutIdx===f.OutIdx&&(_=null)),f=f.PrevInAEL;_===null?(c.FirstLeft=null,c.IsHole=!1):(c.FirstLeft=this.m_PolyOuts[_.OutIdx],c.IsHole=!c.FirstLeft.IsHole)},e.Clipper.prototype.GetDx=function(o,c){return o.Y===c.Y?e.ClipperBase.horizontal:(c.X-o.X)/(c.Y-o.Y)},e.Clipper.prototype.FirstIsBottomPt=function(o,c){for(var f=o.Prev;e.IntPoint.op_Equality(f.Pt,o.Pt)&&f!==o;)f=f.Prev;var _=Math.abs(this.GetDx(o.Pt,f.Pt));for(f=o.Next;e.IntPoint.op_Equality(f.Pt,o.Pt)&&f!==o;)f=f.Next;var M=Math.abs(this.GetDx(o.Pt,f.Pt));for(f=c.Prev;e.IntPoint.op_Equality(f.Pt,c.Pt)&&f!==c;)f=f.Prev;var P=Math.abs(this.GetDx(c.Pt,f.Pt));for(f=c.Next;e.IntPoint.op_Equality(f.Pt,c.Pt)&&f!==c;)f=f.Next;var L=Math.abs(this.GetDx(c.Pt,f.Pt));return Math.max(_,M)===Math.max(P,L)&&Math.min(_,M)===Math.min(P,L)?this.Area(o)>0:_>=P&&_>=L||M>=P&&M>=L},e.Clipper.prototype.GetBottomPt=function(o){for(var c=null,f=o.Next;f!==o;)f.Pt.Y>o.Pt.Y?(o=f,c=null):f.Pt.Y===o.Pt.Y&&f.Pt.X<=o.Pt.X&&(f.Pt.X<o.Pt.X?(c=null,o=f):f.Next!==o&&f.Prev!==o&&(c=f)),f=f.Next;if(c!==null)for(;c!==f;)for(this.FirstIsBottomPt(f,c)||(o=c),c=c.Next;e.IntPoint.op_Inequality(c.Pt,o.Pt);)c=c.Next;return o},e.Clipper.prototype.GetLowermostRec=function(o,c){o.BottomPt===null&&(o.BottomPt=this.GetBottomPt(o.Pts)),c.BottomPt===null&&(c.BottomPt=this.GetBottomPt(c.Pts));var f=o.BottomPt,_=c.BottomPt;return f.Pt.Y>_.Pt.Y?o:f.Pt.Y<_.Pt.Y?c:f.Pt.X<_.Pt.X?o:f.Pt.X>_.Pt.X||f.Next===f?c:_.Next===_||this.FirstIsBottomPt(f,_)?o:c},e.Clipper.prototype.OutRec1RightOfOutRec2=function(o,c){do if(o=o.FirstLeft,o===c)return!0;while(o!==null);return!1},e.Clipper.prototype.GetOutRec=function(o){for(var c=this.m_PolyOuts[o];c!==this.m_PolyOuts[c.Idx];)c=this.m_PolyOuts[c.Idx];return c},e.Clipper.prototype.AppendPolygon=function(o,c){var f=this.m_PolyOuts[o.OutIdx],_=this.m_PolyOuts[c.OutIdx],M;this.OutRec1RightOfOutRec2(f,_)?M=_:this.OutRec1RightOfOutRec2(_,f)?M=f:M=this.GetLowermostRec(f,_);var P=f.Pts,L=P.Prev,X=_.Pts,G=X.Prev;o.Side===e.EdgeSide.esLeft?c.Side===e.EdgeSide.esLeft?(this.ReversePolyPtLinks(X),X.Next=P,P.Prev=X,L.Next=G,G.Prev=L,f.Pts=G):(G.Next=P,P.Prev=G,X.Prev=L,L.Next=X,f.Pts=X):c.Side===e.EdgeSide.esRight?(this.ReversePolyPtLinks(X),L.Next=G,G.Prev=L,X.Next=P,P.Prev=X):(L.Next=X,X.Prev=L,P.Prev=G,G.Next=P),f.BottomPt=null,M===_&&(_.FirstLeft!==f&&(f.FirstLeft=_.FirstLeft),f.IsHole=_.IsHole),_.Pts=null,_.BottomPt=null,_.FirstLeft=f;var ft=o.OutIdx,kt=c.OutIdx;o.OutIdx=-1,c.OutIdx=-1;for(var Pt=this.m_ActiveEdges;Pt!==null;){if(Pt.OutIdx===kt){Pt.OutIdx=ft,Pt.Side=o.Side;break}Pt=Pt.NextInAEL}_.Idx=f.Idx},e.Clipper.prototype.ReversePolyPtLinks=function(o){if(o!==null){var c,f;c=o;do f=c.Next,c.Next=c.Prev,c.Prev=f,c=f;while(c!==o)}},e.Clipper.SwapSides=function(o,c){var f=o.Side;o.Side=c.Side,c.Side=f},e.Clipper.SwapPolyIndexes=function(o,c){var f=o.OutIdx;o.OutIdx=c.OutIdx,c.OutIdx=f},e.Clipper.prototype.IntersectEdges=function(o,c,f){var _=o.OutIdx>=0,M=c.OutIdx>=0;if(e.use_xyz&&this.SetZ(f,o,c),e.use_lines&&(o.WindDelta===0||c.WindDelta===0)){if(o.WindDelta===0&&c.WindDelta===0)return;o.PolyTyp===c.PolyTyp&&o.WindDelta!==c.WindDelta&&this.m_ClipType===e.ClipType.ctUnion?o.WindDelta===0?M&&(this.AddOutPt(o,f),_&&(o.OutIdx=-1)):_&&(this.AddOutPt(c,f),M&&(c.OutIdx=-1)):o.PolyTyp!==c.PolyTyp&&(o.WindDelta===0&&Math.abs(c.WindCnt)===1&&(this.m_ClipType!==e.ClipType.ctUnion||c.WindCnt2===0)?(this.AddOutPt(o,f),_&&(o.OutIdx=-1)):c.WindDelta===0&&Math.abs(o.WindCnt)===1&&(this.m_ClipType!==e.ClipType.ctUnion||o.WindCnt2===0)&&(this.AddOutPt(c,f),M&&(c.OutIdx=-1)));return}if(o.PolyTyp===c.PolyTyp)if(this.IsEvenOddFillType(o)){var P=o.WindCnt;o.WindCnt=c.WindCnt,c.WindCnt=P}else o.WindCnt+c.WindDelta===0?o.WindCnt=-o.WindCnt:o.WindCnt+=c.WindDelta,c.WindCnt-o.WindDelta===0?c.WindCnt=-c.WindCnt:c.WindCnt-=o.WindDelta;else this.IsEvenOddFillType(c)?o.WindCnt2=o.WindCnt2===0?1:0:o.WindCnt2+=c.WindDelta,this.IsEvenOddFillType(o)?c.WindCnt2=c.WindCnt2===0?1:0:c.WindCnt2-=o.WindDelta;var L,X,G,ft;o.PolyTyp===e.PolyType.ptSubject?(L=this.m_SubjFillType,G=this.m_ClipFillType):(L=this.m_ClipFillType,G=this.m_SubjFillType),c.PolyTyp===e.PolyType.ptSubject?(X=this.m_SubjFillType,ft=this.m_ClipFillType):(X=this.m_ClipFillType,ft=this.m_SubjFillType);var kt,Pt;switch(L){case e.PolyFillType.pftPositive:kt=o.WindCnt;break;case e.PolyFillType.pftNegative:kt=-o.WindCnt;break;default:kt=Math.abs(o.WindCnt);break}switch(X){case e.PolyFillType.pftPositive:Pt=c.WindCnt;break;case e.PolyFillType.pftNegative:Pt=-c.WindCnt;break;default:Pt=Math.abs(c.WindCnt);break}if(_&&M)kt!==0&&kt!==1||Pt!==0&&Pt!==1||o.PolyTyp!==c.PolyTyp&&this.m_ClipType!==e.ClipType.ctXor?this.AddLocalMaxPoly(o,c,f):(this.AddOutPt(o,f),this.AddOutPt(c,f),e.Clipper.SwapSides(o,c),e.Clipper.SwapPolyIndexes(o,c));else if(_)(Pt===0||Pt===1)&&(this.AddOutPt(o,f),e.Clipper.SwapSides(o,c),e.Clipper.SwapPolyIndexes(o,c));else if(M)(kt===0||kt===1)&&(this.AddOutPt(c,f),e.Clipper.SwapSides(o,c),e.Clipper.SwapPolyIndexes(o,c));else if((kt===0||kt===1)&&(Pt===0||Pt===1)){var Ut,le;switch(G){case e.PolyFillType.pftPositive:Ut=o.WindCnt2;break;case e.PolyFillType.pftNegative:Ut=-o.WindCnt2;break;default:Ut=Math.abs(o.WindCnt2);break}switch(ft){case e.PolyFillType.pftPositive:le=c.WindCnt2;break;case e.PolyFillType.pftNegative:le=-c.WindCnt2;break;default:le=Math.abs(c.WindCnt2);break}if(o.PolyTyp!==c.PolyTyp)this.AddLocalMinPoly(o,c,f);else if(kt===1&&Pt===1)switch(this.m_ClipType){case e.ClipType.ctIntersection:Ut>0&&le>0&&this.AddLocalMinPoly(o,c,f);break;case e.ClipType.ctUnion:Ut<=0&&le<=0&&this.AddLocalMinPoly(o,c,f);break;case e.ClipType.ctDifference:(o.PolyTyp===e.PolyType.ptClip&&Ut>0&&le>0||o.PolyTyp===e.PolyType.ptSubject&&Ut<=0&&le<=0)&&this.AddLocalMinPoly(o,c,f);break;case e.ClipType.ctXor:this.AddLocalMinPoly(o,c,f);break}else e.Clipper.SwapSides(o,c)}},e.Clipper.prototype.DeleteFromSEL=function(o){var c=o.PrevInSEL,f=o.NextInSEL;c===null&&f===null&&o!==this.m_SortedEdges||(c!==null?c.NextInSEL=f:this.m_SortedEdges=f,f!==null&&(f.PrevInSEL=c),o.NextInSEL=null,o.PrevInSEL=null)},e.Clipper.prototype.ProcessHorizontals=function(){for(var o={};this.PopEdgeFromSEL(o);)this.ProcessHorizontal(o.v)},e.Clipper.prototype.GetHorzDirection=function(o,c){o.Bot.X<o.Top.X?(c.Left=o.Bot.X,c.Right=o.Top.X,c.Dir=e.Direction.dLeftToRight):(c.Left=o.Top.X,c.Right=o.Bot.X,c.Dir=e.Direction.dRightToLeft)},e.Clipper.prototype.ProcessHorizontal=function(o){var c={Dir:null,Left:null,Right:null};this.GetHorzDirection(o,c);for(var f=c.Dir,_=c.Left,M=c.Right,P=o.WindDelta===0,L=o,X=null;L.NextInLML!==null&&e.ClipperBase.IsHorizontal(L.NextInLML);)L=L.NextInLML;L.NextInLML===null&&(X=this.GetMaximaPair(L));var G=this.m_Maxima;if(G!==null)if(f===e.Direction.dLeftToRight){for(;G!==null&&G.X<=o.Bot.X;)G=G.Next;G!==null&&G.X>=L.Top.X&&(G=null)}else{for(;G.Next!==null&&G.Next.X<o.Bot.X;)G=G.Next;G.X<=L.Top.X&&(G=null)}for(var ft=null;;){for(var kt=o===L,Pt=this.GetNextInAEL(o,f);Pt!==null;){if(G!==null)if(f===e.Direction.dLeftToRight)for(;G!==null&&G.X<Pt.Curr.X;)o.OutIdx>=0&&!P&&this.AddOutPt(o,new e.IntPoint2(G.X,o.Bot.Y)),G=G.Next;else for(;G!==null&&G.X>Pt.Curr.X;)o.OutIdx>=0&&!P&&this.AddOutPt(o,new e.IntPoint2(G.X,o.Bot.Y)),G=G.Prev;if(f===e.Direction.dLeftToRight&&Pt.Curr.X>M||f===e.Direction.dRightToLeft&&Pt.Curr.X<_||Pt.Curr.X===o.Top.X&&o.NextInLML!==null&&Pt.Dx<o.NextInLML.Dx)break;if(o.OutIdx>=0&&!P){e.use_xyz&&(f===e.Direction.dLeftToRight?this.SetZ(Pt.Curr,o,Pt):this.SetZ(Pt.Curr,Pt,o)),ft=this.AddOutPt(o,Pt.Curr);for(var Ut=this.m_SortedEdges;Ut!==null;){if(Ut.OutIdx>=0&&this.HorzSegmentsOverlap(o.Bot.X,o.Top.X,Ut.Bot.X,Ut.Top.X)){var le=this.GetLastOutPt(Ut);this.AddJoin(le,ft,Ut.Top)}Ut=Ut.NextInSEL}this.AddGhostJoin(ft,o.Bot)}if(Pt===X&&kt){o.OutIdx>=0&&this.AddLocalMaxPoly(o,X,o.Top),this.DeleteFromAEL(o),this.DeleteFromAEL(X);return}if(f===e.Direction.dLeftToRight){var Ae=new e.IntPoint2(Pt.Curr.X,o.Curr.Y);this.IntersectEdges(o,Pt,Ae)}else{var Ae=new e.IntPoint2(Pt.Curr.X,o.Curr.Y);this.IntersectEdges(Pt,o,Ae)}var de=this.GetNextInAEL(Pt,f);this.SwapPositionsInAEL(o,Pt),Pt=de}if(o.NextInLML===null||!e.ClipperBase.IsHorizontal(o.NextInLML))break;o=this.UpdateEdgeIntoAEL(o),o.OutIdx>=0&&this.AddOutPt(o,o.Bot),c={Dir:f,Left:_,Right:M},this.GetHorzDirection(o,c),f=c.Dir,_=c.Left,M=c.Right}if(o.OutIdx>=0&&ft===null){ft=this.GetLastOutPt(o);for(var Ut=this.m_SortedEdges;Ut!==null;){if(Ut.OutIdx>=0&&this.HorzSegmentsOverlap(o.Bot.X,o.Top.X,Ut.Bot.X,Ut.Top.X)){var le=this.GetLastOutPt(Ut);this.AddJoin(le,ft,Ut.Top)}Ut=Ut.NextInSEL}this.AddGhostJoin(ft,o.Top)}if(o.NextInLML!==null)if(o.OutIdx>=0){if(ft=this.AddOutPt(o,o.Top),o=this.UpdateEdgeIntoAEL(o),o.WindDelta===0)return;var Ie=o.PrevInAEL,de=o.NextInAEL;if(Ie!==null&&Ie.Curr.X===o.Bot.X&&Ie.Curr.Y===o.Bot.Y&&Ie.WindDelta===0&&Ie.OutIdx>=0&&Ie.Curr.Y>Ie.Top.Y&&e.ClipperBase.SlopesEqual3(o,Ie,this.m_UseFullRange)){var le=this.AddOutPt(Ie,o.Bot);this.AddJoin(ft,le,o.Top)}else if(de!==null&&de.Curr.X===o.Bot.X&&de.Curr.Y===o.Bot.Y&&de.WindDelta!==0&&de.OutIdx>=0&&de.Curr.Y>de.Top.Y&&e.ClipperBase.SlopesEqual3(o,de,this.m_UseFullRange)){var le=this.AddOutPt(de,o.Bot);this.AddJoin(ft,le,o.Top)}}else o=this.UpdateEdgeIntoAEL(o);else o.OutIdx>=0&&this.AddOutPt(o,o.Top),this.DeleteFromAEL(o)},e.Clipper.prototype.GetNextInAEL=function(o,c){return c===e.Direction.dLeftToRight?o.NextInAEL:o.PrevInAEL},e.Clipper.prototype.IsMinima=function(o){return o!==null&&o.Prev.NextInLML!==o&&o.Next.NextInLML!==o},e.Clipper.prototype.IsMaxima=function(o,c){return o!==null&&o.Top.Y===c&&o.NextInLML===null},e.Clipper.prototype.IsIntermediate=function(o,c){return o.Top.Y===c&&o.NextInLML!==null},e.Clipper.prototype.GetMaximaPair=function(o){return e.IntPoint.op_Equality(o.Next.Top,o.Top)&&o.Next.NextInLML===null?o.Next:e.IntPoint.op_Equality(o.Prev.Top,o.Top)&&o.Prev.NextInLML===null?o.Prev:null},e.Clipper.prototype.GetMaximaPairEx=function(o){var c=this.GetMaximaPair(o);return c===null||c.OutIdx===e.ClipperBase.Skip||c.NextInAEL===c.PrevInAEL&&!e.ClipperBase.IsHorizontal(c)?null:c},e.Clipper.prototype.ProcessIntersections=function(o){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(o),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,e.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},e.Clipper.prototype.BuildIntersectList=function(o){if(this.m_ActiveEdges!==null){var c=this.m_ActiveEdges;for(this.m_SortedEdges=c;c!==null;)c.PrevInSEL=c.PrevInAEL,c.NextInSEL=c.NextInAEL,c.Curr.X=e.Clipper.TopX(c,o),c=c.NextInAEL;for(var f=!0;f&&this.m_SortedEdges!==null;){for(f=!1,c=this.m_SortedEdges;c.NextInSEL!==null;){var _=c.NextInSEL,M=new e.IntPoint0;if(c.Curr.X>_.Curr.X){this.IntersectPoint(c,_,M),M.Y<o&&(M=new e.IntPoint2(e.Clipper.TopX(c,o),o));var P=new e.IntersectNode;P.Edge1=c,P.Edge2=_,P.Pt.X=M.X,P.Pt.Y=M.Y,e.use_xyz&&(P.Pt.Z=M.Z),this.m_IntersectList.push(P),this.SwapPositionsInSEL(c,_),f=!0}else c=_}if(c.PrevInSEL!==null)c.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},e.Clipper.prototype.EdgesAdjacent=function(o){return o.Edge1.NextInSEL===o.Edge2||o.Edge1.PrevInSEL===o.Edge2},e.Clipper.IntersectNodeSort=function(o,c){return c.Pt.Y-o.Pt.Y},e.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var o=this.m_IntersectList.length,c=0;c<o;c++){if(!this.EdgesAdjacent(this.m_IntersectList[c])){for(var f=c+1;f<o&&!this.EdgesAdjacent(this.m_IntersectList[f]);)f++;if(f===o)return!1;var _=this.m_IntersectList[c];this.m_IntersectList[c]=this.m_IntersectList[f],this.m_IntersectList[f]=_}this.SwapPositionsInSEL(this.m_IntersectList[c].Edge1,this.m_IntersectList[c].Edge2)}return!0},e.Clipper.prototype.ProcessIntersectList=function(){for(var o=0,c=this.m_IntersectList.length;o<c;o++){var f=this.m_IntersectList[o];this.IntersectEdges(f.Edge1,f.Edge2,f.Pt),this.SwapPositionsInAEL(f.Edge1,f.Edge2)}this.m_IntersectList.length=0};var we=function(o){return o<0?Math.ceil(o-.5):Math.round(o)},ke=function(o){return o<0?Math.ceil(o-.5):Math.floor(o+.5)},pe=function(o){return o<0?-Math.round(Math.abs(o)):Math.round(o)},Fe=function(o){return o<0?(o-=.5,o<-2147483648?Math.ceil(o):o|0):(o+=.5,o>2147483647?Math.floor(o):o|0)};s.msie?e.Clipper.Round=we:s.chromium?e.Clipper.Round=pe:s.safari?e.Clipper.Round=Fe:e.Clipper.Round=ke,e.Clipper.TopX=function(o,c){return c===o.Top.Y?o.Top.X:o.Bot.X+e.Clipper.Round(o.Dx*(c-o.Bot.Y))},e.Clipper.prototype.IntersectPoint=function(o,c,f){f.X=0,f.Y=0;var _,M;if(o.Dx===c.Dx){f.Y=o.Curr.Y,f.X=e.Clipper.TopX(o,f.Y);return}if(o.Delta.X===0)f.X=o.Bot.X,e.ClipperBase.IsHorizontal(c)?f.Y=c.Bot.Y:(M=c.Bot.Y-c.Bot.X/c.Dx,f.Y=e.Clipper.Round(f.X/c.Dx+M));else if(c.Delta.X===0)f.X=c.Bot.X,e.ClipperBase.IsHorizontal(o)?f.Y=o.Bot.Y:(_=o.Bot.Y-o.Bot.X/o.Dx,f.Y=e.Clipper.Round(f.X/o.Dx+_));else{_=o.Bot.X-o.Bot.Y*o.Dx,M=c.Bot.X-c.Bot.Y*c.Dx;var P=(M-_)/(o.Dx-c.Dx);f.Y=e.Clipper.Round(P),Math.abs(o.Dx)<Math.abs(c.Dx)?f.X=e.Clipper.Round(o.Dx*P+_):f.X=e.Clipper.Round(c.Dx*P+M)}if(f.Y<o.Top.Y||f.Y<c.Top.Y){if(o.Top.Y>c.Top.Y)return f.Y=o.Top.Y,f.X=e.Clipper.TopX(c,o.Top.Y),f.X<o.Top.X;f.Y=c.Top.Y,Math.abs(o.Dx)<Math.abs(c.Dx)?f.X=e.Clipper.TopX(o,f.Y):f.X=e.Clipper.TopX(c,f.Y)}f.Y>o.Curr.Y&&(f.Y=o.Curr.Y,Math.abs(o.Dx)>Math.abs(c.Dx)?f.X=e.Clipper.TopX(c,f.Y):f.X=e.Clipper.TopX(o,f.Y))},e.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(o){for(var c=this.m_ActiveEdges;c!==null;){var f=this.IsMaxima(c,o);if(f){var _=this.GetMaximaPairEx(c);f=_===null||!e.ClipperBase.IsHorizontal(_)}if(f){this.StrictlySimple&&this.InsertMaxima(c.Top.X);var M=c.PrevInAEL;this.DoMaxima(c),M===null?c=this.m_ActiveEdges:c=M.NextInAEL}else{if(this.IsIntermediate(c,o)&&e.ClipperBase.IsHorizontal(c.NextInLML)?(c=this.UpdateEdgeIntoAEL(c),c.OutIdx>=0&&this.AddOutPt(c,c.Bot),this.AddEdgeToSEL(c)):(c.Curr.X=e.Clipper.TopX(c,o),c.Curr.Y=o),e.use_xyz&&(c.Top.Y===o?c.Curr.Z=c.Top.Z:c.Bot.Y===o?c.Curr.Z=c.Bot.Z:c.Curr.Z=0),this.StrictlySimple){var M=c.PrevInAEL;if(c.OutIdx>=0&&c.WindDelta!==0&&M!==null&&M.OutIdx>=0&&M.Curr.X===c.Curr.X&&M.WindDelta!==0){var P=new e.IntPoint1(c.Curr);e.use_xyz&&this.SetZ(P,M,c);var L=this.AddOutPt(M,P),X=this.AddOutPt(c,P);this.AddJoin(L,X,P)}}c=c.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,c=this.m_ActiveEdges;c!==null;){if(this.IsIntermediate(c,o)){var L=null;c.OutIdx>=0&&(L=this.AddOutPt(c,c.Top)),c=this.UpdateEdgeIntoAEL(c);var M=c.PrevInAEL,G=c.NextInAEL;if(M!==null&&M.Curr.X===c.Bot.X&&M.Curr.Y===c.Bot.Y&&L!==null&&M.OutIdx>=0&&M.Curr.Y===M.Top.Y&&e.ClipperBase.SlopesEqual5(c.Curr,c.Top,M.Curr,M.Top,this.m_UseFullRange)&&c.WindDelta!==0&&M.WindDelta!==0){var X=this.AddOutPt(ePrev2,c.Bot);this.AddJoin(L,X,c.Top)}else if(G!==null&&G.Curr.X===c.Bot.X&&G.Curr.Y===c.Bot.Y&&L!==null&&G.OutIdx>=0&&G.Curr.Y===G.Top.Y&&e.ClipperBase.SlopesEqual5(c.Curr,c.Top,G.Curr,G.Top,this.m_UseFullRange)&&c.WindDelta!==0&&G.WindDelta!==0){var X=this.AddOutPt(G,c.Bot);this.AddJoin(L,X,c.Top)}}c=c.NextInAEL}},e.Clipper.prototype.DoMaxima=function(o){var c=this.GetMaximaPairEx(o);if(c===null){o.OutIdx>=0&&this.AddOutPt(o,o.Top),this.DeleteFromAEL(o);return}for(var f=o.NextInAEL;f!==null&&f!==c;)this.IntersectEdges(o,f,o.Top),this.SwapPositionsInAEL(o,f),f=o.NextInAEL;o.OutIdx===-1&&c.OutIdx===-1?(this.DeleteFromAEL(o),this.DeleteFromAEL(c)):o.OutIdx>=0&&c.OutIdx>=0?(o.OutIdx>=0&&this.AddLocalMaxPoly(o,c,o.Top),this.DeleteFromAEL(o),this.DeleteFromAEL(c)):e.use_lines&&o.WindDelta===0?(o.OutIdx>=0&&(this.AddOutPt(o,o.Top),o.OutIdx=e.ClipperBase.Unassigned),this.DeleteFromAEL(o),c.OutIdx>=0&&(this.AddOutPt(c,o.Top),c.OutIdx=e.ClipperBase.Unassigned),this.DeleteFromAEL(c)):e.Error("DoMaxima error")},e.Clipper.ReversePaths=function(o){for(var c=0,f=o.length;c<f;c++)o[c].reverse()},e.Clipper.Orientation=function(o){return e.Clipper.Area(o)>=0},e.Clipper.prototype.PointCount=function(o){if(o===null)return 0;var c=0,f=o;do c++,f=f.Next;while(f!==o);return c},e.Clipper.prototype.BuildResult=function(o){e.Clear(o);for(var c=0,f=this.m_PolyOuts.length;c<f;c++){var _=this.m_PolyOuts[c];if(_.Pts!==null){var M=_.Pts.Prev,P=this.PointCount(M);if(!(P<2)){for(var L=new Array(P),X=0;X<P;X++)L[X]=M.Pt,M=M.Prev;o.push(L)}}}},e.Clipper.prototype.BuildResult2=function(o){o.Clear();for(var c=0,f=this.m_PolyOuts.length;c<f;c++){var _=this.m_PolyOuts[c],M=this.PointCount(_.Pts);if(!(_.IsOpen&&M<2||!_.IsOpen&&M<3)){this.FixHoleLinkage(_);var P=new e.PolyNode;o.m_AllPolys.push(P),_.PolyNode=P,P.m_polygon.length=M;for(var L=_.Pts.Prev,X=0;X<M;X++)P.m_polygon[X]=L.Pt,L=L.Prev}}for(var c=0,f=this.m_PolyOuts.length;c<f;c++){var _=this.m_PolyOuts[c];_.PolyNode!==null&&(_.IsOpen?(_.PolyNode.IsOpen=!0,o.AddChild(_.PolyNode)):_.FirstLeft!==null&&_.FirstLeft.PolyNode!==null?_.FirstLeft.PolyNode.AddChild(_.PolyNode):o.AddChild(_.PolyNode))}},e.Clipper.prototype.FixupOutPolyline=function(o){for(var c=o.Pts,f=c.Prev;c!==f;)if(c=c.Next,e.IntPoint.op_Equality(c.Pt,c.Prev.Pt)){c===f&&(f=c.Prev);var _=c.Prev;_.Next=c.Next,c.Next.Prev=_,c=_}c===c.Prev&&(o.Pts=null)},e.Clipper.prototype.FixupOutPolygon=function(o){var c=null;o.BottomPt=null;for(var f=o.Pts,_=this.PreserveCollinear||this.StrictlySimple;;){if(f.Prev===f||f.Prev===f.Next){o.Pts=null;return}if(e.IntPoint.op_Equality(f.Pt,f.Next.Pt)||e.IntPoint.op_Equality(f.Pt,f.Prev.Pt)||e.ClipperBase.SlopesEqual4(f.Prev.Pt,f.Pt,f.Next.Pt,this.m_UseFullRange)&&(!_||!this.Pt2IsBetweenPt1AndPt3(f.Prev.Pt,f.Pt,f.Next.Pt)))c=null,f.Prev.Next=f.Next,f.Next.Prev=f.Prev,f=f.Prev;else{if(f===c)break;c===null&&(c=f),f=f.Next}}o.Pts=f},e.Clipper.prototype.DupOutPt=function(o,c){var f=new e.OutPt;return f.Pt.X=o.Pt.X,f.Pt.Y=o.Pt.Y,e.use_xyz&&(f.Pt.Z=o.Pt.Z),f.Idx=o.Idx,c?(f.Next=o.Next,f.Prev=o,o.Next.Prev=f,o.Next=f):(f.Prev=o.Prev,f.Next=o,o.Prev.Next=f,o.Prev=f),f},e.Clipper.prototype.GetOverlap=function(o,c,f,_,M){return o<c?f<_?(M.Left=Math.max(o,f),M.Right=Math.min(c,_)):(M.Left=Math.max(o,_),M.Right=Math.min(c,f)):f<_?(M.Left=Math.max(c,f),M.Right=Math.min(o,_)):(M.Left=Math.max(c,_),M.Right=Math.min(o,f)),M.Left<M.Right},e.Clipper.prototype.JoinHorz=function(o,c,f,_,M,P){var L=o.Pt.X>c.Pt.X?e.Direction.dRightToLeft:e.Direction.dLeftToRight,X=f.Pt.X>_.Pt.X?e.Direction.dRightToLeft:e.Direction.dLeftToRight;if(L===X)return!1;if(L===e.Direction.dLeftToRight){for(;o.Next.Pt.X<=M.X&&o.Next.Pt.X>=o.Pt.X&&o.Next.Pt.Y===M.Y;)o=o.Next;P&&o.Pt.X!==M.X&&(o=o.Next),c=this.DupOutPt(o,!P),e.IntPoint.op_Inequality(c.Pt,M)&&(o=c,o.Pt.X=M.X,o.Pt.Y=M.Y,e.use_xyz&&(o.Pt.Z=M.Z),c=this.DupOutPt(o,!P))}else{for(;o.Next.Pt.X>=M.X&&o.Next.Pt.X<=o.Pt.X&&o.Next.Pt.Y===M.Y;)o=o.Next;!P&&o.Pt.X!==M.X&&(o=o.Next),c=this.DupOutPt(o,P),e.IntPoint.op_Inequality(c.Pt,M)&&(o=c,o.Pt.X=M.X,o.Pt.Y=M.Y,e.use_xyz&&(o.Pt.Z=M.Z),c=this.DupOutPt(o,P))}if(X===e.Direction.dLeftToRight){for(;f.Next.Pt.X<=M.X&&f.Next.Pt.X>=f.Pt.X&&f.Next.Pt.Y===M.Y;)f=f.Next;P&&f.Pt.X!==M.X&&(f=f.Next),_=this.DupOutPt(f,!P),e.IntPoint.op_Inequality(_.Pt,M)&&(f=_,f.Pt.X=M.X,f.Pt.Y=M.Y,e.use_xyz&&(f.Pt.Z=M.Z),_=this.DupOutPt(f,!P))}else{for(;f.Next.Pt.X>=M.X&&f.Next.Pt.X<=f.Pt.X&&f.Next.Pt.Y===M.Y;)f=f.Next;!P&&f.Pt.X!==M.X&&(f=f.Next),_=this.DupOutPt(f,P),e.IntPoint.op_Inequality(_.Pt,M)&&(f=_,f.Pt.X=M.X,f.Pt.Y=M.Y,e.use_xyz&&(f.Pt.Z=M.Z),_=this.DupOutPt(f,P))}return L===e.Direction.dLeftToRight===P?(o.Prev=f,f.Next=o,c.Next=_,_.Prev=c):(o.Next=f,f.Prev=o,c.Prev=_,_.Next=c),!0},e.Clipper.prototype.JoinPoints=function(o,c,f){var _=o.OutPt1,M=new e.OutPt,P=o.OutPt2,L=new e.OutPt,X=o.OutPt1.Pt.Y===o.OffPt.Y;if(X&&e.IntPoint.op_Equality(o.OffPt,o.OutPt1.Pt)&&e.IntPoint.op_Equality(o.OffPt,o.OutPt2.Pt)){if(c!==f)return!1;for(M=o.OutPt1.Next;M!==_&&e.IntPoint.op_Equality(M.Pt,o.OffPt);)M=M.Next;var G=M.Pt.Y>o.OffPt.Y;for(L=o.OutPt2.Next;L!==P&&e.IntPoint.op_Equality(L.Pt,o.OffPt);)L=L.Next;var ft=L.Pt.Y>o.OffPt.Y;return G===ft?!1:G?(M=this.DupOutPt(_,!1),L=this.DupOutPt(P,!0),_.Prev=P,P.Next=_,M.Next=L,L.Prev=M,o.OutPt1=_,o.OutPt2=M,!0):(M=this.DupOutPt(_,!0),L=this.DupOutPt(P,!1),_.Next=P,P.Prev=_,M.Prev=L,L.Next=M,o.OutPt1=_,o.OutPt2=M,!0)}else if(X){for(M=_;_.Prev.Pt.Y===_.Pt.Y&&_.Prev!==M&&_.Prev!==P;)_=_.Prev;for(;M.Next.Pt.Y===M.Pt.Y&&M.Next!==_&&M.Next!==P;)M=M.Next;if(M.Next===_||M.Next===P)return!1;for(L=P;P.Prev.Pt.Y===P.Pt.Y&&P.Prev!==L&&P.Prev!==M;)P=P.Prev;for(;L.Next.Pt.Y===L.Pt.Y&&L.Next!==P&&L.Next!==_;)L=L.Next;if(L.Next===P||L.Next===_)return!1;var kt={Left:null,Right:null};if(!this.GetOverlap(_.Pt.X,M.Pt.X,P.Pt.X,L.Pt.X,kt))return!1;var Pt=kt.Left,Ut=kt.Right,le=new e.IntPoint0,Ae;return _.Pt.X>=Pt&&_.Pt.X<=Ut?(le.X=_.Pt.X,le.Y=_.Pt.Y,e.use_xyz&&(le.Z=_.Pt.Z),Ae=_.Pt.X>M.Pt.X):P.Pt.X>=Pt&&P.Pt.X<=Ut?(le.X=P.Pt.X,le.Y=P.Pt.Y,e.use_xyz&&(le.Z=P.Pt.Z),Ae=P.Pt.X>L.Pt.X):M.Pt.X>=Pt&&M.Pt.X<=Ut?(le.X=M.Pt.X,le.Y=M.Pt.Y,e.use_xyz&&(le.Z=M.Pt.Z),Ae=M.Pt.X>_.Pt.X):(le.X=L.Pt.X,le.Y=L.Pt.Y,e.use_xyz&&(le.Z=L.Pt.Z),Ae=L.Pt.X>P.Pt.X),o.OutPt1=_,o.OutPt2=P,this.JoinHorz(_,M,P,L,le,Ae)}else{for(M=_.Next;e.IntPoint.op_Equality(M.Pt,_.Pt)&&M!==_;)M=M.Next;var de=M.Pt.Y>_.Pt.Y||!e.ClipperBase.SlopesEqual4(_.Pt,M.Pt,o.OffPt,this.m_UseFullRange);if(de){for(M=_.Prev;e.IntPoint.op_Equality(M.Pt,_.Pt)&&M!==_;)M=M.Prev;if(M.Pt.Y>_.Pt.Y||!e.ClipperBase.SlopesEqual4(_.Pt,M.Pt,o.OffPt,this.m_UseFullRange))return!1}for(L=P.Next;e.IntPoint.op_Equality(L.Pt,P.Pt)&&L!==P;)L=L.Next;var Ie=L.Pt.Y>P.Pt.Y||!e.ClipperBase.SlopesEqual4(P.Pt,L.Pt,o.OffPt,this.m_UseFullRange);if(Ie){for(L=P.Prev;e.IntPoint.op_Equality(L.Pt,P.Pt)&&L!==P;)L=L.Prev;if(L.Pt.Y>P.Pt.Y||!e.ClipperBase.SlopesEqual4(P.Pt,L.Pt,o.OffPt,this.m_UseFullRange))return!1}return M===_||L===P||M===L||c===f&&de===Ie?!1:de?(M=this.DupOutPt(_,!1),L=this.DupOutPt(P,!0),_.Prev=P,P.Next=_,M.Next=L,L.Prev=M,o.OutPt1=_,o.OutPt2=M,!0):(M=this.DupOutPt(_,!0),L=this.DupOutPt(P,!1),_.Next=P,P.Prev=_,M.Prev=L,L.Next=M,o.OutPt1=_,o.OutPt2=M,!0)}},e.Clipper.GetBounds=function(o){for(var c=0,f=o.length;c<f&&o[c].length===0;)c++;if(c===f)return new e.IntRect(0,0,0,0);var _=new e.IntRect;for(_.left=o[c][0].X,_.right=_.left,_.top=o[c][0].Y,_.bottom=_.top;c<f;c++)for(var M=0,P=o[c].length;M<P;M++)o[c][M].X<_.left?_.left=o[c][M].X:o[c][M].X>_.right&&(_.right=o[c][M].X),o[c][M].Y<_.top?_.top=o[c][M].Y:o[c][M].Y>_.bottom&&(_.bottom=o[c][M].Y);return _},e.Clipper.prototype.GetBounds2=function(o){var c=o,f=new e.IntRect;for(f.left=o.Pt.X,f.right=o.Pt.X,f.top=o.Pt.Y,f.bottom=o.Pt.Y,o=o.Next;o!==c;)o.Pt.X<f.left&&(f.left=o.Pt.X),o.Pt.X>f.right&&(f.right=o.Pt.X),o.Pt.Y<f.top&&(f.top=o.Pt.Y),o.Pt.Y>f.bottom&&(f.bottom=o.Pt.Y),o=o.Next;return f},e.Clipper.PointInPolygon=function(o,c){var f=0,_=c.length;if(_<3)return 0;for(var M=c[0],P=1;P<=_;++P){var L=P===_?c[0]:c[P];if(L.Y===o.Y&&(L.X===o.X||M.Y===o.Y&&L.X>o.X==M.X<o.X))return-1;if(M.Y<o.Y!=L.Y<o.Y){if(M.X>=o.X)if(L.X>o.X)f=1-f;else{var X=(M.X-o.X)*(L.Y-o.Y)-(L.X-o.X)*(M.Y-o.Y);if(X===0)return-1;X>0==L.Y>M.Y&&(f=1-f)}else if(L.X>o.X){var X=(M.X-o.X)*(L.Y-o.Y)-(L.X-o.X)*(M.Y-o.Y);if(X===0)return-1;X>0==L.Y>M.Y&&(f=1-f)}}M=L}return f},e.Clipper.prototype.PointInPolygon=function(o,c){var f=0,_=c,M=o.X,P=o.Y,L=c.Pt.X,X=c.Pt.Y;do{c=c.Next;var G=c.Pt.X,ft=c.Pt.Y;if(ft===P&&(G===M||X===P&&G>M==L<M))return-1;if(X<P!=ft<P){if(L>=M)if(G>M)f=1-f;else{var kt=(L-M)*(ft-P)-(G-M)*(X-P);if(kt===0)return-1;kt>0==ft>X&&(f=1-f)}else if(G>M){var kt=(L-M)*(ft-P)-(G-M)*(X-P);if(kt===0)return-1;kt>0==ft>X&&(f=1-f)}}L=G,X=ft}while(_!==c);return f},e.Clipper.prototype.Poly2ContainsPoly1=function(o,c){var f=o;do{var _=this.PointInPolygon(f.Pt,c);if(_>=0)return _>0;f=f.Next}while(f!==o);return!0},e.Clipper.prototype.FixupFirstLefts1=function(o,c){for(var f,_,M=0,P=this.m_PolyOuts.length;M<P;M++)f=this.m_PolyOuts[M],_=e.Clipper.ParseFirstLeft(f.FirstLeft),f.Pts!==null&&_===o&&this.Poly2ContainsPoly1(f.Pts,c.Pts)&&(f.FirstLeft=c)},e.Clipper.prototype.FixupFirstLefts2=function(o,c){for(var f=c.FirstLeft,_,M,P=0,L=this.m_PolyOuts.length;P<L;P++)_=this.m_PolyOuts[P],!(_.Pts===null||_===c||_===o)&&(M=e.Clipper.ParseFirstLeft(_.FirstLeft),!(M!==f&&M!==o&&M!==c)&&(this.Poly2ContainsPoly1(_.Pts,o.Pts)?_.FirstLeft=o:this.Poly2ContainsPoly1(_.Pts,c.Pts)?_.FirstLeft=c:(_.FirstLeft===o||_.FirstLeft===c)&&(_.FirstLeft=f)))},e.Clipper.prototype.FixupFirstLefts3=function(o,c){for(var f,_,M=0,P=this.m_PolyOuts.length;M<P;M++)f=this.m_PolyOuts[M],_=e.Clipper.ParseFirstLeft(f.FirstLeft),f.Pts!==null&&_===o&&(f.FirstLeft=c)},e.Clipper.ParseFirstLeft=function(o){for(;o!==null&&o.Pts===null;)o=o.FirstLeft;return o},e.Clipper.prototype.JoinCommonEdges=function(){for(var o=0,c=this.m_Joins.length;o<c;o++){var f=this.m_Joins[o],_=this.GetOutRec(f.OutPt1.Idx),M=this.GetOutRec(f.OutPt2.Idx);if(!(_.Pts===null||M.Pts===null)&&!(_.IsOpen||M.IsOpen)){var P;_===M?P=_:this.OutRec1RightOfOutRec2(_,M)?P=M:this.OutRec1RightOfOutRec2(M,_)?P=_:P=this.GetLowermostRec(_,M),this.JoinPoints(f,_,M)&&(_===M?(_.Pts=f.OutPt1,_.BottomPt=null,M=this.CreateOutRec(),M.Pts=f.OutPt2,this.UpdateOutPtIdxs(M),this.Poly2ContainsPoly1(M.Pts,_.Pts)?(M.IsHole=!_.IsHole,M.FirstLeft=_,this.m_UsingPolyTree&&this.FixupFirstLefts2(M,_),(M.IsHole^this.ReverseSolution)==this.Area$1(M)>0&&this.ReversePolyPtLinks(M.Pts)):this.Poly2ContainsPoly1(_.Pts,M.Pts)?(M.IsHole=_.IsHole,_.IsHole=!M.IsHole,M.FirstLeft=_.FirstLeft,_.FirstLeft=M,this.m_UsingPolyTree&&this.FixupFirstLefts2(_,M),(_.IsHole^this.ReverseSolution)==this.Area$1(_)>0&&this.ReversePolyPtLinks(_.Pts)):(M.IsHole=_.IsHole,M.FirstLeft=_.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(_,M))):(M.Pts=null,M.BottomPt=null,M.Idx=_.Idx,_.IsHole=P.IsHole,P===M&&(_.FirstLeft=M.FirstLeft),M.FirstLeft=_,this.m_UsingPolyTree&&this.FixupFirstLefts3(M,_)))}}},e.Clipper.prototype.UpdateOutPtIdxs=function(o){var c=o.Pts;do c.Idx=o.Idx,c=c.Prev;while(c!==o.Pts)},e.Clipper.prototype.DoSimplePolygons=function(){for(var o=0;o<this.m_PolyOuts.length;){var c=this.m_PolyOuts[o++],f=c.Pts;if(!(f===null||c.IsOpen))do{for(var _=f.Next;_!==c.Pts;){if(e.IntPoint.op_Equality(f.Pt,_.Pt)&&_.Next!==f&&_.Prev!==f){var M=f.Prev,P=_.Prev;f.Prev=P,P.Next=f,_.Prev=M,M.Next=_,c.Pts=f;var L=this.CreateOutRec();L.Pts=_,this.UpdateOutPtIdxs(L),this.Poly2ContainsPoly1(L.Pts,c.Pts)?(L.IsHole=!c.IsHole,L.FirstLeft=c,this.m_UsingPolyTree&&this.FixupFirstLefts2(L,c)):this.Poly2ContainsPoly1(c.Pts,L.Pts)?(L.IsHole=c.IsHole,c.IsHole=!L.IsHole,L.FirstLeft=c.FirstLeft,c.FirstLeft=L,this.m_UsingPolyTree&&this.FixupFirstLefts2(c,L)):(L.IsHole=c.IsHole,L.FirstLeft=c.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(c,L)),_=f}_=_.Next}f=f.Next}while(f!==c.Pts)}},e.Clipper.Area=function(o){if(!Array.isArray(o))return 0;var c=o.length;if(c<3)return 0;for(var f=0,_=0,M=c-1;_<c;++_)f+=(o[M].X+o[_].X)*(o[M].Y-o[_].Y),M=_;return-f*.5},e.Clipper.prototype.Area=function(o){var c=o;if(o===null)return 0;var f=0;do f=f+(o.Prev.Pt.X+o.Pt.X)*(o.Prev.Pt.Y-o.Pt.Y),o=o.Next;while(o!==c);return f*.5},e.Clipper.prototype.Area$1=function(o){return this.Area(o.Pts)},e.Clipper.SimplifyPolygon=function(o,c){var f=new Array,_=new e.Clipper(0);return _.StrictlySimple=!0,_.AddPath(o,e.PolyType.ptSubject,!0),_.Execute(e.ClipType.ctUnion,f,c,c),f},e.Clipper.SimplifyPolygons=function(o,c){typeof c>"u"&&(c=e.PolyFillType.pftEvenOdd);var f=new Array,_=new e.Clipper(0);return _.StrictlySimple=!0,_.AddPaths(o,e.PolyType.ptSubject,!0),_.Execute(e.ClipType.ctUnion,f,c,c),f},e.Clipper.DistanceSqrd=function(o,c){var f=o.X-c.X,_=o.Y-c.Y;return f*f+_*_},e.Clipper.DistanceFromLineSqrd=function(o,c,f){var _=c.Y-f.Y,M=f.X-c.X,P=_*c.X+M*c.Y;return P=_*o.X+M*o.Y-P,P*P/(_*_+M*M)},e.Clipper.SlopesNearCollinear=function(o,c,f,_){return Math.abs(o.X-c.X)>Math.abs(o.Y-c.Y)?o.X>c.X==o.X<f.X?e.Clipper.DistanceFromLineSqrd(o,c,f)<_:c.X>o.X==c.X<f.X?e.Clipper.DistanceFromLineSqrd(c,o,f)<_:e.Clipper.DistanceFromLineSqrd(f,o,c)<_:o.Y>c.Y==o.Y<f.Y?e.Clipper.DistanceFromLineSqrd(o,c,f)<_:c.Y>o.Y==c.Y<f.Y?e.Clipper.DistanceFromLineSqrd(c,o,f)<_:e.Clipper.DistanceFromLineSqrd(f,o,c)<_},e.Clipper.PointsAreClose=function(o,c,f){var _=o.X-c.X,M=o.Y-c.Y;return _*_+M*M<=f},e.Clipper.ExcludeOp=function(o){var c=o.Prev;return c.Next=o.Next,o.Next.Prev=c,c.Idx=0,c},e.Clipper.CleanPolygon=function(o,c){typeof c>"u"&&(c=1.415);var f=o.length;if(f===0)return new Array;for(var _=new Array(f),M=0;M<f;++M)_[M]=new e.OutPt;for(var M=0;M<f;++M)_[M].Pt=o[M],_[M].Next=_[(M+1)%f],_[M].Next.Prev=_[M],_[M].Idx=0;for(var P=c*c,L=_[0];L.Idx===0&&L.Next!==L.Prev;)e.Clipper.PointsAreClose(L.Pt,L.Prev.Pt,P)?(L=e.Clipper.ExcludeOp(L),f--):e.Clipper.PointsAreClose(L.Prev.Pt,L.Next.Pt,P)?(e.Clipper.ExcludeOp(L.Next),L=e.Clipper.ExcludeOp(L),f-=2):e.Clipper.SlopesNearCollinear(L.Prev.Pt,L.Pt,L.Next.Pt,P)?(L=e.Clipper.ExcludeOp(L),f--):(L.Idx=1,L=L.Next);f<3&&(f=0);for(var X=new Array(f),M=0;M<f;++M)X[M]=new e.IntPoint1(L.Pt),L=L.Next;return _=null,X},e.Clipper.CleanPolygons=function(o,c){for(var f=new Array(o.length),_=0,M=o.length;_<M;_++)f[_]=e.Clipper.CleanPolygon(o[_],c);return f},e.Clipper.Minkowski=function(o,c,f,_){var M=_?1:0,P=o.length,L=c.length,X=new Array;if(f)for(var G=0;G<L;G++){for(var ft=new Array(P),kt=0,Pt=o.length,Ut=o[kt];kt<Pt;kt++,Ut=o[kt])ft[kt]=new e.IntPoint2(c[G].X+Ut.X,c[G].Y+Ut.Y);X.push(ft)}else for(var G=0;G<L;G++){for(var ft=new Array(P),kt=0,Pt=o.length,Ut=o[kt];kt<Pt;kt++,Ut=o[kt])ft[kt]=new e.IntPoint2(c[G].X-Ut.X,c[G].Y-Ut.Y);X.push(ft)}for(var le=new Array,G=0;G<L-1+M;G++)for(var kt=0;kt<P;kt++){var Ae=new Array;Ae.push(X[G%L][kt%P]),Ae.push(X[(G+1)%L][kt%P]),Ae.push(X[(G+1)%L][(kt+1)%P]),Ae.push(X[G%L][(kt+1)%P]),e.Clipper.Orientation(Ae)||Ae.reverse(),le.push(Ae)}return le},e.Clipper.MinkowskiSum=function(o,c,f){if(c[0]instanceof Array){for(var M=c,L=new e.Paths,P=new e.Clipper,X=0;X<M.length;++X){var G=e.Clipper.Minkowski(o,M[X],!0,f);if(P.AddPaths(G,e.PolyType.ptSubject,!0),f){var _=e.Clipper.TranslatePath(M[X],o[0]);P.AddPath(_,e.PolyType.ptClip,!0)}}return P.Execute(e.ClipType.ctUnion,L,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),L}else{var _=c,M=e.Clipper.Minkowski(o,_,!0,f),P=new e.Clipper;return P.AddPaths(M,e.PolyType.ptSubject,!0),P.Execute(e.ClipType.ctUnion,M,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),M}},e.Clipper.TranslatePath=function(o,c){for(var f=new e.Path,_=0;_<o.length;_++)f.push(new e.IntPoint2(o[_].X+c.X,o[_].Y+c.Y));return f},e.Clipper.MinkowskiDiff=function(o,c){var f=e.Clipper.Minkowski(o,c,!1,!0),_=new e.Clipper;return _.AddPaths(f,e.PolyType.ptSubject,!0),_.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftNonZero,e.PolyFillType.pftNonZero),f},e.Clipper.PolyTreeToPaths=function(o){var c=new Array;return e.Clipper.AddPolyNodeToPaths(o,e.Clipper.NodeType.ntAny,c),c},e.Clipper.AddPolyNodeToPaths=function(o,c,f){var _=!0;switch(c){case e.Clipper.NodeType.ntOpen:return;case e.Clipper.NodeType.ntClosed:_=!o.IsOpen;break;default:break}o.m_polygon.length>0&&_&&f.push(o.m_polygon);for(var M=0,P=o.Childs(),L=P.length,X=P[M];M<L;M++,X=P[M])e.Clipper.AddPolyNodeToPaths(X,c,f)},e.Clipper.OpenPathsFromPolyTree=function(o){for(var c=new e.Paths,f=0,_=o.ChildCount();f<_;f++)o.Childs()[f].IsOpen&&c.push(o.Childs()[f].m_polygon);return c},e.Clipper.ClosedPathsFromPolyTree=function(o){var c=new e.Paths;return e.Clipper.AddPolyNodeToPaths(o,e.Clipper.NodeType.ntClosed,c),c},ve(e.Clipper,e.ClipperBase),e.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},e.ClipperOffset=function(o,c){typeof o>"u"&&(o=2),typeof c>"u"&&(c=e.ClipperOffset.def_arc_tolerance),this.m_destPolys=new e.Paths,this.m_srcPoly=new e.Path,this.m_destPoly=new e.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new e.IntPoint0,this.m_polyNodes=new e.PolyNode,this.MiterLimit=o,this.ArcTolerance=c,this.m_lowest.X=-1},e.ClipperOffset.two_pi=6.28318530717959,e.ClipperOffset.def_arc_tolerance=.25,e.ClipperOffset.prototype.Clear=function(){e.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},e.ClipperOffset.Round=e.Clipper.Round,e.ClipperOffset.prototype.AddPath=function(o,c,f){var _=o.length-1;if(!(_<0)){var M=new e.PolyNode;if(M.m_jointype=c,M.m_endtype=f,f===e.EndType.etClosedLine||f===e.EndType.etClosedPolygon)for(;_>0&&e.IntPoint.op_Equality(o[0],o[_]);)_--;M.m_polygon.push(o[0]);for(var P=0,L=0,X=1;X<=_;X++)e.IntPoint.op_Inequality(M.m_polygon[P],o[X])&&(P++,M.m_polygon.push(o[X]),(o[X].Y>M.m_polygon[L].Y||o[X].Y===M.m_polygon[L].Y&&o[X].X<M.m_polygon[L].X)&&(L=P));if(!(f===e.EndType.etClosedPolygon&&P<2)&&(this.m_polyNodes.AddChild(M),f===e.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new e.IntPoint2(this.m_polyNodes.ChildCount()-1,L);else{var G=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(M.m_polygon[L].Y>G.Y||M.m_polygon[L].Y===G.Y&&M.m_polygon[L].X<G.X)&&(this.m_lowest=new e.IntPoint2(this.m_polyNodes.ChildCount()-1,L))}}},e.ClipperOffset.prototype.AddPaths=function(o,c,f){for(var _=0,M=o.length;_<M;_++)this.AddPath(o[_],c,f)},e.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!e.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var o=0;o<this.m_polyNodes.ChildCount();o++){var c=this.m_polyNodes.Childs()[o];(c.m_endtype===e.EndType.etClosedPolygon||c.m_endtype===e.EndType.etClosedLine&&e.Clipper.Orientation(c.m_polygon))&&c.m_polygon.reverse()}else for(var o=0;o<this.m_polyNodes.ChildCount();o++){var c=this.m_polyNodes.Childs()[o];c.m_endtype===e.EndType.etClosedLine&&!e.Clipper.Orientation(c.m_polygon)&&c.m_polygon.reverse()}},e.ClipperOffset.GetUnitNormal=function(o,c){var f=c.X-o.X,_=c.Y-o.Y;if(f===0&&_===0)return new e.DoublePoint2(0,0);var M=1/Math.sqrt(f*f+_*_);return f*=M,_*=M,new e.DoublePoint2(_,-f)},e.ClipperOffset.prototype.DoOffset=function(o){if(this.m_destPolys=new Array,this.m_delta=o,e.ClipperBase.near_zero(o)){for(var c=0;c<this.m_polyNodes.ChildCount();c++){var f=this.m_polyNodes.Childs()[c];f.m_endtype===e.EndType.etClosedPolygon&&this.m_destPolys.push(f.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var _;this.ArcTolerance<=0?_=e.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(o)*e.ClipperOffset.def_arc_tolerance?_=Math.abs(o)*e.ClipperOffset.def_arc_tolerance:_=this.ArcTolerance;var M=3.14159265358979/Math.acos(1-_/Math.abs(o));this.m_sin=Math.sin(e.ClipperOffset.two_pi/M),this.m_cos=Math.cos(e.ClipperOffset.two_pi/M),this.m_StepsPerRad=M/e.ClipperOffset.two_pi,o<0&&(this.m_sin=-this.m_sin);for(var c=0;c<this.m_polyNodes.ChildCount();c++){var f=this.m_polyNodes.Childs()[c];this.m_srcPoly=f.m_polygon;var P=this.m_srcPoly.length;if(!(P===0||o<=0&&(P<3||f.m_endtype!==e.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,P===1){if(f.m_jointype===e.JoinType.jtRound)for(var L=1,X=0,G=1;G<=M;G++){this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+L*o),e.ClipperOffset.Round(this.m_srcPoly[0].Y+X*o)));var ft=L;L=L*this.m_cos-this.m_sin*X,X=ft*this.m_sin+X*this.m_cos}else for(var L=-1,X=-1,G=0;G<4;++G)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+L*o),e.ClipperOffset.Round(this.m_srcPoly[0].Y+X*o))),L<0?L=1:X<0?X=1:L=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var G=0;G<P-1;G++)this.m_normals.push(e.ClipperOffset.GetUnitNormal(this.m_srcPoly[G],this.m_srcPoly[G+1]));if(f.m_endtype===e.EndType.etClosedLine||f.m_endtype===e.EndType.etClosedPolygon?this.m_normals.push(e.ClipperOffset.GetUnitNormal(this.m_srcPoly[P-1],this.m_srcPoly[0])):this.m_normals.push(new e.DoublePoint1(this.m_normals[P-2])),f.m_endtype===e.EndType.etClosedPolygon){for(var kt=P-1,G=0;G<P;G++)kt=this.OffsetPoint(G,kt,f.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(f.m_endtype===e.EndType.etClosedLine){for(var kt=P-1,G=0;G<P;G++)kt=this.OffsetPoint(G,kt,f.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var Pt=this.m_normals[P-1],G=P-1;G>0;G--)this.m_normals[G]=new e.DoublePoint2(-this.m_normals[G-1].X,-this.m_normals[G-1].Y);this.m_normals[0]=new e.DoublePoint2(-Pt.X,-Pt.Y),kt=0;for(var G=P-1;G>=0;G--)kt=this.OffsetPoint(G,kt,f.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var kt=0,G=1;G<P-1;++G)kt=this.OffsetPoint(G,kt,f.m_jointype);var Ut;if(f.m_endtype===e.EndType.etOpenButt){var G=P-1;Ut=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[G].X+this.m_normals[G].X*o),e.ClipperOffset.Round(this.m_srcPoly[G].Y+this.m_normals[G].Y*o)),this.m_destPoly.push(Ut),Ut=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[G].X-this.m_normals[G].X*o),e.ClipperOffset.Round(this.m_srcPoly[G].Y-this.m_normals[G].Y*o)),this.m_destPoly.push(Ut)}else{var G=P-1;kt=P-2,this.m_sinA=0,this.m_normals[G]=new e.DoublePoint2(-this.m_normals[G].X,-this.m_normals[G].Y),f.m_endtype===e.EndType.etOpenSquare?this.DoSquare(G,kt):this.DoRound(G,kt)}for(var G=P-1;G>0;G--)this.m_normals[G]=new e.DoublePoint2(-this.m_normals[G-1].X,-this.m_normals[G-1].Y);this.m_normals[0]=new e.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),kt=P-1;for(var G=kt-1;G>0;--G)kt=this.OffsetPoint(G,kt,f.m_jointype);f.m_endtype===e.EndType.etOpenButt?(Ut=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*o),e.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*o)),this.m_destPoly.push(Ut),Ut=new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*o),e.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*o)),this.m_destPoly.push(Ut)):(kt=1,this.m_sinA=0,f.m_endtype===e.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},e.ClipperOffset.prototype.Execute=function(){var o=arguments,c=o[0]instanceof e.PolyTree;if(c){var f=o[0],_=o[1];f.Clear(),this.FixOrientations(),this.DoOffset(_);var M=new e.Clipper(0);if(M.AddPaths(this.m_destPolys,e.PolyType.ptSubject,!0),_>0)M.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftPositive,e.PolyFillType.pftPositive);else{var P=e.Clipper.GetBounds(this.m_destPolys),L=new e.Path;if(L.push(new e.IntPoint2(P.left-10,P.bottom+10)),L.push(new e.IntPoint2(P.right+10,P.bottom+10)),L.push(new e.IntPoint2(P.right+10,P.top-10)),L.push(new e.IntPoint2(P.left-10,P.top-10)),M.AddPath(L,e.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftNegative,e.PolyFillType.pftNegative),f.ChildCount()===1&&f.Childs()[0].ChildCount()>0){var X=f.Childs()[0];f.Childs()[0]=X.Childs()[0],f.Childs()[0].m_Parent=f;for(var G=1;G<X.ChildCount();G++)f.AddChild(X.Childs()[G])}else f.Clear()}}else{var f=o[0],_=o[1];e.Clear(f),this.FixOrientations(),this.DoOffset(_);var M=new e.Clipper(0);if(M.AddPaths(this.m_destPolys,e.PolyType.ptSubject,!0),_>0)M.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftPositive,e.PolyFillType.pftPositive);else{var P=e.Clipper.GetBounds(this.m_destPolys),L=new e.Path;L.push(new e.IntPoint2(P.left-10,P.bottom+10)),L.push(new e.IntPoint2(P.right+10,P.bottom+10)),L.push(new e.IntPoint2(P.right+10,P.top-10)),L.push(new e.IntPoint2(P.left-10,P.top-10)),M.AddPath(L,e.PolyType.ptSubject,!0),M.ReverseSolution=!0,M.Execute(e.ClipType.ctUnion,f,e.PolyFillType.pftNegative,e.PolyFillType.pftNegative),f.length>0&&f.splice(0,1)}}},e.ClipperOffset.prototype.OffsetPoint=function(o,c,f){if(this.m_sinA=this.m_normals[c].X*this.m_normals[o].Y-this.m_normals[o].X*this.m_normals[c].Y,Math.abs(this.m_sinA*this.m_delta)<1){var _=this.m_normals[c].X*this.m_normals[o].X+this.m_normals[o].Y*this.m_normals[c].Y;if(_>0)return this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_normals[c].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_normals[c].Y*this.m_delta))),c}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_normals[c].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_normals[c].Y*this.m_delta))),this.m_destPoly.push(new e.IntPoint1(this.m_srcPoly[o])),this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_normals[o].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_normals[o].Y*this.m_delta)));else switch(f){case e.JoinType.jtMiter:{var M=1+(this.m_normals[o].X*this.m_normals[c].X+this.m_normals[o].Y*this.m_normals[c].Y);M>=this.m_miterLim?this.DoMiter(o,c,M):this.DoSquare(o,c);break}case e.JoinType.jtSquare:this.DoSquare(o,c);break;case e.JoinType.jtRound:this.DoRound(o,c);break}return c=o,c},e.ClipperOffset.prototype.DoSquare=function(o,c){var f=Math.tan(Math.atan2(this.m_sinA,this.m_normals[c].X*this.m_normals[o].X+this.m_normals[c].Y*this.m_normals[o].Y)/4);this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_delta*(this.m_normals[c].X-this.m_normals[c].Y*f)),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_delta*(this.m_normals[c].Y+this.m_normals[c].X*f)))),this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_delta*(this.m_normals[o].X+this.m_normals[o].Y*f)),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_delta*(this.m_normals[o].Y-this.m_normals[o].X*f))))},e.ClipperOffset.prototype.DoMiter=function(o,c,f){var _=this.m_delta/f;this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+(this.m_normals[c].X+this.m_normals[o].X)*_),e.ClipperOffset.Round(this.m_srcPoly[o].Y+(this.m_normals[c].Y+this.m_normals[o].Y)*_)))},e.ClipperOffset.prototype.DoRound=function(o,c){for(var f=Math.atan2(this.m_sinA,this.m_normals[c].X*this.m_normals[o].X+this.m_normals[c].Y*this.m_normals[o].Y),_=Math.max(e.Cast_Int32(e.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(f))),1),M=this.m_normals[c].X,P=this.m_normals[c].Y,L,X=0;X<_;++X)this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+M*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+P*this.m_delta))),L=M,M=M*this.m_cos-this.m_sin*P,P=L*this.m_sin+P*this.m_cos;this.m_destPoly.push(new e.IntPoint2(e.ClipperOffset.Round(this.m_srcPoly[o].X+this.m_normals[o].X*this.m_delta),e.ClipperOffset.Round(this.m_srcPoly[o].Y+this.m_normals[o].Y*this.m_delta)))},e.Error=function(o){try{throw new Error(o)}catch(c){alert(c.message)}},e.JS={},e.JS.AreaOfPolygon=function(o,c){return c||(c=1),e.Clipper.Area(o)/(c*c)},e.JS.AreaOfPolygons=function(o,c){c||(c=1);for(var f=0,_=0;_<o.length;_++)f+=e.Clipper.Area(o[_]);return f/(c*c)},e.JS.BoundsOfPath=function(o,c){return e.JS.BoundsOfPaths([o],c)},e.JS.BoundsOfPaths=function(o,c){c||(c=1);var f=e.Clipper.GetBounds(o);return f.left/=c,f.bottom/=c,f.right/=c,f.top/=c,f},e.JS.Clean=function(_,c){if(!(_ instanceof Array))return[];var f=_[0]instanceof Array,_=e.JS.Clone(_);if(typeof c!="number"||c===null)return e.Error("Delta is not a number in Clean()."),_;if(_.length===0||_.length===1&&_[0].length===0||c<0)return _;f||(_=[_]);for(var M=_.length,P,L,X,G,ft,kt,Pt,Ut=[],le=0;le<M;le++)if(L=_[le],P=L.length,P!==0){if(P<3){X=L,Ut.push(X);continue}for(X=L,G=c*c,ft=L[0],kt=1,Pt=1;Pt<P;Pt++)(L[Pt].X-ft.X)*(L[Pt].X-ft.X)+(L[Pt].Y-ft.Y)*(L[Pt].Y-ft.Y)<=G||(X[kt]=L[Pt],ft=L[Pt],kt++);ft=L[kt-1],(L[0].X-ft.X)*(L[0].X-ft.X)+(L[0].Y-ft.Y)*(L[0].Y-ft.Y)<=G&&kt--,kt<P&&X.splice(kt,P-kt),X.length&&Ut.push(X)}return!f&&Ut.length?Ut=Ut[0]:!f&&Ut.length===0?Ut=[]:f&&Ut.length===0&&(Ut=[[]]),Ut},e.JS.Clone=function(o){if(!(o instanceof Array))return[];if(o.length===0)return[];if(o.length===1&&o[0].length===0)return[[]];var c=o[0]instanceof Array;c||(o=[o]);var f=o.length,_,M,P,L,X=new Array(f);for(M=0;M<f;M++){for(_=o[M].length,L=new Array(_),P=0;P<_;P++)L[P]={X:o[M][P].X,Y:o[M][P].Y};X[M]=L}return c||(X=X[0]),X},e.JS.Lighten=function(o,c){if(!(o instanceof Array))return[];if(typeof c!="number"||c===null)return e.Error("Tolerance is not a number in Lighten()."),e.JS.Clone(o);if(o.length===0||o.length===1&&o[0].length===0||c<0)return e.JS.Clone(o);var f=o[0]instanceof Array;f||(o=[o]);var _,M,P,L,X,G,ft,kt,Pt,Ut,le,Ae,de,Ie,on,Jn,vr,Vm=o.length,Hm=c*c,xr=[];for(_=0;_<Vm;_++)if(P=o[_],G=P.length,G!==0){for(L=0;L<1e6;L++){for(X=[],G=P.length,P[G-1].X!==P[0].X||P[G-1].Y!==P[0].Y?(Ae=1,P.push({X:P[0].X,Y:P[0].Y}),G=P.length):Ae=0,le=[],M=0;M<G-2;M++)ft=P[M],Pt=P[M+1],kt=P[M+2],Jn=ft.X,vr=ft.Y,de=kt.X-Jn,Ie=kt.Y-vr,(de!==0||Ie!==0)&&(on=((Pt.X-Jn)*de+(Pt.Y-vr)*Ie)/(de*de+Ie*Ie),on>1?(Jn=kt.X,vr=kt.Y):on>0&&(Jn+=de*on,vr+=Ie*on)),de=Pt.X-Jn,Ie=Pt.Y-vr,Ut=de*de+Ie*Ie,Ut<=Hm&&(le[M+1]=1,M++);for(X.push({X:P[0].X,Y:P[0].Y}),M=1;M<G-1;M++)le[M]||X.push({X:P[M].X,Y:P[M].Y});if(X.push({X:P[G-1].X,Y:P[G-1].Y}),Ae&&P.pop(),le.length)P=X;else break}G=X.length,X[G-1].X===X[0].X&&X[G-1].Y===X[0].Y&&X.pop(),X.length>2&&xr.push(X)}return f||(xr=xr[0]),typeof xr>"u"&&(xr=[]),xr},e.JS.PerimeterOfPath=function(o,c,f){if(typeof o>"u")return 0;var _=Math.sqrt,M=0,P,L,X=0,G=0,ft=0,kt=0,Pt=o.length;if(Pt<2)return 0;for(c&&(o[Pt]=o[0],Pt++);--Pt;)P=o[Pt],X=P.X,G=P.Y,L=o[Pt-1],ft=L.X,kt=L.Y,M+=_((X-ft)*(X-ft)+(G-kt)*(G-kt));return c&&o.pop(),M/f},e.JS.PerimeterOfPaths=function(o,c,f){f||(f=1);for(var _=0,M=0;M<o.length;M++)_+=e.JS.PerimeterOfPath(o[M],c,f);return _},e.JS.ScaleDownPath=function(o,c){var f,_;for(c||(c=1),f=o.length;f--;)_=o[f],_.X=_.X/c,_.Y=_.Y/c},e.JS.ScaleDownPaths=function(o,c){var f,_,M;for(c||(c=1),f=o.length;f--;)for(_=o[f].length;_--;)M=o[f][_],M.X=M.X/c,M.Y=M.Y/c},e.JS.ScaleUpPath=function(o,c){var f,_,M=Math.round;for(c||(c=1),f=o.length;f--;)_=o[f],_.X=M(_.X*c),_.Y=M(_.Y*c)},e.JS.ScaleUpPaths=function(o,c){var f,_,M,P=Math.round;for(c||(c=1),f=o.length;f--;)for(_=o[f].length;_--;)M=o[f][_],M.X=P(M.X*c),M.Y=P(M.Y*c)},e.ExPolygons=function(){return[]},e.ExPolygon=function(){this.outer=null,this.holes=null},e.JS.AddOuterPolyNodeToExPolygons=function(o,c){var f=new e.ExPolygon;f.outer=o.Contour();var _=o.Childs(),M=_.length;f.holes=new Array(M);var P,L,X,G,ft,kt;for(X=0;X<M;X++)for(P=_[X],f.holes[X]=P.Contour(),G=0,ft=P.Childs(),kt=ft.length;G<kt;G++)L=ft[G],e.JS.AddOuterPolyNodeToExPolygons(L,c);c.push(f)},e.JS.ExPolygonsToPaths=function(o){var c,f,_,M,P=new e.Paths;for(c=0,_=o.length;c<_;c++)for(P.push(o[c].outer),f=0,M=o[c].holes.length;f<M;f++)P.push(o[c].holes[f]);return P},e.JS.PolyTreeToExPolygons=function(o){var c=new e.ExPolygons,f,_,M,P;for(_=0,M=o.Childs(),P=M.length;_<P;_++)f=M[_],e.JS.AddOuterPolyNodeToExPolygons(f,c);return c}})()});var Cs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ps={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},md=0,cu=1,gd=2;var js=1,_d=2,jr=3,Fi=0,An=1,En=2,ns=0,Qr=1,hu=2,uu=3,fu=4,Kl=5;var Qs=100,yd=101,vd=102,xd=103,Md=104,Sd=200,tr=201,bd=202,Td=203,du=204,pu=205,wd=206,Ad=207,Ed=208,Cd=209,Pd=210,Id=211,Rd=212,Ld=213,Dd=214,yl=0,vl=1,xl=2,Br=3,Ml=4,Sl=5,bl=6,Tl=7,jl=0,Fd=1,Nd=2,Ni=0,mu=1,gu=2,_u=3,yu=4,vu=5,xu=6,oa=7;var Mu=300,is=301,Is=302,aa=303,la=304,Ms=1e3,Ei=1001,wl=1002,un=1003,Ql=1004;var Su=1005;var kn=1006,Bd=1007;var er=1008;var Wn=1009,bu=1010,Tu=1011,to=1012,tc=1013,Si=1014,Yn=1015,ri=1016,ec=1017,nc=1018,nr=1020,wu=35902,Au=35899,Eu=1021,Cu=1022,bi=1023,Pi=1026,Bi=1027,ic=1028,sc=1029,Rs=1030,rc=1031;var oc=1033,ca=33776,ha=33777,ua=33778,fa=33779,ac=35840,lc=35841,cc=35842,hc=35843,uc=36196,fc=37492,dc=37496,pc=37488,mc=37489,da=37490,gc=37491,_c=37808,yc=37809,vc=37810,xc=37811,Mc=37812,Sc=37813,bc=37814,Tc=37815,wc=37816,Ac=37817,Ec=37818,Cc=37819,Pc=37820,Ic=37821,Rc=36492,Lc=36494,Dc=36495,Fc=36283,Nc=36284,pa=36285,Bc=36286;var Io=2300,Al=2301,gl=2302,Kh=2303,jh=2400,Qh=2401,tu=2402;var Od=3200;var ma=0,Ud=1,ss="",vn="srgb",Ro="srgb-linear",Lo="linear",$e="srgb";var _l=7680;var kd=519,zd=512,Vd=513,Hd=514,Pu=515,Gd=516,Xd=517,Iu=518,Ru=519,Wd=35044;var Lu="300 es",li=2e3,Or=2001;function $m(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Km={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Km.Float16Array=Float16Array);function jm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Do(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Yd(){let e=Do("canvas");return e.style.display="block",e}var Lf={},Ur=null;function Du(...e){let t="THREE."+e.shift();Ur?Ur("log",t,...e):console.log(t,...e)}function qd(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ee(...e){e=qd(e);let t="THREE."+e.shift();if(Ur)Ur("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Te(...e){e=qd(e);let t="THREE."+e.shift();if(Ur)Ur("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ci(...e){let t=e.join(" ");t in Lf||(Lf[t]=!0,Ee(...e))}function Zd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Jd={[yl]:yl,[xl]:bl,[Ml]:Ml,[Br]:Sl,[vl]:vl,[bl]:xl,[Tl]:Tl,[Sl]:Br},xi=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,Ao=Math.PI/180,kr=180/Math.PI;function ir(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[e&255]+Pn[e>>8&255]+Pn[e>>16&255]+Pn[e>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[n&63|128]+Pn[n>>8&255]+"-"+Pn[n>>16&255]+Pn[n>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function Le(e,t,n){return Math.max(t,Math.min(n,e))}function Fu(e,t){return(e%t+t)%t}function Qm(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function t0(e,t,n){return e!==t?(n-e)/(t-e):0}function Eo(e,t,n){return(1-n)*e+n*t}function e0(e,t,n,i){return Eo(e,t,1-Math.exp(-n*i))}function n0(e,t=1){return t-Math.abs(Fu(e,t*2)-t)}function i0(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function s0(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function r0(e,t){return e+Math.floor(Math.random()*(t-e+1))}function o0(e,t){return e+Math.random()*(t-e)}function a0(e){return e*(.5-Math.random())}function l0(e){e!==void 0&&(Df=e);let t=Df+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function c0(e){return e*Ao}function h0(e){return e*kr}function u0(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function f0(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function ga(e){return Math.pow(2,Math.floor(Math.log2(e)))}function d0(e,t,n,i,s){let r=Math.cos,a=Math.sin,l=r(n/2),h=a(n/2),u=r((t+i)/2),d=a((t+i)/2),p=r((t-i)/2),m=a((t-i)/2),g=r((i-t)/2),y=a((i-t)/2);switch(s){case"XYX":e.set(l*d,h*p,h*m,l*u);break;case"YZY":e.set(h*m,l*d,h*p,l*u);break;case"ZXZ":e.set(h*p,h*m,l*d,l*u);break;case"XZX":e.set(l*d,h*y,h*g,l*u);break;case"YXY":e.set(h*g,l*d,h*y,l*u);break;case"ZYZ":e.set(h*y,h*g,l*d,l*u);break;default:Ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Nu(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $d(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Nu(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Kd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Nu(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Oc={DEG2RAD:Ao,RAD2DEG:kr,generateUUID:ir,clamp:Le,euclideanModulo:Fu,mapLinear:Qm,inverseLerp:t0,lerp:Eo,damp:e0,pingpong:n0,smoothstep:i0,smootherstep:s0,randInt:r0,randFloat:o0,randFloatSpread:a0,seededRandom:l0,degToRad:c0,radToDeg:h0,isPowerOfTwo:u0,ceilPowerOfTwo:f0,floorPowerOfTwo:ga,setQuaternionFromProperEuler:d0,normalize:Kd,denormalize:$d},Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Le(this.x,t.x,n.x),this.y=Le(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Le(this.x,t,n),this.y=Le(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Le(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zn=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,l){let h=i[s+0],u=i[s+1],d=i[s+2],p=i[s+3],m=r[a+0],g=r[a+1],y=r[a+2],b=r[a+3];if(p!==b||h!==m||u!==g||d!==y){let v=h*m+u*g+d*y+p*b;v<0&&(m=-m,g=-g,y=-y,b=-b,v=-v);let x=1-l;if(v<.9995){let T=Math.acos(v),A=Math.sin(T);x=Math.sin(x*T)/A,l=Math.sin(l*T)/A,h=h*x+m*l,u=u*x+g*l,d=d*x+y*l,p=p*x+b*l}else{h=h*x+m*l,u=u*x+g*l,d=d*x+y*l,p=p*x+b*l;let T=1/Math.sqrt(h*h+u*u+d*d+p*p);h*=T,u*=T,d*=T,p*=T}}t[n]=h,t[n+1]=u,t[n+2]=d,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,r,a){let l=i[s],h=i[s+1],u=i[s+2],d=i[s+3],p=r[a],m=r[a+1],g=r[a+2],y=r[a+3];return t[n]=l*y+d*p+h*g-u*m,t[n+1]=h*y+d*m+u*p-l*g,t[n+2]=u*y+d*g+l*m-h*p,t[n+3]=d*y-l*p-h*m-u*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,h=Math.sin,u=l(i/2),d=l(s/2),p=l(r/2),m=h(i/2),g=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=m*d*p+u*g*y,this._y=u*g*p-m*d*y,this._z=u*d*y+m*g*p,this._w=u*d*p-m*g*y;break;case"YXZ":this._x=m*d*p+u*g*y,this._y=u*g*p-m*d*y,this._z=u*d*y-m*g*p,this._w=u*d*p+m*g*y;break;case"ZXY":this._x=m*d*p-u*g*y,this._y=u*g*p+m*d*y,this._z=u*d*y+m*g*p,this._w=u*d*p-m*g*y;break;case"ZYX":this._x=m*d*p-u*g*y,this._y=u*g*p+m*d*y,this._z=u*d*y-m*g*p,this._w=u*d*p+m*g*y;break;case"YZX":this._x=m*d*p+u*g*y,this._y=u*g*p+m*d*y,this._z=u*d*y-m*g*p,this._w=u*d*p-m*g*y;break;case"XZY":this._x=m*d*p-u*g*y,this._y=u*g*p-m*d*y,this._z=u*d*y+m*g*p,this._w=u*d*p+m*g*y;break;default:Ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],l=n[5],h=n[9],u=n[2],d=n[6],p=n[10],m=i+l+p;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(d-h)*g,this._y=(r-u)*g,this._z=(a-s)*g}else if(i>l&&i>p){let g=2*Math.sqrt(1+i-l-p);this._w=(d-h)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+u)/g}else if(l>p){let g=2*Math.sqrt(1+l-i-p);this._w=(r-u)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(h+d)/g}else{let g=2*Math.sqrt(1+p-i-l);this._w=(a-s)/g,this._x=(r+u)/g,this._y=(h+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,l=n._x,h=n._y,u=n._z,d=n._w;return this._x=i*d+a*l+s*u-r*h,this._y=s*d+a*h+r*l-i*u,this._z=r*d+a*u+i*h-s*l,this._w=a*d-i*l-s*h-r*u,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let h=1-n;if(l<.9995){let u=Math.acos(l),d=Math.sin(u);h=Math.sin(h*u)/d,n=Math.sin(n*u)/d,this._x=this._x*h+i*n,this._y=this._y*h+s*n,this._z=this._z*h+r*n,this._w=this._w*h+a*n,this._onChangeCallback()}else this._x=this._x*h+i*n,this._y=this._y*h+s*n,this._z=this._z*h+r*n,this._w=this._w*h+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Ff.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Ff.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,h=t.w,u=2*(a*s-l*i),d=2*(l*n-r*s),p=2*(r*i-a*n);return this.x=n+h*u+a*p-l*d,this.y=i+h*d+l*u-r*p,this.z=s+h*p+r*d-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Le(this.x,t.x,n.x),this.y=Le(this.y,t.y,n.y),this.z=Le(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Le(this.x,t,n),this.y=Le(this.y,t,n),this.z=Le(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Le(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,l=n.y,h=n.z;return this.x=s*h-r*l,this.y=r*a-i*h,this.z=i*l-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ah.copy(this).projectOnVector(t),this.sub(Ah)}reflect(t){return this.sub(Ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ah=new q,Ff=new zn,Re=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,a,l,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,l,h,u)}set(t,n,i,s,r,a,l,h,u){let d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=n,d[4]=r,d[5]=h,d[6]=i,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],l=i[3],h=i[6],u=i[1],d=i[4],p=i[7],m=i[2],g=i[5],y=i[8],b=s[0],v=s[3],x=s[6],T=s[1],A=s[4],E=s[7],I=s[2],C=s[5],S=s[8];return r[0]=a*b+l*T+h*I,r[3]=a*v+l*A+h*C,r[6]=a*x+l*E+h*S,r[1]=u*b+d*T+p*I,r[4]=u*v+d*A+p*C,r[7]=u*x+d*E+p*S,r[2]=m*b+g*T+y*I,r[5]=m*v+g*A+y*C,r[8]=m*x+g*E+y*S,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],d=t[8];return n*a*d-n*l*u-i*r*d+i*l*h+s*r*u-s*a*h}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],d=t[8],p=d*a-l*u,m=l*h-d*r,g=u*r-a*h,y=n*p+i*m+s*g;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=p*b,t[1]=(s*u-d*i)*b,t[2]=(l*i-s*a)*b,t[3]=m*b,t[4]=(d*n-s*h)*b,t[5]=(s*r-l*n)*b,t[6]=g*b,t[7]=(i*h-u*n)*b,t[8]=(a*n-i*r)*b,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,l){let h=Math.cos(r),u=Math.sin(r);return this.set(i*h,i*u,-i*(h*a+u*l)+a+t,-s*u,s*h,-s*(-u*a+h*l)+l+n,0,0,1),this}scale(t,n){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(t,n)),this}rotate(t){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-t)),this}translate(t,n){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Eh=new Re,Nf=new Re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bf=new Re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p0(){let e={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(s.r=ji(s.r),s.g=ji(s.g),s.b=ji(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ss?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ro]:{primaries:t,whitePoint:i,transfer:Lo,toXYZ:Nf,fromXYZ:Bf,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:i,transfer:$e,toXYZ:Nf,fromXYZ:Bf,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),e}var He=p0();function ji(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Nr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Mr,El=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Mr===void 0&&(Mr=Do("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Mr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Do("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ji(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ji(n[i]/255)*255):n[i]=ji(n[i]);return{data:n,width:t.width,height:t.height}}else return Ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m0=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ch(s[a].image)):r.push(Ch(s[a]))}else r=Ch(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function Ch(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?El.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ee("Texture: Unable to serialize Texture."),{})}var g0=0,Ph=new q,Vn=class e extends xi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Ei,s=Ei,r=kn,a=er,l=bi,h=Wn,u=e.DEFAULT_ANISOTROPY,d=ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=ir(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=h,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ph).x}get height(){return this.source.getSize(Ph).y}get depth(){return this.source.getSize(Ph).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ee(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ee(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Mu;Vn.DEFAULT_ANISOTROPY=1;var Qe=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let n=Le(t.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,h=t.elements,u=h[0],d=h[4],p=h[8],m=h[1],g=h[5],y=h[9],b=h[2],v=h[6],x=h[10];if(Math.abs(d-m)<.01&&Math.abs(p-b)<.01&&Math.abs(y-v)<.01){if(Math.abs(d+m)<.1&&Math.abs(p+b)<.1&&Math.abs(y+v)<.1&&Math.abs(u+g+x-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let A=(u+1)/2,E=(g+1)/2,I=(x+1)/2,C=(d+m)/4,S=(p+b)/4,w=(y+v)/4;return A>E&&A>I?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=C/i,r=S/i):E>I?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=C/s,r=w/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=S/r,s=w/r),this.set(i,s,r,n),this}let T=Math.sqrt((v-y)*(v-y)+(p-b)*(p-b)+(m-d)*(m-d));return Math.abs(T)<.001&&(T=1),this.x=(v-y)/T,this.y=(p-b)/T,this.z=(m-d)/T,this.w=Math.acos((u+g+x-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Le(this.x,t.x,n.x),this.y=Le(this.y,t.y,n.y),this.z=Le(this.z,t.z,n.z),this.w=Le(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Le(this.x,t,n),this.y=Le(this.y,t,n),this.z=Le(this.z,t,n),this.w=Le(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Le(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cl=class extends xi{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Qe(0,0,t,n),this.scissorTest=!1,this.viewport=new Qe(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],h=l.images?l.images[0]:l.image;h.width=t,h.height=n,h.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=h.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends Cl{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Fo=class extends Vn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends Vn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ze=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,a,l,h,u,d,p,m,g,y,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,l,h,u,d,p,m,g,y,b,v)}set(t,n,i,s,r,a,l,h,u,d,p,m,g,y,b,v){let x=this.elements;return x[0]=t,x[4]=n,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=h,x[2]=u,x[6]=d,x[10]=p,x[14]=m,x[3]=g,x[7]=y,x[11]=b,x[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),a=1/Sr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),h=Math.cos(s),u=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let m=a*d,g=a*p,y=l*d,b=l*p;n[0]=h*d,n[4]=-h*p,n[8]=u,n[1]=g+y*u,n[5]=m-b*u,n[9]=-l*h,n[2]=b-m*u,n[6]=y+g*u,n[10]=a*h}else if(t.order==="YXZ"){let m=h*d,g=h*p,y=u*d,b=u*p;n[0]=m+b*l,n[4]=y*l-g,n[8]=a*u,n[1]=a*p,n[5]=a*d,n[9]=-l,n[2]=g*l-y,n[6]=b+m*l,n[10]=a*h}else if(t.order==="ZXY"){let m=h*d,g=h*p,y=u*d,b=u*p;n[0]=m-b*l,n[4]=-a*p,n[8]=y+g*l,n[1]=g+y*l,n[5]=a*d,n[9]=b-m*l,n[2]=-a*u,n[6]=l,n[10]=a*h}else if(t.order==="ZYX"){let m=a*d,g=a*p,y=l*d,b=l*p;n[0]=h*d,n[4]=y*u-g,n[8]=m*u+b,n[1]=h*p,n[5]=b*u+m,n[9]=g*u-y,n[2]=-u,n[6]=l*h,n[10]=a*h}else if(t.order==="YZX"){let m=a*h,g=a*u,y=l*h,b=l*u;n[0]=h*d,n[4]=b-m*p,n[8]=y*p+g,n[1]=p,n[5]=a*d,n[9]=-l*d,n[2]=-u*d,n[6]=g*p+y,n[10]=m-b*p}else if(t.order==="XZY"){let m=a*h,g=a*u,y=l*h,b=l*u;n[0]=h*d,n[4]=-p,n[8]=u*d,n[1]=m*p+b,n[5]=a*d,n[9]=g*p-y,n[2]=y*p-g,n[6]=l*d,n[10]=b*p+m}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_0,t,y0)}lookAt(t,n,i){let s=this.elements;return $n.subVectors(t,n),$n.lengthSq()===0&&($n.z=1),$n.normalize(),_s.crossVectors(i,$n),_s.lengthSq()===0&&(Math.abs(i.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),_s.crossVectors(i,$n)),_s.normalize(),Ha.crossVectors($n,_s),s[0]=_s.x,s[4]=Ha.x,s[8]=$n.x,s[1]=_s.y,s[5]=Ha.y,s[9]=$n.y,s[2]=_s.z,s[6]=Ha.z,s[10]=$n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],l=i[4],h=i[8],u=i[12],d=i[1],p=i[5],m=i[9],g=i[13],y=i[2],b=i[6],v=i[10],x=i[14],T=i[3],A=i[7],E=i[11],I=i[15],C=s[0],S=s[4],w=s[8],O=s[12],F=s[1],U=s[5],H=s[9],z=s[13],W=s[2],Y=s[6],$=s[10],J=s[14],ut=s[3],nt=s[7],ot=s[11],vt=s[15];return r[0]=a*C+l*F+h*W+u*ut,r[4]=a*S+l*U+h*Y+u*nt,r[8]=a*w+l*H+h*$+u*ot,r[12]=a*O+l*z+h*J+u*vt,r[1]=d*C+p*F+m*W+g*ut,r[5]=d*S+p*U+m*Y+g*nt,r[9]=d*w+p*H+m*$+g*ot,r[13]=d*O+p*z+m*J+g*vt,r[2]=y*C+b*F+v*W+x*ut,r[6]=y*S+b*U+v*Y+x*nt,r[10]=y*w+b*H+v*$+x*ot,r[14]=y*O+b*z+v*J+x*vt,r[3]=T*C+A*F+E*W+I*ut,r[7]=T*S+A*U+E*Y+I*nt,r[11]=T*w+A*H+E*$+I*ot,r[15]=T*O+A*z+E*J+I*vt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],h=t[9],u=t[13],d=t[2],p=t[6],m=t[10],g=t[14],y=t[3],b=t[7],v=t[11],x=t[15],T=h*g-u*m,A=l*g-u*p,E=l*m-h*p,I=a*g-u*d,C=a*m-h*d,S=a*p-l*d;return n*(b*T-v*A+x*E)-i*(y*T-v*I+x*C)+s*(y*A-b*I+x*S)-r*(y*E-b*C+v*S)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],h=t[2],u=t[6],d=t[10];return n*(a*d-l*u)-i*(r*d-l*h)+s*(r*u-a*h)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],h=t[6],u=t[7],d=t[8],p=t[9],m=t[10],g=t[11],y=t[12],b=t[13],v=t[14],x=t[15],T=n*l-i*a,A=n*h-s*a,E=n*u-r*a,I=i*h-s*l,C=i*u-r*l,S=s*u-r*h,w=d*b-p*y,O=d*v-m*y,F=d*x-g*y,U=p*v-m*b,H=p*x-g*b,z=m*x-g*v,W=T*z-A*H+E*U+I*F-C*O+S*w;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/W;return t[0]=(l*z-h*H+u*U)*Y,t[1]=(s*H-i*z-r*U)*Y,t[2]=(b*S-v*C+x*I)*Y,t[3]=(m*C-p*S-g*I)*Y,t[4]=(h*F-a*z-u*O)*Y,t[5]=(n*z-s*F+r*O)*Y,t[6]=(v*E-y*S-x*A)*Y,t[7]=(d*S-m*E+g*A)*Y,t[8]=(a*H-l*F+u*w)*Y,t[9]=(i*F-n*H-r*w)*Y,t[10]=(y*C-b*E+x*T)*Y,t[11]=(p*E-d*C-g*T)*Y,t[12]=(l*O-a*U-h*w)*Y,t[13]=(n*U-i*O+s*w)*Y,t[14]=(b*A-y*I-v*T)*Y,t[15]=(d*I-p*A+m*T)*Y,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,l=t.y,h=t.z,u=r*a,d=r*l;return this.set(u*a+i,u*l-s*h,u*h+s*l,0,u*l+s*h,d*l+i,d*h-s*a,0,u*h-s*l,d*h+s*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,l=n._z,h=n._w,u=r+r,d=a+a,p=l+l,m=r*u,g=r*d,y=r*p,b=a*d,v=a*p,x=l*p,T=h*u,A=h*d,E=h*p,I=i.x,C=i.y,S=i.z;return s[0]=(1-(b+x))*I,s[1]=(g+E)*I,s[2]=(y-A)*I,s[3]=0,s[4]=(g-E)*C,s[5]=(1-(m+x))*C,s[6]=(v+T)*C,s[7]=0,s[8]=(y+A)*S,s[9]=(v-T)*S,s[10]=(1-(m+b))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Sr.set(s[0],s[1],s[2]).length(),l=Sr.set(s[4],s[5],s[6]).length(),h=Sr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gi.copy(this);let u=1/a,d=1/l,p=1/h;return gi.elements[0]*=u,gi.elements[1]*=u,gi.elements[2]*=u,gi.elements[4]*=d,gi.elements[5]*=d,gi.elements[6]*=d,gi.elements[8]*=p,gi.elements[9]*=p,gi.elements[10]*=p,n.setFromRotationMatrix(gi),i.x=a,i.y=l,i.z=h,this}makePerspective(t,n,i,s,r,a,l=li,h=!1){let u=this.elements,d=2*r/(n-t),p=2*r/(i-s),m=(n+t)/(n-t),g=(i+s)/(i-s),y,b;if(h)y=r/(a-r),b=a*r/(a-r);else if(l===li)y=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===Or)y=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=m,u[12]=0,u[1]=0,u[5]=p,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=b,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,n,i,s,r,a,l=li,h=!1){let u=this.elements,d=2/(n-t),p=2/(i-s),m=-(n+t)/(n-t),g=-(i+s)/(i-s),y,b;if(h)y=1/(a-r),b=a/(a-r);else if(l===li)y=-2/(a-r),b=-(a+r)/(a-r);else if(l===Or)y=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=d,u[4]=0,u[8]=0,u[12]=m,u[1]=0,u[5]=p,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=y,u[14]=b,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Sr=new q,gi=new Ze,_0=new q(0,0,0),y0=new q(1,1,1),_s=new q,Ha=new q,$n=new q,Of=new Ze,Uf=new zn,ci=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],h=s[1],u=s[5],d=s[9],p=s[2],m=s[6],g=s[10];switch(n){case"XYZ":this._y=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Le(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,g),this._y=0);break;default:Ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Of.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Of,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},v0=0,kf=new q,br=new zn,qi=new Ze,Ga=new q,vo=new q,x0=new q,M0=new zn,zf=new q(1,0,0),Vf=new q(0,1,0),Hf=new q(0,0,1),Gf={type:"added"},S0={type:"removed"},Tr={type:"childadded",child:null},Ih={type:"childremoved",child:null},Rh=!0,Lh=!0,Hn=class e extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new ci,i=new zn,s=new q(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Re}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Rh,this.matrixWorldAutoUpdate=Lh,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return br.setFromAxisAngle(t,n),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,n){return br.setFromAxisAngle(t,n),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(zf,t)}rotateY(t){return this.rotateOnAxis(Vf,t)}rotateZ(t){return this.rotateOnAxis(Hf,t)}translateOnAxis(t,n){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(zf,t)}translateY(t){return this.translateOnAxis(Vf,t)}translateZ(t){return this.translateOnAxis(Hf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Ga.copy(t):Ga.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(vo,Ga,this.up):qi.lookAt(Ga,vo,this.up),this.quaternion.setFromRotationMatrix(qi),s&&(qi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(qi),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):Te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(S0),Ih.child=t,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,x0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,M0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,h){return l[h.uuid]===void 0&&(l[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let h=l.shapes;if(Array.isArray(h))for(let u=0,d=h.length;u<d;u++){let p=h[u];r(t.shapes,p)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let h=0,u=this.material.length;h<u;h++)l.push(r(t.materials,this.material[h]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let h=this.animations[l];s.animations.push(r(t.animations,h))}}if(n){let l=a(t.geometries),h=a(t.materials),u=a(t.textures),d=a(t.images),p=a(t.shapes),m=a(t.skeletons),g=a(t.animations),y=a(t.nodes);l.length>0&&(i.geometries=l),h.length>0&&(i.materials=h),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),m.length>0&&(i.skeletons=m),g.length>0&&(i.animations=g),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(l){let h=[];for(let u in l){let d=l[u];delete d.metadata,h.push(d)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh=t}};Hn.DEFAULT_UP=new q(0,1,0);var qe=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},b0={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,l=this._targetRay,h=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let b of t.hand.values()){let v=n.getJointPose(b,i),x=this._getHandJoint(u,b);v!==null&&(x.matrix.fromArray(v.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=v.radius),x.visible=v!==null}let d=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],m=d.position.distanceTo(p.position),g=.02,y=.005;u.inputState.pinching&&m>g+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&m<=g-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return l!==null&&(l.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},Hs={h:0,s:0,l:0};function Dh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Ce=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=He.workingColorSpace){return this.r=t,this.g=n,this.b=i,He.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=He.workingColorSpace){if(t=Fu(t,1),n=Le(n,0,1),i=Le(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Dh(a,r,t+1/3),this.g=Dh(a,r,t),this.b=Dh(a,r,t-1/3)}return He.colorSpaceToWorking(this,s),this}setStyle(t,n=vn){function i(r){r!==void 0&&parseFloat(r)<1&&Ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=vn){let i=jd[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ji(t.r),this.g=ji(t.g),this.b=ji(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return He.workingToColorSpace(In.copy(this),t),Math.round(Le(In.r*255,0,255))*65536+Math.round(Le(In.g*255,0,255))*256+Math.round(Le(In.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=He.workingColorSpace){He.workingToColorSpace(In.copy(this),n);let i=In.r,s=In.g,r=In.b,a=Math.max(i,s,r),l=Math.min(i,s,r),h,u,d=(l+a)/2;if(l===a)h=0,u=0;else{let p=a-l;switch(u=d<=.5?p/(a+l):p/(2-a-l),a){case i:h=(s-r)/p+(s<r?6:0);break;case s:h=(r-i)/p+2;break;case r:h=(i-s)/p+4;break}h/=6}return t.h=h,t.s=u,t.l=d,t}getRGB(t,n=He.workingColorSpace){return He.workingToColorSpace(In.copy(this),n),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=vn){He.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,s=In.b;return t!==vn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+n,_i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(_i),t.getHSL(Hs),_i.s===0&&(_i.h=Hs.h),Hs.s===0&&(Hs.h=_i.h);let i=Eo(_i.h,Hs.h,n),s=Eo(_i.s,Hs.s,n),r=Eo(_i.l,Hs.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Ce;Ce.NAMES=jd;var Ss=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},yi=new q,Zi=new q,Fh=new q,Ji=new q,wr=new q,Ar=new q,Xf=new q,Nh=new q,Bh=new q,Oh=new q,Uh=new Qe,kh=new Qe,zh=new Qe,No=class e{constructor(t=new q,n=new q,i=new q){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),yi.subVectors(t,n),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){yi.subVectors(s,n),Zi.subVectors(i,n),Fh.subVectors(t,n);let a=yi.dot(yi),l=yi.dot(Zi),h=yi.dot(Fh),u=Zi.dot(Zi),d=Zi.dot(Fh),p=a*u-l*l;if(p===0)return r.set(0,0,0),null;let m=1/p,g=(u*h-l*d)*m,y=(a*d-l*h)*m;return r.set(1-g-y,y,g)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(t,n,i,s,r,a,l,h){return this.getBarycoord(t,n,i,s,Ji)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Ji.x),h.addScaledVector(a,Ji.y),h.addScaledVector(l,Ji.z),h)}static getInterpolatedAttribute(t,n,i,s,r,a){return Uh.setScalar(0),kh.setScalar(0),zh.setScalar(0),Uh.fromBufferAttribute(t,n),kh.fromBufferAttribute(t,i),zh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Uh,r.x),a.addScaledVector(kh,r.y),a.addScaledVector(zh,r.z),a}static isFrontFacing(t,n,i,s){return yi.subVectors(i,n),Zi.subVectors(t,n),yi.cross(Zi).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),yi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,l;wr.subVectors(s,i),Ar.subVectors(r,i),Nh.subVectors(t,i);let h=wr.dot(Nh),u=Ar.dot(Nh);if(h<=0&&u<=0)return n.copy(i);Bh.subVectors(t,s);let d=wr.dot(Bh),p=Ar.dot(Bh);if(d>=0&&p<=d)return n.copy(s);let m=h*p-d*u;if(m<=0&&h>=0&&d<=0&&h-d>0)return a=h/(h-d),n.copy(i).addScaledVector(wr,a);Oh.subVectors(t,r);let g=wr.dot(Oh),y=Ar.dot(Oh);if(y>=0&&g<=y)return n.copy(r);let b=g*u-h*y;if(b<=0&&u>=0&&y<=0)return l=u/(u-y),n.copy(i).addScaledVector(Ar,l);let v=d*y-g*p;if(v<=0&&p-d>=0&&g-y>=0)return Xf.subVectors(r,s),l=(p-d)/(p-d+(g-y)),n.copy(s).addScaledVector(Xf,l);let x=1/(v+b+m);return a=b*x,l=m*x,n.copy(i).addScaledVector(wr,a).addScaledVector(Ar,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ii=class{constructor(t=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(vi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(vi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=vi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xa.copy(i.boundingBox)),Xa.applyMatrix4(t.matrixWorld),this.union(Xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xo),Wa.subVectors(this.max,xo),Er.subVectors(t.a,xo),Cr.subVectors(t.b,xo),Pr.subVectors(t.c,xo),!Vh(T0,Er,Cr,Pr,Wa)))return!1;ys.subVectors(Cr,Er),vs.subVectors(Pr,Cr),Gs.subVectors(Er,Pr);let n=[0,-ys.z,ys.y,0,-vs.z,vs.y,0,-Gs.z,Gs.y,ys.z,0,-ys.x,vs.z,0,-vs.x,Gs.z,0,-Gs.x,-ys.y,ys.x,0,-vs.y,vs.x,0,-Gs.y,Gs.x,0];return Vh(n,Er,Cr,Pr,Wa)?(Ya.crossVectors(ys,vs),n=[Ya.x,Ya.y,Ya.z],Vh(n,Er,Cr,Pr,Wa)):!1}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new q,new q,new q,new q,new q,new q,new q,new q],vi=new q,Xa=new Ii,Er=new q,Cr=new q,Pr=new q,ys=new q,vs=new q,Gs=new q,xo=new q,Wa=new q,Ya=new q,Xs=new q,T0=[1,0,0,0,1,0,0,0,1];function Vh(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Xs.fromArray(e,r);let l=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),h=t.dot(Xs),u=n.dot(Xs),d=i.dot(Xs);if(Math.max(-Math.max(h,u,d),Math.min(h,u,d))>l)return!1}return!0}var gn=new q,qa=new Nt,w0=0,Un=class extends xi{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w0++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Wd,this.updateRanges=[],this.gpuType=Yn,this.version=0,this._normalizationScale=t!==void 0?Nu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)qa.fromBufferAttribute(this,n),qa.applyMatrix3(t),this.setXY(n,qa.x,qa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyMatrix3(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyMatrix4(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyNormalMatrix(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.transformDirection(t),this.setXYZ(n,gn.x,gn.y,gn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):$d(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):Kd(t,this.array)}};var Gr=class extends Un{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Xr=class extends Un{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Pe=class extends Un{constructor(t,n,i){super(new Float32Array(t),n,i)}},A0=new Ii,Mo=new q,Hh=new q,bs=class{constructor(t=new q,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):A0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mo.subVectors(t,this.center);let n=Mo.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Mo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mo.copy(t.center).add(Hh)),this.expandByPoint(Mo.copy(t.center).sub(Hh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},E0=0,ai=new Ze,Gh=new Hn,Ir=new q,Kn=new Ii,So=new Ii,wi=new q,Za=new q,Ja=new q,fn=class e extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($m(t)?Xr:Gr)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,n,i){return ai.makeTranslation(t,n,i),this.applyMatrix4(ai),this}scale(t,n,i){return ai.makeScale(t,n,i),this.applyMatrix4(ai),this}lookAt(t){return Gh.lookAt(t),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&Ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(Za.addVectors(this.boundingBox.min,Kn.min),Ja.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(Za),this.boundingBox.expandByPoint(Ja)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let l=n[r];So.setFromBufferAttribute(l),this.morphTargetsRelative?(Za.addVectors(Kn.min,So.min),Ja.addVectors(Kn.max,So.max),Kn.expandByPoint(Za),Kn.expandByPoint(Ja)):(Kn.expandByPoint(So.min),Kn.expandByPoint(So.max))}Kn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)wi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(wi));if(n)for(let r=0,a=n.length;r<a;r++){let l=n[r],h=this.morphTargetsRelative;for(let u=0,d=l.count;u<d;u++)wi.fromBufferAttribute(l,u),h&&(Ir.fromBufferAttribute(t,u),wi.add(Ir)),s=Math.max(s,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Un(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],h=[],u=new Uint8Array(i.count);for(let O=0;O<i.count;O++)l[O]=new q,h[O]=new q;let d=new q,p=new q,m=new q,g=new Nt,y=new Nt,b=new Nt,v=new q,x=new q;function T(O,F,U){u[O]=u[F]=u[U]=1,d.fromBufferAttribute(i,O),p.fromBufferAttribute(i,F),m.fromBufferAttribute(i,U),g.fromBufferAttribute(r,O),y.fromBufferAttribute(r,F),b.fromBufferAttribute(r,U),p.sub(d),m.sub(d),y.sub(g),b.sub(g);let H=1/(y.x*b.y-b.x*y.y);isFinite(H)&&(v.copy(p).multiplyScalar(b.y).addScaledVector(m,-y.y).multiplyScalar(H),x.copy(m).multiplyScalar(y.x).addScaledVector(p,-b.x).multiplyScalar(H),l[O].add(v),l[F].add(v),l[U].add(v),h[O].add(x),h[F].add(x),h[U].add(x))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let O=0,F=A.length;O<F;++O){let U=A[O],H=U.start,z=U.count;for(let W=H,Y=Math.min(t.count,H+z);W<Y;W+=3)T(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let E=new q,I=new q,C=new q,S=new q;function w(O){C.fromBufferAttribute(s,O),S.copy(C);let F=l[O];E.copy(F),E.sub(C.multiplyScalar(C.dot(F))).normalize(),E.lengthSq()===0&&(Math.abs(S.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(S,E).normalize()),I.crossVectors(S,F);let H=I.dot(h[O])<0?-1:1;a.setXYZW(O,E.x,E.y,E.z,H)}for(let O=0,F=i.count;O<F;++O)u[O]&&w(O);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Un(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let m=0,g=i.count;m<g;m++)i.setXYZ(m,0,0,0);let s=new q,r=new q,a=new q,l=new q,h=new q,u=new q,d=new q,p=new q;if(t)for(let m=0,g=t.count;m<g;m+=3){let y=t.getX(m+0),b=t.getX(m+1),v=t.getX(m+2);s.fromBufferAttribute(n,y),r.fromBufferAttribute(n,b),a.fromBufferAttribute(n,v),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,v),l.add(d),h.add(d),u.add(d),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(b,h.x,h.y,h.z),i.setXYZ(v,u.x,u.y,u.z)}else for(let m=0,g=n.count;m<g;m+=3)s.fromBufferAttribute(n,m+0),r.fromBufferAttribute(n,m+1),a.fromBufferAttribute(n,m+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),i.setXYZ(m+0,d.x,d.y,d.z),i.setXYZ(m+1,d.x,d.y,d.z),i.setXYZ(m+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)wi.fromBufferAttribute(t,n),wi.normalize(),t.setXYZ(n,wi.x,wi.y,wi.z)}toNonIndexed(){function t(l,h){let u=l.array,d=l.itemSize,p=l.normalized,m=new u.constructor(h.length*d),g=0,y=0;for(let b=0,v=h.length;b<v;b++){l.isInterleavedBufferAttribute?g=h[b]*l.data.stride+l.offset:g=h[b]*d;for(let x=0;x<d;x++)m[y++]=u[g++]}return new Un(m,d,p)}if(this.index===null)return Ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let l in s){let h=s[l],u=t(h,i);n.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++){let m=u[d],g=t(m,i);h.push(g)}n.morphAttributes[l]=h}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let h in i){let u=i[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],d=[];for(let p=0,m=u.length;p<m;p++){let g=u[p];d.push(g.toJSON(t.data))}d.length>0&&(s[h]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let d=s[u];this.setAttribute(u,d.clone(n))}let r=t.morphAttributes;for(let u in r){let d=[],p=r[u];for(let m=0,g=p.length;m<g;m++)d.push(p[m].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,d=a.length;u<d;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xh=new q,C0=new q,P0=new Re,On=class{constructor(t=new q(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Xh.subVectors(i,n).cross(C0.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||P0.getNormalMatrix(t),s=this.coplanarPoint(Xh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},I0=0,Ri=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I0++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=Qr,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=pu,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ee(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ee(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let h=r[l];delete h.metadata,a.push(h)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new On().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ki=new q,Wh=new q,$a=new q,Ka=new q,Zs=class{constructor(t=new q,n=new q(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ki.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,n),Ki.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Wh.copy(t).add(n).multiplyScalar(.5),$a.copy(n).sub(t).normalize(),Ka.copy(this.origin).sub(Wh);let r=t.distanceTo(n)*.5,a=-this.direction.dot($a),l=Ka.dot(this.direction),h=-Ka.dot($a),u=Ka.lengthSq(),d=Math.abs(1-a*a),p,m,g,y;if(d>0)if(p=a*h-l,m=a*l-h,y=r*d,p>=0)if(m>=-y)if(m<=y){let b=1/d;p*=b,m*=b,g=p*(p+a*m+2*l)+m*(a*p+m+2*h)+u}else m=r,p=Math.max(0,-(a*m+l)),g=-p*p+m*(m+2*h)+u;else m=-r,p=Math.max(0,-(a*m+l)),g=-p*p+m*(m+2*h)+u;else m<=-y?(p=Math.max(0,-(-a*r+l)),m=p>0?-r:Math.min(Math.max(-r,-h),r),g=-p*p+m*(m+2*h)+u):m<=y?(p=0,m=Math.min(Math.max(-r,-h),r),g=m*(m+2*h)+u):(p=Math.max(0,-(a*r+l)),m=p>0?r:Math.min(Math.max(-r,-h),r),g=-p*p+m*(m+2*h)+u);else m=a>0?-r:r,p=Math.max(0,-(a*m+l)),g=-p*p+m*(m+2*h)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Wh).addScaledVector($a,m),g}intersectSphere(t,n){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let i=Ki.dot(this.direction),s=Ki.dot(Ki)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,h=i+a;return h<0?null:l<0?this.at(h,n):this.at(l,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,l,h,u=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,m=this.origin;return u>=0?(i=(t.min.x-m.x)*u,s=(t.max.x-m.x)*u):(i=(t.max.x-m.x)*u,s=(t.min.x-m.x)*u),d>=0?(r=(t.min.y-m.y)*d,a=(t.max.y-m.y)*d):(r=(t.max.y-m.y)*d,a=(t.min.y-m.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(l=(t.min.z-m.z)*p,h=(t.max.z-m.z)*p):(l=(t.max.z-m.z)*p,h=(t.min.z-m.z)*p),i>h||l>s)||((l>i||i!==i)&&(i=l),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,l=this.direction,h=l.x,u=l.y,d=l.z,p=t.x-a.x,m=t.y-a.y,g=t.z-a.z,y=n.x-a.x,b=n.y-a.y,v=n.z-a.z,x=i.x-a.x,T=i.y-a.y,A=i.z-a.z,E=Math.abs(h),I=Math.abs(u),C=Math.abs(d),S,w,O,F,U,H,z,W,Y,$,J,ut;if(E>=I&&E>=C?(O=h,H=p,Y=y,ut=x,h>=0?(S=u,w=d,F=m,U=g,z=b,W=v,$=T,J=A):(S=d,w=u,F=g,U=m,z=v,W=b,$=A,J=T)):I>=C?(O=u,H=m,Y=b,ut=T,u>=0?(S=d,w=h,F=g,U=p,z=v,W=y,$=A,J=x):(S=h,w=d,F=p,U=g,z=y,W=v,$=x,J=A)):(O=d,H=g,Y=v,ut=A,d>=0?(S=h,w=u,F=p,U=m,z=y,W=b,$=x,J=T):(S=u,w=h,F=m,U=p,z=b,W=y,$=T,J=x)),O===0)return null;let nt=S/O,ot=w/O,vt=1/O,Lt=F-nt*H,tt=U-ot*H,Z=z-nt*Y,_t=W-ot*Y,It=$-nt*ut,zt=J-ot*ut,Ct=It*_t-zt*Z,Yt=Lt*zt-tt*It,ae=Z*tt-_t*Lt;if(s){if(Ct<0||Yt<0||ae<0)return null}else if((Ct<0||Yt<0||ae<0)&&(Ct>0||Yt>0||ae>0))return null;let qt=Ct+Yt+ae;if(qt===0)return null;let Kt=vt*(Ct*H+Yt*Y+ae*ut);return(qt>0?Kt<0:Kt>0)?null:this.at(Kt/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Il=class extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wf=new Ze,Ws=new Zs,ja=new bs,Yf=new q,Qa=new q,tl=new q,el=new q,qf=new q,Zf=new q,Jf=new q,nl=new Nt,il=new Nt,sl=new Nt,Yh=new Qe,rl=new Qe,$f=new q,ol=new q,We=class extends Hn{constructor(t=new fn,n=new Il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,n){return this.getVertexAttribute("position",t,n)}getVertexAttribute(t,n,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let h=this.morphTargetInfluences;if(a&&h){rl.setScalar(0);for(let u=0,d=a.length;u<d;u++){let p=h[u];p!==0&&(Yh.fromBufferAttribute(a[u],n),l?rl.addScaledVector(Yh,p):rl.addScaledVector(Yh.sub(i),p))}i.add(rl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(ja.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(ja,Yf)===null||Ws.origin.distanceToSquared(Yf)>(t.far-t.near)**2))&&(Wf.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Ws)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,l=r.index,h=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,m=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,b=m.length;y<b;y++){let v=m[y],x=a[v.materialIndex],T=Math.max(v.start,g.start),A=Math.min(l.count,Math.min(v.start+v.count,g.start+g.count));for(let E=T,I=A;E<I;E+=3){let C=l.getX(E),S=l.getX(E+1),w=l.getX(E+2);s=al(this,x,t,i,u,d,p,C,S,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let y=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let v=y,x=b;v<x;v+=3){let T=l.getX(v),A=l.getX(v+1),E=l.getX(v+2);s=al(this,a,t,i,u,d,p,T,A,E),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,b=m.length;y<b;y++){let v=m[y],x=a[v.materialIndex],T=Math.max(v.start,g.start),A=Math.min(h.count,Math.min(v.start+v.count,g.start+g.count));for(let E=T,I=A;E<I;E+=3){let C=E,S=E+1,w=E+2;s=al(this,x,t,i,u,d,p,C,S,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=v.materialIndex,n.push(s))}}else{let y=Math.max(0,g.start),b=Math.min(h.count,g.start+g.count);for(let v=y,x=b;v<x;v+=3){let T=v,A=v+1,E=v+2;s=al(this,a,t,i,u,d,p,T,A,E),s&&(s.faceIndex=Math.floor(v/3),n.push(s))}}}};function R0(e,t,n,i,s,r,a,l){let h;if(t.side===An?h=i.intersectTriangle(a,r,s,!0,l):h=i.intersectTriangle(s,r,a,t.side===Fi,l),h===null)return null;ol.copy(l),ol.applyMatrix4(e.matrixWorld);let u=n.ray.origin.distanceTo(ol);return u<n.near||u>n.far?null:{distance:u,point:ol.clone(),object:e}}function al(e,t,n,i,s,r,a,l,h,u){e.getVertexAttribute("position",l,Qa),e.getVertexAttribute("position",h,tl),e.getVertexAttribute("position",u,el);let d=R0(e,t,n,i,Qa,tl,el,$f);if(d){let p=new q;No.getBarycoord($f,Qa,tl,el,p),s&&(e.getVertexAttribute("uv",l,nl),e.getVertexAttribute("uv",h,il),e.getVertexAttribute("uv",u,sl),d.uv=new Nt().addScaledVector(nl,p.x).addScaledVector(il,p.y).addScaledVector(sl,p.z)),r&&(e.getVertexAttribute("uv1",l,nl),e.getVertexAttribute("uv1",h,il),e.getVertexAttribute("uv1",u,sl),d.uv1=new Nt().addScaledVector(nl,p.x).addScaledVector(il,p.y).addScaledVector(sl,p.z)),a&&(e.getVertexAttribute("normal",l,qf),e.getVertexAttribute("normal",h,Zf),e.getVertexAttribute("normal",u,Jf),d.normal=new q().addScaledVector(qf,p.x).addScaledVector(Zf,p.y).addScaledVector(Jf,p.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let m={a:l,b:h,c:u,normal:new q,materialIndex:0};No.getNormal(Qa,tl,el,m.normal),d.face=m,d.barycoord=p}return d}var Bo=class extends Vn{constructor(t=null,n=1,i=1,s,r,a,l,h,u=un,d=un,p,m){super(null,a,l,h,u,d,s,r,p,m),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends Un{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new Ze,Kf=new Ze,ll=[],jf=new Ii,L0=new Ze,bo=new We,To=new bs,Js=class extends We{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Rr),jf.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(jf)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Rr),To.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(To)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Kf.multiplyMatrices(i,Rr),bo.matrixWorld=Kf,bo.raycast(t,ll);for(let a=0,l=ll.length;a<l;a++){let h=ll[a];h.instanceId=r,h.object=this,n.push(h)}ll.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(s*this.count),s,this.count,ic,Yn));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<i.length;u++)a+=i[u];let l=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=l,r.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ys=new bs,D0=new Nt(.5,.5),cl=new q,Ts=class{constructor(t=new On,n=new On,i=new On,s=new On,r=new On,a=new On){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(n),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=li,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],h=r[2],u=r[3],d=r[4],p=r[5],m=r[6],g=r[7],y=r[8],b=r[9],v=r[10],x=r[11],T=r[12],A=r[13],E=r[14],I=r[15];if(s[0].setComponents(u-a,g-d,x-y,I-T).normalize(),s[1].setComponents(u+a,g+d,x+y,I+T).normalize(),s[2].setComponents(u+l,g+p,x+b,I+A).normalize(),s[3].setComponents(u-l,g-p,x-b,I-A).normalize(),i)s[4].setComponents(h,m,v,E).normalize(),s[5].setComponents(u-h,g-m,x-v,I-E).normalize();else if(s[4].setComponents(u-h,g-m,x-v,I-E).normalize(),n===li)s[5].setComponents(u+h,g+m,x+v,I+E).normalize();else if(n===Or)s[5].setComponents(h,m,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(t){Ys.center.set(0,0,0);let n=D0.distanceTo(t.center);return Ys.radius=.7071067811865476+n,Ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(cl.x=s.normal.x>0?t.max.x:t.min.x,cl.y=s.normal.y>0?t.max.y:t.min.y,cl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(cl)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Ze,Rl=class e{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ts),i[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Ts),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var Oo=class extends Vn{constructor(t=[],n=is,i,s,r,a,l,h,u,d){super(t,n,i,s,r,a,l,h,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends Vn{constructor(t,n,i,s,r,a,l,h,u){super(t,n,i,s,r,a,l,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ts=class extends Vn{constructor(t,n,i=Si,s,r,a,l=un,h=un,u,d=Pi,p=1){if(d!==Pi&&d!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:n,depth:p};super(m,s,r,a,l,h,d,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Uo=class extends ts{constructor(t,n=Si,i=is,s,r,a=un,l=un,h,u=Pi){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,n,i,s,r,a,l,h,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ko=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class e extends fn{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],d=[],p=[],m=0,g=0;y("z","y","x",-1,-1,i,n,t,a,r,0),y("z","y","x",1,-1,i,n,-t,a,r,1),y("x","z","y",1,1,t,i,n,s,a,2),y("x","z","y",1,-1,t,i,-n,s,a,3),y("x","y","z",1,-1,t,n,i,s,r,4),y("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2));function y(b,v,x,T,A,E,I,C,S,w,O){let F=E/S,U=I/w,H=E/2,z=I/2,W=C/2,Y=S+1,$=w+1,J=0,ut=0,nt=new q;for(let ot=0;ot<$;ot++){let vt=ot*U-z;for(let Lt=0;Lt<Y;Lt++){let tt=Lt*F-H;nt[b]=tt*T,nt[v]=vt*A,nt[x]=W,u.push(nt.x,nt.y,nt.z),nt[b]=0,nt[v]=0,nt[x]=C>0?1:-1,d.push(nt.x,nt.y,nt.z),p.push(Lt/S),p.push(1-ot/w),J+=1}}for(let ot=0;ot<w;ot++)for(let vt=0;vt<S;vt++){let Lt=m+vt+Y*ot,tt=m+vt+Y*(ot+1),Z=m+(vt+1)+Y*(ot+1),_t=m+(vt+1)+Y*ot;h.push(Lt,tt,_t),h.push(tt,Z,_t),ut+=6}l.addGroup(g,ut,O),g+=ut,m+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},zo=class e extends fn{constructor(t=1,n=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:r},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],h=[],u=[],d=n/2,p=Math.PI/2*t,m=n,g=2*p+m,y=i*2+r,b=s+1,v=new q,x=new q;for(let T=0;T<=y;T++){let A=0,E=0,I=0,C=0;if(T<=i){let O=T/i,F=O*Math.PI/2;E=-d-t*Math.cos(F),I=t*Math.sin(F),C=-t*Math.cos(F),A=O*p}else if(T<=i+r){let O=(T-i)/r;E=-d+O*n,I=t,C=0,A=p+O*m}else{let O=(T-i-r)/i,F=O*Math.PI/2;E=d+t*Math.sin(F),I=t*Math.cos(F),C=t*Math.sin(F),A=p+m+O*p}let S=Math.max(0,Math.min(1,A/g)),w=0;T===0?w=-.5/s:T===y&&(w=.5/s);for(let O=0;O<=s;O++){let F=O/s,U=F*Math.PI*2,H=Math.sin(U),z=Math.cos(U);x.x=-I*z,x.y=E,x.z=I*H,l.push(x.x,x.y,x.z),v.set(-I*z,C,I*H),v.normalize(),h.push(v.x,v.y,v.z),u.push(F+w,S)}if(T>0){let O=(T-1)*b;for(let F=0;F<s;F++){let U=O+F,H=O+F+1,z=T*b+F,W=T*b+F+1;a.push(U,H,z),a.push(H,W,z)}}}this.setIndex(a),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Vo=class e extends fn{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],l=[],h=[],u=new q,d=new Nt;a.push(0,0,0),l.push(0,0,1),h.push(.5,.5);for(let p=0,m=3;p<=n;p++,m+=3){let g=i+p/n*s;u.x=t*Math.cos(g),u.y=t*Math.sin(g),a.push(u.x,u.y,u.z),l.push(0,0,1),d.x=(a[m]/t+1)/2,d.y=(a[m+1]/t+1)/2,h.push(d.x,d.y)}for(let p=1;p<=n;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qn=class e extends fn{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,l=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],m=[],g=[],y=0,b=[],v=i/2,x=0;T(),a===!1&&(t>0&&A(!0),n>0&&A(!1)),this.setIndex(d),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(m,3)),this.setAttribute("uv",new Pe(g,2));function T(){let E=new q,I=new q,C=0,S=(n-t)/i;for(let w=0;w<=r;w++){let O=[],F=w/r,U=F*(n-t)+t;for(let H=0;H<=s;H++){let z=H/s,W=z*h+l,Y=Math.sin(W),$=Math.cos(W);I.x=U*Y,I.y=-F*i+v,I.z=U*$,p.push(I.x,I.y,I.z),E.set(Y,S,$).normalize(),m.push(E.x,E.y,E.z),g.push(z,1-F),O.push(y++)}b.push(O)}for(let w=0;w<s;w++)for(let O=0;O<r;O++){let F=b[O][w],U=b[O+1][w],H=b[O+1][w+1],z=b[O][w+1];(t>0||O!==0)&&(d.push(F,U,z),C+=3),(n>0||O!==r-1)&&(d.push(U,H,z),C+=3)}u.addGroup(x,C,0),x+=C}function A(E){let I=y,C=new Nt,S=new q,w=0,O=E===!0?t:n,F=E===!0?1:-1;for(let H=1;H<=s;H++)p.push(0,v*F,0),m.push(0,F,0),g.push(.5,.5),y++;let U=y;for(let H=0;H<=s;H++){let W=H/s*h+l,Y=Math.cos(W),$=Math.sin(W);S.x=O*$,S.y=v*F,S.z=O*Y,p.push(S.x,S.y,S.z),m.push(0,F,0),C.x=Y*.5+.5,C.y=$*.5*F+.5,g.push(C.x,C.y),y++}for(let H=0;H<s;H++){let z=I+H,W=U+H;E===!0?d.push(W,W+1,z):d.push(W+1,W,z),w+=3}u.addGroup(x,w,E===!0?1:2),x+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ee("Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,s=this.getPoint(0),r=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),n.push(r),s=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),s=0,r=i.length,a;n?a=n:a=t*i[r-1];let l=0,h=r-1,u;for(;l<=h;)if(s=Math.floor(l+(h-l)/2),u=i[s]-a,u<0)l=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,i[s]===a)return s/(r-1);let d=i[s],m=i[s+1]-d,g=(a-d)/m;return(s+g)/(r-1)}getTangent(t,n){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),h=n||(a.isVector2?new Nt:new q);return h.copy(l).sub(a).normalize(),h}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new q,s=[],r=[],a=[],l=new q,h=new Ze;for(let g=0;g<=t;g++){let y=g/t;s[g]=this.getTangentAt(y,new q)}r[0]=new q,a[0]=new q;let u=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),m=Math.abs(s[0].z);d<=u&&(u=d,i.set(1,0,0)),p<=u&&(u=p,i.set(0,1,0)),m<=u&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(Le(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(h.makeRotationAxis(l,y))}a[g].crossVectors(s[g],r[g])}if(n===!0){let g=Math.acos(Le(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(g=-g);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],g*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yr=class extends ti{constructor(t=0,n=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=n,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=h}getPoint(t,n=new Nt){let i=n,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),m=h-this.aX,g=u-this.aY;h=m*d-g*p+this.aX,u=m*p+g*d+this.aY}return i.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ll=class extends Yr{constructor(t,n,i,s,r,a){super(t,n,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bu(){let e=0,t=0,n=0,i=0;function s(r,a,l,h){e=r,t=l,n=-3*r+3*a-2*l-h,i=2*r-2*a+l+h}return{initCatmullRom:function(r,a,l,h,u){s(a,l,u*(l-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,l,h,u,d,p){let m=(a-r)/u-(l-r)/(u+d)+(l-a)/d,g=(l-a)/d-(h-a)/(d+p)+(h-l)/p;m*=d,g*=d,s(a,l,m,g)},calc:function(r){let a=r*r,l=a*r;return e+t*r+n*a+i*l}}}var td=new q,ed=new q,qh=new Bu,Zh=new Bu,Jh=new Bu,Mi=class extends ti{constructor(t=[],n=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=s}getPoint(t,n=new q){let i=n,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),h=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:h===0&&l===r-1&&(l=r-2,h=1);let u,d;this.closed||l>0?u=s[(l-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),u=ed);let p=s[l%r],m=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=td),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(p),g),b=Math.pow(p.distanceToSquared(m),g),v=Math.pow(m.distanceToSquared(d),g);b<1e-4&&(b=1),y<1e-4&&(y=b),v<1e-4&&(v=b),qh.initNonuniformCatmullRom(u.x,p.x,m.x,d.x,y,b,v),Zh.initNonuniformCatmullRom(u.y,p.y,m.y,d.y,y,b,v),Jh.initNonuniformCatmullRom(u.z,p.z,m.z,d.z,y,b,v)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(u.x,p.x,m.x,d.x,this.tension),Zh.initCatmullRom(u.y,p.y,m.y,d.y,this.tension),Jh.initCatmullRom(u.z,p.z,m.z,d.z,this.tension));return i.set(qh.calc(h),Zh.calc(h),Jh.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nd(e,t,n,i,s){let r=(i-t)*.5,a=(s-n)*.5,l=e*e,h=e*l;return(2*n-2*i+r+a)*h+(-3*n+3*i-2*r-a)*l+r*e+n}function F0(e,t){let n=1-e;return n*n*t}function N0(e,t){return 2*(1-e)*e*t}function B0(e,t){return e*e*t}function Co(e,t,n,i){return F0(e,t)+N0(e,n)+B0(e,i)}function O0(e,t){let n=1-e;return n*n*n*t}function U0(e,t){let n=1-e;return 3*n*n*e*t}function k0(e,t){return 3*(1-e)*e*e*t}function z0(e,t){return e*e*e*t}function Po(e,t,n,i,s){return O0(e,t)+U0(e,n)+k0(e,i)+z0(e,s)}var Ho=class extends ti{constructor(t=new Nt,n=new Nt,i=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new Nt){let i=n,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Po(t,s.x,r.x,a.x,l.x),Po(t,s.y,r.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Dl=class extends ti{constructor(t=new q,n=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=n,this.v2=i,this.v3=s}getPoint(t,n=new q){let i=n,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Po(t,s.x,r.x,a.x,l.x),Po(t,s.y,r.y,a.y,l.y),Po(t,s.z,r.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Go=class extends ti{constructor(t=new Nt,n=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=n}getPoint(t,n=new Nt){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new Nt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fl=class extends ti{constructor(t=new q,n=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=n}getPoint(t,n=new q){let i=n;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,n){return this.getPoint(t,n)}getTangent(t,n=new q){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,n){return this.getTangent(t,n)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends ti{constructor(t=new Nt,n=new Nt,i=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new Nt){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Co(t,s.x,r.x,a.x),Co(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends ti{constructor(t=new q,n=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=n,this.v2=i}getPoint(t,n=new q){let i=n,s=this.v0,r=this.v1,a=this.v2;return i.set(Co(t,s.x,r.x,a.x),Co(t,s.y,r.y,a.y),Co(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yo=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,n=new Nt){let i=n,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,h=s[a===0?a:a-1],u=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(nd(l,h.x,u.x,d.x,p.x),nd(l,h.y,u.y,d.y,p.y)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let s=this.points[n];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let s=t.points[n];this.points.push(new Nt().fromArray(s))}return this}},Nl=Object.freeze({__proto__:null,ArcCurve:Ll,CatmullRomCurve3:Mi,CubicBezierCurve:Ho,CubicBezierCurve3:Dl,EllipseCurve:Yr,LineCurve:Go,LineCurve3:Fl,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:Wo,SplineCurve:Yo}),Bl=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(n)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nl[i](n,t))}return this}getPoint(t,n){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,l=this.curves[r],h=l.getLength(),u=h===0?0:1-a/h;return l.getPointAt(u,n)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],n=0;for(let i=0,s=this.curves.length;i<s;i++)n+=this.curves[i].getLength(),t.push(n);return this.cacheLengths=t,t}getSpacedPoints(t=40){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return this.autoClose&&n.push(n[0]),n}getPoints(t=12){let n=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(l);for(let u=0;u<h.length;u++){let d=h[u];i&&i.equals(d)||(n.push(d),i=d)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(t){super.copy(t),this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let s=this.curves[n];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let n=0,i=t.curves.length;n<i;n++){let s=t.curves[n];this.curves.push(new Nl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},es=class extends Bl{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let n=1,i=t.length;n<i;n++)this.lineTo(t[n].x,t[n].y);return this}moveTo(t,n){return this.currentPoint.set(t,n),this}lineTo(t,n){let i=new Go(this.currentPoint.clone(),new Nt(t,n));return this.curves.push(i),this.currentPoint.set(t,n),this}quadraticCurveTo(t,n,i,s){let r=new Xo(this.currentPoint.clone(),new Nt(t,n),new Nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,n,i,s,r,a){let l=new Ho(this.currentPoint.clone(),new Nt(t,n),new Nt(i,s),new Nt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let n=[this.currentPoint.clone()].concat(t),i=new Yo(n);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,n,i,s,r,a){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+l,n+h,i,s,r,a),this}absarc(t,n,i,s,r,a){return this.absellipse(t,n,i,i,s,r,a),this}ellipse(t,n,i,s,r,a,l,h){let u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+u,n+d,i,s,r,a,l,h),this}absellipse(t,n,i,s,r,a,l,h){let u=new Yr(t,n,i,s,r,a,l,h);if(this.curves.length>0){let p=u.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(u);let d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ei=class extends es{constructor(t){super(t),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(t){let n=[];for(let i=0,s=this.holes.length;i<s;i++)n[i]=this.holes[i].getPoints(t);return n}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let s=this.holes[n];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let n=0,i=t.holes.length;n<i;n++){let s=t.holes[n];this.holes.push(new es().fromJSON(s))}return this}};function V0(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Qd(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let l,h,u;if(i&&(r=Y0(e,t,r,n)),e.length>80*n){l=e[0],h=e[1];let d=l,p=h;for(let m=n;m<s;m+=n){let g=e[m],y=e[m+1];g<l&&(l=g),y<h&&(h=y),g>d&&(d=g),y>p&&(p=y)}u=Math.max(d-l,p-h),u=u!==0?32767/u:0}return qo(r,a,n,l,h,u,0),a}function Qd(e,t,n,i,s){let r;if(s===ig(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=id(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=id(a/i|0,e[a],e[a+1],r);return r&&qr(r,r.next)&&(Jo(r),r=r.next),r}function $s(e,t){if(!e)return e;t||(t=e);let n=e,i;do if(i=!1,!n.steiner&&(qr(n,n.next)||hn(n.prev,n,n.next)===0)){if(Jo(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function qo(e,t,n,i,s,r,a){if(!e)return;!a&&r&&K0(e,i,s,r);let l=e;for(;e.prev!==e.next;){let h=e.prev,u=e.next;if(r?G0(e,i,s,r):H0(e)){t.push(h.i,e.i,u.i),Jo(e),e=u.next,l=u.next;continue}if(e=u,e===l){a?a===1?(e=X0($s(e),t),qo(e,t,n,i,s,r,2)):a===2&&W0(e,t,n,i,s,r):qo($s(e),t,n,i,s,r,1);break}}}function H0(e){let t=e.prev,n=e,i=e.next;if(hn(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,l=t.y,h=n.y,u=i.y,d=Math.min(s,r,a),p=Math.min(l,h,u),m=Math.max(s,r,a),g=Math.max(l,h,u),y=i.next;for(;y!==t;){if(y.x>=d&&y.x<=m&&y.y>=p&&y.y<=g&&wo(s,l,r,h,a,u,y.x,y.y)&&hn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function G0(e,t,n,i){let s=e.prev,r=e,a=e.next;if(hn(s,r,a)>=0)return!1;let l=s.x,h=r.x,u=a.x,d=s.y,p=r.y,m=a.y,g=Math.min(l,h,u),y=Math.min(d,p,m),b=Math.max(l,h,u),v=Math.max(d,p,m),x=eu(g,y,t,n,i),T=eu(b,v,t,n,i),A=e.prevZ,E=e.nextZ;for(;A&&A.z>=x&&E&&E.z<=T;){if(A.x>=g&&A.x<=b&&A.y>=y&&A.y<=v&&A!==s&&A!==a&&wo(l,d,h,p,u,m,A.x,A.y)&&hn(A.prev,A,A.next)>=0||(A=A.prevZ,E.x>=g&&E.x<=b&&E.y>=y&&E.y<=v&&E!==s&&E!==a&&wo(l,d,h,p,u,m,E.x,E.y)&&hn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;A&&A.z>=x;){if(A.x>=g&&A.x<=b&&A.y>=y&&A.y<=v&&A!==s&&A!==a&&wo(l,d,h,p,u,m,A.x,A.y)&&hn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;E&&E.z<=T;){if(E.x>=g&&E.x<=b&&E.y>=y&&E.y<=v&&E!==s&&E!==a&&wo(l,d,h,p,u,m,E.x,E.y)&&hn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function X0(e,t){let n=e;do{let i=n.prev,s=n.next.next;!qr(i,s)&&ep(i,n,n.next,s)&&Zo(i,s)&&Zo(s,i)&&(t.push(i.i,n.i,s.i),Jo(n),Jo(n.next),n=e=s),n=n.next}while(n!==e);return $s(n)}function W0(e,t,n,i,s,r){let a=e;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&tg(a,l)){let h=np(a,l);a=$s(a,a.next),h=$s(h,h.next),qo(a,t,n,i,s,r,0),qo(h,t,n,i,s,r,0);return}l=l.next}a=a.next}while(a!==e)}function Y0(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*i,h=r<a-1?t[r+1]*i:e.length,u=Qd(e,l,h,i,!1);u===u.next&&(u.steiner=!0),s.push(Q0(u))}s.sort(q0);for(let r=0;r<s.length;r++)n=Z0(s[r],n);return n}function q0(e,t){let n=e.x-t.x;if(n===0&&(n=e.y-t.y,n===0)){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}return n}function Z0(e,t){let n=J0(e,t);if(!n)return t;let i=np(n,e);return $s(i,i.next),$s(n,n.next)}function J0(e,t){let n=t,i=e.x,s=e.y,r=-1/0,a;if(qr(e,n))return n;do{if(qr(e,n.next))return n.next;if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let p=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(p<=i&&p>r&&(r=p,a=n.x<n.next.x?n:n.next,p===i))return a}n=n.next}while(n!==t);if(!a)return null;let l=a,h=a.x,u=a.y,d=1/0;n=a;do{if(i>=n.x&&n.x>=h&&i!==n.x&&tp(s<u?i:r,s,h,u,s<u?r:i,s,n.x,n.y)){let p=Math.abs(s-n.y)/(i-n.x);Zo(n,e)&&(p<d||p===d&&(n.x>a.x||n.x===a.x&&$0(a,n)))&&(a=n,d=p)}n=n.next}while(n!==l);return a}function $0(e,t){return hn(e.prev,e,t.prev)<0&&hn(t.next,e,e.next)<0}function K0(e,t,n,i){let s=e;do s.z===0&&(s.z=eu(s.x,s.y,t,n,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,j0(s)}function j0(e){let t,n=1;do{let i=e,s;e=null;let r=null;for(t=0;i;){t++;let a=i,l=0;for(let u=0;u<n&&(l++,a=a.nextZ,!!a);u++);let h=n;for(;l>0||h>0&&a;)l!==0&&(h===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,l--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:e=s,s.prevZ=r,r=s;i=a}r.nextZ=null,n*=2}while(t>1);return e}function eu(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Q0(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function tp(e,t,n,i,s,r,a,l){return(s-a)*(t-l)>=(e-a)*(r-l)&&(e-a)*(i-l)>=(n-a)*(t-l)&&(n-a)*(r-l)>=(s-a)*(i-l)}function wo(e,t,n,i,s,r,a,l){return!(e===a&&t===l)&&tp(e,t,n,i,s,r,a,l)}function tg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!eg(e,t)&&(Zo(e,t)&&Zo(t,e)&&ng(e,t)&&(hn(e.prev,e,t.prev)||hn(e,t.prev,t))||qr(e,t)&&hn(e.prev,e,e.next)>0&&hn(t.prev,t,t.next)>0)}function hn(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function qr(e,t){return e.x===t.x&&e.y===t.y}function ep(e,t,n,i){let s=ul(hn(e,t,n)),r=ul(hn(e,t,i)),a=ul(hn(n,i,e)),l=ul(hn(n,i,t));return!!(s!==r&&a!==l||s===0&&hl(e,n,t)||r===0&&hl(e,i,t)||a===0&&hl(n,e,i)||l===0&&hl(n,t,i))}function hl(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ul(e){return e>0?1:e<0?-1:0}function eg(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ep(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Zo(e,t){return hn(e.prev,e,e.next)<0?hn(e,t,e.next)>=0&&hn(e,e.prev,t)>=0:hn(e,t,e.prev)<0||hn(e,e.next,t)<0}function ng(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do n.y>r!=n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==e);return i}function np(e,t){let n=nu(e.i,e.x,e.y),i=nu(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function id(e,t,n,i){let s=nu(e,t,n);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Jo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function nu(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}var iu=class{static triangulate(t,n,i=2){return V0(t,n,i)}},qs=class e{static area(t){let n=t.length,i=0;for(let s=n-1,r=0;r<n;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(t,n){let i=[],s=[],r=[];sd(t),rd(i,t);let a=t.length;n.forEach(sd);for(let h=0;h<n.length;h++)s.push(a),a+=n[h].length,rd(i,n[h]);let l=iu.triangulate(i,s);for(let h=0;h<l.length;h+=3)r.push(l.slice(h,h+3));return r}};function sd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function rd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ni=class e extends fn{constructor(t=new ei([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:n},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];a(u)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function a(l){let h=[],u=n.curveSegments!==void 0?n.curveSegments:12,d=n.steps!==void 0?n.steps:1,p=n.depth!==void 0?n.depth:1,m=n.bevelEnabled!==void 0?n.bevelEnabled:!0,g=n.bevelThickness!==void 0?n.bevelThickness:.2,y=n.bevelSize!==void 0?n.bevelSize:g-.1,b=n.bevelOffset!==void 0?n.bevelOffset:0,v=n.bevelSegments!==void 0?n.bevelSegments:3,x=n.extrudePath,T=n.UVGenerator!==void 0?n.UVGenerator:sg,A,E=!1,I,C,S,w;if(x){A=x.getSpacedPoints(d),E=!0,m=!1;let dt=x.isCatmullRomCurve3?x.closed:!1;I=x.computeFrenetFrames(d,dt),C=new q,S=new q,w=new q}m||(v=0,g=0,y=0,b=0);let O=l.extractPoints(u),F=O.shape,U=O.holes;!qs.isClockWise(F)&&(F=F.reverse());for(let dt=0,ct=U.length;dt<ct;dt++){let At=U[dt];qs.isClockWise(At)&&(U[dt]=At.reverse())}function z(dt){let At=10000000000000001e-36,Vt=dt[0];for(let xt=1;xt<=dt.length;xt++){let ne=xt%dt.length,Gt=dt[ne],fe=Gt.x-Vt.x,Me=Gt.y-Vt.y,ce=fe*fe+Me*Me,B=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Vt.x),Math.abs(Vt.y)),bt=At*B*B;if(ce<=bt){dt.splice(ne,1),xt--;continue}Vt=Gt}}z(F),U.forEach(z);let W=U.length,Y=F;for(let dt=0;dt<W;dt++){let ct=U[dt];F=F.concat(ct)}function $(dt,ct,At){return ct||Te("ExtrudeGeometry: vec does not exist"),dt.clone().addScaledVector(ct,At)}let J=F.length;function ut(dt,ct,At){let Vt,xt,ne,Gt=dt.x-ct.x,fe=dt.y-ct.y,Me=At.x-dt.x,ce=At.y-dt.y,B=Gt*Gt+fe*fe,bt=Gt*ce-fe*Me;if(Math.abs(bt)>Number.EPSILON){let yt=Math.sqrt(B),at=Math.sqrt(Me*Me+ce*ce),pt=ct.x-fe/yt,oe=ct.y+Gt/yt,$t=At.x-ce/at,jt=At.y+Me/at,N=(($t-pt)*ce-(jt-oe)*Me)/(Gt*ce-fe*Me);Vt=pt+Gt*N-dt.x,xt=oe+fe*N-dt.y;let R=Vt*Vt+xt*xt;if(R<=2)return new Nt(Vt,xt);ne=Math.sqrt(R/2)}else{let yt=!1;Gt>Number.EPSILON?Me>Number.EPSILON&&(yt=!0):Gt<-Number.EPSILON?Me<-Number.EPSILON&&(yt=!0):Math.sign(fe)===Math.sign(ce)&&(yt=!0),yt?(Vt=-fe,xt=Gt,ne=Math.sqrt(B)):(Vt=Gt,xt=fe,ne=Math.sqrt(B/2))}return new Nt(Vt/ne,xt/ne)}let nt=[];for(let dt=0,ct=Y.length,At=ct-1,Vt=dt+1;dt<ct;dt++,At++,Vt++)At===ct&&(At=0),Vt===ct&&(Vt=0),nt[dt]=ut(Y[dt],Y[At],Y[Vt]);let ot=[],vt,Lt=nt.concat();for(let dt=0,ct=W;dt<ct;dt++){let At=U[dt];vt=[];for(let Vt=0,xt=At.length,ne=xt-1,Gt=Vt+1;Vt<xt;Vt++,ne++,Gt++)ne===xt&&(ne=0),Gt===xt&&(Gt=0),vt[Vt]=ut(At[Vt],At[ne],At[Gt]);ot.push(vt),Lt=Lt.concat(vt)}let tt;if(v===0)tt=qs.triangulateShape(Y,U);else{let dt=[],ct=[];for(let At=0;At<v;At++){let Vt=At/v,xt=g*Math.cos(Vt*Math.PI/2),ne=y*Math.sin(Vt*Math.PI/2)+b;for(let Gt=0,fe=Y.length;Gt<fe;Gt++){let Me=$(Y[Gt],nt[Gt],ne);Yt(Me.x,Me.y,-xt),Vt===0&&dt.push(Me)}for(let Gt=0,fe=W;Gt<fe;Gt++){let Me=U[Gt];vt=ot[Gt];let ce=[];for(let B=0,bt=Me.length;B<bt;B++){let yt=$(Me[B],vt[B],ne);Yt(yt.x,yt.y,-xt),Vt===0&&ce.push(yt)}Vt===0&&ct.push(ce)}}tt=qs.triangulateShape(dt,ct)}let Z=tt.length,_t=y+b;for(let dt=0;dt<J;dt++){let ct=m?$(F[dt],Lt[dt],_t):F[dt];E?(S.copy(I.normals[0]).multiplyScalar(ct.x),C.copy(I.binormals[0]).multiplyScalar(ct.y),w.copy(A[0]).add(S).add(C),Yt(w.x,w.y,w.z)):Yt(ct.x,ct.y,0)}for(let dt=1;dt<=d;dt++)for(let ct=0;ct<J;ct++){let At=m?$(F[ct],Lt[ct],_t):F[ct];E?(S.copy(I.normals[dt]).multiplyScalar(At.x),C.copy(I.binormals[dt]).multiplyScalar(At.y),w.copy(A[dt]).add(S).add(C),Yt(w.x,w.y,w.z)):Yt(At.x,At.y,p/d*dt)}for(let dt=v-1;dt>=0;dt--){let ct=dt/v,At=g*Math.cos(ct*Math.PI/2),Vt=y*Math.sin(ct*Math.PI/2)+b;for(let xt=0,ne=Y.length;xt<ne;xt++){let Gt=$(Y[xt],nt[xt],Vt);Yt(Gt.x,Gt.y,p+At)}for(let xt=0,ne=U.length;xt<ne;xt++){let Gt=U[xt];vt=ot[xt];for(let fe=0,Me=Gt.length;fe<Me;fe++){let ce=$(Gt[fe],vt[fe],Vt);E?Yt(ce.x,ce.y+A[d-1].y,A[d-1].x+At):Yt(ce.x,ce.y,p+At)}}}It(),zt();function It(){let dt=s.length/3;if(m){let ct=0,At=J*ct;for(let Vt=0;Vt<Z;Vt++){let xt=tt[Vt];ae(xt[2]+At,xt[1]+At,xt[0]+At)}ct=d+v*2,At=J*ct;for(let Vt=0;Vt<Z;Vt++){let xt=tt[Vt];ae(xt[0]+At,xt[1]+At,xt[2]+At)}}else{for(let ct=0;ct<Z;ct++){let At=tt[ct];ae(At[2],At[1],At[0])}for(let ct=0;ct<Z;ct++){let At=tt[ct];ae(At[0]+J*d,At[1]+J*d,At[2]+J*d)}}i.addGroup(dt,s.length/3-dt,0)}function zt(){let dt=s.length/3,ct=0;Ct(Y,ct),ct+=Y.length;for(let At=0,Vt=U.length;At<Vt;At++){let xt=U[At];Ct(xt,ct),ct+=xt.length}i.addGroup(dt,s.length/3-dt,1)}function Ct(dt,ct){let At=dt.length;for(;--At>=0;){let Vt=At,xt=At-1;xt<0&&(xt=dt.length-1);for(let ne=0,Gt=d+v*2;ne<Gt;ne++){let fe=J*ne,Me=J*(ne+1),ce=ct+Vt+fe,B=ct+xt+fe,bt=ct+xt+Me,yt=ct+Vt+Me;qt(ce,B,bt,yt)}}}function Yt(dt,ct,At){h.push(dt),h.push(ct),h.push(At)}function ae(dt,ct,At){Kt(dt),Kt(ct),Kt(At);let Vt=s.length/3,xt=T.generateTopUV(i,s,Vt-3,Vt-2,Vt-1);re(xt[0]),re(xt[1]),re(xt[2])}function qt(dt,ct,At,Vt){Kt(dt),Kt(ct),Kt(Vt),Kt(ct),Kt(At),Kt(Vt);let xt=s.length/3,ne=T.generateSideWallUV(i,s,xt-6,xt-3,xt-2,xt-1);re(ne[0]),re(ne[1]),re(ne[3]),re(ne[1]),re(ne[2]),re(ne[3])}function Kt(dt){s.push(h[dt*3+0]),s.push(h[dt*3+1]),s.push(h[dt*3+2])}function re(dt){r.push(dt.x),r.push(dt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return rg(n,i,t)}static fromJSON(t,n){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=n[t.shapes[r]];i.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nl[s.type]().fromJSON(s)),new e(i,t.options)}},sg={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],l=t[i*3],h=t[i*3+1],u=t[s*3],d=t[s*3+1];return[new Nt(r,a),new Nt(l,h),new Nt(u,d)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],l=t[n*3+1],h=t[n*3+2],u=t[i*3],d=t[i*3+1],p=t[i*3+2],m=t[s*3],g=t[s*3+1],y=t[s*3+2],b=t[r*3],v=t[r*3+1],x=t[r*3+2];return Math.abs(l-d)<Math.abs(a-u)?[new Nt(a,1-h),new Nt(u,1-p),new Nt(m,1-y),new Nt(b,1-x)]:[new Nt(l,1-h),new Nt(d,1-p),new Nt(g,1-y),new Nt(v,1-x)]}};function rg(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var $o=class e extends fn{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Le(s,0,Math.PI*2);let r=[],a=[],l=[],h=[],u=[],d=1/n,p=new q,m=new Nt,g=new q,y=new q,b=new q,v=0,x=0;for(let T=0;T<=t.length-1;T++)switch(T){case 0:v=t[T+1].x-t[T].x,x=t[T+1].y-t[T].y,g.x=x*1,g.y=-v,g.z=x*0,b.copy(g),g.normalize(),h.push(g.x,g.y,g.z);break;case t.length-1:b.normalize(),h.push(b.x,b.y,b.z);break;default:v=t[T+1].x-t[T].x,x=t[T+1].y-t[T].y,g.x=x*1,g.y=-v,g.z=x*0,y.copy(g),g.x+=b.x,g.y+=b.y,g.z+=b.z,g.normalize(),h.push(g.x,g.y,g.z),b.copy(y)}for(let T=0;T<=n;T++){let A=i+T*d*s,E=Math.sin(A),I=Math.cos(A);for(let C=0;C<=t.length-1;C++){p.x=t[C].x*E,p.y=t[C].y,p.z=t[C].x*I,a.push(p.x,p.y,p.z),m.x=T/n,m.y=C/(t.length-1),l.push(m.x,m.y);let S=h[3*C+0]*E,w=h[3*C+1],O=h[3*C+0]*I;u.push(S,w,O)}}for(let T=0;T<n;T++)for(let A=0;A<t.length-1;A++){let E=A+T*t.length,I=E,C=E+t.length,S=E+t.length+1,w=E+1;r.push(I,C,w),r.push(S,w,C)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(l,2)),this.setAttribute("normal",new Pe(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var Li=class e extends fn{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,l=Math.floor(i),h=Math.floor(s),u=l+1,d=h+1,p=t/l,m=n/h,g=[],y=[],b=[],v=[];for(let x=0;x<d;x++){let T=x*m-a;for(let A=0;A<u;A++){let E=A*p-r;y.push(E,-T,0),b.push(0,0,1),v.push(A/l),v.push(1-x/h)}}for(let x=0;x<h;x++)for(let T=0;T<l;T++){let A=T+u*x,E=T+u*(x+1),I=T+1+u*(x+1),C=T+1+u*x;g.push(A,E,C),g.push(E,I,C)}this.setIndex(g),this.setAttribute("position",new Pe(y,3)),this.setAttribute("normal",new Pe(b,3)),this.setAttribute("uv",new Pe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var Xn=class e extends fn{constructor(t=1,n=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let h=Math.min(a+l,Math.PI),u=0,d=[],p=new q,m=new q,g=[],y=[],b=[],v=[];for(let x=0;x<=i;x++){let T=[],A=x/i,E=a+A*l,I=t*Math.cos(E),C=Math.sqrt(t*t-I*I),S=0;x===0&&a===0?S=.5/n:x===i&&h===Math.PI&&(S=-.5/n);for(let w=0;w<=n;w++){let O=w/n,F=s+O*r;p.x=-C*Math.cos(F),p.y=I,p.z=C*Math.sin(F),y.push(p.x,p.y,p.z),m.copy(p).normalize(),b.push(m.x,m.y,m.z),v.push(O+S,1-A),T.push(u++)}d.push(T)}for(let x=0;x<i;x++)for(let T=0;T<n;T++){let A=d[x][T+1],E=d[x][T],I=d[x+1][T],C=d[x+1][T+1];(x!==0||a>0)&&g.push(A,E,C),(x!==i-1||h<Math.PI)&&g.push(E,I,C)}this.setIndex(g),this.setAttribute("position",new Pe(y,3)),this.setAttribute("normal",new Pe(b,3)),this.setAttribute("uv",new Pe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zr=class e extends fn{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let h=[],u=[],d=[],p=[],m=new q,g=new q,y=new q;for(let b=0;b<=i;b++){let v=a+b/i*l;for(let x=0;x<=s;x++){let T=x/s*r;g.x=(t+n*Math.cos(v))*Math.cos(T),g.y=(t+n*Math.cos(v))*Math.sin(T),g.z=n*Math.sin(v),u.push(g.x,g.y,g.z),m.x=t*Math.cos(T),m.y=t*Math.sin(T),y.subVectors(g,m).normalize(),d.push(y.x,y.y,y.z),p.push(x/s),p.push(b/i)}}for(let b=1;b<=i;b++)for(let v=1;v<=s;v++){let x=(s+1)*b+v-1,T=(s+1)*(b-1)+v-1,A=(s+1)*(b-1)+v,E=(s+1)*b+v;h.push(x,T,E),h.push(T,A,E)}this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Di=class e extends fn{constructor(t=new Wo(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),n=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:n,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(n,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new q,h=new q,u=new Nt,d=new q,p=[],m=[],g=[],y=[];b(),this.setIndex(y),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(m,3)),this.setAttribute("uv",new Pe(g,2));function b(){for(let A=0;A<n;A++)v(A);v(r===!1?n:0),T(),x()}function v(A){d=t.getPointAt(A/n,d);let E=a.normals[A],I=a.binormals[A];for(let C=0;C<=s;C++){let S=C/s*Math.PI*2,w=Math.sin(S),O=-Math.cos(S);h.x=O*E.x+w*I.x,h.y=O*E.y+w*I.y,h.z=O*E.z+w*I.z,h.normalize(),m.push(h.x,h.y,h.z),l.x=d.x+i*h.x,l.y=d.y+i*h.y,l.z=d.z+i*h.z,p.push(l.x,l.y,l.z)}}function x(){for(let A=1;A<=n;A++)for(let E=1;E<=s;E++){let I=(s+1)*(A-1)+(E-1),C=(s+1)*A+(E-1),S=(s+1)*A+E,w=(s+1)*(A-1)+E;y.push(I,C,w),y.push(C,S,w)}}function T(){for(let A=0;A<=n;A++)for(let E=0;E<=s;E++)u.x=A/n,u.y=E/s,g.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new e(new Nl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ko=class extends Ri{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ce(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function sr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(od(s))s.isRenderTargetTexture?(Ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(od(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Ln(e){let t={};for(let n=0;n<e.length;n++){let i=sr(e[n]);for(let s in i)t[s]=i[s]}return t}function od(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function og(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ou(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}var ip={clone:sr,merge:Ln},ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ag,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=og(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ol=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},je=class extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jo=class extends Ri{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=jl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ul=class extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lr(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function fl(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ws=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=n[++i],t<s)break t}a=n.length;break e}if(!(t>=r)){let l=n[1];t<l&&(i=2,r=l);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=n[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let l=i+a>>>1;t<n[l]?a=l:i=l+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends ws{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jh,endingEnd:jh}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],h=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,l=2*n-i;break;case tu:r=s.length-2,l=n+s[r]-s[r+1];break;default:r=t,l=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Qh:a=t,h=2*i-n;break;case tu:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=n}let u=(i-n)*.5,d=this.valueSize;this._weightPrev=u/(n-l),this._weightNext=u/(h-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,d=this._offsetPrev,p=this._offsetNext,m=this._weightPrev,g=this._weightNext,y=(i-n)/(s-n),b=y*y,v=b*y,x=-m*v+2*m*b-m*y,T=(1+m)*v+(-1.5-2*m)*b+(-.5+m)*y+1,A=(-1-g)*v+(1.5+g)*b+.5*y,E=g*v-g*b;for(let I=0;I!==l;++I)r[I]=x*a[d+I]+T*a[u+I]+A*a[h+I]+E*a[p+I];return r}},Vl=class extends ws{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,d=(i-n)/(s-n),p=1-d;for(let m=0;m!==l;++m)r[m]=a[u+m]*p+a[h+m]*d;return r}},Hl=class extends ws{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gl=class extends ws{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=t*l,u=h-l,d=this.inTangents,p=this.outTangents;if(!d||!p){let y=(i-n)/(s-n),b=1-y;for(let v=0;v!==l;++v)r[v]=a[u+v]*b+a[h+v]*y;return r}let m=l*2,g=t-1;for(let y=0;y!==l;++y){let b=a[u+y],v=a[h+y],x=g*m+y*2,T=p[x],A=p[x+1],E=t*m+y*2,I=d[E],C=d[E+1],S=hg(i,n,T,I,s);r[y]=sp(S,b,A,C,v)}return r}};function sp(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function cg(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function hg(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let l=sp(r,t,n,i,s)-e;if(Math.abs(l)<1e-10)break;let h=cg(r,t,n,i,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-l/h))}return r}var si=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(n,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),fl(t.settings)&&(i.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Gl(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Io:n=this.InterpolantFactoryMethodDiscrete;break;case Al:n=this.InterpolantFactoryMethodLinear;break;case gl:n=this.InterpolantFactoryMethodSmooth;break;case Kh:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ee("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return gl;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;fl(this.settings)&&(ad(this.settings.inTangents,t),ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;fl(this.settings)&&(ld(this.settings.inTangents,t),ld(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let h=i[l];if(typeof h=="number"&&isNaN(h)){Te("KeyframeTrack: Time is not a valid number.",this,l,h),t=!1;break}if(a!==null&&a>h){Te("KeyframeTrack: Out of order keys.",this,l,h,a),t=!1;break}a=h}if(s!==void 0&&jm(s))for(let l=0,h=s.length;l!==h;++l){let u=s[l];if(isNaN(u)){Te("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gl,r=t.length-1,a=1;for(let l=1;l<r;++l){let h=!1,u=t[l],d=t[l+1];if(u!==d&&(l!==1||u!==t[0]))if(s)h=!0;else{let p=l*i,m=p-i,g=p+i;for(let y=0;y!==i;++y){let b=n[p+y];if(b!==n[m+y]||b!==n[g+y]){h=!0;break}}}if(h){if(l!==a){t[a]=t[l];let p=l*i,m=a*i;for(let g=0;g!==i;++g)n[m+g]=n[p+g]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,h=a*i,u=0;u!==i;++u)n[h+u]=n[l+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ad(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function ld(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Al;var As=class extends si{constructor(t,n,i){super(t,n,i)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Io;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends si{constructor(t,n,i,s){super(t,n,i,s)}};Xl.prototype.ValueTypeName="color";var Wl=class extends si{constructor(t,n,i,s){super(t,n,i,s)}};Wl.prototype.ValueTypeName="number";var Yl=class extends ws{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,h=(i-n)/(s-n),u=t*l;for(let d=u+l;u!==d;u+=4)zn.slerpFlat(r,0,a,u-l,a,u,h);return r}},Qo=class extends si{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var Es=class extends si{constructor(t,n,i){super(t,n,i)}};Es.prototype.ValueTypeName="string";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Io;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends si{constructor(t,n,i,s){super(t,n,i,s)}};ql.prototype.ValueTypeName="vector";var Zl=class{constructor(t,n,i){let s=this,r=!1,a=0,l=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),h?h(d):d},this.setURLModifier=function(d){return h=d,this},this.addHandler=function(d,p){return u.push(d,p),this},this.removeHandler=function(d){let p=u.indexOf(d);return p!==-1&&u.splice(p,2),this},this.getHandler=function(d){for(let p=0,m=u.length;p<m;p+=2){let g=u[p],y=u[p+1];if(g.global&&(g.lastIndex=0),g.test(d))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rp=new Zl,Jl=class{constructor(t){this.manager=t!==void 0?t:rp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends Hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var $h=new Ze,cd=new q,hd=new q,ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;cd.setFromMatrixPosition(t.matrixWorld),n.position.copy(cd),hd.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(hd),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){$h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix($h,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?n.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+h,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),n.multiply($h)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},dl=new q,pl=new zn,Ai=new q,na=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(dl,pl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){let s=super.updateWorldMatrix(t,n,i);return this.matrixWorld.decompose(dl,pl,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xs=new q,ud=new Nt,fd=new Nt,Rn=class extends na{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=kr*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xs.x,xs.y).multiplyScalar(-t/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-t/xs.z)}getViewSize(t,n){return this.getViewBounds(t,ud,fd),n.subVectors(fd,ud)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Ao*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,n-=a.offsetY*i/u,s*=a.width/h,i*=a.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var su=class extends ea{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},ia=class extends ta{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new su}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},Ks=class extends na{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+n,h=s-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,l-=d*this.view.offsetY,h=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},ru=class extends ea{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends ta{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new ru}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}};var Dr=-90,Fr=1,$r=class extends Hn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Dr,Fr,t,n);s.layers=this.layers,this.add(s);let r=new Rn(Dr,Fr,t,n);r.layers=this.layers,this.add(r);let a=new Rn(Dr,Fr,t,n);a.layers=this.layers,this.add(a);let l=new Rn(Dr,Fr,t,n);l.layers=this.layers,this.add(l);let h=new Rn(Dr,Fr,t,n);h.layers=this.layers,this.add(h);let u=new Rn(Dr,Fr,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,l,h]=n;for(let u of n)this.remove(u);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,h,u,d]=this.children,p=t.getRenderTarget(),m=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(n,d),t.setRenderTarget(p,m,g),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},$l=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uu="\\[\\]\\.:\\/",ug=new RegExp("["+Uu+"]","g"),ku="[^"+Uu+"]",fg="[^"+Uu.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",ku),pg=/(WCOD+)?/.source.replace("WCOD",fg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ku),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ku),_g=new RegExp("^"+dg+pg+mg+gg+"$"),yg=["material","materials","bones","map"],ml=["__proto__","constructor","prototype"],ou=class{constructor(t,n,i){let s=i||an.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},an=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(t){let n=_g.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===n||l.uuid===n)return l;let h=i(l.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(ml.includes(i)||ml.includes(n.objectIndex)||ml.includes(s)||ml.includes(r)){Te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){Te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=n.nodeName;Te("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};an.Composite=ou;an.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};an.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};an.prototype.GetterByBindingType=[an.prototype._getValue_direct,an.prototype._getValue_array,an.prototype._getValue_arrayElement,an.prototype._getValue_toArray];an.prototype.SetterByBindingTypeAndVersioning=[[an.prototype._setValue_direct,an.prototype._setValue_direct_setNeedsUpdate,an.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[an.prototype._setValue_array,an.prototype._setValue_array_setNeedsUpdate,an.prototype._setValue_array_setMatrixWorldNeedsUpdate],[an.prototype._setValue_arrayElement,an.prototype._setValue_arrayElement_setNeedsUpdate,an.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[an.prototype._setValue_fromArray,an.prototype._setValue_fromArray_setNeedsUpdate,an.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BM=new Float32Array(1);var dd=new Ze,sa=class{constructor(t,n,i=0,s=1/0){this.ray=new Zs(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new Vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Te("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return dd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dd),this}intersectObject(t,n=!0,i=[]){return au(t,this,i,n),i.sort(pd),i}intersectObjects(t,n=!0,i=[]){for(let s=0,r=t.length;s<r;s++)au(t[s],this,i,n);return i.sort(pd),i}};function pd(e,t){return e.distance-t.distance}function au(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let r=e.children;for(let a=0,l=r.length;a<l;a++)au(r[a],t,n,!0)}}var Kr=class{constructor(t=1,n=0,i=0){this.radius=t,this.phi=n,this.theta=i}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Le(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var lu=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};var ra=class extends xi{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function zu(e,t,n,i){let s=vg(i);switch(n){case Eu:return e*t;case ic:return e*t/s.components*s.byteLength;case sc:return e*t/s.components*s.byteLength;case Rs:return e*t*2/s.components*s.byteLength;case rc:return e*t*2/s.components*s.byteLength;case Cu:return e*t*3/s.components*s.byteLength;case bi:return e*t*4/s.components*s.byteLength;case oc:return e*t*4/s.components*s.byteLength;case ca:case ha:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ua:case fa:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lc:case hc:return Math.max(e,16)*Math.max(t,8)/4;case ac:case cc:return Math.max(e,8)*Math.max(t,8)/2;case uc:case fc:case pc:case mc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dc:case da:case gc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Rc:case Lc:case Dc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Fc:case Nc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case pa:case Bc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function vg(e){switch(e){case Wn:case bu:return{byteLength:1,components:1};case to:case Tu:case ri:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case Si:case tc:case Yn:return{byteLength:4,components:1};case wu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ep(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Ag(e){let t=new WeakMap;function n(h,u){let d=h.array,p=h.usage,m=d.byteLength,g=e.createBuffer();e.bindBuffer(u,g),e.bufferData(u,d,p),h.onUploadCallback();let y;if(d instanceof Float32Array)y=e.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)y=e.HALF_FLOAT;else if(d instanceof Uint16Array)y=e.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=e.SHORT;else if(d instanceof Uint32Array)y=e.UNSIGNED_INT;else if(d instanceof Int32Array)y=e.INT;else if(d instanceof Int8Array)y=e.BYTE;else if(d instanceof Uint8Array)y=e.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function i(h,u,d){let p=u.array,m=u.updateRanges;if(e.bindBuffer(d,h),m.length===0)e.bufferSubData(d,0,p);else{m.sort(s);let g=0;for(let y=1;y<m.length;y++){let b=m[g],v=m[y];v.start<=b.start+b.count+1?b.count=Math.max(b.count,v.start+v.count-b.start):(++g,m[g]=v)}m.length=g+1;for(let y=0,b=m.length;y<b;y++){let v=m[y];e.bufferSubData(d,v.start*p.BYTES_PER_ELEMENT,p,v.start,v.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(h,u){return h.start-u.start}function r(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function a(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=t.get(h);u&&(e.deleteBuffer(u.buffer),t.delete(h))}function l(h,u){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let p=t.get(h);(!p||p.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=t.get(h);if(d===void 0)t.set(h,n(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,h,u),d.version=h.version}}return{get:r,remove:a,update:l}}var Eg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cg=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dg=`#ifdef USE_AOMAP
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
#endif`,Fg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Bg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Vg=`#ifdef USE_BUMPMAP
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Kg=`vec3 transformedNormal = objectNormal;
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
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n_="gl_FragColor = linearToOutputTexel( gl_FragColor );",i_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,s_=`#ifdef USE_ENVMAP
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
#endif`,r_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o_=`#ifdef USE_ENVMAP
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
#endif`,a_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,l_=`#ifdef USE_ENVMAP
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
#endif`,c_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,h_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d_=`#ifdef USE_GRADIENTMAP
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
}`,p_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,__=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,y_=`#ifdef USE_ANISOTROPY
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
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b_=`PhysicalMaterial material;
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
#endif`,T_=`uniform sampler2D dfgLUT;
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
}`,w_=`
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
#endif`,A_=`#if defined( RE_IndirectDiffuse )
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B_=`#if defined( USE_POINTS_UV )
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
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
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
#endif`,V_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,W_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J_=`#ifdef USE_NORMALMAP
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
#endif`,$_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ey=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ry=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ay=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uy=`float getShadowMask() {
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
}`,fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ey=`uniform sampler2D t2D;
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Py=`uniform float backgroundBlurriness;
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
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ry=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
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
}`,Dy=`#if DEPTH_PACKING == 3200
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
}`,Fy=`#define DISTANCE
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
}`,Ny=`#define DISTANCE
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uy=`uniform float scale;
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
}`,ky=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Hy=`#define LAMBERT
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
}`,Gy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,Wy=`#define MATCAP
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
}`,Yy=`#define NORMAL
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
}`,qy=`#define NORMAL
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
}`,Zy=`#define PHONG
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
}`,Jy=`#define PHONG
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
}`,$y=`#define STANDARD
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
}`,Ky=`#define STANDARD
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
}`,jy=`#define TOON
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
}`,Qy=`#define TOON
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
}`,tv=`uniform float size;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,Ne={alphahash_fragment:Eg,alphahash_pars_fragment:Cg,alphamap_fragment:Pg,alphamap_pars_fragment:Ig,alphatest_fragment:Rg,alphatest_pars_fragment:Lg,aomap_fragment:Dg,aomap_pars_fragment:Fg,batching_pars_vertex:Ng,batching_vertex:Bg,begin_vertex:Og,beginnormal_vertex:Ug,bsdfs:kg,iridescence_fragment:zg,bumpmap_pars_fragment:Vg,clipping_planes_fragment:Hg,clipping_planes_pars_fragment:Gg,clipping_planes_pars_vertex:Xg,clipping_planes_vertex:Wg,color_fragment:Yg,color_pars_fragment:qg,color_pars_vertex:Zg,color_vertex:Jg,common:$g,defaultnormal_vertex:Kg,displacementmap_pars_vertex:jg,displacementmap_vertex:Qg,emissivemap_fragment:t_,emissivemap_pars_fragment:e_,colorspace_fragment:n_,colorspace_pars_fragment:i_,envmap_fragment:s_,envmap_common_pars_fragment:r_,envmap_pars_fragment:o_,envmap_pars_vertex:a_,envmap_physical_pars_fragment:y_,envmap_vertex:l_,fog_vertex:c_,fog_pars_vertex:h_,fog_fragment:u_,fog_pars_fragment:f_,gradientmap_pars_fragment:d_,lightmap_pars_fragment:p_,lights_lambert_fragment:m_,lights_lambert_pars_fragment:g_,lights_pars_begin:__,lights_toon_fragment:v_,lights_toon_pars_fragment:x_,lights_phong_fragment:M_,lights_phong_pars_fragment:S_,lights_physical_fragment:b_,lights_physical_pars_fragment:T_,lights_fragment_begin:w_,lights_fragment_maps:A_,lights_fragment_end:E_,lightprobes_pars_fragment:C_,logdepthbuf_fragment:P_,logdepthbuf_pars_fragment:I_,logdepthbuf_pars_vertex:R_,logdepthbuf_vertex:L_,map_fragment:D_,map_pars_fragment:F_,map_particle_fragment:N_,map_particle_pars_fragment:B_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:U_,morphinstance_vertex:k_,morphcolor_vertex:z_,morphnormal_vertex:V_,morphtarget_pars_vertex:H_,morphtarget_vertex:G_,normal_fragment_begin:X_,normal_fragment_maps:W_,normal_pars_fragment:Y_,normal_pars_vertex:q_,normal_vertex:Z_,normalmap_pars_fragment:J_,clearcoat_normal_fragment_begin:$_,clearcoat_normal_fragment_maps:K_,clearcoat_pars_fragment:j_,iridescence_pars_fragment:Q_,opaque_fragment:ty,packing:ey,premultiplied_alpha_fragment:ny,project_vertex:iy,dithering_fragment:sy,dithering_pars_fragment:ry,roughnessmap_fragment:oy,roughnessmap_pars_fragment:ay,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:cy,shadowmap_vertex:hy,shadowmask_pars_fragment:uy,skinbase_vertex:fy,skinning_pars_vertex:dy,skinning_vertex:py,skinnormal_vertex:my,specularmap_fragment:gy,specularmap_pars_fragment:_y,tonemapping_fragment:yy,tonemapping_pars_fragment:vy,transmission_fragment:xy,transmission_pars_fragment:My,uv_pars_fragment:Sy,uv_pars_vertex:by,uv_vertex:Ty,worldpos_vertex:wy,background_vert:Ay,background_frag:Ey,backgroundCube_vert:Cy,backgroundCube_frag:Py,cube_vert:Iy,cube_frag:Ry,depth_vert:Ly,depth_frag:Dy,distance_vert:Fy,distance_frag:Ny,equirect_vert:By,equirect_frag:Oy,linedashed_vert:Uy,linedashed_frag:ky,meshbasic_vert:zy,meshbasic_frag:Vy,meshlambert_vert:Hy,meshlambert_frag:Gy,meshmatcap_vert:Xy,meshmatcap_frag:Wy,meshnormal_vert:Yy,meshnormal_frag:qy,meshphong_vert:Zy,meshphong_frag:Jy,meshphysical_vert:$y,meshphysical_frag:Ky,meshtoon_vert:jy,meshtoon_frag:Qy,points_vert:tv,points_frag:ev,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},va=class extends wn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oo(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:ns});r.uniforms.tEquirect.value=n;let a=new We(s,r),l=n.minFilter;return n.minFilter===er&&(n.minFilter=kn),new $r(1,10,this).update(t,a),n.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},zc=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new $r(1,10,null),this._boxMesh=new We(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,n){let i;return t.mapping===is||t.mapping===Is?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=op(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(n,0,i),n}render(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vc(e,t,n){return new va(e,{minFilter:er,generateMipmaps:t,type:ri,colorSpace:Ro,depthBuffer:n})}function io(e,t,n){return new ii({name:e,uniforms:t,vertexShader:Ne.cube_vert,fragmentShader:n,side:An,blending:ns,depthTest:!1,depthWrite:!1})}function op(e){return io(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ap(e){return io(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ov=256,lp=256,av=512,Gu=class{constructor(t){this._cubeMapGenerator=new zc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ga(6/r),16),ov),l=Math.min(2*a,lp),h=2/l,u=2/a,d=Math.max(Math.sqrt(Math.max(r*r-u*u/3-h*h/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Vc(a,!1,!1),i.texture.minFilter=kn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=lv());let m=this._blurMaterial.uniforms;return m.envMap.value=p.texture,m.falloff.value=-.5/(d*d),m.level.value=Math.log2(p.width/l),m.sourceSize.value=l,m.radius.value=a>16?Math.ceil(4*d/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let n=t.image,s=t.mapping===is||t.mapping===Is?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(ga(s),lp),av);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function lv(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var se={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Re}},envmap:{envMap:{value:null},envMapRotation:{value:new Re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Re},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0},uvTransform:{value:new Re}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Re},alphaMap:{value:null},alphaMapTransform:{value:new Re},alphaTest:{value:0}}},Ui={basic:{uniforms:Ln([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:Ln([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:Ln([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:Ln([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:Ln([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:Ln([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:Ln([se.points,se.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:Ln([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:Ln([se.common,se.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:Ln([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:Ln([se.sprite,se.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Re}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distance:{uniforms:Ln([se.common,se.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distance_vert,fragmentShader:Ne.distance_frag},shadow:{uniforms:Ln([se.lights,se.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};Ui.physical={uniforms:Ln([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Re},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Re},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Re},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Re},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Re},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Re}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};var Uc={r:0,b:0,g:0},cv=new Ze,Cp=new Re;Cp.set(-1,0,0,0,1,0,0,0,1);function hv(e,t,n,i,s,r){let a=new Ce(0),l=s===!0?0:1,h,u,d=null,p=0,m=null,g=new WeakMap,y=null;function b(I){let C=I.isScene===!0?I.background:null;if(C&&C.isTexture){let S=C.mapping;(S===is||S===Is||S===aa||S===la)&&I.backgroundBlurriness>0&&C.isPMREMTexture===!1?C=v(I):C=t.get(C)}return C}function v(I){let C=I.background,S=g.get(I);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},g.set(I,S));let w=I.backgroundBlurriness;if(S.texture!==C||S.version!==C.pmremVersion||S.blurriness!==w){let O=C.image;if(!(O&&(C.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;y===null&&(y=new Gu(e)),S.renderTarget=y.fromTexture(C,w,S.renderTarget),S.texture!==C&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),C.addEventListener("dispose",S.onTextureDispose),S.texture=C),S.version=C.pmremVersion,S.blurriness=w}return S.renderTarget.texture}function x(I){let C=!1,S=b(I);S===null?A(a,l):S&&S.isColor&&(A(S,1),C=!0);let w=e.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function T(I,C){let S=b(C);S&&S.isCubeTexture?(u===void 0&&(u=new We(new jn(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:sr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,O,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=S,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler(C.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Cp),u.material.toneMapped=He.getTransfer(S.colorSpace)!==$e,(d!==S||p!==S.version||m!==e.toneMapping)&&(u.material.needsUpdate=!0,d=S,p=S.version,m=e.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new We(new Li(2,2),new ii({name:"BackgroundMaterial",uniforms:sr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.toneMapped=He.getTransfer(S.colorSpace)!==$e,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||p!==S.version||m!==e.toneMapping)&&(h.material.needsUpdate=!0,d=S,p=S.version,m=e.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function A(I,C){I.getRGB(Uc,Ou(e)),n.buffers.color.setClear(Uc.r,Uc.g,Uc.b,C,r)}function E(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),g=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(I,C=1){a.set(I),l=C,A(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,A(a,l)},render:x,addToRenderList:T,dispose:E}}function uv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=m(null),r=s,a=!1;function l(U,H,z,W,Y){let $=!1,J=p(U,W,z,H);r!==J&&(r=J,u(r.object)),$=g(U,W,z,Y),$&&y(U,W,z,Y),Y!==null&&t.update(Y,e.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,E(U,H,z,W),Y!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function h(){return e.createVertexArray()}function u(U){return e.bindVertexArray(U)}function d(U){return e.deleteVertexArray(U)}function p(U,H,z,W){let Y=W.wireframe===!0,$=i[H.id];$===void 0&&($={},i[H.id]=$);let J=U.isInstancedMesh===!0?U.id:0,ut=$[J];ut===void 0&&(ut={},$[J]=ut);let nt=ut[z.id];nt===void 0&&(nt={},ut[z.id]=nt);let ot=nt[Y];return ot===void 0&&(ot=m(h()),nt[Y]=ot),ot}function m(U){let H=[],z=[],W=[];for(let Y=0;Y<n;Y++)H[Y]=0,z[Y]=0,W[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:W,object:U,attributes:{},index:null}}function g(U,H,z,W){let Y=r.attributes,$=H.attributes,J=0,ut=z.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let vt=Y[nt],Lt=$[nt];if(Lt===void 0&&(nt==="instanceMatrix"&&U.instanceMatrix&&(Lt=U.instanceMatrix),nt==="instanceColor"&&U.instanceColor&&(Lt=U.instanceColor)),vt===void 0||vt.attribute!==Lt||Lt&&vt.data!==Lt.data)return!0;J++}return r.attributesNum!==J||r.index!==W}function y(U,H,z,W){let Y={},$=H.attributes,J=0,ut=z.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let vt=$[nt];vt===void 0&&(nt==="instanceMatrix"&&U.instanceMatrix&&(vt=U.instanceMatrix),nt==="instanceColor"&&U.instanceColor&&(vt=U.instanceColor));let Lt={};Lt.attribute=vt,vt&&vt.data&&(Lt.data=vt.data),Y[nt]=Lt,J++}r.attributes=Y,r.attributesNum=J,r.index=W}function b(){let U=r.newAttributes;for(let H=0,z=U.length;H<z;H++)U[H]=0}function v(U){x(U,0)}function x(U,H){let z=r.newAttributes,W=r.enabledAttributes,Y=r.attributeDivisors;z[U]=1,W[U]===0&&(e.enableVertexAttribArray(U),W[U]=1),Y[U]!==H&&(e.vertexAttribDivisor(U,H),Y[U]=H)}function T(){let U=r.newAttributes,H=r.enabledAttributes;for(let z=0,W=H.length;z<W;z++)H[z]!==U[z]&&(e.disableVertexAttribArray(z),H[z]=0)}function A(U,H,z,W,Y,$,J){J===!0?e.vertexAttribIPointer(U,H,z,Y,$):e.vertexAttribPointer(U,H,z,W,Y,$)}function E(U,H,z,W){b();let Y=W.attributes,$=z.getAttributes(),J=H.defaultAttributeValues;for(let ut in $){let nt=$[ut];if(nt.location>=0){let ot=Y[ut];if(ot===void 0&&(ut==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),ut==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor)),ot!==void 0){let vt=ot.normalized,Lt=ot.itemSize,tt=t.get(ot);if(tt===void 0)continue;let Z=tt.buffer,_t=tt.type,It=tt.bytesPerElement,zt=_t===e.INT||_t===e.UNSIGNED_INT||ot.gpuType===tc;if(ot.isInterleavedBufferAttribute){let Ct=ot.data,Yt=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,ae=ot.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let qt=0;qt<nt.locationSize;qt++)x(nt.location+qt,Ct.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let qt=0;qt<nt.locationSize;qt++)v(nt.location+qt);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let qt=0;qt<nt.locationSize;qt++)A(nt.location+qt,Lt/nt.locationSize,_t,vt,Yt*It,(ae+Lt/nt.locationSize*qt)*It,zt)}else{if(ot.isInstancedBufferAttribute){for(let Ct=0;Ct<nt.locationSize;Ct++)x(nt.location+Ct,ot.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ct=0;Ct<nt.locationSize;Ct++)v(nt.location+Ct);e.bindBuffer(e.ARRAY_BUFFER,Z);for(let Ct=0;Ct<nt.locationSize;Ct++)A(nt.location+Ct,Lt/nt.locationSize,_t,vt,Lt*It,Lt/nt.locationSize*Ct*It,zt)}}else if(J!==void 0){let vt=J[ut];if(vt!==void 0)switch(vt.length){case 2:e.vertexAttrib2fv(nt.location,vt);break;case 3:e.vertexAttrib3fv(nt.location,vt);break;case 4:e.vertexAttrib4fv(nt.location,vt);break;default:e.vertexAttrib1fv(nt.location,vt)}}}}T()}function I(){O();for(let U in i){let H=i[U];for(let z in H){let W=H[z];for(let Y in W){let $=W[Y];for(let J in $)d($[J].object),delete $[J];delete W[Y]}}delete i[U]}}function C(U){if(i[U.id]===void 0)return;let H=i[U.id];for(let z in H){let W=H[z];for(let Y in W){let $=W[Y];for(let J in $)d($[J].object),delete $[J];delete W[Y]}}delete i[U.id]}function S(U){for(let H in i){let z=i[H];for(let W in z){let Y=z[W];if(Y[U.id]===void 0)continue;let $=Y[U.id];for(let J in $)d($[J].object),delete $[J];delete Y[U.id]}}}function w(U){for(let H in i){let z=i[H],W=U.isInstancedMesh===!0?U.id:0,Y=z[W];if(Y!==void 0){for(let $ in Y){let J=Y[$];for(let ut in J)d(J[ut].object),delete J[ut];delete Y[$]}delete z[W],Object.keys(z).length===0&&delete i[H]}}}function O(){F(),a=!0,r!==s&&(r=s,u(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:O,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfObject:w,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:v,disableUnusedAttributes:T}}function fv(e,t,n){let i;function s(h){i=h}function r(h,u){e.drawArrays(i,h,u),n.update(u,i,1)}function a(h,u,d){d!==0&&(e.drawArraysInstanced(i,h,u,d),n.update(u,i,d))}function l(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,d);let m=0;for(let g=0;g<d;g++)m+=u[g];n.update(m,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function dv(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==bi&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let w=S===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Wn&&S!==Yn&&!w&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp",d=h(u);d!==u&&(Ee("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),x=e.getParameter(e.MAX_VERTEX_ATTRIBS),T=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),I=e.getParameter(e.MAX_SAMPLES),C=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:m,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:v,maxAttributes:x,maxVertexUniforms:T,maxVaryings:A,maxFragmentUniforms:E,maxSamples:I,samples:C}}function pv(e){let t=this,n=null,i=0,s=!1,r=!1,a=new On,l=new Re,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(p,m){let g=p.length!==0||m||i!==0||s;return s=m,i=p.length,g},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,m){n=d(p,m,0)},this.setState=function(p,m,g){let y=p.clippingPlanes,b=p.clipIntersection,v=p.clipShadows,x=e.get(p);if(!s||y===null||y.length===0||r&&!v)r?d(null):u();else{let T=r?0:i,A=T*4,E=x.clippingState||null;h.value=E,E=d(y,m,A,g);for(let I=0;I!==A;++I)E[I]=n[I];x.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=T}};function u(){h.value!==n&&(h.value=n,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(p,m,g,y){let b=p!==null?p.length:0,v=null;if(b!==0){if(v=h.value,y!==!0||v===null){let x=g+b*4,T=m.matrixWorldInverse;l.getNormalMatrix(T),(v===null||v.length<x)&&(v=new Float32Array(x));for(let A=0,E=g;A!==b;++A,E+=4)a.copy(p[A]).applyMatrix4(T,l),a.normal.toArray(v,E),v[E+3]=a.constant}h.value=v,h.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}var cp=256,mv=3,gv=20,Pp=256,Ip=16,_v=3,yv=new q,vv=new Ce,no=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:l=yv}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);let p=h.autoClear,m=h.autoClearColor,g=h.autoClearDepth,y=h.autoClearStencil,b=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,b===null&&(t.background=h.getClearColor(vv));let v=new $r(i,s,d);return v.position.copy(l),v.update(h,t),h.autoClear=p,h.autoClearColor=m,h.autoClearDepth=g,h.autoClearStencil=y,t.background=b,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(cp,ga(t))}_fromTexture(t,n){t.mapping===is||t.mapping===Is?this._setSize(t.image.length===0?cp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=Vc(t,!1,!1),i=Math.log2(t)-mv;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vc(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=Mv());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Ip);for(let a=0;a<=i;a++){let l=e.lodToRoughness(a,i);if(a>i-_v)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let h=l>0?Math.log2(n)+.5*Math.log2(6/(Pp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=h,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=Sv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function xv(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pp}u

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
	`)}function Mv(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ip}},`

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
	`)}function Sv(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${gv}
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
	`)}function bv(e){let t=new WeakMap,n=new WeakMap,i=null;function s(m,g=!1){return m==null?null:g?a(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===aa||g===la)if(t.has(m)){let y=t.get(m).texture;return l(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let b=new va(y.height);return b.fromEquirectangularTexture(e,m),t.set(m,b),m.addEventListener("dispose",u),l(b.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,y=g===aa||g===la,b=g===is||g===Is;if(y||b){let v=n.get(m),x=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==x)return i===null&&(i=new no(e)),v=y?i.fromEquirectangular(m,v):i.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,n.set(m,v),v.texture;if(v!==void 0)return v.texture;{let T=m.image;return y&&T&&T.height>0||b&&T&&h(T)?(i===null&&(i=new no(e)),v=y?i.fromEquirectangular(m):i.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,n.set(m,v),m.addEventListener("dispose",d),v.texture):null}}}return m}function l(m,g){return g===aa?m.mapping=is:g===la&&(m.mapping=Is),m}function h(m){let g=0,y=6;for(let b=0;b<y;b++)m[b]!==void 0&&g++;return g===y}function u(m){let g=m.target;g.removeEventListener("dispose",u);let y=t.get(g);y!==void 0&&(t.delete(g),y.dispose())}function d(m){let g=m.target;g.removeEventListener("dispose",d);let y=n.get(g);y!==void 0&&(n.delete(g),y.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Tv(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Ci("WebGLRenderer: "+i+" extension not supported."),s}}}function wv(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let v in y.attributes)t.remove(y.attributes[v]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let b=r.get(y);b&&(t.remove(b),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,n.memory.geometries--}function u(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",l),s[b.id]=new WeakRef(b),a.register(b,b.id,b),n.memory.geometries++),b}function d(y){let b=y.attributes;for(let v in b)t.update(b[v],e.ARRAY_BUFFER)}function p(y){let b=y.index,v=y.attributes.position,x=0;if(v===void 0)return;let T=b!==null?b.count:v.count-1,A=v.count>=65535?Xr:Gr,E=new A(Math.ceil(T/3)*6,1),I=E.array;if(b!==null){let S=b.array;x=b.version;for(let w=0,O=0;w<T;w+=3){let F=S[w+0],U=S[w+1],H=S[w+2];I[O++]=F,I[O++]=U,I[O++]=U,I[O++]=H,I[O++]=H,I[O++]=F}}else{x=v.version;for(let S=0,w=0;S<T;S+=3){let O=S+0,F=S+1,U=S+2;I[w++]=O,I[w++]=F,I[w++]=F,I[w++]=U,I[w++]=U,I[w++]=O}}E.version=x;let C=r.get(y);C&&t.remove(C),r.set(y,E)}function m(y){let b=r.get(y);if(b){let v=y.index;v!==null&&b.version<v.version&&p(y)}else p(y);return r.get(y)}function g(){for(let y in s){let b=s[y].deref();b!==void 0&&h(b)}}return{get:u,update:d,getWireframeAttribute:m,dispose:g}}function Av(e,t,n){let i;function s(p){i=p}let r,a;function l(p){r=p.type,a=p.bytesPerElement}function h(p,m){e.drawElements(i,m,r,p*a),n.update(m,i,1)}function u(p,m,g){g!==0&&(e.drawElementsInstanced(i,m,r,p*a,g),n.update(m,i,g))}function d(p,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,p,0,g);let b=0;for(let v=0;v<g;v++)b+=m[v];n.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Ev(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=l*(r/3);break;case e.LINES:n.lines+=l*(r/2);break;case e.LINE_STRIP:n.lines+=l*(r-1);break;case e.LINE_LOOP:n.lines+=l*r;break;case e.POINTS:n.points+=l*r;break;default:Te("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Cv(e,t,n){let i=new WeakMap,s=new Qe;function r(a,l,h){let u=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,p=d!==void 0?d.length:0,m=i.get(l);if(m===void 0||m.count!==p){let O=function(){S.dispose(),i.delete(l),l.removeEventListener("dispose",O)};m!==void 0&&m.texture.dispose();let g=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],A=0;g===!0&&(A=1),y===!0&&(A=2),b===!0&&(A=3);let E=l.attributes.position.count*A,I=1;E>t.maxTextureSize&&(I=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let C=new Float32Array(E*I*4*p),S=new Fo(C,E,I,p);S.type=Yn,S.needsUpdate=!0;let w=A*4;for(let F=0;F<p;F++){let U=v[F],H=x[F],z=T[F],W=E*I*4*F;for(let Y=0;Y<U.count;Y++){let $=Y*w;g===!0&&(s.fromBufferAttribute(U,Y),C[W+$+0]=s.x,C[W+$+1]=s.y,C[W+$+2]=s.z,C[W+$+3]=0),y===!0&&(s.fromBufferAttribute(H,Y),C[W+$+4]=s.x,C[W+$+5]=s.y,C[W+$+6]=s.z,C[W+$+7]=0),b===!0&&(s.fromBufferAttribute(z,Y),C[W+$+8]=s.x,C[W+$+9]=s.y,C[W+$+10]=s.z,C[W+$+11]=z.itemSize===4?s.w:1)}}m={count:p,texture:S,size:new Nt(E,I)},i.set(l,m),l.addEventListener("dispose",O)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let b=0;b<u.length;b++)g+=u[b];let y=l.morphTargetsRelative?1:1-g;h.getUniforms().setValue(e,"morphTargetBaseInfluence",y),h.getUniforms().setValue(e,"morphTargetInfluences",u)}h.getUniforms().setValue(e,"morphTargetsTexture",m.texture,n),h.getUniforms().setValue(e,"morphTargetsTextureSize",m.size)}return{update:r}}function Pv(e,t,n,i,s){let r=new WeakMap;function a(u){let d=s.render.frame,p=u.geometry,m=t.get(u,p);if(r.get(m)!==d&&(t.update(m),r.set(m,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==d&&(n.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,e.ARRAY_BUFFER),r.set(u,d))),u.isSkinnedMesh){let g=u.skeleton;r.get(g)!==d&&(g.update(),r.set(g,d))}return m}function l(){r=new WeakMap}function h(u){let d=u.target;d.removeEventListener("dispose",h),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:a,dispose:l}}var Iv={[mu]:"LINEAR_TONE_MAPPING",[gu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[oa]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};function Rv(e,t,n,i,s,r){let a=new wn(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,h=null,u=null,d=new fn;d.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let p=new Ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new We(d,p),g=new Ks(-1,1,1,-1,0,1),y=null,b=null,v=!1,x,T=null,A=[],E=!1,I=performance.now();this.setSize=function(C,S){a.setSize(C,S),l!==null&&l.setSize(C,S),h!==null&&h.setSize(C,S);for(let w=0;w<A.length;w++){let O=A[w];O.setSize&&O.setSize(C,S)}},this.setEffects=function(C){A=C,E=A.length>0&&A[0].isRenderPass===!0;let S=a.width,w=a.height;A.length>0&&l===null&&(l=new wn(S,w,{type:ri,depthBuffer:!1,stencilBuffer:!1}),h=new wn(S,w,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&A.some(F=>F.needsDepthTexture===!0);O!==(a.depthTexture!==null)&&(O===!0&&u===null&&(u=new ts(S,w),r===!0&&(u.format=Bi,u.type=nr)),a.dispose(),a.depthTexture=O?u:null,a.resolveDepthBuffer=O,a.storeMultisampledDepthBuffer=O);for(let F=0;F<A.length;F++){let U=A[F];U.setSize&&U.setSize(S,w),O&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(u)}},this.begin=function(C,S){if(v||C.toneMapping===Ni&&A.length===0)return!1;if(T=S,S!==null){let w=S.width,O=S.height;(a.width!==w||a.height!==O)&&this.setSize(w,O)}return E===!1&&C.setRenderTarget(a),x=C.toneMapping,C.toneMapping=Ni,!0},this.hasRenderPass=function(){return E},this.end=function(C){C.toneMapping=x,v=!0;let S=performance.now(),w=(S-I)/1e3;I=S;let O=a,F=l;for(let U=0;U<A.length;U++){let H=A[U];H.enabled!==!1&&(H.render(C,F,O,w),H.needsSwap!==!1&&(O=F,F=F===l?h:l))}if(y!==C.outputColorSpace||b!==C.toneMapping){y=C.outputColorSpace,b=C.toneMapping,p.defines={},He.getTransfer(y)===$e&&(p.defines.SRGB_TRANSFER="");let U=Iv[b];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=O.texture,C.setRenderTarget(T),C.render(m,g),T=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),d.dispose(),p.dispose()}}var Rp=new Vn,Lp=new ts(1,1),Dp=new Uo(1),Fp=new Fo,Np=new Pl,Bp=new Oo,hp=[],up=[],fp=new Float32Array(16),dp=new Float32Array(9),pp=new Float32Array(4);function so(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=hp[s];if(r===void 0&&(r=new Float32Array(s),hp[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=n,e[a].toArray(r,l)}return r}function xn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Mn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Gc(e,t){let n=up[t];n===void 0&&(n=new Int32Array(t),up[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function Lv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Dv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xn(n,t))return;e.uniform2fv(this.addr,t),Mn(n,t)}}function Fv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(xn(n,t))return;e.uniform3fv(this.addr,t),Mn(n,t)}}function Nv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xn(n,t))return;e.uniform4fv(this.addr,t),Mn(n,t)}}function Bv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(xn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Mn(n,t)}else{if(xn(n,i))return;pp.set(i),e.uniformMatrix2fv(this.addr,!1,pp),Mn(n,i)}}function Ov(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(xn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Mn(n,t)}else{if(xn(n,i))return;dp.set(i),e.uniformMatrix3fv(this.addr,!1,dp),Mn(n,i)}}function Uv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(xn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Mn(n,t)}else{if(xn(n,i))return;fp.set(i),e.uniformMatrix4fv(this.addr,!1,fp),Mn(n,i)}}function kv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function zv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xn(n,t))return;e.uniform2iv(this.addr,t),Mn(n,t)}}function Vv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xn(n,t))return;e.uniform3iv(this.addr,t),Mn(n,t)}}function Hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xn(n,t))return;e.uniform4iv(this.addr,t),Mn(n,t)}}function Gv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Xv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(xn(n,t))return;e.uniform2uiv(this.addr,t),Mn(n,t)}}function Wv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(xn(n,t))return;e.uniform3uiv(this.addr,t),Mn(n,t)}}function Yv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(xn(n,t))return;e.uniform4uiv(this.addr,t),Mn(n,t)}}function Xc(e){return e.version===0&&(e.compareFunction=Ru,e.needsUpdate=!0),e}function qv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=Xc(Lp):r=Rp,n.setTexture2D(t||r,s)}function Zv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Np,s)}function Jv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Xc(Dp):r=Bp,n.setTextureCube(t||r,s)}function $v(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||Fp,s)}function Kv(e){switch(e){case 5126:return Lv;case 35664:return Dv;case 35665:return Fv;case 35666:return Nv;case 35674:return Bv;case 35675:return Ov;case 35676:return Uv;case 5124:case 35670:return kv;case 35667:case 35671:return zv;case 35668:case 35672:return Vv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Xv;case 36295:return Wv;case 36296:return Yv;case 35678:case 36198:case 36298:case 36306:case 35682:return qv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return $v}}function jv(e,t){e.uniform1fv(this.addr,t)}function Qv(e,t){let n=so(t,this.size,2);e.uniform2fv(this.addr,n)}function tx(e,t){let n=so(t,this.size,3);e.uniform3fv(this.addr,n)}function ex(e,t){let n=so(t,this.size,4);e.uniform4fv(this.addr,n)}function nx(e,t){let n=so(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ix(e,t){let n=so(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function sx(e,t){let n=so(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function rx(e,t){e.uniform1iv(this.addr,t)}function ox(e,t){e.uniform2iv(this.addr,t)}function ax(e,t){e.uniform3iv(this.addr,t)}function lx(e,t){e.uniform4iv(this.addr,t)}function cx(e,t){e.uniform1uiv(this.addr,t)}function hx(e,t){e.uniform2uiv(this.addr,t)}function ux(e,t){e.uniform3uiv(this.addr,t)}function fx(e,t){e.uniform4uiv(this.addr,t)}function dx(e,t,n){let i=this.cache,s=t.length,r=Gc(n,s);xn(i,r)||(e.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=Xc(Lp):a=Rp;for(let l=0;l!==s;++l)n.setTexture2D(t[l]||a,r[l])}function px(e,t,n){let i=this.cache,s=t.length,r=Gc(n,s);xn(i,r)||(e.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Np,r[a])}function mx(e,t,n){let i=this.cache,s=t.length,r=Gc(n,s);xn(i,r)||(e.uniform1iv(this.addr,r),Mn(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Xc(Dp):a=Bp;for(let l=0;l!==s;++l)n.setTextureCube(t[l]||a,r[l])}function gx(e,t,n){let i=this.cache,s=t.length,r=Gc(n,s);xn(i,r)||(e.uniform1iv(this.addr,r),Mn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Fp,r[a])}function _x(e){switch(e){case 5126:return jv;case 35664:return Qv;case 35665:return tx;case 35666:return ex;case 35674:return nx;case 35675:return ix;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var Xu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Kv(n.type)}},Wu=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=_x(n.type)}},Yu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,n[l.id],i)}}},Vu=/(\w+)(\])?(\[|\.)?/g;function mp(e,t){e.seq.push(t),e.map[t.id]=t}function yx(e,t,n){let i=e.name,s=i.length;for(Vu.lastIndex=0;;){let r=Vu.exec(i),a=Vu.lastIndex,l=r[1],h=r[2]==="]",u=r[3];if(h&&(l=l|0),u===void 0||u==="["&&a+2===s){mp(n,u===void 0?new Xu(l,e,t):new Wu(l,e,t));break}else{let p=n.map[l];p===void 0&&(p=new Yu(l),mp(n,p)),n=p}}}var eo=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(n,a),h=t.getUniformLocation(n,l.name);yx(l,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let l=n[r],h=i[l.id];h.needsUpdate!==!1&&l.setValue(t,h.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function gp(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var vx=37297,xx=0;function Mx(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${n[a]}`)}return i.join(`
`)}var _p=new Re;function Sx(e){He._getMatrix(_p,He.workingColorSpace,e);let t=`mat3( ${_p.elements.map(n=>n.toFixed(4))} )`;switch(He.getTransfer(e)){case Lo:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return Ee("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function yp(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Mx(e.getShaderSource(t),l)}else return r}function bx(e,t){let n=Sx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Tx={[mu]:"Linear",[gu]:"Reinhard",[_u]:"Cineon",[yu]:"ACESFilmic",[xu]:"AgX",[oa]:"Neutral",[vu]:"Custom"};function wx(e,t){let n=Tx[t];return n===void 0?(Ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var kc=new q;function Ax(){He.getLuminanceCoefficients(kc);let e=kc.x.toFixed(4),t=kc.y.toFixed(4),n=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Cx(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function Px(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,l=1;r.type===e.FLOAT_MAT2&&(l=2),r.type===e.FLOAT_MAT3&&(l=3),r.type===e.FLOAT_MAT4&&(l=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:l}}return n}function ya(e){return e!==""}function vp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ix=/^[ \t]*#include +<([\w\d./]+)>/gm;function qu(e){return e.replace(Ix,Rx)}function Rx(e,t){let n=Ne[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return qu(n)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mp(e){return e.replace(Lx,Dx)}function Dx(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var Fx={[js]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function Nx(e){return Fx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Bx={[Is]:"ENVMAP_MODE_REFRACTION"};function Ox(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Bx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ux={[jl]:"ENVMAP_BLENDING_MULTIPLY",[Fd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function kx(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":Ux[e.combine]||"ENVMAP_BLENDING_NONE"}function zx(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,l=n.fragmentShader,h=Nx(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ox(n),p=kx(n),m=Ex(n),g=Cx(r),y=s.createProgram(),b,v,x=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ya).join(`
`),b.length>0&&(b+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ya).join(`
`),v.length>0&&(v+=`
`)):(b=[Sp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),v=[Sp(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+h:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ni?"#define TONE_MAPPING":"",n.toneMapping!==Ni?Ne.tonemapping_pars_fragment:"",n.toneMapping!==Ni?wx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,bx("linearToOutputTexel",n.outputColorSpace),Ax(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ya).join(`
`)),a=qu(a),a=vp(a,n),a=xp(a,n),l=qu(l),l=vp(l,n),l=xp(l,n),a=Mp(a),l=Mp(l),n.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["#define varying in",n.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let T=x+b+a,A=x+v+l,E=gp(s,s.VERTEX_SHADER,T),I=gp(s,s.FRAGMENT_SHADER,A);s.attachShader(y,E),s.attachShader(y,I),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function C(F){if(e.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",H=s.getShaderInfoLog(E)||"",z=s.getShaderInfoLog(I)||"",W=U.trim(),Y=H.trim(),$=z.trim(),J=!0,ut=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(J=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,y,E,I);else{let nt=yp(s,E,"vertex"),ot=yp(s,I,"fragment");Te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+W+`
`+nt+`
`+ot)}else W!==""?Ee("WebGLProgram: Program Info Log:",W):(Y===""||$==="")&&(ut=!1);ut&&(F.diagnostics={runnable:J,programLog:W,vertexShader:{log:Y,prefix:b},fragmentShader:{log:$,prefix:v}})}s.deleteShader(E),s.deleteShader(I),S=new eo(s,y),w=Px(s,y)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let O=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(y,vx)),O},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=xx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=I,this}var Vx=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Ju(t),n.set(t,i)),i}},Ju=class{constructor(t){this.id=Vx++,this.code=t,this.usedTimes=0}};function Hx(e){return e===Rs||e===da||e===pa}function Gx(e,t,n,i,s,r){let a=new Vr,l=new Zu,h=new Set,u=[],d=new Map,p=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return h.add(S),S===0?"uv":`uv${S}`}function y(S,w,O,F,U,H){let z=F.fog,W=U.geometry,Y=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,$=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,J=t.get(S.envMap||Y,$),ut=m[S.type],nt=i.precision;S.precision!==null&&(nt=i.getMaxPrecision(S.precision),nt!==S.precision&&Ee("WebGLProgram.getParameters:",S.precision,"not supported, using",nt,"instead."));let ot=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,vt=ot!==void 0?ot.length:0,Lt=0;W.morphAttributes.position!==void 0&&(Lt=1),W.morphAttributes.normal!==void 0&&(Lt=2),W.morphAttributes.color!==void 0&&(Lt=3);let tt,Z,_t,It;if(ut){let k=Ui[ut];tt=k.vertexShader,Z=k.fragmentShader}else{tt=S.vertexShader,Z=S.fragmentShader;let k=l.getVertexShaderStage(S),st=l.getFragmentShaderStage(S);l.update(S,k,st),_t=k.id,It=st.id}let zt=e.getRenderTarget(),Ct=e.state.buffers.depth.getReversed(),Yt=U.isInstancedMesh===!0,ae=U.isBatchedMesh===!0,qt=!!S.map,Kt=!!S.matcap,re=!!J,dt=re&&J.isPMREMTexture===!0,ct=!!S.aoMap,At=!!S.lightMap,Vt=!!S.bumpMap&&S.wireframe===!1,xt=!!S.normalMap,ne=!!S.displacementMap,Gt=!!S.emissiveMap,fe=!!S.metalnessMap,Me=!!S.roughnessMap,ce=S.anisotropy>0,B=S.clearcoat>0,bt=S.diffuseRoughness>0,yt=S.dispersion>0,at=S.retroreflectivity>0,pt=S.iridescence>0,oe=S.sheen>0,$t=S.transmission>0,jt=ce&&!!S.anisotropyMap,N=B&&!!S.clearcoatMap,R=B&&!!S.clearcoatNormalMap,it=B&&!!S.clearcoatRoughnessMap,Et=bt&&!!S.diffuseRoughnessMap,mt=pt&&!!S.iridescenceMap,Ht=pt&&!!S.iridescenceThicknessMap,K=oe&&!!S.sheenColorMap,rt=oe&&!!S.sheenRoughnessMap,et=!!S.specularMap,Tt=!!S.specularColorMap,Ft=!!S.specularIntensityMap,V=$t&&!!S.transmissionMap,j=$t&&!!S.thicknessMap,Mt=!!S.gradientMap,Dt=!!S.alphaMap,Xt=S.alphaTest>0,Zt=!!S.alphaHash,me=!!S.extensions,Rt=Ni;S.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(Rt=e.toneMapping);let xe=dt?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,ie={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:Z,defines:S.defines,customVertexShaderID:_t,customFragmentShaderID:It,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:nt,batching:ae,batchingColor:ae&&U._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&U.instanceColor!==null,instancingMorph:Yt&&U.morphTexture!==null,outputColorSpace:zt===null?e.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:qt,matcap:Kt,envMap:re,envMapMode:re&&J.mapping,envMapPMREM:dt,envMapMaxLod:dt?xe.length-1:null,envMapSize:dt?xe[0].width:null,aoMap:ct,lightMap:At,bumpMap:Vt,normalMap:xt,displacementMap:ne,emissiveMap:Gt,normalMapObjectSpace:xt&&S.normalMapType===Ud,normalMapTangentSpace:xt&&S.normalMapType===ma,packedNormalMap:xt&&S.normalMapType===ma&&Hx(S.normalMap.format),metalnessMap:fe,roughnessMap:Me,anisotropy:ce,anisotropyMap:jt,clearcoat:B,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:it,diffuseRoughness:bt,diffuseRoughnessMap:Et,dispersion:yt,retroreflection:at,iridescence:pt,iridescenceMap:mt,iridescenceThicknessMap:Ht,sheen:oe,sheenColorMap:K,sheenRoughnessMap:rt,specularMap:et,specularColorMap:Tt,specularIntensityMap:Ft,transmission:$t,transmissionMap:V,thicknessMap:j,gradientMap:Mt,opaque:S.transparent===!1&&S.blending===Qr&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Xt,alphaHash:Zt,combine:S.combine,mapUv:qt&&g(S.map.channel),aoMapUv:ct&&g(S.aoMap.channel),lightMapUv:At&&g(S.lightMap.channel),bumpMapUv:Vt&&g(S.bumpMap.channel),normalMapUv:xt&&g(S.normalMap.channel),displacementMapUv:ne&&g(S.displacementMap.channel),emissiveMapUv:Gt&&g(S.emissiveMap.channel),metalnessMapUv:fe&&g(S.metalnessMap.channel),roughnessMapUv:Me&&g(S.roughnessMap.channel),anisotropyMapUv:jt&&g(S.anisotropyMap.channel),clearcoatMapUv:N&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:R&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&g(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&g(S.diffuseRoughnessMap.channel),iridescenceMapUv:mt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:K&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:rt&&g(S.sheenRoughnessMap.channel),specularMapUv:et&&g(S.specularMap.channel),specularColorMapUv:Tt&&g(S.specularColorMap.channel),specularIntensityMapUv:Ft&&g(S.specularIntensityMap.channel),transmissionMapUv:V&&g(S.transmissionMap.channel),thicknessMapUv:j&&g(S.thicknessMap.channel),alphaMapUv:Dt&&g(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(xt||ce),vertexNormals:!!W.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(qt||Dt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||W.attributes.normal===void 0&&xt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ct,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Lt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(k=>k.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&O.length>0,shadowMapType:e.shadowMap.type,toneMapping:Rt,decodeVideoTexture:qt&&S.map.isVideoTexture===!0&&He.getTransfer(S.map.colorSpace)===$e,decodeVideoTextureEmissive:Gt&&S.emissiveMap.isVideoTexture===!0&&He.getTransfer(S.emissiveMap.colorSpace)===$e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===En,flipSided:S.side===An,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:me&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&S.extensions.multiDraw===!0||ae)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ie.vertexUv1s=h.has(1),ie.vertexUv2s=h.has(2),ie.vertexUv3s=h.has(3),h.clear(),ie}function b(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let O in S.defines)w.push(O),w.push(S.defines[O]);return S.isRawShaderMaterial===!1&&(v(w,S),x(w,S)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapPMREM),S.push(w.envMapMaxLod),S.push(w.envMapSize),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.diffuseRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.numSunLights),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numSunLightShadows),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbeGrids),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function x(S,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function T(S){let w=m[S.type],O;if(w){let F=Ui[w];O=ip.clone(F.uniforms)}else O=S.uniforms;return O}function A(S,w){let O=d.get(w);return O!==void 0?++O.usedTimes:(O=new zx(e,w,S,s),u.push(O),d.set(w,O)),O}function E(S){if(--S.usedTimes===0){let w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),d.delete(S.cacheKey),S.destroy()}}function I(S){l.remove(S)}function C(){l.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:T,acquireProgram:A,releaseProgram:E,releaseShaderCache:I,programs:u,dispose:C}}function Xx(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let l=e.get(a);return l===void 0&&(l={},e.set(a,l)),l}function i(a){e.delete(a)}function s(a,l,h){e.get(a)[l]=h}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Wx(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function bp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Tp(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function l(m,g,y,b,v,x){let T=e[t];return T===void 0?(T={id:m.id,object:m,geometry:g,material:y,materialVariant:a(m),groupOrder:b,renderOrder:m.renderOrder,z:v,group:x},e[t]=T):(T.id=m.id,T.object=m,T.geometry=g,T.material=y,T.materialVariant=a(m),T.groupOrder=b,T.renderOrder=m.renderOrder,T.z=v,T.group=x),t++,T}function h(m,g,y,b,v,x,T){T.reversedDepth===!0&&(v=-v);let A=l(m,g,y,b,v,x);y.transmission>0?i.push(A):y.transparent===!0?s.push(A):n.push(A)}function u(m,g,y,b,v,x){let T=l(m,g,y,b,v,x);y.transmission>0?i.unshift(T):y.transparent===!0?s.unshift(T):n.unshift(T)}function d(m,g){n.length>1&&n.sort(m||Wx),i.length>1&&i.sort(g||bp),s.length>1&&s.sort(g||bp)}function p(){for(let m=t,g=e.length;m<g;m++){let y=e[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:h,unshift:u,finish:p,sort:d}}function Yx(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new Tp,e.set(i,[a])):s>=r.length?(a=new Tp,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function qx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new q,color:new Ce};break;case"SpotLight":n={position:new q,direction:new q,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":n={color:new Ce,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=n,n}}}function Zx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var Jx=0;function $x(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Kx(e){let t=new qx,n=Zx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new Ze,a=new Ze;function l(u){let d=0,p=0,m=0,g=0,y=0,b=0,v=0,x=0,T=0,A=0,E=0,I=0,C=0,S=0,w=0,O=0;u.sort($x);for(let U=0,H=u.length;U<H;U++){let z=u[U],W=z.color,Y=z.intensity,$=z.distance,J=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Rs?J=z.shadow.map.texture:J=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)d+=W.r*Y,p+=W.g*Y,m+=W.b*Y;else if(z.isSunLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let nt=z.shadow,ot=n.get(z);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[y]=ot,i.sunShadowMap[y]=J;let vt=nt.getViewportCount();for(let Lt=0;Lt<vt;Lt++)i.sunShadowMatrix[b+Lt]=nt.getMatrix(Lt),i.sunShadowCascade[b+Lt]=nt._cascadeData[Lt];b+=vt,y++}i.sun[g]=ut,g++}else if(z.isDirectionalLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let nt=z.shadow,ot=n.get(z);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.directionalShadow[v]=ot,i.directionalShadowMap[v]=J,i.directionalShadowMatrix[v]=z.shadow.matrix,I++}i.directional[v]=ut,v++}else if(z.isSpotLight){let ut=t.get(z);ut.position.setFromMatrixPosition(z.matrixWorld),ut.color.copy(W).multiplyScalar(Y),ut.distance=$,ut.coneCos=Math.cos(z.angle),ut.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ut.decay=z.decay,i.spot[T]=ut;let nt=z.shadow;if(z.map&&(i.spotLightMap[w]=z.map,w++,nt.updateMatrices(z),z.castShadow&&O++),i.spotLightMatrix[T]=nt.matrix,z.castShadow){let ot=n.get(z);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.spotShadow[T]=ot,i.spotShadowMap[T]=J,S++}T++}else if(z.isRectAreaLight){let ut=t.get(z);ut.color.copy(W).multiplyScalar(Y),ut.halfWidth.set(z.width*.5,0,0),ut.halfHeight.set(0,z.height*.5,0),i.rectArea[A]=ut,A++}else if(z.isPointLight){let ut=t.get(z);if(ut.color.copy(z.color).multiplyScalar(z.intensity),ut.distance=z.distance,ut.decay=z.decay,z.castShadow){let nt=z.shadow,ot=n.get(z);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,ot.shadowCameraNear=nt.camera.near,ot.shadowCameraFar=nt.camera.far,i.pointShadow[x]=ot,i.pointShadowMap[x]=J,i.pointShadowMatrix[x]=z.shadow.matrix,C++}i.point[x]=ut,x++}else if(z.isHemisphereLight){let ut=t.get(z);ut.skyColor.copy(z.color).multiplyScalar(Y),ut.groundColor.copy(z.groundColor).multiplyScalar(Y),i.hemi[E]=ut,E++}}A>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=m;let F=i.hash;(F.sunLength!==g||F.directionalLength!==v||F.pointLength!==x||F.spotLength!==T||F.rectAreaLength!==A||F.hemiLength!==E||F.numSunShadows!==y||F.numDirectionalShadows!==I||F.numPointShadows!==C||F.numSpotShadows!==S||F.numSpotMaps!==w)&&(i.sun.length=g,i.directional.length=v,i.spot.length=T,i.rectArea.length=A,i.point.length=x,i.hemi.length=E,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=C,i.pointShadowMap.length=C,i.pointShadowMatrix.length=C,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+w-O,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=O,F.sunLength=g,F.directionalLength=v,F.pointLength=x,F.spotLength=T,F.rectAreaLength=A,F.hemiLength=E,F.numSunShadows=y,F.numDirectionalShadows=I,F.numPointShadows=C,F.numSpotShadows=S,F.numSpotMaps=w,i.version=Jx++)}function h(u,d){let p=0,m=0,g=0,y=0,b=0,v=0,x=d.matrixWorldInverse;for(let T=0,A=u.length;T<A;T++){let E=u[T];if(E.isSunLight){let I=i.sun[p];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(x),p++}else if(E.isDirectionalLight){let I=i.directional[m];I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(x),m++}else if(E.isSpotLight){let I=i.spot[y];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(x),y++}else if(E.isRectAreaLight){let I=i.rectArea[b];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(x),a.identity(),r.copy(E.matrixWorld),r.premultiply(x),a.extractRotation(r),I.halfWidth.set(E.width*.5,0,0),I.halfHeight.set(0,E.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),b++}else if(E.isPointLight){let I=i.point[g];I.position.setFromMatrixPosition(E.matrixWorld),I.position.applyMatrix4(x),g++}else if(E.isHemisphereLight){let I=i.hemi[v];I.direction.setFromMatrixPosition(E.matrixWorld),I.direction.transformDirection(x),v++}}}return{setup:l,setupView:h,state:i}}function wp(e){let t=new Kx(e),n=[],i=[],s=[];function r(p){d.camera=p,n.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):n.push(p)}function l(p){i.push(p)}function h(){t.setup(n),s.sort((p,m)=>p.priority-m.priority||p.id-m.id)}function u(p){t.setupView(n,p)}let d={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:l}}function jx(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),l;return a===void 0?(l=new wp(e),t.set(s,[l])):r>=a.length?(l=new wp(e),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t1=`uniform sampler2D shadow_pass;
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
}`,e1=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],n1=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Ap=new Ze,_a=new q,Hu=new q;function i1(e,t,n){let i=new Ts,s=new Nt,r=new Nt,a=new Qe,l=new Ul,h=new kl,u={},d=n.maxTextureSize,p={[Fi]:An,[An]:Fi,[En]:En},m=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Qx,fragmentShader:t1}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let y=new fn;y.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new We(y,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let x=this.type;this.render=function(C,S,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||C.length===0)return;this.type===_d&&(Ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let O=e.getRenderTarget(),F=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),H=e.state;H.setBlending(ns),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=x!==this.type;z&&S.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(Y=>Y.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,Y=C.length;W<Y;W++){let $=C[W],J=$.shadow;if(J===void 0){Ee("WebGLShadowMap:",$,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ut=J.getFrameExtents();s.multiply(ut),r.copy(J.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ut.x),s.x=r.x*ut.x,J.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ut.y),s.y=r.y*ut.y,J.mapSize.y=r.y));let nt=e.state.buffers.depth.getReversed();if(J.camera._reversedDepth=nt,J.map===null||z===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===jr){if($.isPointLight){Ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new wn(s.x,s.y,{format:Rs,type:ri,minFilter:kn,magFilter:kn,generateMipmaps:!1}),J.map.texture.name=$.name+".shadowMap",J.map.depthTexture=new ts(s.x,s.y,Yn),J.map.depthTexture.name=$.name+".shadowMapDepth",J.map.depthTexture.format=Pi,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=un,J.map.depthTexture.magFilter=un}else $.isPointLight?(J.map=new va(s.x),J.map.depthTexture=new Uo(s.x,Si)):(J.map=new wn(s.x,s.y),J.map.depthTexture=new ts(s.x,s.y,Si)),J.map.depthTexture.name=$.name+".shadowMap",J.map.depthTexture.format=Pi,this.type===js?(J.map.depthTexture.compareFunction=nt?Iu:Pu,J.map.depthTexture.minFilter=kn,J.map.depthTexture.magFilter=kn):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=un,J.map.depthTexture.magFilter=un);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let ot=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();$.isPointLight!==!0&&J.updateMatrices($,w);let vt=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:w.layers;for(let Lt=0;Lt<ot;Lt++){let tt=J.getCamera(Lt);if($.isPointLight){let Z=J.camera,_t=J.matrix,It=$.distance||Z.far;It!==Z.far&&(Z.far=It,Z.updateProjectionMatrix()),_a.setFromMatrixPosition($.matrixWorld),Z.position.copy(_a),Hu.copy(Z.position),Hu.add(e1[Lt]),Z.up.copy(n1[Lt]),Z.lookAt(Hu),Z.updateMatrixWorld(),_t.makeTranslation(-_a.x,-_a.y,-_a.z),Ap.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J._frustum.setFromProjectionMatrix(Ap,Z.coordinateSystem,Z.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)e.setRenderTarget(J.map,Lt),e.clear();else{Lt===0&&(e.setRenderTarget(J.map),e.clear());let Z=J.getViewport(Lt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),H.viewport(a)}i=J.getFrustum(Lt),E(S,w,tt,$,vt,this.type)}J.isPointLightShadow!==!0&&this.type===jr&&T(J,w),J.needsUpdate=!1}x=this.type,v.needsUpdate=!1,e.setRenderTarget(O,F,U)};function T(C,S){let w=t.update(b);m.defines.VSM_SAMPLES!==C.blurSamples&&(m.defines.VSM_SAMPLES=C.blurSamples,g.defines.VSM_SAMPLES=C.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),C.mapPass===null?C.mapPass=new wn(s.x,s.y,{format:Rs,type:ri}):(C.mapPass.width!==C.map.width||C.mapPass.height!==C.map.height)&&C.mapPass.setSize(C.map.width,C.map.height),m.uniforms.shadow_pass.value=C.map.depthTexture,m.uniforms.resolution.value.set(C.map.width,C.map.height),m.uniforms.radius.value=C.radius,e.setRenderTarget(C.mapPass),e.clear(),e.renderBufferDirect(S,null,w,m,b,null),g.uniforms.shadow_pass.value=C.mapPass.texture,g.uniforms.resolution.value.set(C.map.width,C.map.height),g.uniforms.radius.value=C.radius,e.setRenderTarget(C.map),e.clear(),e.renderBufferDirect(S,null,w,g,b,null)}function A(C,S,w,O){let F=null,U=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(U!==void 0)F=U;else if(F=w.isPointLight===!0?h:l,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let H=F.uuid,z=S.uuid,W=u[H];W===void 0&&(W={},u[H]=W);let Y=W[z];Y===void 0&&(Y=F.clone(),W[z]=Y,S.addEventListener("dispose",I)),F=Y}if(F.visible=S.visible,F.wireframe=S.wireframe,O===jr?F.side=S.shadowSide!==null?S.shadowSide:S.side:F.side=S.shadowSide!==null?S.shadowSide:p[S.side],F.alphaMap=S.alphaMap,F.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,F.map=S.map,F.clipShadows=S.clipShadows,F.clippingPlanes=S.clippingPlanes,F.clipIntersection=S.clipIntersection,F.displacementMap=S.displacementMap,F.displacementScale=S.displacementScale,F.displacementBias=S.displacementBias,F.wireframeLinewidth=S.wireframeLinewidth,F.linewidth=S.linewidth,w.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let H=e.properties.get(F);H.light=w}return F}function E(C,S,w,O,F,U){if(C.visible===!1)return;if(C.layers.test(F)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&U===jr)&&(!C.frustumCulled||C.intersectsFrustum(i))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);let W=t.update(C),Y=C.material;if(Array.isArray(Y)){let $=W.groups;for(let J=0,ut=$.length;J<ut;J++){let nt=$[J],ot=Y[nt.materialIndex];if(ot&&ot.visible){let vt=A(C,ot,O,U);C.onBeforeShadow(e,C,S,w,W,vt,nt),e.renderBufferDirect(w,null,W,vt,C,nt),C.onAfterShadow(e,C,S,w,W,vt,nt)}}}else if(Y.visible){let $=A(C,Y,O,U);C.onBeforeShadow(e,C,S,w,W,$,null),e.renderBufferDirect(w,null,W,$,C,null),C.onAfterShadow(e,C,S,w,W,$,null)}}let z=C.children;for(let W=0,Y=z.length;W<Y;W++)E(z[W],S,w,O,F,U)}function I(C){C.target.removeEventListener("dispose",I);for(let w in u){let O=u[w],F=C.target.uuid;F in O&&(O[F].dispose(),delete O[F])}}}function s1(e,t){function n(){let V=!1,j=new Qe,Mt=null,Dt=new Qe(0,0,0,0);return{setMask:function(Xt){Mt!==Xt&&!V&&(e.colorMask(Xt,Xt,Xt,Xt),Mt=Xt)},setLocked:function(Xt){V=Xt},setClear:function(Xt,Zt,me,Rt,xe){xe===!0&&(Xt*=Rt,Zt*=Rt,me*=Rt),j.set(Xt,Zt,me,Rt),Dt.equals(j)===!1&&(e.clearColor(Xt,Zt,me,Rt),Dt.copy(j))},reset:function(){V=!1,Mt=null,Dt.set(-1,0,0,0)}}}function i(){let V=!1,j=!1,Mt=null,Dt=null,Xt=null;return{setReversed:function(Zt){if(j!==Zt){let me=t.get("EXT_clip_control");Zt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),j=Zt;let Rt=Xt;Xt=null,this.setClear(Rt)}},getReversed:function(){return j},setTest:function(Zt){Zt?Ct(e.DEPTH_TEST):Yt(e.DEPTH_TEST)},setMask:function(Zt){Mt!==Zt&&!V&&(e.depthMask(Zt),Mt=Zt)},setFunc:function(Zt){if(j&&(Zt=Jd[Zt]),Dt!==Zt){switch(Zt){case yl:e.depthFunc(e.NEVER);break;case vl:e.depthFunc(e.ALWAYS);break;case xl:e.depthFunc(e.LESS);break;case Br:e.depthFunc(e.LEQUAL);break;case Ml:e.depthFunc(e.EQUAL);break;case Sl:e.depthFunc(e.GEQUAL);break;case bl:e.depthFunc(e.GREATER);break;case Tl:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Dt=Zt}},setLocked:function(Zt){V=Zt},setClear:function(Zt){Xt!==Zt&&(Xt=Zt,j&&(Zt=1-Zt),e.clearDepth(Zt))},reset:function(){V=!1,Mt=null,Dt=null,Xt=null,j=!1}}}function s(){let V=!1,j=null,Mt=null,Dt=null,Xt=null,Zt=null,me=null,Rt=null,xe=null;return{setTest:function(ie){V||(ie?Ct(e.STENCIL_TEST):Yt(e.STENCIL_TEST))},setMask:function(ie){j!==ie&&!V&&(e.stencilMask(ie),j=ie)},setFunc:function(ie,k,st){(Mt!==ie||Dt!==k||Xt!==st)&&(e.stencilFunc(ie,k,st),Mt=ie,Dt=k,Xt=st)},setOp:function(ie,k,st){(Zt!==ie||me!==k||Rt!==st)&&(e.stencilOp(ie,k,st),Zt=ie,me=k,Rt=st)},setLocked:function(ie){V=ie},setClear:function(ie){xe!==ie&&(e.clearStencil(ie),xe=ie)},reset:function(){V=!1,j=null,Mt=null,Dt=null,Xt=null,Zt=null,me=null,Rt=null,xe=null}}}let r=new n,a=new i,l=new s,h={},u=new WeakMap,d={},p={},m={},g=new WeakMap,y=[],b=null,v=!1,x=null,T=null,A=null,E=null,I=null,C=null,S=null,w=new Ce(0,0,0),O=0,F=!1,U=null,H=null,z=null,W=null,Y=null,$=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,ut=0,nt=e.getParameter(e.VERSION);nt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(nt)[1]),J=ut>=1):nt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),J=ut>=2);let ot=null,vt={},Lt=e.getParameter(e.SCISSOR_BOX),tt=e.getParameter(e.VIEWPORT),Z=new Qe().fromArray(Lt),_t=new Qe().fromArray(tt);function It(V,j,Mt,Dt){let Xt=new Uint8Array(4),Zt=e.createTexture();e.bindTexture(V,Zt),e.texParameteri(V,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(V,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let me=0;me<Mt;me++)V===e.TEXTURE_3D||V===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,Dt,0,e.RGBA,e.UNSIGNED_BYTE,Xt):e.texImage2D(j+me,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Xt);return Zt}let zt={};zt[e.TEXTURE_2D]=It(e.TEXTURE_2D,e.TEXTURE_2D,1),zt[e.TEXTURE_CUBE_MAP]=It(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[e.TEXTURE_2D_ARRAY]=It(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),zt[e.TEXTURE_3D]=It(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ct(e.DEPTH_TEST),a.setFunc(Br),xt(!1),ne(cu),Ct(e.CULL_FACE),At(ns);function Ct(V){d[V]!==!0&&(e.enable(V),d[V]=!0)}function Yt(V){d[V]!==!1&&(e.disable(V),d[V]=!1)}function ae(V,j){return V===e.FRAMEBUFFER?m[e.DRAW_FRAMEBUFFER]===j&&m[e.READ_FRAMEBUFFER]===j?!1:(e.bindFramebuffer(e.FRAMEBUFFER,j),m[e.DRAW_FRAMEBUFFER]=j,m[e.READ_FRAMEBUFFER]=j,!0):m[V]===j?!1:(e.bindFramebuffer(V,j),m[V]=j,!0)}function qt(V){return V===e.FRAMEBUFFER&&(V=e.DRAW_FRAMEBUFFER),m[V]||null}function Kt(V,j){let Mt=y,Dt=!1;if(V){Mt=g.get(j),Mt===void 0&&(Mt=[],g.set(j,Mt));let Xt=V.textures;if(Mt.length!==Xt.length||Mt[0]!==e.COLOR_ATTACHMENT0){for(let Zt=0,me=Xt.length;Zt<me;Zt++)Mt[Zt]=e.COLOR_ATTACHMENT0+Zt;Mt.length=Xt.length,Dt=!0}}else Mt[0]!==e.BACK&&(Mt[0]=e.BACK,Dt=!0);Dt&&e.drawBuffers(Mt)}function re(V){return b!==V?(e.useProgram(V),b=V,!0):!1}let dt={[Qs]:e.FUNC_ADD,[yd]:e.FUNC_SUBTRACT,[vd]:e.FUNC_REVERSE_SUBTRACT};dt[xd]=e.MIN,dt[Md]=e.MAX;let ct={[Sd]:e.ZERO,[tr]:e.ONE,[bd]:e.SRC_COLOR,[du]:e.SRC_ALPHA,[Pd]:e.SRC_ALPHA_SATURATE,[Ed]:e.DST_COLOR,[wd]:e.DST_ALPHA,[Td]:e.ONE_MINUS_SRC_COLOR,[pu]:e.ONE_MINUS_SRC_ALPHA,[Cd]:e.ONE_MINUS_DST_COLOR,[Ad]:e.ONE_MINUS_DST_ALPHA,[Id]:e.CONSTANT_COLOR,[Rd]:e.ONE_MINUS_CONSTANT_COLOR,[Ld]:e.CONSTANT_ALPHA,[Dd]:e.ONE_MINUS_CONSTANT_ALPHA};function At(V,j,Mt,Dt,Xt,Zt,me,Rt,xe,ie){if(V===ns){v===!0&&(Yt(e.BLEND),v=!1);return}if(v===!1&&(Ct(e.BLEND),v=!0),V!==Kl){if(V!==x||ie!==F){if((T!==Qs||I!==Qs)&&(e.blendEquation(e.FUNC_ADD),T=Qs,I=Qs),ie)switch(V){case Qr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hu:e.blendFunc(e.ONE,e.ONE);break;case uu:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case fu:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Te("WebGLState: Invalid blending: ",V);break}else switch(V){case Qr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case hu:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case uu:Te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:Te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Te("WebGLState: Invalid blending: ",V);break}A=null,E=null,C=null,S=null,w.set(0,0,0),O=0,x=V,F=ie}return}Xt=Xt||j,Zt=Zt||Mt,me=me||Dt,(j!==T||Xt!==I)&&(e.blendEquationSeparate(dt[j],dt[Xt]),T=j,I=Xt),(Mt!==A||Dt!==E||Zt!==C||me!==S)&&(e.blendFuncSeparate(ct[Mt],ct[Dt],ct[Zt],ct[me]),A=Mt,E=Dt,C=Zt,S=me),(Rt.equals(w)===!1||xe!==O)&&(e.blendColor(Rt.r,Rt.g,Rt.b,xe),w.copy(Rt),O=xe),x=V,F=!1}function Vt(V,j){V.side===En?Yt(e.CULL_FACE):Ct(e.CULL_FACE);let Mt=V.side===An;j&&(Mt=!Mt),xt(Mt),V.blending===Qr&&V.transparent===!1?At(ns):At(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Dt=V.stencilWrite;l.setTest(Dt),Dt&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),fe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Ct(e.SAMPLE_ALPHA_TO_COVERAGE):Yt(e.SAMPLE_ALPHA_TO_COVERAGE)}function xt(V){U!==V&&(V?e.frontFace(e.CW):e.frontFace(e.CCW),U=V)}function ne(V){V!==md?(Ct(e.CULL_FACE),V!==H&&(V===cu?e.cullFace(e.BACK):V===gd?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Yt(e.CULL_FACE),H=V}function Gt(V){V!==z&&(J&&e.lineWidth(V),z=V)}function fe(V,j,Mt){V?(Ct(e.POLYGON_OFFSET_FILL),(W!==j||Y!==Mt)&&(W=j,Y=Mt,a.getReversed()&&(j=-j,Mt=-Mt),e.polygonOffset(j,Mt))):Yt(e.POLYGON_OFFSET_FILL)}function Me(V){V?Ct(e.SCISSOR_TEST):Yt(e.SCISSOR_TEST)}function ce(V){V===void 0&&(V=e.TEXTURE0+$-1),ot!==V&&(e.activeTexture(V),ot=V)}function B(V,j,Mt){Mt===void 0&&(ot===null?Mt=e.TEXTURE0+$-1:Mt=ot);let Dt=vt[Mt];Dt===void 0&&(Dt={type:void 0,texture:void 0},vt[Mt]=Dt),(Dt.type!==V||Dt.texture!==j)&&(ot!==Mt&&(e.activeTexture(Mt),ot=Mt),e.bindTexture(V,j||zt[V]),Dt.type=V,Dt.texture=j)}function bt(){let V=vt[ot];V!==void 0&&V.type!==void 0&&(e.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function yt(){try{e.compressedTexImage2D(...arguments)}catch(V){Te("WebGLState:",V)}}function at(){try{e.compressedTexImage3D(...arguments)}catch(V){Te("WebGLState:",V)}}function pt(){try{e.texSubImage2D(...arguments)}catch(V){Te("WebGLState:",V)}}function oe(){try{e.texSubImage3D(...arguments)}catch(V){Te("WebGLState:",V)}}function $t(){try{e.compressedTexSubImage2D(...arguments)}catch(V){Te("WebGLState:",V)}}function jt(){try{e.compressedTexSubImage3D(...arguments)}catch(V){Te("WebGLState:",V)}}function N(){try{e.texStorage2D(...arguments)}catch(V){Te("WebGLState:",V)}}function R(){try{e.texStorage3D(...arguments)}catch(V){Te("WebGLState:",V)}}function it(){try{e.texImage2D(...arguments)}catch(V){Te("WebGLState:",V)}}function Et(){try{e.texImage3D(...arguments)}catch(V){Te("WebGLState:",V)}}function mt(V){return p[V]!==void 0?p[V]:e.getParameter(V)}function Ht(V,j){p[V]!==j&&(e.pixelStorei(V,j),p[V]=j)}function K(V){Z.equals(V)===!1&&(e.scissor(V.x,V.y,V.z,V.w),Z.copy(V))}function rt(V){_t.equals(V)===!1&&(e.viewport(V.x,V.y,V.z,V.w),_t.copy(V))}function et(V,j){let Mt=u.get(j);Mt===void 0&&(Mt=new WeakMap,u.set(j,Mt));let Dt=Mt.get(V);Dt===void 0&&(Dt=e.getUniformBlockIndex(j,V.name),e.uniformBlockBinding(j,Dt,Dt),Mt.set(V,Dt))}function Tt(V,j,Mt){let Xt=u.get(j).get(V);h[Xt]!==Mt&&(e.bindBufferBase(e.UNIFORM_BUFFER,Xt,Mt),h[Xt]=Mt)}function Ft(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},p={},ot=null,vt={},m={},h={},g=new WeakMap,y=[],b=null,v=!1,x=null,T=null,A=null,E=null,I=null,C=null,S=null,w=new Ce(0,0,0),O=0,F=!1,U=null,H=null,z=null,W=null,Y=null,Z.set(0,0,e.canvas.width,e.canvas.height),_t.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Ct,disable:Yt,bindFramebuffer:ae,getBoundFramebuffer:qt,drawBuffers:Kt,useProgram:re,setBlending:At,setMaterial:Vt,setFlipSided:xt,setCullFace:ne,setLineWidth:Gt,setPolygonOffset:fe,setScissorTest:Me,activeTexture:ce,bindTexture:B,unbindTexture:bt,compressedTexImage2D:yt,compressedTexImage3D:at,texImage2D:it,texImage3D:Et,pixelStorei:Ht,getParameter:mt,updateUBOMapping:et,uniformBlockBinding:Tt,texStorage2D:N,texStorage3D:R,texSubImage2D:pt,texSubImage3D:oe,compressedTexSubImage2D:$t,compressedTexSubImage3D:jt,scissor:K,viewport:rt,reset:Ft}}function r1(e,t,n,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Nt,d=new WeakMap,p=new Set,m,g=new WeakMap,y=new Set,b=new FinalizationRegistry(N=>y.delete(N)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,R){return v?new OffscreenCanvas(N,R):Do("canvas")}function T(N,R,it){let Et=1,mt=jt(N);if((mt.width>it||mt.height>it)&&(Et=it/Math.max(mt.width,mt.height)),Et<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ht=Math.floor(Et*mt.width),K=Math.floor(Et*mt.height);m===void 0&&(m=x(Ht,K));let rt=R?x(Ht,K):m;return rt.width=Ht,rt.height=K,rt.getContext("2d").drawImage(N,0,0,Ht,K),Ee("WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+Ht+"x"+K+")."),rt}else return"data"in N&&Ee("WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),N;return N}function A(N){return N.type===Yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function E(N){e.generateMipmap(N)}function I(N){return N.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?e.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(N,R,it,Et,mt,Ht=!1){if(N!==null){if(e[N]!==void 0)return e[N];Ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let K;Et&&(K=t.get("EXT_texture_norm16"),K||Ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=R;if(R===e.RED&&(it===e.FLOAT&&(rt=e.R32F),it===e.HALF_FLOAT&&(rt=e.R16F),it===e.UNSIGNED_BYTE&&(rt=e.R8),it===e.UNSIGNED_SHORT&&K&&(rt=K.R16_EXT),it===e.SHORT&&K&&(rt=K.R16_SNORM_EXT)),R===e.RED_INTEGER&&(it===e.UNSIGNED_BYTE&&(rt=e.R8UI),it===e.UNSIGNED_SHORT&&(rt=e.R16UI),it===e.UNSIGNED_INT&&(rt=e.R32UI),it===e.BYTE&&(rt=e.R8I),it===e.SHORT&&(rt=e.R16I),it===e.INT&&(rt=e.R32I)),R===e.RG&&(it===e.FLOAT&&(rt=e.RG32F),it===e.HALF_FLOAT&&(rt=e.RG16F),it===e.UNSIGNED_BYTE&&(rt=e.RG8),it===e.UNSIGNED_SHORT&&K&&(rt=K.RG16_EXT),it===e.SHORT&&K&&(rt=K.RG16_SNORM_EXT)),R===e.RG_INTEGER&&(it===e.UNSIGNED_BYTE&&(rt=e.RG8UI),it===e.UNSIGNED_SHORT&&(rt=e.RG16UI),it===e.UNSIGNED_INT&&(rt=e.RG32UI),it===e.BYTE&&(rt=e.RG8I),it===e.SHORT&&(rt=e.RG16I),it===e.INT&&(rt=e.RG32I)),R===e.RGB_INTEGER&&(it===e.UNSIGNED_BYTE&&(rt=e.RGB8UI),it===e.UNSIGNED_SHORT&&(rt=e.RGB16UI),it===e.UNSIGNED_INT&&(rt=e.RGB32UI),it===e.BYTE&&(rt=e.RGB8I),it===e.SHORT&&(rt=e.RGB16I),it===e.INT&&(rt=e.RGB32I)),R===e.RGBA_INTEGER&&(it===e.UNSIGNED_BYTE&&(rt=e.RGBA8UI),it===e.UNSIGNED_SHORT&&(rt=e.RGBA16UI),it===e.UNSIGNED_INT&&(rt=e.RGBA32UI),it===e.BYTE&&(rt=e.RGBA8I),it===e.SHORT&&(rt=e.RGBA16I),it===e.INT&&(rt=e.RGBA32I)),R===e.RGB&&(it===e.UNSIGNED_SHORT&&K&&(rt=K.RGB16_EXT),it===e.SHORT&&K&&(rt=K.RGB16_SNORM_EXT),it===e.UNSIGNED_INT_5_9_9_9_REV&&(rt=e.RGB9_E5),it===e.UNSIGNED_INT_10F_11F_11F_REV&&(rt=e.R11F_G11F_B10F)),R===e.RGBA){let et=Ht?Lo:He.getTransfer(mt);it===e.FLOAT&&(rt=e.RGBA32F),it===e.HALF_FLOAT&&(rt=e.RGBA16F),it===e.UNSIGNED_BYTE&&(rt=et===$e?e.SRGB8_ALPHA8:e.RGBA8),it===e.UNSIGNED_SHORT&&K&&(rt=K.RGBA16_EXT),it===e.SHORT&&K&&(rt=K.RGBA16_SNORM_EXT),it===e.UNSIGNED_SHORT_4_4_4_4&&(rt=e.RGBA4),it===e.UNSIGNED_SHORT_5_5_5_1&&(rt=e.RGB5_A1)}return(rt===e.R16F||rt===e.R32F||rt===e.RG16F||rt===e.RG32F||rt===e.RGBA16F||rt===e.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function S(N,R){let it;return N?R===null||R===Si||R===nr?it=e.DEPTH24_STENCIL8:R===Yn?it=e.DEPTH32F_STENCIL8:R===to&&(it=e.DEPTH24_STENCIL8,Ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Si||R===nr?it=e.DEPTH_COMPONENT24:R===Yn?it=e.DEPTH_COMPONENT32F:R===to&&(it=e.DEPTH_COMPONENT16),it}function w(N,R){return A(N)===!0||N.isFramebufferTexture&&N.minFilter!==un&&N.minFilter!==kn?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function O(N){let R=new WeakRef(N);i.get(N).__ref=R,y.add(R),b.register(N,R,R)}function F(N){let R=i.get(N).__ref;R!==void 0&&(y.delete(R),b.unregister(R))}function U(N){z(N.target)}function H(N){W(N.target)}function z(N){N.removeEventListener("dispose",U),F(N),$(N),N.isVideoTexture&&d.delete(N),N.isHTMLTexture&&p.delete(N)}function W(N){N.removeEventListener("dispose",H),F(N),ut(N)}function Y(){for(let N of y){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?W(R):z(R))}y.clear(),p.clear()}function $(N){let R=i.get(N);if(R.__webglInit===void 0)return;let it=N.source,Et=g.get(it);if(Et){let mt=Et[R.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&J(N),Object.keys(Et).length===0&&g.delete(it)}i.remove(N)}function J(N){let R=i.get(N);e.deleteTexture(R.__webglTexture);let it=N.source,Et=g.get(it);delete Et[R.__cacheKey],a.memory.textures--}function ut(N){let R=i.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let it=N.depthTexture;if(it&&it.renderTarget===N&&z(it),N.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(R.__webglFramebuffer[mt]))for(let Ht=0;Ht<R.__webglFramebuffer[mt].length;Ht++)e.deleteFramebuffer(R.__webglFramebuffer[mt][Ht]);else e.deleteFramebuffer(R.__webglFramebuffer[mt]);R.__webglDepthbuffer&&e.deleteRenderbuffer(R.__webglDepthbuffer[mt])}else{if(Array.isArray(R.__webglFramebuffer))for(let mt=0;mt<R.__webglFramebuffer.length;mt++)e.deleteFramebuffer(R.__webglFramebuffer[mt]);else e.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&e.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&e.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let mt=0;mt<R.__webglColorRenderbuffer.length;mt++)R.__webglColorRenderbuffer[mt]&&e.deleteRenderbuffer(R.__webglColorRenderbuffer[mt]);R.__webglDepthRenderbuffer&&e.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Et=N.textures;for(let mt=0,Ht=Et.length;mt<Ht;mt++){let K=i.get(Et[mt]);K.__webglTexture&&(e.deleteTexture(K.__webglTexture),a.memory.textures--),i.remove(Et[mt])}i.remove(N)}let nt=0;function ot(){nt=0}function vt(){return nt}function Lt(N){nt=N}function tt(){let N=nt;return N>=s.maxTextures&&Ee("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,N}function Z(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function _t(N,R){let it=i.get(N);if(N.isVideoTexture&&oe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&it.__version!==N.version){let Et=N.image;if(Et===null)Ee("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)Ee("WebGLRenderer: Texture marked for update but image is incomplete");else{At(it,N,R);return}}else N.isExternalTexture&&(it.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,it.__webglTexture,e.TEXTURE0+R)}function It(N,R){let it=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){At(it,N,R);return}else N.isExternalTexture&&(it.__webglTexture=N.sourceTexture?N.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,it.__webglTexture,e.TEXTURE0+R)}function zt(N,R){let it=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&it.__version!==N.version){At(it,N,R);return}n.bindTexture(e.TEXTURE_3D,it.__webglTexture,e.TEXTURE0+R)}function Ct(N,R){let it=i.get(N);if(N.version>0&&it.__version!==N.version){Vt(it,N,R);return}n.bindTexture(e.TEXTURE_CUBE_MAP,it.__webglTexture,e.TEXTURE0+R)}let Yt={[Ms]:e.REPEAT,[Ei]:e.CLAMP_TO_EDGE,[wl]:e.MIRRORED_REPEAT},ae={[un]:e.NEAREST,[Ql]:e.NEAREST_MIPMAP_NEAREST,[Su]:e.NEAREST_MIPMAP_LINEAR,[kn]:e.LINEAR,[Bd]:e.LINEAR_MIPMAP_NEAREST,[er]:e.LINEAR_MIPMAP_LINEAR},qt={[zd]:e.NEVER,[Ru]:e.ALWAYS,[Vd]:e.LESS,[Pu]:e.LEQUAL,[Hd]:e.EQUAL,[Iu]:e.GEQUAL,[Gd]:e.GREATER,[Xd]:e.NOTEQUAL};function Kt(N,R){let it=R.magFilter,Et=R.minFilter;if(R.type===Yn&&R.format!==Pi&&R.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((it!==un||Et!==un&&Et!==Ql)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),it=un,Et=Et!==un&&Et!==kn&&R.mipmaps.length>0?Ql:un),e.texParameteri(N,e.TEXTURE_WRAP_S,Yt[R.wrapS]),e.texParameteri(N,e.TEXTURE_WRAP_T,Yt[R.wrapT]),(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)&&e.texParameteri(N,e.TEXTURE_WRAP_R,Yt[R.wrapR]),e.texParameteri(N,e.TEXTURE_MAG_FILTER,ae[it]),e.texParameteri(N,e.TEXTURE_MIN_FILTER,ae[Et]),R.compareFunction&&(e.texParameteri(N,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(N,e.TEXTURE_COMPARE_FUNC,qt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===un||R.minFilter!==Su&&R.minFilter!==er||R.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let mt=t.get("EXT_texture_filter_anisotropic");e.texParameterf(N,mt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function re(N,R){let it=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",U),O(R));let Et=R.source,mt=g.get(Et);mt===void 0&&(mt={},g.set(Et,mt));let Ht=Z(R);if(Ht!==N.__cacheKey){mt[Ht]===void 0&&(mt[Ht]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,it=!0),mt[Ht].usedTimes++;let K=mt[N.__cacheKey];K!==void 0&&(mt[N.__cacheKey].usedTimes--,K.usedTimes===0&&J(R)),N.__cacheKey=Ht,N.__webglTexture=mt[Ht].texture}return it}function dt(N,R,it){return Math.floor(Math.floor(N/it)/R)}function ct(N,R,it,Et){let Ht=N.updateRanges;if(Ht.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,R.width,R.height,it,Et,R.data);else{Ht.sort((Ft,V)=>Ft.start-V.start);let K=0;for(let Ft=1;Ft<Ht.length;Ft++){let V=Ht[K],j=Ht[Ft],Mt=V.start+V.count,Dt=dt(j.start,R.width,4),Xt=dt(V.start,R.width,4);j.start<=Mt+1&&Dt===Xt&&dt(j.start+j.count-1,R.width,4)===Dt?V.count=Math.max(V.count,j.start+j.count-V.start):(++K,Ht[K]=j)}Ht.length=K+1;let rt=n.getParameter(e.UNPACK_ROW_LENGTH),et=n.getParameter(e.UNPACK_SKIP_PIXELS),Tt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,R.width);for(let Ft=0,V=Ht.length;Ft<V;Ft++){let j=Ht[Ft],Mt=Math.floor(j.start/4),Dt=Math.ceil(j.count/4),Xt=Mt%R.width,Zt=Math.floor(Mt/R.width),me=Dt,Rt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Xt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Zt),n.texSubImage2D(e.TEXTURE_2D,0,Xt,Zt,me,Rt,it,Et,R.data)}N.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,rt),n.pixelStorei(e.UNPACK_SKIP_PIXELS,et),n.pixelStorei(e.UNPACK_SKIP_ROWS,Tt)}}function At(N,R,it){let Et=e.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Et=e.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Et=e.TEXTURE_3D);let mt=re(N,R),Ht=R.source;n.bindTexture(Et,N.__webglTexture,e.TEXTURE0+it);let K=i.get(Ht);if(Ht.version!==K.__version||mt===!0){if(n.activeTexture(e.TEXTURE0+it),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Rt=He.getPrimaries(He.workingColorSpace),xe=R.colorSpace===ss?null:He.getPrimaries(R.colorSpace),ie=R.colorSpace===ss||Rt===xe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}n.pixelStorei(e.UNPACK_ALIGNMENT,R.unpackAlignment);let et=T(R.image,!1,s.maxTextureSize);et=$t(R,et);let Tt=r.convert(R.format,R.colorSpace),Ft=r.convert(R.type),V=C(R.internalFormat,Tt,Ft,R.normalized,R.colorSpace,R.isVideoTexture);Kt(Et,R);let j,Mt=R.mipmaps,Dt=R.isVideoTexture!==!0,Xt=K.__version===void 0||mt===!0,Zt=Ht.dataReady,me=w(R,et);if(R.isDepthTexture)V=S(R.format===Bi,R.type),Xt&&(Dt?n.texStorage2D(e.TEXTURE_2D,1,V,et.width,et.height):n.texImage2D(e.TEXTURE_2D,0,V,et.width,et.height,0,Tt,Ft,null));else if(R.isDataTexture)if(Mt.length>0){Dt&&Xt&&n.texStorage2D(e.TEXTURE_2D,me,V,Mt[0].width,Mt[0].height);for(let Rt=0,xe=Mt.length;Rt<xe;Rt++)j=Mt[Rt],Dt?Zt&&n.texSubImage2D(e.TEXTURE_2D,Rt,0,0,j.width,j.height,Tt,Ft,j.data):n.texImage2D(e.TEXTURE_2D,Rt,V,j.width,j.height,0,Tt,Ft,j.data);R.generateMipmaps=!1}else Dt?(Xt&&n.texStorage2D(e.TEXTURE_2D,me,V,et.width,et.height),Zt&&ct(R,et,Tt,Ft)):n.texImage2D(e.TEXTURE_2D,0,V,et.width,et.height,0,Tt,Ft,et.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Dt&&Xt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,me,V,Mt[0].width,Mt[0].height,et.depth);for(let Rt=0,xe=Mt.length;Rt<xe;Rt++)if(j=Mt[Rt],R.format!==bi)if(Tt!==null)if(Dt){if(Zt)if(R.layerUpdates.size>0){let ie=zu(j.width,j.height,R.format,R.type);for(let k of R.layerUpdates){let st=j.data.subarray(k*ie/j.data.BYTES_PER_ELEMENT,(k+1)*ie/j.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Rt,0,0,k,j.width,j.height,1,Tt,st)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Rt,0,0,0,j.width,j.height,et.depth,Tt,j.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Rt,V,j.width,j.height,et.depth,0,j.data,0,0);else Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Zt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Rt,0,0,0,j.width,j.height,et.depth,Tt,Ft,j.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Rt,V,j.width,j.height,et.depth,0,Tt,Ft,j.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Dt&&Xt&&n.texStorage2D(e.TEXTURE_2D,me,V,Mt[0].width,Mt[0].height);for(let Rt=0,xe=Mt.length;Rt<xe;Rt++)j=Mt[Rt],R.format!==bi?Tt!==null?Dt?Zt&&n.compressedTexSubImage2D(e.TEXTURE_2D,Rt,0,0,j.width,j.height,Tt,j.data):n.compressedTexImage2D(e.TEXTURE_2D,Rt,V,j.width,j.height,0,j.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Zt&&n.texSubImage2D(e.TEXTURE_2D,Rt,0,0,j.width,j.height,Tt,Ft,j.data):n.texImage2D(e.TEXTURE_2D,Rt,V,j.width,j.height,0,Tt,Ft,j.data)}else if(R.isDataArrayTexture)if(Dt){if(Xt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,me,V,et.width,et.height,et.depth),Zt)if(R.layerUpdates.size>0){let Rt=zu(et.width,et.height,R.format,R.type);for(let xe of R.layerUpdates){let ie=et.data.subarray(xe*Rt/et.data.BYTES_PER_ELEMENT,(xe+1)*Rt/et.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,xe,et.width,et.height,1,Tt,Ft,ie)}R.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,Tt,Ft,et.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,V,et.width,et.height,et.depth,0,Tt,Ft,et.data);else if(R.isData3DTexture)Dt?(Xt&&n.texStorage3D(e.TEXTURE_3D,me,V,et.width,et.height,et.depth),Zt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,Tt,Ft,et.data)):n.texImage3D(e.TEXTURE_3D,0,V,et.width,et.height,et.depth,0,Tt,Ft,et.data);else if(R.isFramebufferTexture){if(Xt)if(Dt)n.texStorage2D(e.TEXTURE_2D,me,V,et.width,et.height);else{let Rt=et.width,xe=et.height;for(let ie=0;ie<me;ie++)n.texImage2D(e.TEXTURE_2D,ie,V,Rt,xe,0,Tt,Ft,null),Rt>>=1,xe>>=1}}else if(R.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let Rt=e.canvas;if(Rt.getAttribute("content")!=="drawable"&&Rt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==Rt){Rt.appendChild(et),p.add(R),Rt.onpaint=st=>{let wt=st.changedElements;for(let Bt of p)wt.includes(Bt.image)&&(Bt.needsUpdate=!0)},Rt.requestPaint();return}let xe;try{xe=Rt.getElementImageDefaultSize(et)}catch(st){if(st.name!=="InvalidStateError")throw st;Rt.requestPaint();return}let ie=Math.ceil(xe.width),k=Math.ceil(xe.height);if(ie===0||k===0)return;(Xt||N.__width!==ie||N.__height!==k)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ie,k,0,e.RGBA,e.UNSIGNED_BYTE,null),N.__width=ie,N.__height=k),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,et,{width:ie,height:k}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(Dt&&Xt){let Rt=jt(Mt[0]);n.texStorage2D(e.TEXTURE_2D,me,V,Rt.width,Rt.height)}for(let Rt=0,xe=Mt.length;Rt<xe;Rt++)j=Mt[Rt],Dt?Zt&&n.texSubImage2D(e.TEXTURE_2D,Rt,0,0,Tt,Ft,j):n.texImage2D(e.TEXTURE_2D,Rt,V,Tt,Ft,j);R.generateMipmaps=!1}else if(Dt){if(Xt){let Rt=jt(et);n.texStorage2D(e.TEXTURE_2D,me,V,Rt.width,Rt.height)}Zt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,Tt,Ft,et)}else n.texImage2D(e.TEXTURE_2D,0,V,Tt,Ft,et);A(R)&&R.mipmapsAutoUpdate===!0&&E(Et),K.__version=Ht.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Vt(N,R,it){if(R.image.length!==6)return;let Et=re(N,R),mt=R.source;n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+it);let Ht=i.get(mt);if(mt.version!==Ht.__version||Et===!0){n.activeTexture(e.TEXTURE0+it);let K=He.getPrimaries(He.workingColorSpace),rt=R.colorSpace===ss?null:He.getPrimaries(R.colorSpace),et=R.colorSpace===ss||K===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let Tt=R.isCompressedTexture||R.image[0].isCompressedTexture,Ft=R.image[0]&&R.image[0].isDataTexture,V=[];for(let k=0;k<6;k++)!Tt&&!Ft?V[k]=T(R.image[k],!0,s.maxCubemapSize):V[k]=Ft?R.image[k].image:R.image[k],V[k]=$t(R,V[k]);let j=V[0],Mt=r.convert(R.format,R.colorSpace),Dt=r.convert(R.type),Xt=C(R.internalFormat,Mt,Dt,R.normalized,R.colorSpace),Zt=R.isVideoTexture!==!0,me=Ht.__version===void 0||Et===!0,Rt=mt.dataReady,xe=w(R,j);Kt(e.TEXTURE_CUBE_MAP,R);let ie;if(R.isDepthTexture){if(Xt=S(R.format===Bi,R.type),me)if(Zt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Xt,j.width,j.height);else for(let k=0;k<6;k++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Xt,j.width,j.height,0,Mt,Dt,null)}else if(Tt){Zt&&me&&n.texStorage2D(e.TEXTURE_CUBE_MAP,xe,Xt,j.width,j.height);for(let k=0;k<6;k++){ie=V[k].mipmaps;for(let st=0;st<ie.length;st++){let wt=ie[st];R.format!==bi?Mt!==null?Zt?Rt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,0,0,wt.width,wt.height,Mt,wt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,Xt,wt.width,wt.height,0,wt.data):Ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,0,0,wt.width,wt.height,Mt,Dt,wt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st,Xt,wt.width,wt.height,0,Mt,Dt,wt.data)}}}else{if(ie=R.mipmaps,Zt&&me){ie.length>0&&xe++;let k=jt(V[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,xe,Xt,k.width,k.height)}for(let k=0;k<6;k++)if(Ft){Zt?Rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,V[k].width,V[k].height,Mt,Dt,V[k].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Xt,V[k].width,V[k].height,0,Mt,Dt,V[k].data);for(let st=0;st<ie.length;st++){let Bt=ie[st].image[k].image;Zt?Rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,0,0,Bt.width,Bt.height,Mt,Dt,Bt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,Xt,Bt.width,Bt.height,0,Mt,Dt,Bt.data)}}else{Zt?Rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Mt,Dt,V[k]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Xt,Mt,Dt,V[k]);for(let st=0;st<ie.length;st++){let wt=ie[st];Zt?Rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,0,0,Mt,Dt,wt.image[k]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+k,st+1,Xt,Mt,Dt,wt.image[k])}}}A(R)&&R.mipmapsAutoUpdate===!0&&E(e.TEXTURE_CUBE_MAP),Ht.__version=mt.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function xt(N,R,it,Et,mt,Ht){let K=r.convert(it.format,it.colorSpace),rt=r.convert(it.type),et=C(it.internalFormat,K,rt,it.normalized,it.colorSpace),Tt=i.get(R),Ft=i.get(it);if(Ft.__renderTarget=R,!Tt.__hasExternalTextures){let V=Math.max(1,R.width>>Ht),j=Math.max(1,R.height>>Ht);mt===e.TEXTURE_3D||mt===e.TEXTURE_2D_ARRAY?n.texImage3D(mt,Ht,et,V,j,R.depth,0,K,rt,null):n.texImage2D(mt,Ht,et,V,j,0,K,rt,null)}n.bindFramebuffer(e.FRAMEBUFFER,N),pt(R)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Et,mt,Ft.__webglTexture,0,at(R)):(mt===e.TEXTURE_2D||mt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Et,mt,Ft.__webglTexture,Ht),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ne(N,R,it){if(e.bindRenderbuffer(e.RENDERBUFFER,N),R.depthBuffer){let Et=R.depthTexture,mt=Et&&Et.isDepthTexture?Et.type:null,Ht=S(R.stencilBuffer,mt),K=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pt(R)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(R),Ht,R.width,R.height):it?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(R),Ht,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,Ht,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,N)}else{let Et=R.textures;for(let mt=0;mt<Et.length;mt++){let Ht=Et[mt],K=r.convert(Ht.format,Ht.colorSpace),rt=r.convert(Ht.type),et=C(Ht.internalFormat,K,rt,Ht.normalized,Ht.colorSpace);pt(R)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,at(R),et,R.width,R.height):it?e.renderbufferStorageMultisample(e.RENDERBUFFER,at(R),et,R.width,R.height):e.renderbufferStorage(e.RENDERBUFFER,et,R.width,R.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Gt(N,R,it){let Et=R.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let mt=i.get(R.depthTexture);mt.__renderTarget=R;let Ht=Et?R.depthTexture.image[0]:R.depthTexture.image;(!mt.__webglTexture||Ht.width!==R.width||Ht.height!==R.height)&&(Ht.width=R.width,Ht.height=R.height,R.depthTexture.needsUpdate=!0),Et?Ct(R.depthTexture,0):_t(R.depthTexture,0);let K=mt.__webglTexture,rt=at(R),et=Et?e.TEXTURE_CUBE_MAP_POSITIVE_X+it:e.TEXTURE_2D,Tt=R.depthTexture.format===Bi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(R.depthTexture.format===Pi)pt(R)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Tt,et,K,0,rt):e.framebufferTexture2D(e.FRAMEBUFFER,Tt,et,K,0);else if(R.depthTexture.format===Bi)pt(R)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Tt,et,K,0,rt):e.framebufferTexture2D(e.FRAMEBUFFER,Tt,et,K,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(N){let R=i.get(N),it=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let Et=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Et){let mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Et.removeEventListener("dispose",mt)};Et.addEventListener("dispose",mt),R.__depthDisposeCallback=mt}R.__boundDepthTexture=Et}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if(it)for(let Et=0;Et<6;Et++)Gt(R.__webglFramebuffer[Et],N,Et);else N.texture.mipmaps.length>0?Gt(R.__webglFramebuffer[0],N,0):Gt(R.__webglFramebuffer,N,0);else if(it){R.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(n.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer[Et]),R.__webglDepthbuffer[Et]===void 0)R.__webglDepthbuffer[Et]=e.createRenderbuffer(),ne(R.__webglDepthbuffer[Et],N,!1);else{let mt=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ht=R.__webglDepthbuffer[Et];e.bindRenderbuffer(e.RENDERBUFFER,Ht),e.framebufferRenderbuffer(e.FRAMEBUFFER,mt,e.RENDERBUFFER,Ht)}}else if(N.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=e.createRenderbuffer(),ne(R.__webglDepthbuffer,N,!1);else{let mt=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ht=R.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Ht),e.framebufferRenderbuffer(e.FRAMEBUFFER,mt,e.RENDERBUFFER,Ht)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Me(N,R,it){let Et=i.get(N);R!==void 0&&xt(Et.__webglFramebuffer,N,N.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),it!==void 0&&fe(N)}function ce(N){let R=N.texture,it=i.get(N),Et=i.get(R);N.addEventListener("dispose",H),O(N);let mt=N.textures,Ht=N.isWebGLCubeRenderTarget===!0,K=mt.length>1;if(K||(Et.__webglTexture===void 0&&(Et.__webglTexture=e.createTexture()),Et.__version=R.version,a.memory.textures++),Ht){it.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0){it.__webglFramebuffer[rt]=[];for(let et=0;et<R.mipmaps.length;et++)it.__webglFramebuffer[rt][et]=e.createFramebuffer()}else it.__webglFramebuffer[rt]=e.createFramebuffer()}else{if(R.mipmaps.length>0){it.__webglFramebuffer=[];for(let rt=0;rt<R.mipmaps.length;rt++)it.__webglFramebuffer[rt]=e.createFramebuffer()}else it.__webglFramebuffer=e.createFramebuffer();if(K)for(let rt=0,et=mt.length;rt<et;rt++){let Tt=i.get(mt[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=e.createTexture(),a.memory.textures++)}if(N.samples>0&&pt(N)===!1){it.__webglMultisampledFramebuffer=e.createFramebuffer(),it.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let rt=0;rt<mt.length;rt++){let et=mt[rt];it.__webglColorRenderbuffer[rt]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,it.__webglColorRenderbuffer[rt]);let Tt=r.convert(et.format,et.colorSpace),Ft=r.convert(et.type),V=C(et.internalFormat,Tt,Ft,et.normalized,et.colorSpace,N.isXRRenderTarget===!0),j=at(N);e.renderbufferStorageMultisample(e.RENDERBUFFER,j,V,N.width,N.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,it.__webglColorRenderbuffer[rt])}e.bindRenderbuffer(e.RENDERBUFFER,null),N.depthBuffer&&(it.__webglDepthRenderbuffer=e.createRenderbuffer(),ne(it.__webglDepthRenderbuffer,N,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Ht){n.bindTexture(e.TEXTURE_CUBE_MAP,Et.__webglTexture),Kt(e.TEXTURE_CUBE_MAP,R);for(let rt=0;rt<6;rt++)if(R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)xt(it.__webglFramebuffer[rt][et],N,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,et);else xt(it.__webglFramebuffer[rt],N,R,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);A(R)?E(e.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}else if(K){for(let rt=0,et=mt.length;rt<et;rt++){let Tt=mt[rt],Ft=i.get(Tt),V=e.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(V,Ft.__webglTexture),Kt(V,Tt),xt(it.__webglFramebuffer,N,Tt,e.COLOR_ATTACHMENT0+rt,V,0),A(Tt)&&E(V)}n.unbindTexture()}else{let rt=e.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(rt=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(rt,Et.__webglTexture),Kt(rt,R),R.mipmaps.length>0)for(let et=0;et<R.mipmaps.length;et++)xt(it.__webglFramebuffer[et],N,R,e.COLOR_ATTACHMENT0,rt,et);else xt(it.__webglFramebuffer,N,R,e.COLOR_ATTACHMENT0,rt,0);A(R)?E(rt):R.mipmaps.length>0&&e.texParameteri(rt,e.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),n.unbindTexture()}N.depthBuffer&&fe(N)}function B(N){let R=N.textures;for(let it=0,Et=R.length;it<Et;it++){let mt=R[it];if(A(mt)&&mt.mipmapsAutoUpdate===!0){let Ht=I(N),K=i.get(mt).__webglTexture;n.bindTexture(Ht,K),E(Ht),n.unbindTexture()}}}let bt=[];function yt(N){if(N.samples>0){if(pt(N)===!1){let R=N.textures,it=N.width,Et=N.height,mt=e.COLOR_BUFFER_BIT,Ht=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,K=i.get(N),rt=R.length>1;if(rt)for(let Tt=0;Tt<R.length;Tt++)n.bindFramebuffer(e.FRAMEBUFFER,K.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,K.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,K.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,K.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,K.__webglFramebuffer);for(let Tt=0;Tt<R.length;Tt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(mt|=e.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(mt|=e.STENCIL_BUFFER_BIT)),rt){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,K.__webglColorRenderbuffer[Tt]);let Ft=i.get(R[Tt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ft,0)}e.blitFramebuffer(0,0,it,Et,0,0,it,Et,mt,e.NEAREST),h===!0&&(bt.length=0,bt.push(e.COLOR_ATTACHMENT0+Tt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&bt.push(Ht),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,bt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<R.length;Tt++){n.bindFramebuffer(e.FRAMEBUFFER,K.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.RENDERBUFFER,K.__webglColorRenderbuffer[Tt]);let Ft=i.get(R[Tt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,K.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Tt,e.TEXTURE_2D,Ft,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,K.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&h){let R=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[R])}}}function at(N){return Math.min(s.maxSamples,N.samples)}function pt(N){let R=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function oe(N){let R=a.render.frame;d.get(N)!==R&&(d.set(N,R),N.update())}function $t(N,R){let it=N.colorSpace,Et=N.format,mt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||it!==Ro&&it!==ss&&(He.getTransfer(it)===$e?(Et!==bi||mt!==Wn)&&Ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Te("WebGLTextures: Unsupported texture color space:",it)),R}function jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=tt,this.resetTextureUnits=ot,this.getTextureUnits=vt,this.setTextureUnits=Lt,this.setTexture2D=_t,this.setTexture2DArray=It,this.setTexture3D=zt,this.setTextureCube=Ct,this.rebindTextures=Me,this.setupRenderTarget=ce,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=pt,this.dispose=Y}function o1(e,t){function n(i,s=ss){let r,a=He.getTransfer(s);if(i===Wn)return e.UNSIGNED_BYTE;if(i===ec)return e.UNSIGNED_SHORT_4_4_4_4;if(i===nc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===wu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Au)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===bu)return e.BYTE;if(i===Tu)return e.SHORT;if(i===to)return e.UNSIGNED_SHORT;if(i===tc)return e.INT;if(i===Si)return e.UNSIGNED_INT;if(i===Yn)return e.FLOAT;if(i===ri)return e.HALF_FLOAT;if(i===Eu)return e.ALPHA;if(i===Cu)return e.RGB;if(i===bi)return e.RGBA;if(i===Pi)return e.DEPTH_COMPONENT;if(i===Bi)return e.DEPTH_STENCIL;if(i===ic)return e.RED;if(i===sc)return e.RED_INTEGER;if(i===Rs)return e.RG;if(i===rc)return e.RG_INTEGER;if(i===oc)return e.RGBA_INTEGER;if(i===ca||i===ha||i===ua||i===fa)if(a===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ac||i===lc||i===cc||i===hc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uc||i===fc||i===dc||i===pc||i===mc||i===da||i===gc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uc||i===fc)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===dc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pc)return r.COMPRESSED_R11_EAC;if(i===mc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===da)return r.COMPRESSED_RG11_EAC;if(i===gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===_c||i===yc||i===vc||i===xc||i===Mc||i===Sc||i===bc||i===Tc||i===wc||i===Ac||i===Ec||i===Cc||i===Pc||i===Ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_c)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ac)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Cc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ic)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rc||i===Lc||i===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rc)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fc||i===Nc||i===pa||i===Bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var a1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l1=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new ko(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new ii({vertexShader:a1,fragmentShader:l1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new We(new Li(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends xi{constructor(t,n){super();let i=this,s=null,r=1,a=null,l="local-floor",h=1,u=null,d=null,p=null,m=null,g=null,y=null,b=typeof XRWebGLBinding<"u",v=new $u,x={},T=n.getContextAttributes(),A=null,E=null,I=[],C=[],S=new Nt,w=null,O=null,F=new Rn;F.viewport=new Qe;let U=new Rn;U.viewport=new Qe;let H=[F,U],z=new $l,W=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let _t=I[Z];return _t===void 0&&(_t=new Hr,I[Z]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(Z){let _t=I[Z];return _t===void 0&&(_t=new Hr,I[Z]=_t),_t.getGripSpace()},this.getHand=function(Z){let _t=I[Z];return _t===void 0&&(_t=new Hr,I[Z]=_t),_t.getHandSpace()};function $(Z){let _t=C.indexOf(Z.inputSource);if(_t===-1)return;let It=I[_t];It!==void 0&&(It.update(Z.inputSource,Z.frame,u||a),It.dispatchEvent({type:Z.type,data:Z.inputSource}))}function J(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",ut);for(let Z=0;Z<I.length;Z++){let _t=C[Z];_t!==null&&(C[Z]=null,I[Z].disconnect(_t))}W=null,Y=null,v.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(A),g=null,m=null,p=null,s=null,E=null,tt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),O!==null){let Z=O.camera;Z.fov=O.fov,Z.zoom=O.zoom,Z.updateProjectionMatrix(),O=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){l=Z,i.isPresenting===!0&&Ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",J),s.addEventListener("inputsourceschange",ut),T.xrCompatible!==!0&&await n.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,zt=null,Ct=null;T.depth&&(Ct=T.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,It=T.stencil?Bi:Pi,zt=T.stencil?nr:Si);let Yt={colorFormat:n.RGBA8,depthFormat:Ct,scaleFactor:r};p=this.getBinding(),m=p.createProjectionLayer(Yt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),E=new wn(m.textureWidth,m.textureHeight,{format:bi,type:Wn,depthTexture:new ts(m.textureWidth,m.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let It={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,n,It),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),E=new wn(g.framebufferWidth,g.framebufferHeight,{format:bi,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(l),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ut(Z){for(let _t=0;_t<Z.removed.length;_t++){let It=Z.removed[_t],zt=C.indexOf(It);zt>=0&&(C[zt]=null,I[zt].disconnect(It))}for(let _t=0;_t<Z.added.length;_t++){let It=Z.added[_t],zt=C.indexOf(It);if(zt===-1){for(let Yt=0;Yt<I.length;Yt++)if(Yt>=C.length){C.push(It),zt=Yt;break}else if(C[Yt]===null){C[Yt]=It,zt=Yt;break}if(zt===-1)break}let Ct=I[zt];Ct&&Ct.connect(It)}}function nt(Z,_t){_t===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(_t.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let _t=Z.near,It=Z.far;v.texture!==null&&(v.depthNear>0&&(_t=v.depthNear),v.depthFar>0&&(It=v.depthFar)),z.near=U.near=F.near=_t,z.far=U.far=F.far=It,(W!==z.near||Y!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),W=z.near,Y=z.far),z.layers.mask=Z.layers.mask|6,F.layers.mask=z.layers.mask&-5,U.layers.mask=z.layers.mask&-3;let zt=Z.parent,Ct=z.cameras;nt(z,zt);for(let Yt=0;Yt<Ct.length;Yt++)nt(Ct[Yt],zt);z.projectionMatrix.copy(F.projectionMatrix),z.projectionMatrixInverse.copy(F.projectionMatrixInverse),O===null&&Z.isPerspectiveCamera&&(O={camera:Z,fov:Z.fov,zoom:Z.zoom}),ot(Z,z,zt)};function ot(Z,_t,It){It===null?Z.matrix.copy(_t.matrixWorld):(Z.matrix.copy(It.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(_t.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(_t.projectionMatrix),Z.projectionMatrixInverse.copy(_t.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=kr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(m===null&&g===null))return h},this.setFoveation=function(Z){h=Z,m!==null&&(m.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(Z){return x[Z]};let vt=null;function Lt(Z,_t){if(d=_t.getViewerPose(u||a),y=_t,d!==null){let It=d.views;g!==null&&(t.setRenderTargetFramebuffer(E,g.framebuffer),t.setRenderTarget(E));let zt=!1;It.length!==z.cameras.length&&(z.cameras.length=0,zt=!0);for(let qt=0;qt<It.length;qt++){let Kt=It[qt],re=null;if(g!==null)re=g.getViewport(Kt);else{let ct=p.getViewSubImage(m,Kt);re=ct.viewport,qt===0&&(t.setRenderTargetTextures(E,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(E))}let dt=H[qt];dt===void 0&&(dt=new Rn,dt.layers.enable(qt),dt.viewport=new Qe,H[qt]=dt),dt.matrix.fromArray(Kt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(Kt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(re.x,re.y,re.width,re.height),qt===0&&(z.matrix.copy(dt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),zt===!0&&z.cameras.push(dt)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=i.getBinding();let qt=p.getDepthInformation(It[0]);qt&&qt.isValid&&qt.texture&&v.init(qt,s.renderState)}if(Ct&&Ct.includes("camera-access")&&b){t.state.unbindTexture(),p=i.getBinding();for(let qt=0;qt<It.length;qt++){let Kt=It[qt].camera;if(Kt){let re=x[Kt];re||(re=new ko,x[Kt]=re);let dt=p.getCameraImage(Kt);re.sourceTexture=dt}}}}for(let It=0;It<I.length;It++){let zt=C[It],Ct=I[It];zt!==null&&Ct!==void 0&&Ct.update(zt,_t,u||a)}vt&&vt(Z,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),y=null}let tt=new Ep;tt.setAnimationLoop(Lt),this.setAnimationLoop=function(Z){vt=Z},this.dispose=function(){}}},c1=new Ze,Op=new Re;Op.set(-1,0,0,0,1,0,0,0,1);function h1(e,t){function n(v,x){v.matrixAutoUpdate===!0&&v.updateMatrix(),x.value.copy(v.matrix)}function i(v,x){x.color.getRGB(v.fogColor.value,Ou(e)),x.isFog?(v.fogNear.value=x.near,v.fogFar.value=x.far):x.isFogExp2&&(v.fogDensity.value=x.density)}function s(v,x,T,A,E){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(v,x):x.isMeshLambertMaterial?(r(v,x),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(v,x),p(v,x)):x.isMeshPhongMaterial?(r(v,x),d(v,x),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(v,x),m(v,x),x.isMeshPhysicalMaterial&&g(v,x,E)):x.isMeshMatcapMaterial?(r(v,x),y(v,x)):x.isMeshDepthMaterial?r(v,x):x.isMeshDistanceMaterial?(r(v,x),b(v,x)):x.isMeshNormalMaterial?r(v,x):x.isLineBasicMaterial?(a(v,x),x.isLineDashedMaterial&&l(v,x)):x.isPointsMaterial?h(v,x,T,A):x.isSpriteMaterial?u(v,x):x.isShadowMaterial?(v.color.value.copy(x.color),v.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(v,x){v.opacity.value=x.opacity,x.color&&v.diffuse.value.copy(x.color),x.emissive&&v.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(v.map.value=x.map,n(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,n(x.alphaMap,v.alphaMapTransform)),x.bumpMap&&(v.bumpMap.value=x.bumpMap,n(x.bumpMap,v.bumpMapTransform),v.bumpScale.value=x.bumpScale,x.side===An&&(v.bumpScale.value*=-1)),x.normalMap&&(v.normalMap.value=x.normalMap,n(x.normalMap,v.normalMapTransform),v.normalScale.value.copy(x.normalScale),x.side===An&&v.normalScale.value.negate()),x.displacementMap&&(v.displacementMap.value=x.displacementMap,n(x.displacementMap,v.displacementMapTransform),v.displacementScale.value=x.displacementScale,v.displacementBias.value=x.displacementBias),x.emissiveMap&&(v.emissiveMap.value=x.emissiveMap,n(x.emissiveMap,v.emissiveMapTransform)),x.specularMap&&(v.specularMap.value=x.specularMap,n(x.specularMap,v.specularMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest);let T=t.get(x),A=T.envMap,E=T.envMapRotation;A&&(v.envMap.value=A,v.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(E)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Op),v.reflectivity.value=x.reflectivity,v.ior.value=x.ior,v.refractionRatio.value=x.refractionRatio),x.lightMap&&(v.lightMap.value=x.lightMap,v.lightMapIntensity.value=x.lightMapIntensity,n(x.lightMap,v.lightMapTransform)),x.aoMap&&(v.aoMap.value=x.aoMap,v.aoMapIntensity.value=x.aoMapIntensity,n(x.aoMap,v.aoMapTransform))}function a(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,x.map&&(v.map.value=x.map,n(x.map,v.mapTransform))}function l(v,x){v.dashSize.value=x.dashSize,v.totalSize.value=x.dashSize+x.gapSize,v.scale.value=x.scale}function h(v,x,T,A){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.size.value=x.size*T,v.scale.value=A*.5,x.map&&(v.map.value=x.map,n(x.map,v.uvTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,n(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function u(v,x){v.diffuse.value.copy(x.color),v.opacity.value=x.opacity,v.rotation.value=x.rotation,x.map&&(v.map.value=x.map,n(x.map,v.mapTransform)),x.alphaMap&&(v.alphaMap.value=x.alphaMap,n(x.alphaMap,v.alphaMapTransform)),x.alphaTest>0&&(v.alphaTest.value=x.alphaTest)}function d(v,x){v.specular.value.copy(x.specular),v.shininess.value=Math.max(x.shininess,1e-4)}function p(v,x){x.gradientMap&&(v.gradientMap.value=x.gradientMap)}function m(v,x){v.metalness.value=x.metalness,x.metalnessMap&&(v.metalnessMap.value=x.metalnessMap,n(x.metalnessMap,v.metalnessMapTransform)),v.roughness.value=x.roughness,x.roughnessMap&&(v.roughnessMap.value=x.roughnessMap,n(x.roughnessMap,v.roughnessMapTransform)),x.envMap&&(v.envMapIntensity.value=x.envMapIntensity)}function g(v,x,T){v.ior.value=x.ior,x.diffuseRoughness>0&&(v.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=x.diffuseRoughnessMap,n(x.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),x.sheen>0&&(v.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),v.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(v.sheenColorMap.value=x.sheenColorMap,n(x.sheenColorMap,v.sheenColorMapTransform)),x.sheenRoughnessMap&&(v.sheenRoughnessMap.value=x.sheenRoughnessMap,n(x.sheenRoughnessMap,v.sheenRoughnessMapTransform))),x.clearcoat>0&&(v.clearcoat.value=x.clearcoat,v.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(v.clearcoatMap.value=x.clearcoatMap,n(x.clearcoatMap,v.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,n(x.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(v.clearcoatNormalMap.value=x.clearcoatNormalMap,n(x.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===An&&v.clearcoatNormalScale.value.negate())),x.dispersion>0&&(v.dispersion.value=x.dispersion),x.retroreflectivity>0&&(v.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(v.iridescence.value=x.iridescence,v.iridescenceIOR.value=x.iridescenceIOR,v.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(v.iridescenceMap.value=x.iridescenceMap,n(x.iridescenceMap,v.iridescenceMapTransform)),x.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=x.iridescenceThicknessMap,n(x.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),x.transmission>0&&(v.transmission.value=x.transmission,v.transmissionSamplerMap.value=T.texture,v.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(v.transmissionMap.value=x.transmissionMap,n(x.transmissionMap,v.transmissionMapTransform)),v.thickness.value=x.thickness,x.thicknessMap&&(v.thicknessMap.value=x.thicknessMap,n(x.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=x.attenuationDistance,v.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(v.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(v.anisotropyMap.value=x.anisotropyMap,n(x.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=x.specularIntensity,v.specularColor.value.copy(x.specularColor),x.specularColorMap&&(v.specularColorMap.value=x.specularColorMap,n(x.specularColorMap,v.specularColorMapTransform)),x.specularIntensityMap&&(v.specularIntensityMap.value=x.specularIntensityMap,n(x.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,x){x.matcap&&(v.matcap.value=x.matcap)}function b(v,x){let T=t.get(x).light;v.referencePosition.value.setFromMatrixPosition(T.matrixWorld),v.nearDistance.value=T.shadow.camera.near,v.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function u1(e,t,n,i){let s={},r={};function a(T,A){let E=A.program;i.uniformBlockBinding(T,E,s[T.id])}function l(T,A){let E=s[T.id];E===void 0&&(y(T),E=h(T),s[T.id]=E,T.addEventListener("dispose",v));let I=A.program;i.updateUBOMapping(T,I);let C=t.render.frame;r[T.id]!==C&&(u(T),r[T.id]=C)}function h(T){let A=e.createBuffer(),E=T.__size,I=T.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,E,I),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function u(T){let A=s[T.id],E=T.uniforms,I=T.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let C=0,S=E.length;C<S;C++){let w=E[C];if(Array.isArray(w))for(let O=0,F=w.length;O<F;O++)d(w[O],C,O,I);else d(w,C,0,I)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function d(T,A,E,I){if(m(T,A,E,I)===!0){let C=T.__offset,S=T.value;if(Array.isArray(S)){let w=0;for(let O=0;O<S.length;O++){let F=S[O],U=b(F,!0);p(F,T.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(S,T.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,C,T.__data)}}function p(T,A,E){typeof T=="number"||typeof T=="boolean"?A[E]=T:T.isMatrix3?(A[E]=T.elements[0],A[E+1]=T.elements[1],A[E+2]=T.elements[2],A[E+3]=0,A[E+4]=T.elements[3],A[E+5]=T.elements[4],A[E+6]=T.elements[5],A[E+7]=0,A[E+8]=T.elements[6],A[E+9]=T.elements[7],A[E+10]=T.elements[8],A[E+11]=0):ArrayBuffer.isView(T)?A.set(T.subarray(0,A.length-E),E):T.toArray(A,E)}function m(T,A,E,I){let C=T.value,S=A+"_"+E;if(Array.isArray(C)){I[S]===void 0&&(I[S]=[]);let w=I[S],O=!1;for(let F=0;F<C.length;F++)g(C[F],w,F)===!0&&(O=!0);return O}return g(C,I,S)}function g(T,A,E){if(A[E]===void 0)return typeof T=="number"||typeof T=="boolean"?A[E]=T:ArrayBuffer.isView(T)?A[E]=T.slice():A[E]=T.clone(),!0;{let I=A[E];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[E]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(I.equals(T)===!1)return I.copy(T),!0}}return!1}function y(T){let A=T.uniforms,E=0,I=16;for(let S=0,w=A.length;S<w;S++){let O=Array.isArray(A[S])?A[S]:[A[S]];for(let F=0,U=O.length;F<U;F++){let H=O[F],z=Array.isArray(H.value)?H.value:[H.value],W=Array.isArray(A[S])||Array.isArray(H.value),Y=E;for(let J=0,ut=z.length;J<ut;J++){let nt=z[J],ot=b(nt,W),vt=E%I,Lt=vt%ot.boundary,tt=vt+Lt;E+=Lt,tt!==0&&I-tt<ot.storage&&(E+=I-tt),J===0&&(Y=E),E+=ot.storage}let $=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new $((E-Y)/Float32Array.BYTES_PER_ELEMENT),H.__offset=Y}}let C=E%I;return C>0&&(E+=I-C),T.__size=E,T.__cache={},this}function b(T,A){let E={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(E.boundary=4,E.storage=4):T.isVector2?(E.boundary=8,E.storage=8):T.isVector3||T.isColor?(E.boundary=16,E.storage=12):T.isVector4?(E.boundary=16,E.storage=16):T.isMatrix3?(E.boundary=16,E.storage=48):T.isMatrix4?(E.boundary=16,E.storage=64):T.isTexture?Ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(E.boundary=16,E.storage=T.byteLength):Ee("WebGLRenderer: Unsupported uniform value type.",T),A===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function v(T){let A=T.target;A.removeEventListener("dispose",v),e.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function x(){for(let T in s)e.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:l,dispose:x}}var f1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function d1(){return Oi===null&&(Oi=new Bo(f1,16,16,Rs,ri),Oi.name="DFG_LUT",Oi.minFilter=kn,Oi.magFilter=kn,Oi.wrapS=Ei,Oi.wrapT=Ei,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Hc=class{constructor(t={}){let{canvas:n=Yd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:g=Wn}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=a;let b=g,v=new Set([oc,rc,sc]),x=new Set([Wn,Si,to,nr,ec,nc]),T=new Uint32Array(4),A=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,C=null,S=[],w=[],O=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,U=!1,H=null,z=null,W=null,Y=null;this._outputColorSpace=vn;let $=0,J=0,ut=null,nt=-1,ot=null,vt=new Qe,Lt=new Qe,tt=null,Z=new Ce(0),_t=0,It=n.width,zt=n.height,Ct=1,Yt=null,ae=null,qt=new Qe(0,0,It,zt),Kt=new Qe(0,0,It,zt),re=!1,dt=new Ts,ct=new Rl,At=!1,Vt=!1,xt=new Ze,ne=new q,Gt=new Qe,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function ce(){return ut===null?Ct:1}let B=i;function bt(D,Q){return n.getContext(D,Q)}let yt,at,pt,oe,$t,jt,N,R,it,Et,mt,Ht,K,rt,et,Tt,Ft,V,j,Mt,Dt,Xt,Zt;try{let D={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",xe,!1),n.addEventListener("webglcontextrestored",ie,!1),n.addEventListener("webglcontextcreationerror",k,!1),B===null){let Q="webgl2";if(B=bt(Q,D),B===null)throw bt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}me()}catch(D){throw n.removeEventListener("webglcontextlost",xe,!1),n.removeEventListener("webglcontextrestored",ie,!1),n.removeEventListener("webglcontextcreationerror",k,!1),Te("WebGLRenderer: "+D.message),D}function me(){yt=new Tv(B),yt.init(),Dt=new o1(B,yt),at=new dv(B,yt,t,Dt),pt=new s1(B,yt),at.reversedDepthBuffer&&m&&pt.buffers.depth.setReversed(!0),z=B.createFramebuffer(),W=B.createFramebuffer(),Y=B.createFramebuffer(),oe=new Ev(B),$t=new Xx,jt=new r1(B,yt,pt,$t,at,Dt,oe),N=new bv(F),R=new Ag(B),Xt=new uv(B,R),it=new wv(B,R,oe,Xt),Et=new Pv(B,it,R,Xt,oe),V=new Cv(B,at,jt),et=new pv($t),mt=new Gx(F,N,yt,at,Xt,et),Ht=new h1(F,$t),K=new Yx,rt=new jx(yt),Ft=new hv(F,N,pt,Et,y,h),Tt=new i1(F,Et,at),Zt=new u1(B,oe,at,pt),j=new fv(B,yt,oe),Mt=new Av(B,yt,oe),oe.programs=mt.programs,F.capabilities=at,F.extensions=yt,F.properties=$t,F.renderLists=K,F.shadowMap=Tt,F.state=pt,F.info=oe}b!==Wn&&(O=new Rv(b,n.width,n.height,l,s,r));let Rt=new Ku(F,B);this.xr=Rt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let D=yt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=yt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(D){D===void 0||D===Ct||(Ct=D,this.setSize(It,zt,!1))},this.getSize=function(D){return D.set(It,zt)},this.setSize=function(D,Q,gt=!0){if(Rt.isPresenting){Ee("WebGLRenderer: Can't change size while VR device is presenting.");return}It=D,zt=Q,n.width=Math.floor(D*Ct),n.height=Math.floor(Q*Ct),gt===!0&&(n.style.width=D+"px",n.style.height=Q+"px"),O!==null&&O.setSize(n.width,n.height),this.setViewport(0,0,D,Q)},this.getDrawingBufferSize=function(D){return D.set(It*Ct,zt*Ct).floor()},this.setDrawingBufferSize=function(D,Q,gt){It=D,zt=Q,Ct=gt,n.width=Math.floor(D*gt),n.height=Math.floor(Q*gt),O!==null&&O.setSize(n.width,n.height),this.setViewport(0,0,D,Q)},this.setEffects=function(D){if(b===Wn){Te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let Q=0;Q<D.length;Q++)if(D[Q].isOutputPass===!0){Ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(vt)},this.getViewport=function(D){return D.copy(qt)},this.setViewport=function(D,Q,gt,ht){D.isVector4?qt.set(D.x,D.y,D.z,D.w):qt.set(D,Q,gt,ht),pt.viewport(vt.copy(qt).multiplyScalar(ce()).round())},this.getScissor=function(D){return D.copy(Kt)},this.setScissor=function(D,Q,gt,ht){D.isVector4?Kt.set(D.x,D.y,D.z,D.w):Kt.set(D,Q,gt,ht),pt.scissor(Lt.copy(Kt).multiplyScalar(ce()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(D){pt.setScissorTest(re=D)},this.setOpaqueSort=function(D){Yt=D},this.setTransparentSort=function(D){ae=D},this.getClearColor=function(D){return D.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(D=!0,Q=!0,gt=!0){let ht=0;if(D){let lt=!1;if(ut!==null){let Qt=ut.texture.format;lt=v.has(Qt)}if(lt){let Qt=ut.texture.type,ue=x.has(Qt),te=Ft.getClearColor(),Ot=Ft.getClearAlpha(),ve=te.r,we=te.g,ke=te.b;ue?(T[0]=ve,T[1]=we,T[2]=ke,T[3]=Ot,B.clearBufferuiv(B.COLOR,0,T)):(A[0]=ve,A[1]=we,A[2]=ke,A[3]=Ot,B.clearBufferiv(B.COLOR,0,A))}else ht|=B.COLOR_BUFFER_BIT}Q&&(ht|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(ht|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&B.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),H=D},this.dispose=function(){n.removeEventListener("webglcontextlost",xe,!1),n.removeEventListener("webglcontextrestored",ie,!1),n.removeEventListener("webglcontextcreationerror",k,!1),O!==null&&O.dispose(),Ft.dispose(),K.dispose(),rt.dispose(),jt.dispose(),$t.dispose(),N.dispose(),Et.dispose(),it.dispose(),Xt.dispose(),Zt.dispose(),mt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Se),Rt.removeEventListener("sessionend",Oe),Ge.stop()};function xe(D){D.preventDefault(),Du("WebGLRenderer: Context Lost."),U=!0}function ie(){Du("WebGLRenderer: Context Restored."),U=!1;let D=oe.autoReset,Q=Tt.enabled,gt=Tt.autoUpdate,ht=Tt.needsUpdate,lt=Tt.type;me(),oe.autoReset=D,Tt.enabled=Q,Tt.autoUpdate=gt,Tt.needsUpdate=ht,Tt.type=lt}function k(D){Te("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function st(D){let Q=D.target;Q.removeEventListener("dispose",st),wt(Q)}function wt(D){Bt(D),$t.remove(D)}function Bt(D){let Q=$t.get(D).programs;Q!==void 0&&(Q.forEach(function(gt){mt.releaseProgram(gt)}),(D.isShaderMaterial||D.isNodeMaterial)&&mt.releaseShaderCache(D))}this.renderBufferDirect=function(D,Q,gt,ht,lt,Qt){Q===null&&(Q=fe);let ue=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,te=bh(D,Q,gt,ht,lt);pt.setMaterial(ht,ue);let Ot=gt.index,ve=1;if(ht.wireframe===!0){if(Ot=it.getWireframeAttribute(gt),Ot===void 0)return;ve=2}let we=gt.drawRange,ke=gt.attributes.position,pe=we.start*ve,Fe=(we.start+we.count)*ve;Qt!==null&&(pe=Math.max(pe,Qt.start*ve),Fe=Math.min(Fe,(Qt.start+Qt.count)*ve)),Ot!==null?(pe=Math.max(pe,0),Fe=Math.min(Fe,Ot.count)):ke!=null&&(pe=Math.max(pe,0),Fe=Math.min(Fe,ke.count));let o=Fe-pe;if(o<0||o===1/0)return;Xt.setup(lt,ht,te,gt,Ot);let c,f=j;if(Ot!==null&&(c=R.get(Ot),f=Mt,f.setIndex(c)),lt.isMesh)ht.wireframe===!0?(pt.setLineWidth(ht.wireframeLinewidth*ce()),f.setMode(B.LINES)):f.setMode(B.TRIANGLES);else if(lt.isLine){let _=ht.linewidth;_===void 0&&(_=1),pt.setLineWidth(_*ce()),lt.isLineSegments?f.setMode(B.LINES):lt.isLineLoop?f.setMode(B.LINE_LOOP):f.setMode(B.LINE_STRIP)}else lt.isPoints?f.setMode(B.POINTS):lt.isSprite&&f.setMode(B.TRIANGLES);if(lt.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))f.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let _=lt._multiDrawStarts,M=lt._multiDrawCounts,P=lt._multiDrawCount,L=Ot?R.get(Ot).bytesPerElement:1,X=$t.get(ht).currentProgram.getUniforms();for(let G=0;G<P;G++)X.setValue(B,"_gl_DrawID",G),f.render(_[G]/L,M[G])}else if(lt.isInstancedMesh)f.renderInstances(pe,o,lt.count);else if(gt.isInstancedBufferGeometry){let _=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,M=Math.min(gt.instanceCount,_);f.renderInstances(pe,o,M)}else f.render(pe,o)};function Wt(D,Q,gt,ht){H!==null&&D.isNodeMaterial&&H.setObject(ht,D),At===!0&&et.setState(D,gt,!1),D.transparent===!0&&D.side===En&&D.forceSinglePass===!1?(D.side=An,D.needsUpdate=!0,cn(D,Q,ht),D.side=Fi,D.needsUpdate=!0,cn(D,Q,ht),D.side=En):cn(D,Q,ht)}this.compile=function(D,Q,gt=null){gt===null&&(gt=D),H!==null&&H.renderStart(D,Q,gt),C=rt.get(gt),C.init(Q),w.push(C),gt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Q.layers)&&(C.pushLight(lt),lt.castShadow&&C.pushShadow(lt))}),D!==gt&&D.traverseVisible(function(lt){lt.isLight&&lt.layers.test(Q.layers)&&(C.pushLight(lt),lt.castShadow&&C.pushShadow(lt))}),C.setupLights(),H!==null&&H.updateLights(C.state.lightsArray),Vt=this.localClippingEnabled,At=et.init(this.clippingPlanes,Vt),At===!0&&et.setGlobalState(this.clippingPlanes,Q),H!==null&&Tt.render(C.state.shadowsArray,gt,Q);let ht=new Set;return D.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Qt=lt.material;if(Qt)if(Array.isArray(Qt))for(let ue=0;ue<Qt.length;ue++){let te=Qt[ue];Wt(te,gt,Q,lt),ht.add(te)}else Wt(Qt,gt,Q,lt),ht.add(Qt)}),C=w.pop(),H!==null&&H.renderEnd(),ht},this.compileAsync=function(D,Q,gt=null){let ht=this.compile(D,Q,gt);return new Promise(lt=>{function Qt(){if(ht.forEach(function(ue){let Ot=$t.get(ue).currentProgram;(Ot===void 0||Ot.isReady())&&ht.delete(ue)}),ht.size===0){lt(D);return}setTimeout(Qt,10)}yt.get("KHR_parallel_shader_compile")!==null?Qt():setTimeout(Qt,10)})};let ee=null;function _e(D){ee&&ee(D)}function Se(){Ge.stop()}function Oe(){Ge.start()}let Ge=new Ep;Ge.setAnimationLoop(_e),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(D){ee=D,Rt.setAnimationLoop(D),D===null?Ge.stop():Ge.start()},Rt.addEventListener("sessionstart",Se),Rt.addEventListener("sessionend",Oe),this.render=function(D,Q){if(Q!==void 0&&Q.isCamera!==!0){Te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;H!==null&&H.renderStart(D,Q);let gt=Rt.enabled===!0&&Rt.isPresenting===!0,ht=O!==null&&(ut===null||gt)&&O.begin(F,ut);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera(Q),Q=Rt.getCamera()),D.isScene===!0&&D.onBeforeRender(F,D,Q,ut),C=rt.get(D,w.length),C.init(Q),C.state.textureUnits=jt.getTextureUnits(),w.push(C),xt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?ct.setFromArrayCamera(Q):dt.setFromProjectionMatrix(xt,li,Q.reversedDepth),Vt=this.localClippingEnabled,At=et.init(this.clippingPlanes,Vt),I=K.get(D,S.length),I.init(),S.push(I),this.info.render.frame++,Rt.enabled===!0&&Rt.isPresenting===!0){let ue=F.xr.getDepthSensingMesh();ue!==null&&Xe(ue,Q,-1/0,F.sortObjects)}Xe(D,Q,0,F.sortObjects),I.finish(),H!==null&&H.updateLights(C.state.lightsArray),F.sortObjects===!0&&I.sort(Yt,ae),Me=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Me&&Ft.addToRenderList(I,D),this.info.autoReset===!0&&this.info.reset(),At===!0&&et.beginShadows();let lt=C.state.shadowsArray;if(Tt.render(lt,D,Q),At===!0&&et.endShadows(),(ht&&O.hasRenderPass())===!1){let ue=I.opaque,te=I.transmissive;if(C.setupLights(),Q.isArrayCamera){let Ot=Q.cameras;if(te.length>0)for(let ve=0,we=Ot.length;ve<we;ve++){let ke=Ot[ve];pi(ue,te,D,ke)}Me&&Ft.render(D);for(let ve=0,we=Ot.length;ve<we;ve++){let ke=Ot[ve];ln(I,D,ke,ke.viewport)}}else te.length>0&&pi(ue,te,D,Q),Me&&Ft.render(D),ln(I,D,Q)}ut!==null&&J===0&&(jt.updateMultisampleRenderTarget(ut),jt.updateRenderTargetMipmap(ut)),ht&&O.end(F),D.isScene===!0&&D.onAfterRender(F,D,Q),Xt.resetDefaultState(),nt=-1,ot=null,w.pop(),w.length>0?(C=w[w.length-1],jt.setTextureUnits(C.state.textureUnits),At===!0&&et.setGlobalState(F.clippingPlanes,C.state.camera)):C=null,S.pop(),S.length>0?I=S[S.length-1]:I=null,H!==null&&H.renderEnd()};function Xe(D,Q,gt,ht){if(D.visible===!1)return;if(D.layers.test(Q.layers)){if(D.isGroup)gt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Q);else if(D.isLight)C.pushLight(D),D.castShadow&&C.pushShadow(D);else if(D.isSprite){let ue=Q.isArrayCamera?ct:dt;if(!D.frustumCulled||D.intersectsFrustum(ue)){ht&&Gt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(xt);let te=Et.update(D),Ot=D.material;Ot.visible&&I.push(D,te,Ot,gt,Gt.z,null,Q)}}else if(D.isMesh||D.isLine||D.isPoints){let ue=Q.isArrayCamera?ct:dt;if(!D.frustumCulled||D.intersectsFrustum(ue)){let te=Et.update(D),Ot=D.material;if(ht&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Gt.copy(D.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),Gt.copy(te.boundingSphere.center)),Gt.applyMatrix4(D.matrixWorld).applyMatrix4(xt)),Array.isArray(Ot)){let ve=te.groups;for(let we=0,ke=ve.length;we<ke;we++){let pe=ve[we],Fe=Ot[pe.materialIndex];Fe&&Fe.visible&&I.push(D,te,Fe,gt,Gt.z,pe,Q)}}else Ot.visible&&I.push(D,te,Ot,gt,Gt.z,null,Q)}}}let Qt=D.children;for(let ue=0,te=Qt.length;ue<te;ue++)Xe(Qt[ue],Q,gt,ht)}function ln(D,Q,gt,ht){let{opaque:lt,transmissive:Qt,transparent:ue}=D;C.setupLightsView(gt),At===!0&&et.setGlobalState(F.clippingPlanes,gt),ht&&pt.viewport(vt.copy(ht)),lt.length>0&&mi(lt,Q,gt),Qt.length>0&&mi(Qt,Q,gt),ue.length>0&&mi(ue,Q,gt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function pi(D,Q,gt,ht){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[ht.id]===void 0){let pe=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[ht.id]=new wn(1,1,{generateMipmaps:!0,type:pe?ri:Wn,minFilter:er,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}let Qt=C.state.transmissionRenderTarget[ht.id],ue=ht.viewport||vt;Qt.setSize(ue.z*F.transmissionResolutionScale,ue.w*F.transmissionResolutionScale);let te=F.getRenderTarget(),Ot=F.getActiveCubeFace(),ve=F.getActiveMipmapLevel();F.setRenderTarget(Qt),F.getClearColor(Z),_t=F.getClearAlpha(),_t<1&&F.setClearColor(16777215,.5),F.clear(),Me&&Ft.render(gt);let we=F.toneMapping;F.toneMapping=Ni;let ke=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),C.setupLightsView(ht),At===!0&&et.setGlobalState(F.clippingPlanes,ht),mi(D,gt,ht),jt.updateMultisampleRenderTarget(Qt),jt.updateRenderTargetMipmap(Qt),yt.has("WEBGL_multisampled_render_to_texture")===!1){let pe=!1;for(let Fe=0,o=Q.length;Fe<o;Fe++){let c=Q[Fe],{object:f,geometry:_,material:M,group:P}=c;if(M.side===En&&f.layers.test(ht.layers)){let L=M.side;M.side=An,M.needsUpdate=!0,oi(f,gt,ht,_,M,P),M.side=L,M.needsUpdate=!0,pe=!0}}pe===!0&&(jt.updateMultisampleRenderTarget(Qt),jt.updateRenderTargetMipmap(Qt))}F.setRenderTarget(te,Ot,ve),F.setClearColor(Z,_t),ke!==void 0&&(ht.viewport=ke),F.toneMapping=we}function mi(D,Q,gt){let ht=Q.isScene===!0?Q.overrideMaterial:null;for(let lt=0,Qt=D.length;lt<Qt;lt++){let ue=D[lt],{object:te,geometry:Ot,group:ve}=ue,we=ue.material;we.allowOverride===!0&&ht!==null&&(we=ht),te.layers.test(gt.layers)&&oi(te,Q,gt,Ot,we,ve)}}function oi(D,Q,gt,ht,lt,Qt){H!==null&&lt.isNodeMaterial&&H.setObject(D,lt),D.onBeforeRender(F,Q,gt,ht,lt,Qt),D.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),lt.onBeforeRender(F,Q,gt,ht,D,Qt),lt.transparent===!0&&lt.side===En&&lt.forceSinglePass===!1?(lt.side=An,lt.needsUpdate=!0,F.renderBufferDirect(gt,Q,ht,lt,D,Qt),lt.side=Fi,lt.needsUpdate=!0,F.renderBufferDirect(gt,Q,ht,lt,D,Qt),lt.side=En):F.renderBufferDirect(gt,Q,ht,lt,D,Qt),D.onAfterRender(F,Q,gt,ht,lt,Qt)}function en(D){let Q=0;for(let gt of D)gt.texture!==null&&Q++;return Q}function cn(D,Q,gt){Q.isScene!==!0&&(Q=fe);let ht=$t.get(D),lt=C.state.lights,Qt=C.state.shadowsArray,ue=lt.state.version,te=mt.getParameters(D,lt.state,Qt,Q,gt,C.state.lightProbeGridArray),Ot=mt.getProgramCacheKey(te),ve=ht.programs;ht.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?Q.environment:null,ht.fog=Q.fog;let we=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ht.envMap=N.get(D.envMap||ht.environment,we),ht.envMapRotation=ht.environment!==null&&D.envMap===null?Q.environmentRotation:D.envMapRotation,ve===void 0&&(D.addEventListener("dispose",st),ve=new Map,ht.programs=ve,ht.programVariants=new Map);let ke=ve.get(Ot);if(ke!==void 0){if(ht.currentProgram===ke&&ht.lightsStateVersion===ue)return ka(D,te),ke}else te.uniforms=mt.getUniforms(D),H!==null&&D.isNodeMaterial&&H.build(D,gt,te),D.onBeforeCompile(te,F),ke=mt.acquireProgram(te,Ot),ve.set(Ot,ke),ht.uniforms=te.uniforms;let pe=ht.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(pe.clippingPlanes=et.uniform),ka(D,te),ht.needsLights=wh(D),ht.lightsStateVersion=ue,ht.needsLights&&(pe.ambientLightColor.value=lt.state.ambient,pe.sunLights.value=lt.state.sun,pe.sunLightShadows.value=lt.state.sunShadow,pe.directionalLights.value=lt.state.directional,pe.directionalLightShadows.value=lt.state.directionalShadow,pe.spotLights.value=lt.state.spot,pe.spotLightShadows.value=lt.state.spotShadow,pe.rectAreaLights.value=lt.state.rectArea,pe.ltc_1.value=lt.state.rectAreaLTC1,pe.ltc_2.value=lt.state.rectAreaLTC2,pe.pointLights.value=lt.state.point,pe.pointLightShadows.value=lt.state.pointShadow,pe.hemisphereLights.value=lt.state.hemi,pe.sunShadowMatrix.value=lt.state.sunShadowMatrix,pe.sunShadowCascade.value=lt.state.sunShadowCascade,pe.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,pe.spotLightMatrix.value=lt.state.spotLightMatrix,pe.spotLightMap.value=lt.state.spotLightMap,pe.pointShadowMatrix.value=lt.state.pointShadowMatrix),ht.numLightProbeGrids=en(C.state.lightProbeGridArray),ht.currentProgram=ke,ht.uniformsList=null,ke}function yr(D,Q,gt,ht,lt){let Qt=$t.get(D),ue=Qt.currentProgram.id+","+ht+","+lt,te=Qt.programVariants.get(ue);return te===void 0?(te=cn(D,Q,gt),Qt.programVariants.set(ue,te)):(Qt.currentProgram=te,Qt.uniformsList=null,Qt.outputColorSpace=ht,Qt.toneMapping=lt),te}function Yi(D){if(D.uniformsList===null){let Q=D.currentProgram.getUniforms();D.uniformsList=eo.seqWithValue(Q.seq,D.uniforms)}return D.uniformsList}function ka(D,Q){let gt=$t.get(D);gt.outputColorSpace=Q.outputColorSpace,gt.batching=Q.batching,gt.batchingColor=Q.batchingColor,gt.instancing=Q.instancing,gt.instancingColor=Q.instancingColor,gt.instancingMorph=Q.instancingMorph,gt.skinning=Q.skinning,gt.morphTargets=Q.morphTargets,gt.morphNormals=Q.morphNormals,gt.morphColors=Q.morphColors,gt.morphTargetsCount=Q.morphTargetsCount,gt.numClippingPlanes=Q.numClippingPlanes,gt.numIntersection=Q.numClipIntersection,gt.vertexAlphas=Q.vertexAlphas,gt.vertexTangents=Q.vertexTangents,gt.toneMapping=Q.toneMapping}function bh(D,Q,gt,ht,lt){Q.isScene!==!0&&(Q=fe),jt.resetTextureUnits();let Qt=Q.fog,ue=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?Q.environment:null,te=ut===null?F.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:He.workingColorSpace,Ot=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,ve=N.get(ht.envMap||ue,Ot),we=ht.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,ke=!!gt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),pe=!!gt.morphAttributes.position,Fe=!!gt.morphAttributes.normal,o=!!gt.morphAttributes.color,c=Ni;ht.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(c=F.toneMapping);let f=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,_=f!==void 0?f.length:0,M=$t.get(ht),P=C.state.lights;if(At===!0&&(Vt===!0||D!==ot)){let de=D===ot&&ht.id===nt;et.setState(ht,D,de)}let L=!1,X=!1;ht.version===M.__version?M.needsLights&&M.lightsStateVersion!==P.state.version||lt.isBatchedMesh&&M.batching===!1||!lt.isBatchedMesh&&M.batching===!0||lt.isBatchedMesh&&M.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&M.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&M.instancing===!1||!lt.isInstancedMesh&&M.instancing===!0||lt.isSkinnedMesh&&M.skinning===!1||!lt.isSkinnedMesh&&M.skinning===!0||lt.isInstancedMesh&&M.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&M.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&M.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&M.instancingMorph===!1&&lt.morphTexture!==null||M.envMap!==ve||ht.fog===!0&&M.fog!==Qt||M.numClippingPlanes!==void 0&&(M.numClippingPlanes!==et.numPlanes||M.numIntersection!==et.numIntersection)||M.vertexAlphas!==we||M.vertexTangents!==ke||M.morphTargets!==pe||M.morphNormals!==Fe||M.morphColors!==o||M.morphTargetsCount!==_||M.numLightProbeGrids!==en(C.state.lightProbeGridArray)?L=!0:(M.outputColorSpace!==te||M.toneMapping!==c)&&(X=!0):(L=!0,M.__version=ht.version);let G=M.currentProgram;(L===!0||X===!0)&&(G=X===!0?yr(ht,Q,lt,te,c):cn(ht,Q,lt),H&&ht.isNodeMaterial&&H.onUpdateProgram(ht,G,M));let ft=!1,kt=!1,Pt=!1,Ut=G.getUniforms(),le=M.uniforms;if(pt.useProgram(G.program)&&(ft=!0,kt=!0,Pt=!0),ht.id!==nt&&(nt=ht.id,kt=!0),ft||ot!==D){pt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ut.setValue(B,"projectionMatrix",D.projectionMatrix),Ut.setValue(B,"viewMatrix",D.matrixWorldInverse);let Ie=Ut.map.cameraPosition;Ie!==void 0&&Ie.setValue(B,ne.setFromMatrixPosition(D.matrixWorld)),at.logarithmicDepthBuffer&&Ut.setValue(B,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ut.setValue(B,"isOrthographic",D.isOrthographicCamera===!0),ot!==D&&(ot=D,kt=!0,Pt=!0)}if(M.needsLights&&(P.state.sunShadowMap.length>0&&Ut.setValue(B,"sunShadowMap",P.state.sunShadowMap,jt),P.state.directionalShadowMap.length>0&&Ut.setValue(B,"directionalShadowMap",P.state.directionalShadowMap,jt),P.state.spotShadowMap.length>0&&Ut.setValue(B,"spotShadowMap",P.state.spotShadowMap,jt),P.state.pointShadowMap.length>0&&Ut.setValue(B,"pointShadowMap",P.state.pointShadowMap,jt)),lt.isSkinnedMesh){Ut.setOptional(B,lt,"bindMatrix"),Ut.setOptional(B,lt,"bindMatrixInverse");let de=lt.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),Ut.setValue(B,"boneTexture",de.boneTexture,jt))}lt.isBatchedMesh&&(Ut.setOptional(B,lt,"batchingTexture"),Ut.setValue(B,"batchingTexture",lt._matricesTexture,jt),Ut.setOptional(B,lt,"batchingIdTexture"),Ut.setValue(B,"batchingIdTexture",lt._indirectTexture,jt),Ut.setOptional(B,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Ut.setValue(B,"batchingColorTexture",lt._colorsTexture,jt));let Ae=gt.morphAttributes;if((Ae.position!==void 0||Ae.normal!==void 0||Ae.color!==void 0)&&V.update(lt,gt,G),(kt||M.receiveShadow!==lt.receiveShadow)&&(M.receiveShadow=lt.receiveShadow,Ut.setValue(B,"receiveShadow",lt.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&Q.environment!==null&&(le.envMapIntensity.value=Q.environmentIntensity),le.dfgLUT!==void 0&&(le.dfgLUT.value=d1()),kt){if(Ut.setValue(B,"toneMappingExposure",F.toneMappingExposure),M.needsLights&&Th(le,Pt),Qt&&ht.fog===!0&&Ht.refreshFogUniforms(le,Qt),Ht.refreshMaterialUniforms(le,ht,Ct,zt,C.state.transmissionRenderTarget[D.id]),M.needsLights&&M.numLightProbeGrids>0){let de=E,Ie=0;for(let on of C.state.lightProbeGridArray)on.texture!==null&&(de.textures[Ie]=on.texture,de.min[Ie]=on.boundingBox.min,de.max[Ie]=on.boundingBox.max,de.resolution[Ie]=on.resolution,de.intensity[Ie]=on.intensity,Ie++);for(let on in de)de[on].length=Ie;le.probesSH.value=de.textures,le.probesMin.value=de.min,le.probesMax.value=de.max,le.probesResolution.value=de.resolution,le.probesIntensity.value=de.intensity}eo.upload(B,Yi(M),le,jt)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(eo.upload(B,Yi(M),le,jt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ut.setValue(B,"center",lt.center),Ut.setValue(B,"modelViewMatrix",lt.modelViewMatrix),Ut.setValue(B,"normalMatrix",lt.normalMatrix),Ut.setValue(B,"modelMatrix",lt.matrixWorld),ht.uniformsGroups!==void 0){let de=ht.uniformsGroups;for(let Ie=0,on=de.length;Ie<on;Ie++){let Jn=de[Ie];Zt.update(Jn,G),Zt.bind(Jn,G)}}return G}function Th(D,Q){D.ambientLightColor.needsUpdate=Q,D.sunLights.needsUpdate=Q,D.sunLightShadows.needsUpdate=Q,D.directionalLights.needsUpdate=Q,D.directionalLightShadows.needsUpdate=Q,D.pointLights.needsUpdate=Q,D.pointLightShadows.needsUpdate=Q,D.spotLights.needsUpdate=Q,D.spotLightShadows.needsUpdate=Q,D.rectAreaLights.needsUpdate=Q,D.hemisphereLights.needsUpdate=Q}function wh(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(D,Q,gt){let ht=$t.get(D);ht.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),$t.get(D.texture).__webglTexture=Q,$t.get(D.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:gt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Q){let gt=$t.get(D);gt.__webglFramebuffer=Q,gt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(D,Q=0,gt=0){ut=D,$=Q,J=gt;let ht=null,lt=!1,Qt=!1;if(D){let te=$t.get(D);if(te.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(B.FRAMEBUFFER,te.__webglFramebuffer),vt.copy(D.viewport),Lt.copy(D.scissor),tt=D.scissorTest,pt.viewport(vt),pt.scissor(Lt),pt.setScissorTest(tt),nt=-1;return}else if(te.__webglFramebuffer===void 0)jt.setupRenderTarget(D);else if(te.__hasExternalTextures)jt.rebindTextures(D,$t.get(D.texture).__webglTexture,$t.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let we=D.depthTexture;if(te.__boundDepthTexture!==we){if(we!==null&&$t.has(we)&&(D.width!==we.image.width||D.height!==we.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(D)}}let Ot=D.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Qt=!0);let ve=$t.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ve[Q])?ht=ve[Q][gt]:ht=ve[Q],lt=!0):D.samples>0&&jt.useMultisampledRTT(D)===!1?ht=$t.get(D).__webglMultisampledFramebuffer:Array.isArray(ve)?ht=ve[gt]:ht=ve,vt.copy(D.viewport),Lt.copy(D.scissor),tt=D.scissorTest}else vt.copy(qt).multiplyScalar(Ct).round(),Lt.copy(Kt).multiplyScalar(Ct).round(),tt=re;if(gt!==0&&(ht=z),pt.bindFramebuffer(B.FRAMEBUFFER,ht)&&pt.drawBuffers(D,ht),pt.viewport(vt),pt.scissor(Lt),pt.setScissorTest(tt),lt){let te=$t.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te.__webglTexture,gt)}else if(Qt){let te=Q;for(let Ot=0;Ot<D.textures.length;Ot++){let ve=$t.get(D.textures[Ot]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ot,ve.__webglTexture,gt,te)}}else if(D!==null&&gt!==0){let te=$t.get(D.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,te.__webglTexture,gt)}nt=-1};function za(D){let Q=$t.get(D);return(Q.__readFormat!==D.format||Q.__readType!==D.type)&&(Q.__readFormat=D.format,Q.__readType=D.type,Q.__formatReadable=at.textureFormatReadable(D.format),Q.__typeReadable=at.textureTypeReadable(D.type)),Q}this.readRenderTargetPixels=function(D,Q,gt,ht,lt,Qt,ue,te=0){if(!(D&&D.isWebGLRenderTarget)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=$t.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ue!==void 0&&(Ot=Ot[ue]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let ve=pt.getBoundFramebuffer(B.READ_FRAMEBUFFER);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Ot);try{let we=D.textures[te],ke=we.format,pe=we.type;D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+te);let Fe=za(we);if(Fe.__formatReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Fe.__typeReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=D.width-ht&&gt>=0&&gt<=D.height-lt&&B.readPixels(Q,gt,ht,lt,Dt.convert(ke),Dt.convert(pe),Qt)}finally{pt.bindFramebuffer(B.READ_FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(D,Q,gt,ht,lt,Qt,ue,te=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=$t.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ue!==void 0&&(Ot=Ot[ue]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(Q>=0&&Q<=D.width-ht&&gt>=0&&gt<=D.height-lt){let ve=pt.getBoundFramebuffer(B.READ_FRAMEBUFFER);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Ot);let we=D.textures[te],ke=we.format,pe=we.type;D.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+te);let Fe=za(we);if(Fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let o=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,o),B.bufferData(B.PIXEL_PACK_BUFFER,Qt.byteLength,B.STREAM_READ),B.readPixels(Q,gt,ht,lt,Dt.convert(ke),Dt.convert(pe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(B.READ_FRAMEBUFFER,ve);let c=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Zd(B,c,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,o),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Qt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(o),B.deleteSync(c),Qt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Q=null,gt=0){let ht=Math.pow(2,-gt),lt=Math.floor(D.image.width*ht),Qt=Math.floor(D.image.height*ht),ue=Q!==null?Q.x:0,te=Q!==null?Q.y:0;jt.setTexture2D(D,0),pt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,gt,0,0,ue,te,lt,Qt),pt.unbindTexture()},this.copyTextureToTexture=function(D,Q,gt=null,ht=null,lt=0,Qt=0){let ue,te,Ot,ve,we,ke,pe,Fe,o,c=D.isCompressedTexture?D.mipmaps[Qt]:D.image;if(gt!==null)ue=gt.max.x-gt.min.x,te=gt.max.y-gt.min.y,Ot=gt.isBox3?gt.max.z-gt.min.z:1,ve=gt.min.x,we=gt.min.y,ke=gt.isBox3?gt.min.z:0;else{let Ut=Math.pow(2,-lt);ue=Math.floor(D.width*Ut),te=Math.floor(D.height*Ut),D.isDataArrayTexture?Ot=c.depth:D.isData3DTexture?Ot=Math.floor(c.depth*Ut):Ot=1,ve=0,we=0,ke=0}ht!==null?(pe=ht.x,Fe=ht.y,o=ht.z):(pe=0,Fe=0,o=0);let f=Dt.convert(Q.format),_=Dt.convert(Q.type),M;Q.isData3DTexture?(jt.setTexture3D(Q,0),M=B.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(jt.setTexture2DArray(Q,0),M=B.TEXTURE_2D_ARRAY):(jt.setTexture2D(Q,0),M=B.TEXTURE_2D),pt.activeTexture(B.TEXTURE0),pt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Q.flipY),pt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),pt.pixelStorei(B.UNPACK_ALIGNMENT,Q.unpackAlignment);let P=pt.getParameter(B.UNPACK_ROW_LENGTH),L=pt.getParameter(B.UNPACK_IMAGE_HEIGHT),X=pt.getParameter(B.UNPACK_SKIP_PIXELS),G=pt.getParameter(B.UNPACK_SKIP_ROWS),ft=pt.getParameter(B.UNPACK_SKIP_IMAGES);pt.pixelStorei(B.UNPACK_ROW_LENGTH,c.width),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,c.height),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,ve),pt.pixelStorei(B.UNPACK_SKIP_ROWS,we),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,ke);let kt=D.isDataArrayTexture||D.isData3DTexture,Pt=Q.isDataArrayTexture||Q.isData3DTexture;if(D.isDepthTexture){let Ut=$t.get(D),le=$t.get(Q),Ae=$t.get(Ut.__renderTarget),de=$t.get(le.__renderTarget);pt.bindFramebuffer(B.READ_FRAMEBUFFER,Ae.__webglFramebuffer),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Ie=0;Ie<Ot;Ie++)kt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.get(D).__webglTexture,lt,ke+Ie),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$t.get(Q).__webglTexture,Qt,o+Ie)),B.blitFramebuffer(ve,we,ve+ue,we+te,pe,Fe,pe+ue,Fe+te,B.DEPTH_BUFFER_BIT,B.NEAREST);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(lt!==0||D.isRenderTargetTexture||$t.has(D)){let Ut=$t.get(D),le=$t.get(Q);pt.bindFramebuffer(B.READ_FRAMEBUFFER,W),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Y);for(let Ae=0;Ae<Ot;Ae++)kt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ut.__webglTexture,lt,ke+Ae):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ut.__webglTexture,lt),Pt?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,le.__webglTexture,Qt,o+Ae):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,le.__webglTexture,Qt),lt!==0?B.blitFramebuffer(ve,we,ve+ue,we+te,pe,Fe,pe+ue,Fe+te,B.COLOR_BUFFER_BIT,B.NEAREST):Pt?B.copyTexSubImage3D(M,Qt,pe,Fe,o+Ae,ve,we,ue,te):B.copyTexSubImage2D(M,Qt,pe,Fe,ve,we,ue,te);pt.bindFramebuffer(B.READ_FRAMEBUFFER,null),pt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Pt?D.isDataTexture||D.isData3DTexture?B.texSubImage3D(M,Qt,pe,Fe,o,ue,te,Ot,f,_,c.data):Q.isCompressedArrayTexture?B.compressedTexSubImage3D(M,Qt,pe,Fe,o,c.width,c.height,Ot,f,c.data):B.texSubImage3D(M,Qt,pe,Fe,o,ue,te,Ot,f,_,c):D.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Qt,pe,Fe,ue,te,f,_,c.data):D.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Qt,pe,Fe,c.width,c.height,f,c.data):B.texSubImage2D(B.TEXTURE_2D,Qt,pe,Fe,ue,te,f,_,c);pt.pixelStorei(B.UNPACK_ROW_LENGTH,P),pt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,L),pt.pixelStorei(B.UNPACK_SKIP_PIXELS,X),pt.pixelStorei(B.UNPACK_SKIP_ROWS,G),pt.pixelStorei(B.UNPACK_SKIP_IMAGES,ft),Qt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&B.generateMipmap(M),pt.unbindTexture()},this.initRenderTarget=function(D){$t.get(D).__webglFramebuffer===void 0&&jt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?jt.setTextureCube(D,0):D.isData3DTexture?jt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?jt.setTexture2DArray(D,0):jt.setTexture2D(D,0),pt.unbindTexture()},this.resetState=function(){$=0,J=0,ut=null,pt.reset(),Xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=He._getDrawingBufferColorSpace(t),n.unpackColorSpace=He._getUnpackColorSpace()}};var Up={type:"change"},Qu={type:"start"},zp={type:"end"},Yc=new Zs,kp=new On,p1=Math.cos(70*Oc.DEG2RAD),Sn=new q,qn=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ju=1e-6,qc=class extends ra{constructor(t,n=null){super(t,n),this.state=Je.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Cs.ROTATE,MIDDLE:Cs.DOLLY,RIGHT:Cs.PAN},this.touches={ONE:Ps.ROTATE,TWO:Ps.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new zn,this._lastTargetPosition=new q,this._quat=new zn().setFromUnitVectors(t.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Kr,this._sphericalDelta=new Kr,this._scale=1,this._panOffset=new q,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new q,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=g1.bind(this),this._onPointerDown=m1.bind(this),this._onPointerUp=_1.bind(this),this._onContextMenu=T1.bind(this),this._onMouseWheel=x1.bind(this),this._onKeyDown=M1.bind(this),this._onTouchStart=S1.bind(this),this._onTouchMove=b1.bind(this),this._onMouseDown=y1.bind(this),this._onMouseMove=v1.bind(this),this._interceptControlDown=w1.bind(this),this._interceptControlUp=A1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Up),this.update(),this.state=Je.NONE}pan(t,n){this._pan(t,n),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let n=this.object.position;Sn.copy(n).sub(this.target),Sn.applyQuaternion(this._quat),this._spherical.setFromVector3(Sn),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=qn:i>Math.PI&&(i-=qn),s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Sn.setFromSpherical(this._spherical),Sn.applyQuaternion(this._quatInverse),n.copy(this.target).add(Sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let l=Sn.length();a=this._clampDistance(l*this._scale);let h=l-a;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),r=!!h}else if(this.object.isOrthographicCamera){let l=new q(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=h!==this.object.zoom;let u=new q(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(l),this.object.updateMatrixWorld(),a=Sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Yc.origin.copy(this.object.position),Yc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Yc.direction))<p1?this.object.lookAt(this.target):(kp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Yc.intersectPlane(kp,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>ju||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ju||this._lastTargetPosition.distanceToSquared(this.target)>ju?(this.dispatchEvent(Up),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){Sn.setFromMatrixColumn(n,0),Sn.multiplyScalar(-t),this._panOffset.add(Sn)}_panUp(t,n){this.screenSpacePanning===!0?Sn.setFromMatrixColumn(n,1):(Sn.setFromMatrixColumn(n,0),Sn.crossVectors(this.object.up,Sn)),Sn.multiplyScalar(t),this._panOffset.add(Sn)}_pan(t,n){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Sn.copy(s).sub(this.target);let r=Sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*n*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=n-i.top,a=i.width,l=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/n.clientHeight),this._rotateUp(qn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let n=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/n.clientHeight),this._rotateUp(qn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let n=this._getSecondPointerPosition(t),i=t.pageX-n.x,s=t.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+n.x)*.5,l=(t.pageY+n.y)*.5;this._updateZoomParameters(a,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new Nt,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){let n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function m1(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function g1(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function _1(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(zp),this.state=Je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function y1(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Cs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=Je.DOLLY;break;case Cs.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Je.ROTATE}break;case Cs.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Qu)}function v1(e){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function x1(e){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(e.preventDefault(),this.dispatchEvent(Qu),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(zp))}function M1(e){this.enabled!==!1&&this._handleKeyDown(e)}function S1(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Ps.ROTATE:if(this.enableRotate===!1){this.state=Je.NONE;break}this._handleTouchStartRotate(e),this.state=Je.TOUCH_ROTATE;break;case Ps.PAN:if(this.enablePan===!1){this.state=Je.NONE;break}this._handleTouchStartPan(e),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case Ps.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=Je.TOUCH_DOLLY_PAN;break;case Ps.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Qu)}function b1(e){switch(this._trackPointer(e),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=Je.NONE}}function T1(e){this.enabled!==!1&&e.preventDefault()}function w1(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function A1(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zc=class{constructor(t=.1,n=6){this.maxEdgeLength=t,this.maxIterations=n}modify(t){t.index!==null&&(t=t.toNonIndexed());let n=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,s=new q,r=new q,a=new q,l=new q,h=[s,r,a,l],u=new q,d=new q,p=new q,m=new q,g=[u,d,p,m],y=new Ce,b=new Ce,v=new Ce,x=new Ce,T=[y,b,v,x],A=new Nt,E=new Nt,I=new Nt,C=new Nt,S=[A,E,I,C],w=new Nt,O=new Nt,F=new Nt,U=new Nt,H=[w,O,F,U],z=t.attributes,W=z.normal!==void 0,Y=z.color!==void 0,$=z.uv!==void 0,J=z.uv1!==void 0,ut=z.position.array,nt=W?z.normal.array:null,ot=Y?z.color.array:null,vt=$?z.uv.array:null,Lt=J?z.uv1.array:null,tt=ut,Z=nt,_t=ot,It=vt,zt=Lt,Ct=0,Yt=!0;function ae(Kt,re,dt){let ct=h[Kt],At=h[re],Vt=h[dt];if(tt.push(ct.x,ct.y,ct.z),tt.push(At.x,At.y,At.z),tt.push(Vt.x,Vt.y,Vt.z),W){let xt=g[Kt],ne=g[re],Gt=g[dt];Z.push(xt.x,xt.y,xt.z),Z.push(ne.x,ne.y,ne.z),Z.push(Gt.x,Gt.y,Gt.z)}if(Y){let xt=T[Kt],ne=T[re],Gt=T[dt];_t.push(xt.r,xt.g,xt.b),_t.push(ne.r,ne.g,ne.b),_t.push(Gt.r,Gt.g,Gt.b)}if($){let xt=S[Kt],ne=S[re],Gt=S[dt];It.push(xt.x,xt.y),It.push(ne.x,ne.y),It.push(Gt.x,Gt.y)}if(J){let xt=H[Kt],ne=H[re],Gt=H[dt];zt.push(xt.x,xt.y),zt.push(ne.x,ne.y),zt.push(Gt.x,Gt.y)}}for(;Yt&&Ct<n;){Ct++,Yt=!1,ut=tt,tt=[],W&&(nt=Z,Z=[]),Y&&(ot=_t,_t=[]),$&&(vt=It,It=[]),J&&(Lt=zt,zt=[]);for(let Kt=0,re=0,dt=ut.length;Kt<dt;Kt+=9,re+=6){s.fromArray(ut,Kt+0),r.fromArray(ut,Kt+3),a.fromArray(ut,Kt+6),W&&(u.fromArray(nt,Kt+0),d.fromArray(nt,Kt+3),p.fromArray(nt,Kt+6)),Y&&(y.fromArray(ot,Kt+0),b.fromArray(ot,Kt+3),v.fromArray(ot,Kt+6)),$&&(A.fromArray(vt,re+0),E.fromArray(vt,re+2),I.fromArray(vt,re+4)),J&&(w.fromArray(Lt,re+0),O.fromArray(Lt,re+2),F.fromArray(Lt,re+4));let ct=s.distanceToSquared(r),At=r.distanceToSquared(a),Vt=s.distanceToSquared(a);ct>i||At>i||Vt>i?(Yt=!0,ct>=At&&ct>=Vt?(l.lerpVectors(s,r,.5),W&&m.lerpVectors(u,d,.5),Y&&x.lerpColors(y,b,.5),$&&C.lerpVectors(A,E,.5),J&&U.lerpVectors(w,O,.5),ae(0,3,2),ae(3,1,2)):At>=ct&&At>=Vt?(l.lerpVectors(r,a,.5),W&&m.lerpVectors(d,p,.5),Y&&x.lerpColors(b,v,.5),$&&C.lerpVectors(E,I,.5),J&&U.lerpVectors(O,F,.5),ae(0,1,3),ae(3,2,0)):(l.lerpVectors(s,a,.5),W&&m.lerpVectors(u,p,.5),Y&&x.lerpColors(y,v,.5),$&&C.lerpVectors(A,I,.5),J&&U.lerpVectors(w,F,.5),ae(0,1,3),ae(3,1,2))):ae(0,1,2)}}let qt=new fn;return qt.setAttribute("position",new Pe(tt,3)),W&&qt.setAttribute("normal",new Pe(Z,3)),Y&&qt.setAttribute("color",new Pe(_t,3)),$&&qt.setAttribute("uv",new Pe(It,2)),J&&qt.setAttribute("uv1",new Pe(zt,2)),qt}};var E1=new Float64Array(1),VT=new Int32Array(E1.buffer);function Vp(e,t=Math.PI/3,n=1e-4){n=Math.max(n,Number.EPSILON);let i=e.index?e.toNonIndexed():e,s=i.attributes.position,r=s.count,a;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)a=s.array;else{a=new Float64Array(r*3);for(let I=0;I<r;I++)a[3*I+0]=s.getX(I),a[3*I+1]=s.getY(I),a[3*I+2]=s.getZ(I)}let l=Math.cos(t),h=(1+1e-10)/n,u=r/3,d=new Float64Array(u*3);for(let I=0;I<u;I++){let C=9*I,S=a[C+0],w=a[C+1],O=a[C+2],F=a[C+3],U=a[C+4],H=a[C+5],z=a[C+6],W=a[C+7],Y=a[C+8],$=z-F,J=W-U,ut=Y-H,nt=S-F,ot=w-U,vt=O-H,Lt=J*vt-ut*ot,tt=ut*nt-$*vt,Z=$*ot-J*nt,_t=1/(Math.sqrt(Lt*Lt+tt*tt+Z*Z)||1);d[3*I+0]=Lt*_t,d[3*I+1]=tt*_t,d[3*I+2]=Z*_t}let p=new Int32Array(r),m=new Float64Array(r*3),g=1;for(;g<r*2;)g<<=1;let y=g-1,b=new Int32Array(g),v=0;for(let I=0;I<r;I++){let C=3*I,S=Math.trunc(a[C+0]*h),w=Math.trunc(a[C+1]*h),O=Math.trunc(a[C+2]*h),F=(Math.imul(S,73856093)^Math.imul(w,19349663)^Math.imul(O,83492791))&y;for(;;){let U=b[F];if(U===0){let z=3*v;m[z+0]=S,m[z+1]=w,m[z+2]=O,b[F]=v+1,p[I]=v++;break}let H=3*(U-1);if(m[H+0]===S&&m[H+1]===w&&m[H+2]===O){p[I]=U-1;break}F=F+1&y}}let x=new Int32Array(v+1);for(let I=0;I<r;I++)x[p[I]+1]++;for(let I=0;I<v;I++)x[I+1]+=x[I];let T=new Int32Array(r),A=x.slice(0,v);for(let I=0;I<u;I++){let C=3*I;T[A[p[C+0]]++]=I,T[A[p[C+1]]++]=I,T[A[p[C+2]]++]=I}let E=new Float32Array(r*3);for(let I=0;I<u;I++){let C=3*I,S=d[C+0],w=d[C+1],O=d[C+2];for(let F=0;F<3;F++){let U=C+F,H=p[U],z=0,W=0,Y=0;for(let J=x[H],ut=x[H+1];J<ut;J++){let nt=3*T[J],ot=d[nt+0],vt=d[nt+1],Lt=d[nt+2];S*ot+w*vt+O*Lt>l&&(z+=ot,W+=vt,Y+=Lt)}let $=1/(Math.sqrt(z*z+W*W+Y*Y)||1);E[3*U+0]=z*$,E[3*U+1]=W*$,E[3*U+2]=Y*$}}return i.setAttribute("normal",new Un(E,3,!1)),i}var be=Va(xa());var tf=Math.PI,ro=tf*2,_n=e=>e<0?0:e>1?1:e,nn=(e,t,n)=>(n=_n((n-e)/(t-e)),n*n*(3-2*n)),C1=(e,t)=>{let n=document.createElement("canvas");return n.width=e,n.height=t,n},ef=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),ui=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},sf=e=>ui(e()*1e9|0);function rr(e,t,n,i,s,r=1){t=sf(t);let a=new Float32Array(n*i),l=new Float32Array(n*i);for(let m=0;m<n*i;m++){let g=t()*ro;a[m]=Math.cos(g),l[m]=Math.sin(g)}let h=new Int32Array(e),u=new Int32Array(e),d=new Float32Array(e),p=new Float32Array(e);for(let m=0;m<e;m++){let g=m/e*n,y=Math.floor(g),b=g-y;h[m]=y%n,u[m]=(y+1)%n,d[m]=b,p[m]=b*b*b*(b*(b*6-15)+10)}for(let m=0;m<e;m++){let g=m/e*i,y=Math.floor(g),b=g-y,v=b*b*b*(b*(b*6-15)+10),x=y%i*n,T=(y+1)%i*n;for(let A=0;A<e;A++){let E=x+h[A],I=x+u[A],C=T+h[A],S=T+u[A],w=d[A],O=p[A],F=a[E]*w+l[E]*b,U=a[I]*(w-1)+l[I]*b,H=a[C]*w+l[C]*(b-1),z=a[S]*(w-1)+l[S]*(b-1),W=F+(U-F)*O;s[m*e+A]+=r*(W+(H+(z-H)*O-W)*v)}}return s}var tn=e=>new Float32Array(e*e),ye=(e,t,n,i=4,s=n,r=.5)=>{let a=tn(e);t=sf(t);for(let l=0,h=1;l<i&&Math.max(n,s)<<l<=e/2;l++,h*=r)rr(e,t,n<<l,s<<l,a,h);return a},or=(e,t,n)=>{t=sf(t);let i=tn(e);for(let s=0;s<i.length;s++)i[s]=(t()-.5)*n;return i},P1=(e,t,n,i)=>{n=(n%t+t)%t,i=(i%t+t)%t;let s=n|0,r=i|0,a=n-s,l=i-r,h=(s+1)%t,u=r%t*t,d=(r+1)%t*t,p=e[u+s%t],m=e[d+s%t];return(p+(e[u+h]-p)*a)*(1-l)+(m+(e[d+h]-m)*a)*l},rs=(e,t,n,i,s)=>{let r=tn(t);s*=t;for(let a=0,l=0;a<t;a++)for(let h=0;h<t;h++,l++)r[l]=P1(e,t,h+n[l]*s,a+i[l]*s);return r},$c=(e,t,n)=>{n=Math.max(1,Math.round(n));for(let i of[0,1]){let s=tn(t),r=1/(2*n+1),a=i?t:1,l=i?1:t;for(let h=0;h<t;h++){let u=0,d=p=>e[h*l+(p+t*2)%t*a];for(let p=-n;p<=n;p++)u+=d(p);for(let p=0;p<t;p++)s[h*l+p*a]=u*r,u+=d(p+n+1)-d(p-n)}e=s}return e};function nf(e,t,n,i,s,r=0){let a=Array.from({length:n*n},()=>[t()*.84+.08,t()*.84+.08,t()]),l=tn(e),h=tn(e);for(let u=0,d=0;u<e;u++)for(let p=0;p<e;p++,d++){let m=(p/e+(i?i[d]*r:0)+1)*n,g=(u/e+(s?s[d]*r:0)+1)*n,y=Math.floor(m),b=Math.floor(g),v=9,x=9,T=0;for(let A=-1;A<=1;A++)for(let E=-1;E<=1;E++){let I=a[(b+A+n)%n*n+(y+E+n)%n],C=y+E+I[0]-m,S=b+A+I[1]-g,w=C*C+S*S;w<v?(x=v,v=w,T=I[2]):w<x&&(x=w)}l[d]=Math.sqrt(x)-Math.sqrt(v),h[d]=T}return{gap:l,who:h}}function os(e,t,n,i,s=24){let r=n*t/1024*512,a=[-.47,-.6,.647],l=Math.hypot(a[0],a[1],a[2]+1),h=a[0]/l,u=a[1]/l,d=(a[2]+1)/l;for(let p=0,m=0;p<t;p++){let g=(p+t-1)%t*t,y=(p+1)%t*t,b=p*t;for(let v=0;v<t;v++,m++){let x=(e[b+(v+t-1)%t]-e[b+(v+1)%t])*r,T=(e[g+v]-e[y+v])*r,A=1/Math.sqrt(x*x+T*T+1);x*=A,T*=A;let E=x*a[0]+T*a[1]+A*a[2],I=x*h+T*u+A*d;i(m,E<0?0:E/a[2],I>0?Math.pow(I,s):0,x,T)}}}var I1=e=>({G:e,t:new Uint8ClampedArray(e*e),l:new Uint8ClampedArray(e*e),s:new Uint8ClampedArray(e*e)}),hi=(e,t,n,i=1,s=0)=>{e.t[t]=n*255,e.l[t]=i*128,e.s[t]=s*255},Ma=new Map,Ti=(e,t,n)=>{let i=(s,r)=>{let a=s.canvas.width,l=a<=512?512:a<=1024?1024:2048,h=e+l,u=Ma.get(h);u?Ma.delete(h):u=t(l,I1(l)),Ma.set(h,u);let d=0;for(let[T,A]of[...Ma].reverse())d+=A.G*A.G,d>9e6&&A!==u&&Ma.delete(T);let p=C1(l,l),m=p.getContext("2d"),g=m.createImageData(l,l),y=g.data,b=(n?n(r):r).map(ef),v=b.length-1,x=new Float32Array(768);for(let T=0;T<256;T++){let A=Math.min(v-1e-4,T/255*v),E=v?A|0:0,I=A-E,C=b[E],S=b[Math.min(v,E+1)];for(let w=0;w<3;w++)x[T*3+w]=C[w]+(S[w]-C[w])*I}for(let T=0,A=0;T<u.t.length;T++,A+=4){let E=u.t[T]*3,I=u.l[T]/128,C=u.s[T]/255;for(let S=0;S<3;S++){let w=Math.min(255,x[E+S]*I);y[A+S]=w+(255-w)*C}y[A+3]=255}m.putImageData(g,0,0),s.imageSmoothingEnabled=!0,s.imageSmoothingQuality="high",s.drawImage(p,0,0,1e3,1e3)};return i.slow=1,i},ki=(e,t,n)=>{let i=ef(e),s=ef(t);return"#"+i.map((r,a)=>Math.round(r+(s[a]-r)*n).toString(16).padStart(2,"0")).join("")},Hp=Ti("leather",(e,t)=>{let n=ui(31),i=ye(e,n,9,2),s=ye(e,n,9,2),r=nf(e,n,64,i,s,.014),a=nf(e,n,118,i,s,.008),l=ye(e,n,3,4),h=ye(e,n,5,3),u=ye(e,n,5,3),d=ye(e,n,170,2),p=tn(e);for(let g=0;g<p.length;g++){let y=Math.sqrt(_n(r.gap[g]/.62)),b=Math.sqrt(_n(a.gap[g]/.6)),v=Math.exp(-Math.abs(u[g])*26)*nn(.02,.3,l[g]+.12);p[g]=y*.0044+b*.0011+l[g]*.014-v*.006+d[g]*7e-4}let m=$c(p,e,e/700);return os(m,e,1,(g,y,b)=>{let v=nn(0,.34,r.gap[g]);hi(t,g,_n(.46+h[g]*.4-l[g]*.16+(1-v)*.24+(r.who[g]-.5)*.06),.42+y*.58,b*.14)},12),t},e=>[ki(e[0],"#FFFFFF",.08),e[0],e[1]||ki(e[0],"#000000",.5)]),R1=(e,t)=>Ti(e,(n,i)=>{let s=ui(t),r=ye(n,s,6,3),a=ye(n,s,6,3),l=ye(n,s,1,2,2),h=ye(n,s,3,2),u=or(n,s,1),d=tn(n),p=Array.from({length:4},()=>ye(n,s,5,2)),m=Array.from({length:18},(g,y)=>{let b=3+y*1.15,v=s()*ro,x=Math.round(Math.cos(v)*b),T=Math.round(Math.sin(v)*b);return[x,T||1,s(),.15/(b+3),p[y%4],y%8<4?1:-1]});for(let g=0,y=0;g<n;g++)for(let b=0;b<n;b++,y++){let v=b/n+r[y]*.035,x=g/n+a[y]*.035,T=0;for(let A=0;A<18;A++){let E=m[A],I=E[4][y]*E[5]*3+.35;if(I<=0)continue;let C=v*E[0]+x*E[1]+E[2];C-=Math.floor(C),T+=Math.abs(C-.5)*E[3]*(I>1?1:I)}d[y]=T}return os($c(d,n,n/1024),n,1,(g,y,b,v,x)=>{let T=g%n/n,A=(g/n|0)/n,E=-(v*.62+x*.78),I=Math.sin((T+A*2)*ro+l[g]*5),C=.44+I*.16+E*.95+nn(.28,.5,E)*.2;hi(i,g,_n(C+u[g]*.03),1,_n(nn(.4,.72,E+I*.1)*.7))}),i}),rf=R1("foil",27),Gp=Ti("tin",(e,t)=>{let n=ui(17),i=ye(e,n,3,6),s=ye(e,n,26,3,2),r=ye(e,n,90,3),a=nf(e,n,40,i,i,.02),l=ye(e,n,6,4),h=tn(e),u=9;for(let d=0,p=0;d<e;d++)for(let m=0;m<e;m++,p++){let g=nn(-.02,.34,i[p]+s[p]*.3+r[p]*.1);t.t[p]=g*255,h[p]=Math.cos(m/e*u*ro)*.0095+g*r[p]*.0016+l[p]*.0016}return os(h,e,1.25,(d,p,m)=>{let g=t.t[d]/255,y=_n(.06+(a.who[d]-.5)*.05+l[d]*.14+nn(-.15,.02,i[d]+s[d]*.22)*.12),b=g>.02?y+(.5+_n(.3+l[d]*.55+r[d]*.5+i[d]*.45)*.5-y)*nn(.02,.55,g):y;hi(t,d,_n(b),.3+p*.7,m*.4*(1-g))},20),t},e=>[ki(e[0],"#FFFFFF",.22),ki(e[0],"#000000",.12),e[1],ki(e[1],"#000000",.22),ki(e[1],"#1A0E08",.6)]),of=(e,t,n)=>Ti(e,(i,s)=>{let{n:r,over:a,fat:l=.92,uneven:h=.2,slub:u=.3,fuzz:d=.3,bump:p=.004,tone:m,wob:g=.2}=n,y=ui(t),b=ye(i,y,9,2,r),v=ye(i,y,r,2,9),x=rr(i,y,5,r*2,tn(i)),T=rr(i,y,r*2,5,tn(i)),A=rr(i,y,Math.min(i/2,r*2),Math.min(i/2,r*8),tn(i)),E=rr(i,y,Math.min(i/2,r*8),Math.min(i/2,r*2),tn(i)),I=ye(i,y,3,3),C=Array.from({length:r},()=>[1+(y()-.5)*h*2,y()-.5]),S=Array.from({length:r},()=>[1+(y()-.5)*h*2,y()-.5]),w=tn(i),O=tn(i),F=tn(i);for(let U=0,H=0;U<i;U++)for(let z=0;z<i;z++,H++){let W=z/i*r+v[H]*g+r,Y=U/i*r+b[H]*g+r,$=Math.floor(W),J=Math.floor(Y),ut=W-$-.5,nt=Y-J-.5,ot=C[$%r],vt=S[J%r],Lt=l*.5*ot[0]*(1+T[H]*u),tt=l*.5*vt[0]*(1+x[H]*u),Z=Math.abs(ut)<Lt?Math.sqrt(1-(ut/Lt)**2):0,_t=Math.abs(nt)<tt?Math.sqrt(1-(nt/tt)**2):0,It=a($%r,J%r),zt=Z?Z*.6+(It?-.35:.35)*Math.cos(nt*tf)+.3:0,Ct=_t?_t*.6+(It?.35:-.35)*Math.cos(ut*tf)+.3:0,Yt=Ct>zt,ae=Math.max(zt,Ct);w[H]=ae*p+(Yt?A[H]:E[H])*p*d,F[H]=ae,O[H]=m(Yt,Yt?vt[1]:ot[1],Yt?x[H]:T[H],I[H],Yt?A[H]:E[H])}return os(w,i,1,(U,H)=>hi(s,U,_n(O[U]+nn(.5,0,F[U])*(n.hole??.4)),(.4+H*.6)*(.62+.38*nn(0,.8,F[U])))),s},n.tint),Xp=of("burlap",8,{n:44,over:(e,t)=>(e+t)%2,fat:.8,uneven:.22,slub:.5,fuzz:.5,bump:.011,hole:.7,tone:(e,t,n,i,s)=>.3+t*.3+n*.3+i*.22+s*.28}),Wp=of("linen",12,{n:104,over:(e,t)=>(e+t)%2,fat:.97,uneven:.16,slub:.45,fuzz:.5,bump:.0026,hole:.25,wob:.1,tone:(e,t,n,i,s)=>.34+t*.62+n*.5+i*.12+s*.1}),Yp=of("denim",14,{n:168,over:(e,t)=>(e+t)%4===0,fat:1.02,uneven:.1,slub:.4,fuzz:.4,bump:.0016,hole:.22,wob:.06,tone:(e,t,n,i,s)=>e?.2+t*.2:.6+t*.5+n*.4+i*.4+s*.16,tint:e=>[ki(e[0],"#FFFFFF",.6),ki(e[0],"#FFFFFF",.12),e[1]||ki(e[0],"#000000",.4)]}),af=(e,t,n=1)=>Ti(e,(i,s)=>{let r=ui(t),a=[ye(i,r,3,6,3,.5),ye(i,r,3,6,3,.5)],l=y=>{let b=tn(i);for(let v=0,x=0;v<i;v++)for(let T=0;T<i;T++,x++)b[x]=y[(v+T)%i*i+T];return b},h=[l(ye(i,r,1,2,2)),l(ye(i,r,2,2,4)),ye(i,r,5,3,6)],u=[ye(i,r,2,3),ye(i,r,3,3),ye(i,r,4,3)],d=ye(i,r,2,5),p=or(i,r,1),m=h.map((y,b)=>rs(y,i,a[0],a[1],[.12,.1,.08][b])),g=(y,b,v)=>{let x=b%i,T=b-x,A=y[T+(x+1)%i]-y[T+(x+i-1)%i],E=y[(b+i)%(i*i)]-y[(b-i+i*i)%(i*i)];return Math.abs(y[b])/(Math.hypot(A,E)*.5*i/1024+4e-4)/v};for(let y=0;y<i*i;y++){let b=nn(-.12,.42,u[0][y]),v=nn(-.05,.4,u[1][y]),x=nn(0,.45,u[2][y]),T=g(m[0],y,1.3+b*3),A=g(m[1],y,.9+v*1.2),E=g(m[2],y,1.1),I=Math.exp(-Math.abs(m[0][y])*15)*b*.3+Math.exp(-Math.abs(m[1][y])*22)*v*.12,C=Math.exp(-T*T)*b*.75+Math.exp(-A*A)*v*.5+Math.exp(-E*E)*x*.22;hi(s,y,_n(.05+nn(-.5,.6,d[y])*.15+(I+C)*n+p[y]*.012))}return s}),qp=af("marble",3),Zp=af("marbleg",61,1.05),Jp=af("marbled",101,.9),Sa=e=>Ti("wash"+e,(t,n)=>{let i=ui(e),s=ye(t,i,3,6,3,.58),r=ye(t,i,3,6,3,.58),a=rs(ye(t,i,2,4),t,s,r,.11),l=rs(ye(t,i,2,4),t,r,s,.14),h=rs(ye(t,i,3,4),t,s,r,.09),u=ye(t,i,4,3),d=ye(t,i,100,2),p=or(t,i,1),m=tn(t);for(let y=0;y<m.length;y++)m[y]=d[y]*.0012+p[y]*3e-4;let g=(y,b,v,x)=>{let T=y[b]-v,A=nn(-.08,.28,u[b]*x);return nn(-.2+A*.185,.22-A*.2,T)*(1-.32*nn(0,.3,T))+(T>0?Math.exp(-T*60)*A*.45:0)};return os(m,t,1,(y,b)=>{let v=g(a,y,-.12,1)*.34+g(l,y,.02,-1)*.3+g(h,y,.1,1)*.24;hi(n,y,_n(.04+v+d[y]*.1*(.3+v)+p[y]*.02),.9+b*.1)}),n}),$p=Ti("plaster",(e,t)=>{let n=ui(5),i=ye(e,n,3,3),s=rs(ye(e,n,5,5,3,.52),e,i,i,.1),r=rs(ye(e,n,14,3,5),e,s,i,.1),a=ye(e,n,120,2),l=ye(e,n,2,4),h=tn(e);for(let u=0;u<h.length;u++)h[u]=Math.abs(s[u])*.011+r[u]*.0042+a[u]*4e-4;return os($c(h,e,e/1024),e,.85,(u,d,p)=>hi(t,u,_n(.4+l[u]*.4+s[u]*.16),.45+d*.55,0)),t}),Kp=Ti("concrete",(e,t)=>{let n=ui(9),i=ye(e,n,2,6,2,.58),s=ye(e,n,9,4),r=ye(e,n,170,2),a=or(e,n,1),l=tn(e);for(let u=0;u<l.length;u++)l[u]=r[u]*5e-4+s[u]*.0016+a[u]*5e-4;let h=tn(e);for(let u=0;u<230;u++){let d=n()*e,p=n()*e,m=(1+n()**4*5.5)*e/1024,g=Math.ceil(m+1);for(let y=-g;y<=g;y++)for(let b=-g;b<=g;b++){let v=Math.hypot(b,y*1.15)/m;if(v<1.2){let x=(Math.round(p+y)+e)%e*e+(Math.round(d+b)+e)%e;h[x]=Math.max(h[x],nn(1.2,.5,v))}}}for(let u=0;u<l.length;u++)l[u]-=h[u]*.006;return os(l,e,.9,(u,d)=>hi(t,u,_n(.42+i[u]*.5+s[u]*.14+a[u]*.07+h[u]*.5),.5+d*.5)),t}),jp=Ti("oldpaper",(e,t)=>{let n=ui(41),i=ye(e,n,5,3),s=ye(e,n,5,3),r=tn(e),a=ye(e,n,2,6,2,.56),l=ye(e,n,5,4),h=ye(e,n,200,1),u=or(e,n,1),d=ye(e,n,3,3),p=[[2,.02],[4,.014],[8,.008]].map(([m,g])=>[rs(rr(e,n,m,m,tn(e)),e,i,s,.05),g]);for(let m=0;m<r.length;m++){let g=0;p.forEach(([y,b],v)=>{g+=Math.abs(y[m])*b*_n(.5+d[m]*(v%2?2:-2))*.6}),r[m]=g+h[m]*3e-4}return os($c(r,e,e/1024),e,1,(m,g)=>hi(t,m,_n(.2+nn(-.2,.75,a[m])*.5+l[m]*.2+u[m]*.06),.4+g*.6)),t}),Qp=Ti("board",(e,t)=>{let n=ui(23),i=ye(e,n,2,3),s=rs(ye(e,n,2,5,5,.6),e,i,i,.07),r=rs(ye(e,n,3,4,34,.6),e,i,i,.07),a=ye(e,n,3,4),l=or(e,n,1),h=ye(e,n,180,1);for(let u=0;u<e*e;u++)hi(t,u,_n(.1+nn(-.25,.7,s[u]+a[u]*.5)*.42+nn(0,.8,r[u])*nn(-.2,.4,a[u])*.4+(l[u]+h[u])*.07));return t}),Ls=(e,t,n,{gap:i=0,paint:s=0,rough:r=0,rings:a=1,pores:l=1,knots:h=.4}={})=>Ti(e,(u,d)=>{let p=ui(t),m=ye(u,p,2,4,n*3),g=ye(u,p,3,3,n),y=ye(u,p,5,2,150),b=rr(u,p,22,u/4,tn(u)),v=ye(u,p,4,4,10),x=ye(u,p,2,3,n),T=or(u,p,1),A=tn(u),E=tn(u),I=tn(u),C=Array.from({length:n},()=>({y:(p()-.5)*1.5,d:.1+p()*.5,c:p()*ro,amp:.16+p()*.34,o:p()*50,t:p()-.5,f:15+p()*9,k:p()<h?[p(),.28+p()*.44,.05+p()*.035]:null}));for(let S=0,w=0;S<u;S++){let O=S/u*n,F=Math.min(n-1,O|0),U=C[F],H=O-F;for(let z=0;z<u;z++,w++){let W=z/u,Y=H-.5+U.y+m[w]*.13,$=U.d+U.amp*Math.sin(W*ro+U.c)+g[w]*.16,J=0,ut=0;if(U.k){let zt=W-U.k[0];zt-=Math.round(zt);let Ct=zt*n*.85,Yt=H-U.k[1],ae=Math.hypot(Ct,Yt*1.15)+m[w]*.02,qt=U.k[2];J=Math.exp(-((ae/qt)**2)*.16),ut=nn(qt*1.12,qt*.8,ae),Y+=Math.sign(Yt)*qt*1.5*Math.exp(-Math.abs(Ct)/qt*.55)*Math.exp(-Math.abs(Yt)/qt*.3),ut&&($=ae*2.6,Y*=1-ut)}let nt=Math.sqrt(Y*Y+$*$)*U.f*a*1.5+U.o,ot=Math.floor(nt),vt=nt-ot,Lt=.35+.65*Math.abs(Math.sin(ot*12.9898+F*4.1)),tt=(vt<.72?Math.pow(vt/.72,1.8):1-nn(.72,1,vt))*Lt,Z=_n(b[w]*2.6-.2)*(.45+tt*.7),_t=.25+tt*.24+y[w]*.42+Z*.26*l+U.t*.3+x[w]*.26+J*.12+ut*.3+(U.k&&J>.3?Math.exp(-Math.abs(Math.sqrt(-Math.log(J)/.16)-1)*7)*.34:0)+T[w]*.05;E[w]=_t,A[w]=(-tt*3e-4*r-Z*7e-4*l*(1+r)+y[w]*8e-4*(1+r*2.4))*(s&&s<.5?.4:1);let It=Math.min(H,1-H)*u/n*1024/u;I[w]=i?nn(i,i*.45,It):0,i&&(A[w]-=nn(i*2.4,i*.6,It)*.006)}}return os(A,u,s?1.6:1.1,(S,w)=>{let O=I[S];if(s){let F=nn(.2,.5,v[S]+E[S]*.35-.12)*s;hi(d,S,_n((.12+x[S]*.22+(E[S]-.4)*.28+F*.24)*(1-O)+O),(.45+w*.55)*(1-O*.15))}else hi(d,S,_n((E[S]+(r?v[S]*.3*r:0))*.7*(1-O)+O),.5+w*.5)}),d},u=>s?[u[0],u[1],u[2]]:[u[0],u[1],u[1]&&ki(u[1],u[2]||"#000000",.55),u[2]||"#000000"].filter(Boolean));var St=1e3,ze=Math.PI,ih=(e,t)=>{let n=document.createElement("canvas");return n.width=e,n.height=t,n},De=e=>()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Ca=null,hf=(e,t)=>{Ca={path:e,ratio:t}},Ue=(e,t,n,i)=>{for(let s of[-St,0,St])for(let r of[-St,0,St])e+s>-n&&e+s<St+n&&t+r>-n&&t+r<St+n&&i(e+s,t+r)},Nn=e=>e-St*Math.round(e/St),he=(e,t)=>{e.fillStyle=t,e.fillRect(0,0,St,St)},sn=(e,t,n,i,s)=>{e.fillStyle=s,e.beginPath(),e.arc(t,n,i,0,7),e.fill()},Fn=(e,t)=>e+Math.round(t*255).toString(16).padStart(2,"0"),Pa=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),mn=(e,t,n)=>{let i=Pa(e),s=Pa(t);return"#"+i.map((r,a)=>Math.round(r+(s[a]-r)*n).toString(16).padStart(2,"0")).join("")};function tm(e,t,n,i){let s=Array.from({length:e},()=>({x:t()*St,y:t()*St,k:1+(t()*2-1)*n,a:t()*ze*2,s:t()*1e9|0})),r=[...i,...s],a=Math.sqrt(St*St/(e+i.reduce((u,d)=>u+d.k*d.k,0)))*1.2,l=e>150?60:e>60?130:260;for(let u=0;u<l;u++)for(let d of s){let p=0,m=0;for(let g of r){if(g===d)continue;let y=Nn(d.x-g.x),b=Nn(d.y-g.y),v=Math.hypot(y,b)||1,x=a*(d.k+g.k)/2;v<x&&(p+=y*(x-v)/v,m+=b*(x-v)/v)}d.x=(d.x+p*.2+St)%St,d.y=(d.y+m*.2+St)%St}let h=1e9;for(let u of s)for(let d of r)u!==d&&(h=Math.min(h,Math.hypot(Nn(u.x-d.x),Nn(u.y-d.y))/(u.k+d.k)));return s.r=Math.min(h,a*.62),s}var Cn=(e,t,n=0,i=[])=>{e=Math.round(e*St*St/1e6);let s=tm(e,t,n,i);if(e<=30)for(let r=0;r<4;r++){let a=tm(e,t,n,i);a.r>s.r&&(s=a)}return s},lm=(e,t)=>{let n=Array.from({length:t},(r,a)=>Math.ceil((e.length-a)/t)),i=[];e.forEach((r,a)=>{let l=0,h=-1;for(let u=0;u<t;u++){if(!n[u])continue;let d=1e9;for(let p=0;p<a;p++)i[p]===u&&(d=Math.min(d,Math.hypot(Nn(r.x-e[p].x),Nn(r.y-e[p].y))));d+=n[u],d>h&&(h=d,l=u)}i.push(l),n[l]--});let s=(r,a)=>{let l=0;return e.forEach((h,u)=>{u!==r&&i[u]===a&&(l+=1/(Nn(e[r].x-h.x)**2+Nn(e[r].y-h.y)**2+1))}),l};for(let r=0;r<4;r++)for(let a=0;a<e.length;a++)for(let l=0;l<a;l++){let h=i[a],u=i[l];if(h===u)continue;let d=s(a,h)+s(l,u);i[a]=u,i[l]=h,s(a,u)+s(l,h)>=d&&(i[a]=h,i[l]=u)}return i},sh={fox:[["fox","c"],["foxface","pale",0,-6.2,.86],[0,"deep",0,-34,5,4]],bear:[["bear","c"],[0,"pale",0,-14,17,13],[0,"deep",0,-9,6,4.4],[1,"deep",0,-16,2,8]],lion:[["mane","dark"],["lion","c",0,0,.74]],lamb:[["lamb","c"],[0,"c",0,4,24,24],["lambface","d",0,3.8,.56]],owl:[[0,"pale",-13,16,12,12],[0,"pale",13,16,12,12],["owl","c"],[0,"deep",-11,15,6,6],[0,"deep",11,15,6,6],[2,"#E9A93A",[[-5,9],[5,9],[0,-1]]]],snowman:[["snowman","c"],[1,"d",0,36,34,4.6],[1,"d",0,43.6,21,13],[1,"d",0,15.5,25,6],[2,"d",[[5,15],[12,15],[14,-3],[7,-3]]],[0,"deep",-4.4,27.5,1.9,1.9],[0,"deep",4.4,27.5,1.9,1.9],[2,"#E8862E",[[-1,25],[-1,21.4],[10,22]]],[0,"deep",0,6,2,2],[0,"deep",0,-2,2,2],[0,"deep",0,-20,2.3,2.3]],strawberry:[["strawberry","c"],...[[0,24],[.62,22],[1.57,27],[2.52,22],[3.14,24]].map(([e,t])=>[0,"d",Math.cos(e)*t*.5,25+Math.sin(e)*t*.5,t*.54,5.4,e]),[0,"d",0,25,8,6]],holly:[["holly","c"],[0,"d",-8,-10,9.4,9.4],[0,"d",8,-10,9.4,9.4],[0,"d",0,5,9.4,9.4],[0,"pale",-10.5,-7,2,2],[0,"pale",5.5,-7,2,2],[0,"pale",-2.5,8,2,2]],bee:[[0,"#FFFFFF",-8,22,14,22,.45],[0,"#FFFFFF",12,22,14,22,-.35],[0,"d",0,-8,34,21],[1,"c",-6,-8,7,41.4],[1,"c",10,-8,7,40],[0,"c",-23,-8,9.4,14],[2,"c",[[30,-1],[30,-15],[44,-8]]],[0,"pale",-25,-5,2.6,2.6]],cow:[["cow","c"],[0,"pale",0,-31,21,14],[0,"deep",-8,-31,3.2,4.2],[0,"deep",8,-31,3.2,4.2]],soccer:[[0,"c",0,0,47,47],[0,"d",0,0,43.6,43.6],[2,"c",D1(16)],...Qc(e=>[3,"c",[[14,e],[30,e]],2.8]),...Qc(e=>[2,"c",[[29,e],[36.5,e-.34],[44,e-.3],[45.6,e],[44,e+.3],[36.5,e+.34]].map(uf)]),...Qc(e=>[3,"c",[[34,e+.34],[34,e+1.257-.34]],2.8])],shamrock:[...[ze/2,ze/2+2.16,ze/2-2.16].map(e=>["heart","c",Math.cos(e)*23,5+Math.sin(e)*23,.46,e-ze/2]),[2,"c",[[-2,6],[3,6],[6,-22],[17,-44],[11,-48],[1,-24]]]],boat:[["sails","c",0,17,.8],["hull","c",0,-28.8,1]],olive:[["sprig","c"],...[[-13,-22],[15,-24],[-12,-2],[14,0]].map(([e,t])=>[0,"d",e*1.12,t,4.8,6.8])]};function uf([e,t]){return[Math.cos(t)*e,Math.sin(t)*e]}function Qc(e){return[0,1,2,3,4].map(t=>e(ze/2+t*ze*.4))}function D1(e){return Qc(t=>uf([e,t]))}var eh=new Map,cm=e=>{let t=eh.get(e);if(!t){let n=GXS.shapes[e].add.flat(),i=n.map(u=>u[0]),s=n.map(u=>u[1]),r=Math.min(...i),a=Math.max(...i),l=Math.min(...s),h=Math.max(...s);eh.set(e,t=[(r+a)/2,(l+h)/2,a-r,h-l])}return t},hm=e=>{let t="+"+e,n=eh.get(t);if(!n){let i=[1e9,1e9,-1e9,-1e9];for(let[s,,r=0,a=0,l=1,h=0]of sh[e]){let u;if(typeof s=="string"){let[d,p,m,g]=cm(s),y=h?Math.hypot(m,g)*.5*.86:0;u=[r+d*l-(y||m/2)*l,a+p*l-(y||g/2)*l,r+d*l+(y||m/2)*l,a+p*l+(y||g/2)*l]}else if(s===2)u=[Math.min(...r.map(d=>d[0])),Math.min(...r.map(d=>d[1])),Math.max(...r.map(d=>d[0])),Math.max(...r.map(d=>d[1]))];else{if(s===3)continue;{let d=s?.5:1,p=l*d,m=h*d;u=[r-p,a-m,r+p,a+m]}}i=[Math.min(i[0],u[0]),Math.min(i[1],u[1]),Math.max(i[2],u[2]),Math.max(i[3],u[3])]}eh.set(t,n=[(i[0]+i[2])/2,(i[1]+i[3])/2,i[2]-i[0],i[3]-i[1]])}return n},em=e=>{if(!sh[e])return Ca.ratio(e);let t=hm(e);return t[2]/t[3]};function F1(e,t,n,i,s,r,a,l){let[h,u,d,p]=hm(t),m=2*s/Math.hypot(d,p),g={c:a,d:l||mn(a,"#FFFFFF",.62),pale:mn(a,"#FFFFFF",.8),dark:mn(a,"#3A2416",.38),deep:mn(a,"#1E1712",.8)};e.save(),e.translate(n,i),e.rotate(r),e.scale(m,-m),e.translate(-h,-u);for(let[y,b,v,x,T=1,A=0,E=0]of sh[t])if(e.fillStyle=e.strokeStyle=g[b]||b,e.beginPath(),typeof y=="string"){let[I,C,S,w]=cm(y);e.save(),e.translate(v||0,x||0),e.rotate(A),e.scale(T,-T),e.translate(I,-C),e.fill(Ca.path(y,S,w),"evenodd"),e.restore()}else y===0?(e.ellipse(v,x,T,A,E,0,7),e.fill()):y===1?e.fillRect(v-T/2,x-A/2,T,A):y===2?(v.forEach(I=>e.lineTo(...I)),e.closePath(),e.fill()):(e.lineWidth=x,v.forEach(I=>e.lineTo(...uf(I))),e.stroke());e.restore()}function ff(e,t,n,i,s,r,a,l){if(sh[t])return F1(e,t,n,i,s,r,a,l);let h=Ca.ratio(t),u=2*s/Math.hypot(h,1),d=u*h;e.save(),e.translate(n,i),e.rotate(r),e.fillStyle=a,e.fill(Ca.path(t,d,u),"evenodd"),e.restore()}var df=(e,t,n,i=.5)=>{let s=2*St/t;for(let r=0;r<t;r++)for(let a=0;a<e;a++)n((a+(r%2?0:.5))*St/e,((r>>1)+(r%2?(1+i)/2:i/2))*s,a,r)},nh=e=>{let t=[];return df(6,8,(n,i)=>t.push({x:n,y:i,k:1,a:e()*ze*2,s:e()*1e9|0})),t.r=73,t},Jt=(e,{n:t=20,turn:n=.35,dots:i=0,vary:s=0,seed:r=7}={})=>{let a=Math.ceil(e.length/2),l=e.length>1?[e.slice(0,a),e.slice(a)]:[e,e],h=l.map(b=>Math.min(1,Math.max(...b.map(v=>v[2]||1)))),u=Math.max(.5,Math.min(.62,h[0]/(h[0]+h[1]))),d=Math.min(n,.32),p=0,m=()=>{if(p)return p;let b=e.filter(x=>(x[2]||1)>.7),v=Math.exp((b.length?b:e).reduce((x,T)=>x+Math.log(em(T[0])),0)/(b.length||e.length));return p=v<.56?[6,4]:v>1.3?[6,8]:[6,6]},g=([b,,v=1],x)=>{let[T,A]=m(),E=St/T*.44,I=St/A*(x%2?1-u:u)*.93,C=em(b),S=Math.abs(Math.log(C))<.05&&n>=1,w=S?0:d,O=Math.abs(Math.cos(w)),F=Math.sin(w),U=Math.min(E/(C*O+F),I/(O+C*F),(E+I)*.5/Math.sqrt(C))*Math.min(1,v/h[x%2])*(v<.7?.8:1);return{r:U*Math.hypot(C,1),w:(C*O+F)*U,round:S}},y=(b,v)=>{he(b,v[0]);let x=De(r),[T,A]=m();df(T,A,(E,I,C,S)=>{let w=l[S%2],O=w.length,F=(C+(A%4?0:S>>1))%2,U=w[(C+(O===2&&A%4===0?S>>1:0))%O],H=g(U,S),z=H.round?x()*ze*2:(F?1:-1)*d*(.7+x()*.3),W=H.r*(1-s*F);Ue(E,I,W*1.1,(Y,$)=>ff(b,U[0],Y,$,W,z,v[U[1]%v.length],U[3]&&v[U[3]%v.length])),i&&w.every(Y=>g(Y,S).w<St/T*.4)&&Ue(E+St/T/2,I,20,(Y,$)=>sn(b,Y,$,St/T*.04,v[l[(S+1)%2][0][1]%v.length]))},u)};return y.grid=()=>{let[b,v]=m();return{x:[1/b,0,0,Math.max(2,...l.map(x=>x.length))],y:u>.5?[2/v,0,2/v*u]:[1/v,0,0],k:Math.sqrt(b*v/t)}},y},nm=(e,t,n,i,s,r,a,l=.2,h=8)=>{let u=r()*6.28,d=Array.from({length:h},(m,g)=>{let y=1-l+r()*l*2,b=u+g/h*6.283;return[t+Math.cos(b)*i*y,n+Math.sin(b)*s*y]}),p=(m,g)=>[(m[0]+g[0])/2,(m[1]+g[1])/2];e.fillStyle=a,e.beginPath(),e.moveTo(...p(d[h-1],d[0])),d.forEach((m,g)=>e.quadraticCurveTo(...m,...p(m,d[(g+1)%h]))),e.fill()};function yn(e,t,n=t){let i=Array.from({length:t*n},()=>{let r=e()*6.283;return[Math.cos(r),Math.sin(r)]}),s=r=>r*r*r*(r*(r*6-15)+10);return(r,a)=>{r=(r%1+1)%1*t,a=(a%1+1)%1*n;let l=Math.floor(r),h=Math.floor(a),u=r-l,d=a-h,p=(y,b)=>{let v=i[(h+b)%n*t+(l+y)%t];return v[0]*(u-y)+v[1]*(d-b)},m=s(u),g=s(d);return(p(0,0)*(1-m)+p(1,0)*m)*(1-g)+(p(0,1)*(1-m)+p(1,1)*m)*g}}function Ds(e,t,n,i=320){let s=new Float32Array(i*i);for(let g=0;g<i;g++)for(let y=0;y<i;y++)s[g*i+y]=t(y/i,g/i);let r=e.canvas.width,a=ih(r,r),l=a.getContext("2d"),h=l.createImageData(r,r),[u,d,p]=Pa(n),m=i/r;for(let g=0;g<r;g++){let y=g*m,b=Math.floor(y),v=y-b,x=b*i,T=(b+1)%i*i;for(let A=0;A<r;A++){let E=A*m,I=Math.floor(E),C=E-I,S=(I+1)%i,w=s[x+I],O=s[x+S],F=s[T+I],U=s[T+S],H=(w*(1-C)+O*C)*(1-v)+(F*(1-C)+U*C)*v,z=(O-w)*(1-v)+(U-F)*v,W=(F-w)*(1-C)+(U-O)*C,Y=H/(Math.hypot(z,W)*m+1e-6)+.5,$=(g*r+A)*4;Y<=0||(h.data[$]=u,h.data[$+1]=d,h.data[$+2]=p,h.data[$+3]=Y>=1?255:Y*255)}}l.putImageData(h,0,0),e.drawImage(a,0,0,St,St)}var Aa=(e,t,n=.1,i=10,s=1)=>{e.strokeStyle=t,e.globalAlpha=n,e.lineWidth=1.6;for(let r=-St;r<St*2;r+=i)e.beginPath(),e.moveTo(r,0),e.lineTo(r+s*St,St),e.stroke();e.globalAlpha=1},zi=(e,t,n)=>{for(let[i,s,r]of t)e.fillStyle=r,n?e.fillRect(i,0,s,St):e.fillRect(0,i,St,s)},Kc=(e,t,n)=>{let i=St/t;for(let s=-t;s<t*2;s++)for(let[r,a,l]of n){let h=(s+r)*i,u=h+a*i;e.fillStyle=l,e.beginPath(),e.moveTo(h,0),e.lineTo(u,0),e.lineTo(u+St,St),e.lineTo(h+St,St),e.fill()}},as=(e,t)=>(n,i)=>{let s=St/e,r=u=>{n.fillStyle=i[0],n.fillRect(0,0,St,St);for(let d=0;d<e;d++)for(let[p,m,g]of t)n.fillStyle=i[g],u?n.fillRect((d+p/100)*s,0,m/100*s,St):n.fillRect(0,(d+p/100)*s,St,m/100*s)};r(1),n.globalAlpha=.5;let a=ih(n.canvas.width,n.canvas.height),l=a.getContext("2d");l.setTransform(n.getTransform());let h=n;n=l,r(0),h.drawImage(a,0,0,St,St),h.globalAlpha=1,Aa(h,"#ffffff",.07)},lf=(e,t)=>(n,i)=>{he(n,i[0]);let s=St/e;for(let r of[0,1])for(let a=0;a<e;a++)for(let[l,h,u]of t)n.fillStyle=i[u],r?n.fillRect((a+l/100)*s,0,h/100*s,St):n.fillRect(0,(a+l/100)*s,St,h/100*s)},cr=(e,t,n,i,s,r,a=.42,l=0,h=0)=>{e.fillStyle=r;for(let u=0;u<s;u++)e.save(),e.translate(t,n),e.rotate(l+u/s*ze*2),e.beginPath(),e.moveTo(i*h,0),e.bezierCurveTo(i*.35,-i*a,i*1.02,-i*a*.95,i,0),e.bezierCurveTo(i*1.02,i*a*.95,i*.35,i*a,i*h,0),e.fill(),e.restore()},us=(e,t,n,i,s,r,a,l)=>{e.save(),e.translate(t,n),e.rotate(r),e.fillStyle=a,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(i*.25,-s,i*.75,-s,i,0),e.bezierCurveTo(i*.75,s,i*.25,s,0,0),e.fill(),l&&(e.strokeStyle=l,e.lineWidth=Math.max(1.5,s*.1),e.beginPath(),e.moveTo(i*.06,0),e.lineTo(i*.86,0),e.stroke()),e.restore()},um=(e,t,n,i,s,r,a,l,h)=>{h&&(e.save(),e.strokeStyle=h,e.restore()),cr(e,t,n,i,s,r,1.9/s+.06,l,.1),sn(e,t,n,i*.27,a)},jc=(e={})=>(t,n)=>{let{n:i=14,vary:s=.2,petal:r=9,leaves:a=1,fill:l=1,seed:h=3,mid:u=2,cols:d=[1],green:p=3}=e;he(t,n[0]);let m=De(h),g=Cn(i,m,s),y=g.r*(a?.84:.97),b=lm(g,d.length);if(a&&g.forEach(v=>Ue(v.x,v.y,y*1.5*v.k,(x,T)=>{for(let A=0;A<3;A++)us(t,x+Math.cos(v.a+A*2.09)*y*v.k*.6,T+Math.sin(v.a+A*2.09)*y*v.k*.6,y*v.k*.62,y*v.k*.19,v.a+A*2.09,n[p],Fn(n[0],.5))})),g.forEach((v,x)=>Ue(v.x,v.y,y*v.k,(T,A)=>{let E=n[d[b[x]]];e.two&&cr(t,T,A,y*v.k,r,mn(E,"#000000",.1),1.9/r+.1,v.a+ze/r,.1),um(t,T,A,y*v.k*(e.two?.9:1),r,E,n[u],v.a)})),l){let v=Cn(i*2,m,.2,g.map(T=>({...T,k:T.k*1.9}))),x=y*.24;v.forEach((T,A)=>{g.some(E=>Math.hypot(Nn(T.x-E.x),Nn(T.y-E.y))<y*E.k*(a?1.28:1.02)+x)||Ue(T.x,T.y,x,(E,I)=>{A%3?sn(t,E,I,x*.38,n[p]):cr(t,E,I,x,5,n[d[A%d.length]],.5,T.a)})})}},N1=(e,t,n,i,s,r,a)=>{e.save(),e.translate(t,n),e.rotate(a);for(let[l,h,u]of[[5,1,0],[5,.78,.6],[4,.56,.2]])for(let d=0;d<l;d++){let p=u+d/l*ze*2;sn(e,Math.cos(p)*i*h*.5,Math.sin(p)*i*h*.5,i*h*.5,mn(s,r,(1-h)*.9))}e.strokeStyle=r,e.lineCap="round",e.lineWidth=i*.055;for(let[l,h,u]of[[.72,.3,1.5],[.7,2.5,1.4],[.72,4.5,1.4],[.46,1,1.9],[.44,3.9,1.7],[.22,.2,3.6]])e.beginPath(),e.arc(0,0,i*l,h,h+u),e.stroke();e.restore()};function im(e,t,n,i,s=16){let a=De(e),l=Float32Array.from({length:4e4},()=>a()-.5),h=(d,p,m)=>{let g=new Float32Array(4e4),y=1/(2*p+1);for(let b=0;b<200;b++){let v=T=>(T=(T+200)%200,m?T*200+b:b*200+T),x=0;for(let T=-p;T<=p;T++)x+=d[v(T)];for(let T=0;T<200;T++)g[v(T)]=x*y,x+=d[v(T+p+1)]-d[v(T-p)]}return g},u=(d,p,m)=>h(h(d,p,m),p,m);for(let d=0;d<s;d++){let p=u(l,n,0),m=u(p,t,1),g=u(p,t*2+1,1);for(let y=0;y<4e4;y++)l[y]=Math.max(-1,Math.min(1,(m[y]-g[y])*6+i))}return l=h(h(l,1,0),1,1),(d,p)=>{d=(d%1+1)%1*200,p=(p%1+1)%1*200;let m=Math.floor(d),g=Math.floor(p),y=d-m,b=p-g,v=(m+1)%200,x=(g+1)%200,T=g%200*200,A=x*200;return(l[T+m%200]*(1-y)+l[T+v]*y)*(1-b)+(l[A+m%200]*(1-y)+l[A+v]*y)*b}}var cf=e=>(t,n)=>{he(t,n[0]);let i=De(4),s=nh(i),r=s.r*.84;s.forEach(a=>Ue(a.x,a.y,r,(l,h)=>{if(t.save(),t.translate(l,h),t.rotate(a.a),e==="football")ff(t,"football",0,0,r*1.05,0,n[1]);else{sn(t,0,0,r,n[1]),t.beginPath(),t.arc(0,0,r,0,7),t.clip(),t.strokeStyle=n[2],t.lineWidth=r*.05,t.lineCap="round";for(let u of[-1,1]){t.beginPath(),t.arc(u*r*1.32,0,r*.92,0,7),t.stroke();for(let d=-5;d<=5;d++){let p=(u>0?ze:0)+d*.15,m=u*r*1.32+Math.cos(p)*r*.92,g=Math.sin(p)*r*.92;for(let y of[-1,1])t.beginPath(),t.moveTo(m,g),t.lineTo(m+Math.cos(p+y*.9)*r*-.13*u*-u,g+Math.sin(p+y*.9)*r*.13),t.stroke()}}t.beginPath(),t.arc(0,0,r*.97,0,7),t.stroke()}t.restore()}))},B1=(e,t,n,i,s,r)=>{e.save(),e.translate(t,n),e.rotate(s);let a=(l,h)=>{e.fillStyle=h,e.beginPath(),e.moveTo(-i*.2*l,-i*1.02*l),e.bezierCurveTo(i*.9*l,-i*.75*l,i*.85*l,i*.75*l,0,i*.75*l),e.bezierCurveTo(-i*.72*l,i*.75*l,-i*.72*l,-i*.05*l,-i*.05*l,-i*.28*l),e.bezierCurveTo(i*.28*l,-i*.42*l,i*.2*l,-i*.85*l,-i*.2*l,-i*1.02*l),e.fill()};a(1,r[1]),a(.82,r[0]),e.translate(0,i*.06),a(.6,r[1]),sn(e,i*.02,i*.2,i*.2,r[0]),cr(e,i*.02,i*.2,i*.17,6,r[1],.4);for(let l=0;l<15;l++){let h=-1.1+l*.235;sn(e,Math.cos(h)*i*.92-i*.02,Math.sin(h)*i*.92+i*.02,i*.035,r[1])}e.restore()},sm=(e,t)=>{he(e,t[0]);let n=De(19);[[1,4,.02],[2,5,.1],[3,5,.2]].forEach(([i,s,r])=>{let a=yn(n,s),l=yn(n,s*2),h=yn(n,5);Ds(e,(u,d)=>{let p=u+h(u,d)*.07,m=d+h(d,u)*.05;return a(p,m)+l(p,m)*.4-r},t[i],300)})},Be="#FFFFFF",Dn="#FBF7F0",ba="#A62B2F",th="#2B2926",Ea="#7A9A84",rm="#DE8E9C",hs="#2E4464";var Fs={gingham:["Gingham","Checks and plaid",[Dn,Ea],.4,as(6,[[0,50,1]])],ginghams:["Tiny gingham","Checks and plaid",[Be,rm],.4,as(14,[[0,50,1]])],buffalo:["Buffalo check","Checks and plaid",[ba,"#161414"],.6,as(3,[[0,50,1]])],buffalow:["White buffalo check","Checks and plaid",[Be,"#1B1A19"],.6,as(3,[[0,50,1]])],plaid:["Christmas plaid","Checks and plaid",[ba,"#1E4030","#F5E6C4","#131211"],.55,as(2,[[0,36,1],[8,3,3],[25,3,3],[46,3,2],[54,10,3],[69,3,2],[84,4,1]])],fplaid:["Farmhouse plaid","Checks and plaid",[Dn,"#8C8C85","#3D3F3C"],.5,as(3,[[0,40,1],[56,3,2],[64,3,2],[84,5,1]])],fall:["Fall plaid","Checks and plaid",["#D98B3A","#7A3420","#F7E3BD","#4A2A1B"],.5,as(2,[[0,30,1],[38,4,2],[50,20,3],[78,4,2]])],baby:["Soft plaid","Checks and plaid",[Be,"#F0B7C0","#A9C7D4"],.5,as(3,[[0,40,1],[55,6,2],[75,6,2]])],tartan:["Navy tartan","Checks and plaid",[hs,"#2F6B4F","#0F1B2D","#E9D28A"],.5,as(2,[[0,40,1],[8,5,2],[27,5,2],[58,26,2],[69,4,3]])],window:["Windowpane","Checks and plaid",[Dn,"#6E7468"],.5,lf(5,[[48,4,1]])],graph:["Grid","Checks and plaid",[Be,"#B7BDB2"],.4,lf(10,[[46,7,1]])],tatter:["Tattersall","Checks and plaid",[Dn,hs,ba],.5,lf(4,[[22,5,1],[72,5,2]])],checker:["Checkerboard","Checks and plaid",[Dn,th],.5,(e,t)=>{he(e,t[0]),e.fillStyle=t[1];let n=8,i=St/n;for(let s=0;s<n;s++)for(let r=0;r<n;r++)(s+r)%2&&e.fillRect(s*i,r*i,i,i)}],wavycheck:["Wavy checkerboard","Checks and plaid",["#FBE9E4","#DE8E9C"],.5,(e,t)=>{he(e,t[0]),Ds(e,(n,i)=>{let s=n+Math.sin(i*ze*4)*.035,r=i+Math.sin(n*ze*4)*.035;return Math.sin(s*ze*6)*Math.sin(r*ze*6)},t[1],512)}],harlequin:["Diamonds","Checks and plaid",[Dn,"#8A4F4C"],.5,(e,t)=>{he(e,t[0]),e.fillStyle=t[1];let n=6,i=4,s=St/n,r=St/i;for(let a=0;a<n;a++)for(let l=0;l<i;l++)e.beginPath(),e.moveTo((a+.5)*s,l*r),e.lineTo((a+1)*s,(l+.5)*r),e.lineTo((a+.5)*s,(l+1)*r),e.lineTo(a*s,(l+.5)*r),e.fill()}],argyle:["Argyle","Checks and plaid",["#E9E4DA",hs,"#8FA9B8",ba],.55,(e,t)=>{he(e,t[0]);let n=4,i=3,s=St/n,r=St/i;for(let a=-1;a<=n;a++)for(let l=0;l<i;l++)e.fillStyle=t[(a+n)%2?1:2],e.beginPath(),e.moveTo((a+.5)*s,l*r),e.lineTo((a+1)*s,(l+.5)*r),e.lineTo((a+.5)*s,(l+1)*r),e.lineTo(a*s,(l+.5)*r),e.fill();e.strokeStyle=t[3],e.lineWidth=5,e.setLineDash([r/24,r/24]);for(let a=-n;a<=n*2;a++)for(let l of[-1,1])e.beginPath(),e.moveTo(a*s,0),e.lineTo(a*s+l*i*s,St),e.stroke();e.setLineDash([])}],hound:["Houndstooth","Checks and plaid",[Dn,th],.4,(e,t)=>{he(e,t[0]),e.fillStyle=t[1];let n=7,i=St/n,s=i/2,r=s/2,a=(l,h,u)=>{e.beginPath(),u.forEach(([d,p])=>e.lineTo(l+d,h+p)),e.fill()};for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=l*i,d=h*i;e.fillRect(u,d,s,s),a(u,d+s,[[0,0],[r,0],[0,r]]),a(u,d+s,[[s,0],[s,r],[r,s],[0,s]]),a(u+s,d,[[r,0],[s,0],[0,s],[0,r]]),a(u+s,d,[[s,r],[s,s],[r,s]])}}],stripes:["Stripes","Stripes",[Dn,"#8A4F4C"],.5,(e,t)=>{he(e,t[0]),zi(e,Array.from({length:8},(n,i)=>[i*125,62.5,t[1]]),1)}],stripesh:["Sideways stripes","Stripes",[Be,hs],.5,(e,t)=>{he(e,t[0]),zi(e,Array.from({length:8},(n,i)=>[i*125,62.5,t[1]]))}],pinstripe:["Pinstripes","Stripes",[hs,Be],.5,(e,t)=>{he(e,t[0]),zi(e,Array.from({length:14},(n,i)=>[i*St/14,7,t[1]]),1)}],ticking:["Ticking stripe","Stripes",[Dn,"#5B6A78"],.5,(e,t)=>{he(e,t[0]),zi(e,Array.from({length:5},(n,i)=>[[0,26],[38,6],[52,6],[66,6],[80,26]].map(([s,r])=>[i*200+s,r,t[1]])).flat(),1),Aa(e,t[0],.12,8)}],grainsack:["Grain sack","Stripes",["#EFE7D8","#8E3B38"],.8,(e,t)=>{he(e,t[0]),Aa(e,"#A6977C",.16,10),Aa(e,"#A6977C",.16,10,-1),zi(e,[[380,34,t[1]],[440,120,t[1]],[586,34,t[1]]],1),Aa(e,t[0],.22,10)}],awning:["Wide stripes","Stripes",[Be,"#E2A0A8"],.6,(e,t)=>{he(e,t[0]),zi(e,[0,1,2,3].map(n=>[n*250,125,t[1]]),1)}],candy:["Candy cane","Stripes",[Be,"#C4262E"],.4,(e,t)=>{he(e,t[0]),Kc(e,5,[[0,.42,t[1]],[.62,.1,t[1]]])}],diag:["Slanted stripes","Stripes",[Dn,Ea],.4,(e,t)=>{he(e,t[0]),Kc(e,7,[[0,.5,t[1]]])}],retro:["Retro stripe","Stripes",["#F6E7C8","#E0A33B","#C8632F","#7A3420","#3F6B63"],.8,(e,t)=>{he(e,t[0]),zi(e,[0,1].flatMap(n=>[1,2,3,4].map((i,s)=>[n*500+90+s*80,80,t[i]])),0)}],serape:["Southwest stripe","Stripes",["#B5313A","#E9A23B","#2F8F8B","#F6E7C8","#1F2B3A","#DF6B9A"],.95,(e,t)=>{let n=De(12),i=[],s=0;for(;s<500;){let r=Math.min(500-s,8+n()**2*60),a=t[n()*t.length|0];i.push([s,r,a],[St-s-r,r,a]),s+=r}zi(e,i);for(let[r,a,l]of[[180,3,4],[500,1,0],[820,3,4]]){e.fillStyle=t[l],e.fillRect(0,r-52,St,104);for(let h=0;h<10;h++){let u=h*100+50;e.fillStyle=t[a],e.beginPath();for(let[d,p]of[[0,-40],[14,-40],[14,-26],[28,-26],[28,-12],[42,-12],[42,12],[28,12],[28,26],[14,26],[14,40],[-14,40],[-14,26],[-28,26],[-28,12],[-42,12],[-42,-12],[-28,-12],[-28,-26],[-14,-26],[-14,-40]])e.lineTo(u+d,r+p);e.fill(),e.fillStyle=t[l],e.fillRect(u-12,r-12,24,24)}}}],chevron:["Chevron","Stripes",[Be,"#F0B23C"],.5,(e,t)=>{he(e,t[0]),e.fillStyle=t[1];let n=6,i=6,s=St/n,r=St/i;for(let a=-2;a<=i;a++){e.beginPath();for(let l=0;l<=n*2;l++)e.lineTo(l*s/2,a*r+(l%2?0:r*.75));for(let l=n*2;l>=0;l--)e.lineTo(l*s/2,a*r+(l%2?0:r*.75)+r/2);e.fill()}}],zigzag:["Thin zigzag","Stripes",["#F8E3DE","#8A4F4C"],.5,(e,t)=>{he(e,t[0]),e.strokeStyle=t[1],e.lineWidth=12,e.lineJoin="miter";for(let n=-1;n<=12;n++){e.beginPath();for(let i=-1;i<=25;i++)e.lineTo(i*St/24,n*St/12+(i%2?0:40));e.stroke()}}],herring:["Herringbone","Stripes",["#EFEAE0","#A9A294"],.5,(e,t)=>{he(e,t[0]),e.strokeStyle=t[1],e.lineWidth=9;let n=8,i=St/n;for(let s=0;s<n;s++){e.save(),e.beginPath(),e.rect(s*i+5,0,i-10,St),e.clip();for(let r=-8;r<44;r++){e.beginPath();let a=r*St/36,l=s%2?1:-1;e.moveTo(s*i,a),e.lineTo((s+1)*i,a+l*i),e.stroke()}e.restore()}}],wavy:["Wavy stripes","Stripes",["#FBF0E2","#E58F6B"],.5,(e,t)=>{he(e,t[0]),e.strokeStyle=t[1],e.lineWidth=46;for(let n=-1;n<=10;n++){e.beginPath();for(let i=-20;i<=St+20;i+=10)e.lineTo(i,n*100+50+Math.sin(i/St*ze*6)*30);e.stroke()}}],groovy:["Groovy waves","Stripes",["#F7E3BD","#E58F3C","#D4573B","#8A3B4F"],.9,(e,t)=>{he(e,t[0]);let n=(i,s)=>s+Math.sin(i*ze*2)*.1+Math.sin(i*ze*4+1)*.03+Math.sin(s*ze*4+i*ze*2)*.035;for(let[i,s]of[[1,0],[2,.125],[3,.25]])Ds(e,(r,a)=>{let l=((n(r,a)-s)*2%1+1)%1;return .125-Math.abs(l-.25)},t[i],512)}],polka:["Polka dots","Dots",[Be,rm],.5,(e,t)=>{he(e,t[0]);for(let n=0;n<6;n++)for(let i=0;i<6;i++)for(let s of[0,.5])Ue((n+s)*St/6,(i+s)*St/6,40,(r,a)=>sn(e,r,a,30,t[1]))}],polkab:["Big dots","Dots",[Ea,Be],.6,(e,t)=>{he(e,t[0]);for(let n=0;n<3;n++)for(let i=0;i<3;i++)for(let s of[0,.5])Ue((n+s)*St/3,(i+s)*St/3,90,(r,a)=>sn(e,r,a,80,t[1]))}],pin:["Pin dots","Dots",[hs,Be],.4,(e,t)=>{he(e,t[0]);for(let n=0;n<12;n++)for(let i=0;i<12;i++)for(let s of[0,.5])Ue((n+s)*St/12,(i+s)*St/12,20,(r,a)=>sn(e,r,a,9,t[1]))}],bubble:["Mixed dots","Dots",[Dn,"#F2B8BE","#A9C7B4","#F0CE7E","#A7C0D6"],.6,(e,t)=>{he(e,t[0]);let n=Cn(46,De(8),.5);n.forEach((i,s)=>Ue(i.x,i.y,90,(r,a)=>sn(e,r,a,n.r*i.k*.9,t[1+s%4])))}],brushdots:["Painted spots","Dots",[Be,th],.5,(e,t)=>{he(e,t[0]);let n=De(5);Cn(60,n,.3).forEach(i=>Ue(i.x,i.y,60,(s,r)=>{let a=De(i.s);e.fillStyle=t[1],e.beginPath();let l=8,h=Array.from({length:l},(d,p)=>{let m=28*i.k*(.82+a()*.36),g=p/l*6.283;return[s+Math.cos(g)*m,r+Math.sin(g)*m*.9]}),u=(d,p)=>[(d[0]+p[0])/2,(d[1]+p[1])/2];e.moveTo(...u(h[l-1],h[0])),h.forEach((d,p)=>e.quadraticCurveTo(...d,...u(d,h[(p+1)%l]))),e.fill()}))}],confetti:["Confetti","Dots",[Be,"#DF4D84","#F2C230","#2F8F8B","#7B5BA6","#E37B34"],.6,(e,t)=>{he(e,t[0]),Cn(110,De(9),.3).forEach((n,i)=>Ue(n.x,n.y,40,(s,r)=>{e.save(),e.translate(s,r),e.rotate(n.a),e.fillStyle=t[1+i%5],i%3===0?sn(e,0,0,13,t[1+i%5]):i%3===1?e.fillRect(-20,-8,40,16):(e.beginPath(),e.moveTo(0,-17),e.lineTo(16,12),e.lineTo(-16,12),e.fill()),e.restore()}))}],sprinkles:["Sprinkles","Dots",["#F9D3DA","#DF4D84",Be,"#F2C230","#4FA7B3","#7B5BA6"],.5,(e,t)=>{he(e,t[0]),e.lineCap="round",Cn(90,De(19),0).forEach((n,i)=>Ue(n.x,n.y,50,(s,r)=>{e.strokeStyle=t[1+i%5],e.lineWidth=17,e.beginPath(),e.moveTo(s-Math.cos(n.a)*20,r-Math.sin(n.a)*20),e.lineTo(s+Math.cos(n.a)*20,r+Math.sin(n.a)*20),e.stroke()}))}],terrazzo:["Terrazzo","Dots",["#F7F1E8","#C9775C","#7A9A84","#E3B667","#4E5A64"],.6,(e,t)=>{he(e,t[0]),Cn(95,De(29),.5).forEach((n,i)=>Ue(n.x,n.y,70,(s,r)=>{let a=De(n.s),l=5+(a()*3|0);e.fillStyle=t[1+i%4],e.beginPath();for(let h=0;h<l;h++){let u=n.a+h/l*6.283+a()*.4,d=38*n.k*(.6+a()*.5);e.lineTo(s+Math.cos(u)*d,r+Math.sin(u)*d)}e.fill()}))}],scale:["Mermaid scales","Shapes",["#DDF0EC","#5FA8A0","#2F7A78"],.5,(e,t)=>{let i=St/6,s=i*.5,r=Math.round(St/s);for(let a=r+2;a>=-2;a--)for(let l=-1;l<=6;l++){let h=(l+((a%2+2)%2?.5:0)+.5)*i,u=a*St/r;for(let[d,p]of[[.5,t[2]],[.46,mn(t[1],t[0],.15)],[.34,mn(t[1],t[0],.5)],[.2,t[0]]])sn(e,h,u,d*i*1.04,p)}}],scallops:["Scallops","Shapes",[Be,"#E2A0A8"],.5,(e,t)=>{let i=St/6,s=12;he(e,t[0]);for(let r=-2;r<=s+1;r++)for(let a=-1;a<=6;a++){let l=(a+((r%2+2)%2?.5:0)+.5)*i,h=r*St/s;sn(e,l,h,i*.52,t[1]),sn(e,l,h,i*.46,t[0])}}],honey:["Honeycomb","Shapes",["#F7C95C","#FCE7B0"],.5,(e,t)=>{he(e,t[1]);let n=6,i=St/n,s=7,r=St/(s-s%2||1),a=6,l=St/a;e.fillStyle=t[0];for(let h=-1;h<=a;h++)for(let u=-1;u<=n;u++){let d=(u+((h%2+2)%2?.5:0)+.5)*i,p=(h+.5)*l;e.beginPath();for(let m=0;m<6;m++){let g=ze/6+m*ze/3;e.lineTo(d+Math.cos(g)*i*.53,p+Math.sin(g)*i*.53*(l/(i*.866)))}e.fill()}}],quatre:["Quatrefoil","Shapes",["#EAF0EC","#5E7F78"],.5,(e,t)=>{he(e,t[1]);let n=4,i=St/n,s=(r,a)=>{for(let l=0;l<=n;l++)for(let h=0;h<=n;h++)for(let u of[0,.5])Ue((l+u)*i,(h+u)*i,i,(d,p)=>{e.fillStyle=a,e.beginPath();for(let[m,g]of[[-1,0],[1,0],[0,-1],[0,1]])e.moveTo(d+m*i*.2+r,p+g*i*.2),e.arc(d+m*i*.2,p+g*i*.2,r,0,7);e.fill(),e.fillRect(d-i*.2,p-i*.2,i*.4,i*.4)})};s(i*.2,t[0]),s(i*.155,t[1]),s(i*.12,t[0])}],tri:["Triangles","Shapes",[Dn,"#E2A0A8","#A9C7B4","#8FA9B8"],.6,(e,t)=>{he(e,t[0]);let n=6,i=St/n,s=De(3);for(let r=0;r<n;r++)for(let a=0;a<n;a++)e.fillStyle=t[1+(s()*3|0)],Ue((a+(r%2?.5:0)+.5)*i,(r+.5)*i,i,(l,h)=>{e.beginPath(),e.moveTo(l,h-i*.4),e.lineTo(l+i*.42,h+i*.4),e.lineTo(l-i*.42,h+i*.4),e.fill()})}],basket:["Basket weave","Shapes",["#C99A5B","#8A5E2C"],.5,(e,t)=>{he(e,t[1]);let n=6,i=St/n;for(let s=0;s<n;s++)for(let r=0;r<n;r++)for(let a=0;a<3;a++){let l=(s+r)%2,h=s*i,u=r*i,d=i/3,p=l?e.createLinearGradient(0,u,0,u+i):e.createLinearGradient(h,0,h+i,0);p.addColorStop(0,mn(t[0],t[1],.55)),p.addColorStop(.5,t[0]),p.addColorStop(1,mn(t[0],t[1],.55)),e.fillStyle=p,l?e.fillRect(h+a*d+3,u,d-6,i):e.fillRect(h,u+a*d+3,i,d-6)}}],brick:["Brick","Shapes",["#B4614A","#EADFD2"],.6,(e,t)=>{he(e,t[1]);let n=De(6),i=5,s=12,r=St/i,a=St/s;for(let l=0;l<s;l++)for(let h=0;h<i;h++){let u=mn(t[0],n()<.5?"#000000":"#ffffff",n()*.14);Ue((h+(l%2?.5:0)+.5)*r,(l+.5)*a,r,(d,p)=>{e.fillStyle=u,e.fillRect(d-r/2+5,p-a/2+5,r-10,a-10)})}}],arches:["Boho rainbows","Shapes",["#FBF3E8","#C9775C","#E3B667","#A9B79A"],.7,(e,t)=>{he(e,t[0]);let n=4,i=5,s=St/n,r=St/i;for(let a=0;a<i*2;a++)for(let l=0;l<n&&!(a>=i);l++){let h=a%2?.5:0}for(let[a,l]of Array.from({length:24},(h,u)=>[u%4,u/4|0]))Ue((a+(l%2?.5:0)+.5)*St/4,(l+.72)*St/6,130,(h,u)=>{e.lineCap="round",e.lineWidth=19,[t[1],t[2],t[3]].forEach((d,p)=>{e.strokeStyle=d,e.beginPath(),e.arc(h,u,80-p*27,ze,0),e.stroke()})})}],lattice:["Lattice","Shapes",["#7A9A84",Be],.4,(e,t)=>{he(e,t[0]),Kc(e,6,[[0,.2,t[1]]]),e.save(),e.translate(St,0),e.scale(-1,1),Kc(e,6,[[.8,.2,t[1]]]),e.restore()}],leopard:["Leopard","Animal print",["#F3E3CB","#C9985E","#3B2418"],.6,(e,t)=>{he(e,t[0]);let n=De(41),i=Cn(40,n,.3),s=i.r*.8;e.lineCap="round",i.forEach(r=>Ue(r.x,r.y,s*2,(a,l)=>{let h=De(r.s),u=s*r.k,d=.84+h()*.34,p=2+(h()*2.4|0),m=h()*6.28;nm(e,a,l,u*.82*Math.sqrt(d),u*.82/Math.sqrt(d),De(r.s+9),t[1],.16),e.strokeStyle=t[2];for(let g=0;g<p;g++){let y=m+g*6.28/p,b=6.28/p*(.52+h()*.3),v=null;for(let x=0;x<=9;x++){let T=y+b*x/9,A=u*(.96+h()*.08),E=[a+Math.cos(T)*A*d,l+Math.sin(T)*A/Math.sqrt(d),u*(.3+.26*Math.sin(ze*x/9)+h()*.05)];v&&(e.lineWidth=(E[2]+v[2])/2,e.beginPath(),e.moveTo(v[0],v[1]),e.lineTo(E[0],E[1]),e.stroke()),v=E}}})),Cn(26,n,.4,i.map(r=>({...r,k:r.k*1.5}))).forEach(r=>{i.every(a=>Math.hypot(Nn(r.x-a.x),Nn(r.y-a.y))>s*a.k*1.36+15*r.k)&&Ue(r.x,r.y,24,(a,l)=>nm(e,a,l,15*r.k,11*r.k,De(r.s),t[2],.22))})}],cheetah:["Cheetah","Animal print",["#E9BC78","#2A1A12"],.5,(e,t)=>{he(e,t[0]),Cn(120,De(17),.35).forEach(n=>Ue(n.x,n.y,40,(i,s)=>{let r=De(n.s);e.fillStyle=t[1],e.save(),e.translate(i,s),e.rotate(n.a),e.beginPath();let a=7,l=Array.from({length:a},(u,d)=>{let p=24*n.k*(.75+r()*.45),m=d/a*6.283;return[Math.cos(m)*p*1.15,Math.sin(m)*p*.8]}),h=(u,d)=>[(u[0]+d[0])/2,(u[1]+d[1])/2];e.moveTo(...h(l[a-1],l[0])),l.forEach((u,d)=>e.quadraticCurveTo(...u,...h(u,l[(d+1)%a]))),e.fill(),e.restore()}))}],cow:["Cowhide","Animal print",["#FCFAF6","#1D1A19"],.8,(e,t)=>{he(e,t[0]);let n=De(77),i=yn(n,5),s=yn(n,10),r=yn(n,22),a=yn(n,5),l=yn(n,5);Ds(e,(h,u)=>{let d=h+a(h,u)*.11,p=u+l(h,u)*.11;return i(d,p)+s(d,p)*.42+r(d,p)*.1-.06},t[1],420)}],zebra:["Zebra","Animal print",[Be,"#171514"],.7,(e,t)=>{he(e,t[0]);let n=im(31,3,7,.02),i=De(8),s=yn(i,2),r=yn(i,5);Ds(e,(a,l)=>n(a+s(l,a)*.03,l+s(a,l)*.2+r(a,l)*.05),t[1],460)}],tiger:["Tiger","Animal print",["#E58B2D","#1C120C","#F7C27A"],.7,(e,t)=>{he(e,t[0]);let n=im(12,4,6,-.16,12),i=De(5),s=yn(i,2),r=yn(i,5),a=yn(i,3,4);for(let[l,h]of[[.35,.05],[.7,.22]])Ds(e,(u,d)=>a(u,d)-h,mn(t[0],t[2],l),200);Ds(e,(l,h)=>n(l+s(h,l)*.03,h+s(l,h)*.12+r(l,h)*.03)-.02,t[1],460)}],giraffe:["Giraffe","Animal print",["#F3DDB3","#A5652C"],.7,(e,t)=>{he(e,t[0]);let n=De(23),i=Cn(38,n,0),s=yn(n,9),r=yn(n,9);Ds(e,(a,l)=>{let h=(a+s(a,l)*.022)*St,u=(l+r(a,l)*.022)*St,d=1e9,p=1e9;for(let m of i){let g=Math.hypot(Nn(h-m.x),Nn(u-m.y));g<d?(p=d,d=g):g<p&&(p=g)}return(p-d-24)/30},t[1],460)}],snake:["Snakeskin","Animal print",["#E8DDC6","#8C7A5B","#3C3226"],.5,(e,t)=>{he(e,t[2]);let n=12,i=St/n,s=24,r=St/s,a=De(9),l=yn(a,4),h=yn(a,8);for(let u=0;u<s;u++)for(let d=0;d<n;d++){let p=(d+(u%2?.5:0)+.5)*i,m=(u+.5)*r,g=p/St*2%1,y=m/St*3%1,b=Math.min(Math.abs(g-.5)+Math.abs(y-.5),1-Math.abs(g-.5)-Math.abs(y-.5)+.12),v=b<.19?.1+h(p/St,m/St)*.4:b<.32?1.25:.5+h(p/St,m/St)*.9,x=v>1?mn(t[1],t[2],.5):mn(t[0],t[1],Math.max(0,v));Ue(p,m,i,(T,A)=>{e.fillStyle=x,e.beginPath(),e.moveTo(T,A-r*.92),e.quadraticCurveTo(T+i*.4,A-r*.25,T+i*.45,A),e.quadraticCurveTo(T+i*.3,A+r*.6,T,A+r*.92),e.quadraticCurveTo(T-i*.3,A+r*.6,T-i*.45,A),e.quadraticCurveTo(T-i*.4,A-r*.25,T,A-r*.92),e.fill()})}}],dalmatian:["Dalmatian","Animal print",[Be,"#1B1918"],.7,(e,t)=>{he(e,t[0]),Cn(52,De(63),.6).forEach(i=>Ue(i.x,i.y,80,(s,r)=>{let a=De(i.s),l=8,h=Array.from({length:l},(d,p)=>{let m=36*i.k*(.8+a()*.4),g=p/l*6.283;return[s+Math.cos(g)*m,r+Math.sin(g)*m*.88]}),u=(d,p)=>[(d[0]+p[0])/2,(d[1]+p[1])/2];e.fillStyle=t[1],e.beginPath(),e.moveTo(...u(h[l-1],h[0])),h.forEach((d,p)=>e.quadraticCurveTo(...d,...u(d,h[(p+1)%l]))),e.fill()}))}],camo:["Camo","Animal print",["#A89F7C","#6E7449","#4A4A33","#2E2A22"],.8,sm],pinkcamo:["Pink camo","Animal print",["#F6D3DA","#E79AAE","#B9607C","#5B3A44"],.8,sm],paws:["Paw prints","Animal print",["#F8E9DF","#8A5A3C"],.6,Jt([["paw",1]],{n:22,turn:.7})],feathers:["Feathers","Animal print",["#F4EDE2","#6B7F78","#B98A5E"],.7,Jt([["feather",1],["feather",2]],{n:20,turn:3.1})],daisies:["Daisies","Flowers",["#F2C9C0",Be,"#E9B23C","#7F9C84"],.6,jc({n:13,petal:12})],ditsy:["Little flowers","Flowers",[hs,"#F4C9CE","#F2D38A","#8FB39C",Be],.45,jc({n:26,petal:5,cols:[1,4],vary:.15,fill:1,leaves:1,seed:12})],retrof:["Retro flowers","Flowers",["#F8E6C2","#D9683C","#F6C04E","#B5475A","#E89B3F"],.7,(e,t)=>{he(e,t[0]);let n=Cn(15,De(14),.28),i=lm(n,3);n.forEach((s,r)=>Ue(s.x,s.y,160,(a,l)=>{let h=n.r*s.k*.97;cr(e,a,l,h,6,t[[1,3,4][i[r]]],.62,s.a,.05),sn(e,a,l,h*.3,t[i[r]===2?1:2])}))}],blossoms:["Blossoms","Flowers",["#FBF6F0","#E58E9B","#F1C75B","#8FAC97","#C3A7D3","#F2B27A"],.7,jc({n:17,petal:6,two:1,cols:[1,4,5],vary:.25,seed:21})],sunf:["Sunflowers","Flowers",["#F7EEDC","#F2B327","#4B2C16","#7E9367"],.75,jc({n:9,petal:17,two:1,vary:.15,seed:5})],roses:["Roses","Flowers",["#FAF1EA","#E08A95","#A8465A","#87A08A"],.7,(e,t)=>{he(e,t[0]);let n=De(16),i=Cn(12,n,.16),s=i.r*.74;i.forEach(r=>Ue(r.x,r.y,s*2,(a,l)=>{for(let h=0;h<3;h++){let u=r.a+h*2.1;us(e,a+Math.cos(u)*s*r.k*.75,l+Math.sin(u)*s*r.k*.75,s*.66,s*.2,u,t[3],Fn(t[0],.55))}N1(e,a,l,s*r.k,t[1],t[2],r.a)})),Cn(26,n,.2,i.map(r=>({...r,k:r.k*1.75}))).forEach(r=>{i.every(a=>Math.hypot(Nn(r.x-a.x),Nn(r.y-a.y))>s*a.k*1.45+14)&&Ue(r.x,r.y,20,(a,l)=>sn(e,a,l,9,t[1]))})}],tulips:["Tulips","Flowers",["#EAF1EC","#D9708A","#F0B45C","#9A7BB3"],.6,Jt([["tulip",1],["tulip",2],["tulip",3]],{n:22,turn:.3})],sprigs:["Sprigs","Flowers",[Dn,Ea,"#A9BFAB"],.6,Jt([["sprig",1],["fern",2]],{n:22,turn:3,dots:1})],leaves:["Leaves","Flowers",["#F6F1E6","#8FAA93","#B9C9AF","#6E8C78"],.6,(e,t)=>{he(e,t[0]);let n=Cn(46,De(20),.1);n.forEach((i,s)=>Ue(i.x,i.y,120,(r,a)=>us(e,r-Math.cos(i.a)*n.r,a-Math.sin(i.a)*n.r,n.r*2,n.r*.56,i.a,t[1+s%3],Fn(t[0],.7))))}],eucalyptus:["Eucalyptus","Flowers",["#FBFAF6","#8FB09A","#B4CDB6","#6B8F78"],.95,(e,t)=>{he(e,t[0]);let n=[],i=St*.112,s=De(44);df(6,4,(r,a,l,h)=>n.push({x:r,y:a,a:-ze/2+((l+(h>>1))%2?.34:-.34),s:s()*1e9|0})),n.forEach(r=>Ue(r.x,r.y,i*1.25,(a,l)=>{let h=De(r.s);e.save(),e.translate(a,l),e.rotate(r.a),e.strokeStyle=t[3],e.lineWidth=5,e.lineCap="round",e.beginPath(),e.moveTo(-i,0),e.quadraticCurveTo(0,i*.16,i*.82,0),e.stroke();for(let u=0;u<6;u++){let d=u/5.6,p=-i*.78+d*i*1.5,m=i*.08*(1-(p/i)**2),g=i*(.3-d*.15);for(let y of[-1,1])e.save(),e.translate(p,m),e.rotate(y*(.95-d*.3)+(h()-.5)*.2),e.fillStyle=t[1+(u+(y>0?1:0))%3],e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(g*.15,-g*.62,g*1.1,-g*.72,g*1.18,0),e.bezierCurveTo(g*1.1,g*.72,g*.15,g*.62,0,0),e.fill(),e.strokeStyle=Fn(t[0],.45),e.lineWidth=2.5,e.beginPath(),e.moveTo(g*.12,0),e.lineTo(g*.95,0),e.stroke(),e.restore()}us(e,i*.78,0,i*.22,i*.07,0,t[1]),e.restore()}))}],vines:["Climbing vines","Flowers",["#FBF7F0","#6E8C78","#E08A95"],.7,(e,t)=>{he(e,t[0]);for(let n=0;n<4;n++){let i=s=>125+n*250+Math.sin(s/St*ze*4+n*ze)*42;e.strokeStyle=t[1],e.lineWidth=8,e.beginPath();for(let s=-10;s<=St+10;s+=10)e.lineTo(i(s),s);e.stroke();for(let s=0;s<12;s++){let r=(s+.5)*St/12,a=s%2?1:-1;for(let l of[-St,0,St])r+l>-90&&r+l<St+90&&(us(e,i(r),r+l,74,20,a>0?-.6:ze+.6,t[1],Fn(t[0],.6)),s%3===0&&(cr(e,i(r)-a*42,r+l+6,26,5,t[2],.5,s),sn(e,i(r)-a*42,r+l+6,7,t[0])))}}}],cherries:["Cherries","Flowers",["#FDF1EC","#C4283A","#6B8F5E"],.6,(e,t)=>{he(e,t[0]);let n=De(27),i=nh(n),s=i.r*.95;i.forEach(r=>Ue(r.x,r.y,s*1.1,(a,l)=>{e.save(),e.translate(a,l),e.rotate((De(r.s)()-.5)*.9),e.strokeStyle=t[2],e.lineWidth=s*.07,e.lineCap="round";for(let h of[-1,1])e.beginPath(),e.moveTo(s*.1,-s*.8),e.quadraticCurveTo(h*s*.22,-s*.3,h*s*.4,s*.32),e.stroke();us(e,s*.1,-s*.8,s*.66,s*.2,.2,t[2],Fn(t[0],.5));for(let h of[-1,1])sn(e,h*s*.4,s*(.46+h*.04),s*.33,t[1]),sn(e,h*s*.4-s*.11,s*(.34+h*.04),s*.07,Fn("#FFFFFF",.75));e.restore()}))}],berries:["Strawberries","Flowers",["#FBE4E2","#D2374A","#6B9A5E"],.6,Jt([["strawberry",1,1,2]],{n:22,turn:.5,dots:1})],lemons:["Lemons","Flowers",["#DDEBF0","#F6CF4B","#6E9A63"],.6,(e,t)=>{he(e,t[0]);let n=nh(De(33)),i=n.r*.9;n.forEach(s=>Ue(s.x,s.y,i*1.2,(r,a)=>{e.save(),e.translate(r,a),e.rotate(s.a),us(e,i*.55,-i*.1,i*.7,i*.2,-.7,t[2],Fn(t[0],.5)),e.fillStyle=t[1],e.beginPath(),e.moveTo(-i*.92,0),e.bezierCurveTo(-i*.7,-i*.1,-i*.6,-i*.56,0,-i*.56),e.bezierCurveTo(i*.6,-i*.56,i*.62,-i*.1,i*.78,0),e.bezierCurveTo(i*.62,i*.1,i*.6,i*.56,0,i*.56),e.bezierCurveTo(-i*.6,i*.56,-i*.7,i*.1,-i*.92,0),e.fill(),e.strokeStyle=Fn("#FFFFFF",.6),e.lineWidth=i*.07,e.lineCap="round",e.beginPath(),e.arc(0,0,i*.4,-2.5,-1.5),e.stroke(),e.restore()}))}],bandana:["Bandana","Western",["#A32A2F",Be],.7,(e,t)=>{he(e,t[0]);let n=St/2;for(let[s,r]of[[0,0],[1,0],[0,1],[1,1]]){let a=(s+.5)*n,l=(r+.5)*n;for(let h=0;h<4;h++){let u=h*ze/2+((s+r)%2?ze/4:0);Ue(a+Math.cos(u)*n*.3,l+Math.sin(u)*n*.3,n*.3,(d,p)=>B1(e,d,p,n*.17,u+ze/2,t))}um(e,a,l,n*.1,8,t[1],t[0],0),Ue(s*n,r*n,90,(h,u)=>{cr(e,h,u,n*.11,4,t[1],.4,(s+r)%2?0:ze/4),sn(e,h,u,n*.025,t[0])})}let i=De(4);for(let s=0;s<20;s++)for(let r=0;r<20;r++){let a=(s+.5)*50,l=(r+.5)*50,h=e.getTransform().a,u=e.getImageData(Math.floor((a-17)*h),Math.floor((l-17)*h),Math.max(1,Math.ceil(34*h)),Math.max(1,Math.ceil(34*h))).data,d=Pa(t[0]),p=1;for(let m=0;m<u.length&&p;m+=4)Math.abs(u[m]-d[0])+Math.abs(u[m+1]-d[1])+Math.abs(u[m+2]-d[2])>12&&(p=0);p&&sn(e,a,l,7,t[1])}}],boots:["Boots and hats","Western",["#F3E6D2","#7A3E22","#B5313A","#2F6B73"],.75,Jt([["boot",1],["hat",2],["star",3,.5],["horseshoe",3,.8]],{n:20,turn:.3})],shoes:["Horseshoes","Western",["#C49A6C","#4A2A1B"],.5,Jt([["horseshoe",1]],{n:22,turn:.9})],horns:["Longhorns","Western",["#EFE2CF","#5A3320","#B5313A"],.7,Jt([["longhorn",1],["star",2,.42]],{n:24,turn:.12,dots:0})],cacti:["Cactus","Western",["#F8E6DB","#5E8A6B","#D9708A"],.6,Jt([["cactus",1],["cactus",1],["flower",2,.5]],{n:24,turn:.12})],bolts:["Lightning bolts","Western",["#F7C9D3","#C4275F",Be],.5,Jt([["bolt",1],["bolt",2],["star",1,.5]],{n:24,turn:.3})],westar:["Western stars","Western",[hs,"#EADBC0"],.5,Jt([["star",1]],{n:26,turn:.6,vary:.35})],aztec:["Southwest diamonds","Western",["#F3E6D2","#B5482F","#2F7F80","#3B2418"],.7,(e,t)=>{he(e,t[0]);let n=4,i=4,s=St/n,r=St/i,a=(l,h,u,d)=>{e.fillStyle=d;let p=7;for(let m=0;m<p;m++){let g=(m+.5)/p*2-1,y=u*s*(1-Math.abs(g)*.86),b=u*r*2/p;e.fillRect(l-y/2,h+g*u*r-b/2-.5,y,b+1)}};for(let l=0;l<i;l++)for(let h=0;h<n;h++)Ue((h+(l%2?.5:0)+.5)*s,(l+.5)*r,s,(u,d)=>{a(u,d,.78,t[l%2?1:2]),a(u,d,.54,t[0]),a(u,d,.34,t[3]),a(u,d,.14,t[0])})}],hens:["Hens","Farmhouse",[Dn,"#A6432F","#3D3F3C"],.7,Jt([["hen",1],["hen",2],["chick",1,.6]],{n:20,turn:.08,dots:1})],barns:["Barnyard","Farmhouse",["#EFE9DC","#A32A2F","#3D3F3C","#7A9A84"],.8,Jt([["barn",1],["cowside",2],["tractor",3],["pig",1,.8],["milkcan",2,.8]],{n:20,turn:.08,dots:1})],cows:["Cow faces","Farmhouse",["#F9DFE0","#2B2926"],.6,Jt([["cow",1]],{n:20,turn:.12})],wire:["Chicken wire","Farmhouse",[Dn,"#8C8C85"],.5,(e,t)=>{he(e,t[0]);let n=6,i=St/n,s=6,r=St/s;e.strokeStyle=t[1],e.lineWidth=9,e.lineJoin=e.lineCap="round";for(let a=-1;a<=s;a++)for(let l=-1;l<=n;l++){let h=(l+((a%2+2)%2?.5:0)+.5)*i,u=a*r;e.beginPath(),e.moveTo(h-i/2,u+r*.33),e.lineTo(h,u),e.lineTo(h+i/2,u+r*.33),e.stroke(),e.lineWidth=16,e.beginPath(),e.moveTo(h-i/2,u+r*.33),e.lineTo(h-i/2,u+r),e.stroke(),e.lineWidth=9}}],bees:["Bees","Farmhouse",["#FBEFC9","#3B2E1C","#E9A92F"],.6,Jt([["bee",1,1,2],["hexagon",2,.5],["bee",1,1,2]],{n:22,turn:.8})],linen:["Linen","Farmhouse",["#EFE7D8","#C7B99F"],.8,Wp],trees:["Christmas trees","Holidays",["#F6F2E9","#2F5D46","#A62B2F","#7FA08A"],.6,Jt([["tree",1],["tree",3,.8],["star",2,.4]],{n:26,turn:.1,dots:1})],snow:["Snowflakes","Holidays",["#3F5F7F",Be],.6,Jt([["snowflake",1]],{n:24,turn:.5,vary:.4,dots:1})],xmas:["Christmas mix","Holidays",[Be,ba,"#2F5D46","#C9973F"],.75,Jt([["stocking",1],["holly",2],["candycane",1],["bell",3],["ball",2,.85]],{n:22,turn:.3,dots:1})],ginger:["Gingerbread","Holidays",["#F9E9E0","#9A5B34","#B5313A"],.65,Jt([["ginger",1],["candycane",2,.9]],{n:22,turn:.25,dots:1})],love:["Hearts","Holidays",["#FBE3E6","#C4283A","#E58E9B",Be],.5,Jt([["heart",1],["heart",2],["heart",3]],{n:28,turn:.4,vary:.3})],clovers:["Shamrocks","Holidays",["#EDF4E8","#3F7F4C","#86B27A"],.5,Jt([["shamrock",1],["shamrock",2]],{n:26,turn:.5,vary:.2})],easter:["Easter","Holidays",["#EAF3F5","#E99AB0","#8FBFA0","#F1CB62","#A58CC4"],.7,Jt([["bunny",1],["egg",2,.85],["carrot",3],["egg",4,.85]],{n:22,turn:.25,dots:1})],july:["Stars and fireworks","Holidays",[Be,"#B22234","#2D3E69"],.6,Jt([["star",1],["star",2],["firework",1],["star",2,.7]],{n:26,turn:.4})],ghosts:["Ghosts and pumpkins","Holidays",["#2B2733",Be,"#E9832B","#8B6FB0"],.65,Jt([["ghost",1],["pumpkin",2],["moon",3,.8]],{n:21,turn:.22,dots:1})],pumpkins:["Pumpkins","Holidays",["#F6EBDA","#D9742E","#7A8B5A","#B4532A"],.65,Jt([["pumpkin",1],["leaf",2,.75],["pumpkin",3]],{n:21,turn:.25,dots:1})],thanks:["Turkeys","Holidays",["#F3E3C6","#8A4A26","#C8632F"],.65,Jt([["turkey",1],["leaf",2,.7]],{n:22,turn:.2})],lights:["Fireworks","Holidays",["#1F2B4A","#F2C230","#E8505B","#9AD0E0"],.7,Jt([["firework",1],["firework",2],["firework",3]],{n:16,turn:1,vary:.35,dots:1})],baseball:["Baseballs","School and sports",["#7FA08A",Be,"#C4262E"],.6,cf("ball")],softball:["Softballs","School and sports",["#2B2926","#E4EE4F","#C4262E"],.6,cf("ball")],football:["Footballs","School and sports",["#EFE6D8","#7A4223"],.6,cf("football")],hoops:["Basketballs","School and sports",["#F3E8DC","#D9702C"],.6,Jt([["basketball",1]],{n:18,turn:1})],soccer:["Soccer balls","School and sports",["#CFE0D3","#26302B",Be],.6,Jt([["soccer",1,1,2]],{n:18,turn:1})],volley:["Volleyballs","School and sports",["#F4D5DC","#3B4C6B"],.6,Jt([["volleyball",1]],{n:18,turn:1})],cheer:["Cheer","School and sports",[Be,"#C4275F","#2B2926"],.65,Jt([["megaphone",1],["bow",2],["star",1,.5]],{n:22,turn:.3})],school:["Back to school","School and sports",["#FBF4DD","#C4323A","#E3A72F","#3F6B8A"],.7,Jt([["apple",1],["pencil",2],["book",3],["star",2,.5]],{n:22,turn:.35,dots:1})],notebook:["Notebook paper","School and sports",["#FDFDFA","#9CC3DC","#E58E9B"],1,(e,t)=>{he(e,t[0]),zi(e,Array.from({length:14},(n,i)=>[i*St/14+30,4,t[1]])),zi(e,[[140,5,t[2]]],1)}],grads:["Graduation","School and sports",["#F4F1EA","#26334D","#C9973F"],.65,Jt([["gradcap",1],["star",2,.5]],{n:24,turn:.3,dots:1})],oak:["Oak","Wood grain",["#E9C898","#B27F45","#6A4320"],1.1,Ls("oak",3,3,{knots:0,rings:.62})],walnut:["Walnut","Wood grain",["#8F6442","#4A2C1B","#1F120B"],1.1,Ls("walnut",77,3,{knots:0,rings:.62})],pine:["Pine boards","Wood grain",["#F4DDB4","#D3A262","#6B4522"],1.1,Ls("pine",21,6,{gap:3,pores:.3,knots:.6})],barnwood:["Barnwood","Wood grain",["#C2BBAF","#786F63","#26221D"],1.1,Ls("barn",5,7,{gap:5,rough:1})],rustic:["Rustic boards","Wood grain",["#BD8250","#6A3F24","#1C100A"],1.1,Ls("rustic",13,7,{gap:5,rough:.6})],shiplap:["White shiplap","Wood grain",["#FCFAF5","#DDD5C8","#A0988B"],1.1,Ls("ship",4,6,{gap:4,paint:.25})],bluewood:["Painted boards","Wood grain",["#A9C5C4","#6F7F78","#2C403F"],1.1,Ls("blue",9,7,{gap:5,paint:1})],rainbow:["Rainbows","Baby and fun",["#FBF4EC","#E99AB0","#7FB2C4","#E9B65A"],.6,Jt([["rainbow",1],["cloud",2,.85],["sun",3,.85]],{n:20,turn:.12,dots:1})],clouds:["Clouds","Baby and fun",["#BFD9E6",Be],.6,Jt([["cloud",1]],{n:20,turn:.06,vary:.3})],night:["Moon and stars","Baby and fun",["#33405E","#F3DB9A",Be],.6,Jt([["moon",1],["star",2,.5],["star",1,.7]],{n:26,turn:.4,dots:1})],dinos:["Dinosaurs","Baby and fun",["#EEF3E4","#6E9A6B","#E08B4F","#5E8FA3"],.65,Jt([["dino",1],["dino",2],["dino",3],["leaf",1,.6]],{n:22,turn:.15})],woodland:["Woodland","Baby and fun",["#F6EFE4","#C8703A","#6E5A48","#7A9A84"],.7,Jt([["fox",1],["bear",2],["pinetree",3],["mushroom",1,.75]],{n:21,turn:.1,dots:1})],sea:["Under the sea","Baby and fun",["#D8EBEE","#3F7F93","#E8836B","#F0C26A"],.65,Jt([["whale",1],["shell",2,.8],["turtle",1],["fish",3,.85]],{n:22,turn:.25,dots:1})],flutter:["Butterflies","Baby and fun",["#F5EEF6","#A58CC4","#E58E9B","#6FA8B8"],.6,Jt([["butterfly",1],["butterfly",2],["butterfly",3]],{n:22,turn:.6,vary:.2})],shrooms:["Mushrooms","Baby and fun",["#F5E9D6","#B5402F","#7A8B5A"],.6,Jt([["mushroom",1],["fern",2,.85]],{n:22,turn:.25,dots:1})],bows:["Bows","Baby and fun",["#FDF0F0","#E58E9B","#C4627A"],.55,Jt([["bow",1],["bow",2]],{n:24,turn:.3,dots:1})],sweets:["Sweets","Baby and fun",["#FDEBEF","#D9708A","#8A5A3C","#6FB3AE"],.65,Jt([["cupcake",1],["icecream",2],["heart",3,.55]],{n:22,turn:.25,dots:1})]},O1=e=>(t,n)=>{let i=Math.min(1024,t.canvas.width),s=ih(i,i),r=s.getContext("2d"),a=r.createImageData(i,i),l=n.map(Pa),h=l.length-1;for(let u=0;u<i;u++)for(let d=0;d<i;d++){let p=Math.max(0,Math.min(.9999,e(d/i,u/i)))*h,m=p|0,g=p-m,y=(u*i+d)*4,b=l[m],v=l[m+1];a.data[y]=b[0]+(v[0]-b[0])*g,a.data[y+1]=b[1]+(v[1]-b[1])*g,a.data[y+2]=b[2]+(v[2]-b[2])*g,a.data[y+3]=255}r.putImageData(a,0,0),t.drawImage(s,0,0,St,St)},U1=e=>{let t;return(n,i)=>(t||=e())(n,i)};var k1=(e,t,n=4,i=t)=>{let s=Array.from({length:n},(r,a)=>yn(e,t<<a,i<<a));return(r,a)=>s.reduce((l,h,u)=>l+h(r,a)/(1<<u),0)},om=(e,t=1)=>U1(()=>{let n=De(e),i=k1(n,3,3),s=yn(n,160),r=yn(n,60,260),a=O1((l,h)=>.4+i(l,h)*.22*t+s(l,h)*.34+r(l,h)*.3);return(l,h)=>{a(l,h);let u=De(e+1);l.lineCap="round";for(let d=0;d<420;d++){let p=u()*St,m=u()*St,g=5+u()*16,y=u()*6.3,b=(u()-.5)*2;l.strokeStyle=Fn(d%3?h[1]:"#FFFFFF",.28),l.lineWidth=1+u(),Ue(p,m,24,(v,x)=>{l.beginPath(),l.moveTo(v-Math.cos(y)*g,x-Math.sin(y)*g),l.quadraticCurveTo(v+b*6,x-b*6,v+Math.cos(y)*g,x+Math.sin(y)*g),l.stroke()})}}}),am=(e,t)=>{he(e,mn(t[0],"#000000",.12));let n=De(77),i=[mn(t[0],"#000000",.35),mn(t[0],"#000000",.15),t[0],t[0],mn(t[0],t[1],.5),t[1],"#FFFFFF"];for(let s=0;s<15e3;s++){let r=n()*St,a=n()*St,l=3+n()*4,h=n()*3;e.fillStyle=i[n()*(n()<.3?7:6)|0],Ue(r,a,8,(u,d)=>{e.beginPath();for(let p=0;p<6;p++)e.lineTo(u+Math.cos(h+p*1.047)*l,d+Math.sin(h+p*1.047)*l);e.fill()})}for(let s=0;s<46;s++){let r=n()*St,a=n()*St,l=9+n()*13;Ue(r,a,24,(h,u)=>{e.fillStyle="rgba(255,255,255,.9)",e.beginPath();for(let d=0;d<8;d++){let p=d%2?l*.16:l;e.lineTo(h+Math.cos(d*ze/4)*p,u+Math.sin(d*ze/4)*p)}e.fill()})}},z1=(e,t)=>{he(e,t[0]);let n=De(12);Cn(46,n,.55).forEach((i,s)=>{let r=40+75*i.k*n(),a=t[1+s%(t.length-1)];Ue(i.x,i.y,r,(l,h)=>{let u=e.createRadialGradient(l,h,0,l,h,r);u.addColorStop(0,Fn(a,.34)),u.addColorStop(.86,Fn(a,.46)),u.addColorStop(.93,Fn(a,.6)),u.addColorStop(1,Fn(a,0)),e.fillStyle=u,e.beginPath(),e.arc(l,h,r,0,7),e.fill()})})},V1=(e,t)=>{he(e,t[0]);let n=3,i=St/n,s=i/4,r=(a,...l)=>{e.fillStyle=a,e.beginPath(),l.forEach(([h,u])=>e.lineTo(h,u)),e.fill()};for(let a=0;a<n;a++)for(let l=0;l<n;l++){let h=a*i,u=l*i,d=t[1+(a+l)%3],p=t[1+(a+l+1)%3];e.fillStyle=p,e.fillRect(h+s,u+s,s*2,s*2),e.save(),e.translate(h+i/2,u+i/2);for(let m=0;m<4;m++)e.rotate(ze/2),r(d,[-s,-s+1],[0,-2*s],[s,-s+1]),r(d,[-s,-s],[-2*s,-2*s],[-s,-2*s]);r(t[0],[0,-s],[s,0],[0,s],[-s,0]),r(d,[0,-s*.55],[s*.55,0],[0,s*.55],[-s*.55,0]),e.restore()}e.strokeStyle="rgba(90,70,50,.28)",e.lineWidth=3,e.setLineDash([12,13]);for(let a=0;a<n;a++)for(let l of[10,i-10])e.beginPath(),e.moveTo(a*i+l,0),e.lineTo(a*i+l,St),e.moveTo(0,a*i+l),e.lineTo(St,a*i+l),e.stroke();e.setLineDash([])},H1=(e,t)=>{he(e,t[0]);let n=nh(De(6));n.r=66,n.forEach((i,s)=>Ue(i.x,i.y,n.r*1.3,(r,a)=>{let l=n.r*.78;if(s%3===0){sn(e,r,a,l,t[1]),sn(e,r,a,l*.88,mn(t[1],"#FFFFFF",.78));for(let h=0;h<9;h++){let u=i.a+h*ze*2/9;e.save(),e.translate(r,a),e.rotate(u),e.fillStyle=mn(t[1],"#FFFFFF",.22),e.beginPath(),e.moveTo(l*.1,0),e.quadraticCurveTo(l*.5,-l*.3,l*.78,-l*.2),e.quadraticCurveTo(l*.86,0,l*.78,l*.2),e.quadraticCurveTo(l*.5,l*.3,l*.1,0),e.fill(),e.restore()}return}us(e,r,a-l*.8,l*.95,l*.26,i.a%1-.7,t[2],Fn(t[0],.5)),us(e,r,a-l*.8,l*.85,l*.24,i.a%1-2.6,t[2],Fn(t[0],.5)),sn(e,r,a,l,t[1]),e.fillStyle=mn(t[1],"#FFFFFF",.4),e.beginPath(),e.ellipse(r-l*.4,a-l*.42,l*.2,l*.11,-.7,0,7),e.fill(),sn(e,r,a-l*.8,l*.08,mn(t[2],"#000000",.25))}))},G1=(e,t)=>{he(e,t[0]);let n=8,i=St/n,s=5,r=St/s;for(let a=-1;a<=n;a++){e.beginPath();let l=(a+.5)*i,h=(a+n)%2*r/2;e.moveTo(-r+h,l);for(let u=-1;u<=s;u++){let d=u*r+h;e.bezierCurveTo(d+r*.25,l,d+r*.3,l-i*.62,d+r*.5,l-i*.62),e.bezierCurveTo(d+r*.7,l-i*.62,d+r*.75,l,d+r,l)}e.lineWidth=i*.17,e.lineCap="round",e.strokeStyle=t[1+(a+n)%2],e.stroke()}},X1=(e,t)=>{he(e,t[0]);let n=6;for(let i=0;i<n;i++)for(let s=0;s<n;s++)Ue((i+(s%2?.75:.25))*St/n,(s+.5)*St/n,60,(r,a)=>ff(e,"cross",r,a,46,0,t[1]))},pn="Papers and textures",ar="Flowers",ls="Beach and outdoors",Ta="Faith",Vi="Holidays",lr="Jobs and hobbies",oo="Baby and fun",wa="Farmhouse";Object.assign(Fs,{marble:["White marble",pn,["#FAF9F7","#C6C2BD","#77736F"],1.1,qp],marbleg:["Marble with gold",pn,["#FCFAF6","#E0CFAF","#A97A2E"],1.1,Zp],marbled:["Black marble",pn,["#1B1A1C","#5A585A","#E2DDD5"],1.1,Jp],plaster:["Plaster wall",pn,["#FAF7F2","#EAE4DA","#CFC6BA"],1.1,$p],concrete:["Concrete",pn,["#DCDAD6","#BBB8B3","#8B8884"],1.1,Kp],kraft:["Kraft paper",pn,["#D9B88C","#A87F55"],.8,om(3)],cotton:["Cotton paper",pn,["#FFFEFB","#E4DCD0"],.8,om(9,.6)],parchment:["Old paper",pn,["#F8EDD5","#E6CC9C","#B08A54"],1.1,jp],chalk:["Chalkboard",pn,["#232826","#7F8784"],1.1,Qp],wash:["Blue watercolor",pn,["#FFFFFF","#BFDCE6","#6FA3BC"],1.1,Sa(4)],washp:["Blush watercolor",pn,["#FFFCFA","#F6D2CB","#D98E93"],1.1,Sa(18)],washg:["Sage watercolor",pn,["#FCFDF9","#C6D5C2","#82A088"],1.1,Sa(33)],washs:["Sunset watercolor",pn,["#FCE3B4","#F2A07B","#C0608A","#6E5A96"],1.1,Sa(61)],burlap:["Burlap",pn,["#E0C594","#B8945C","#6E5028"],.8,Xp],denim:["Denim",pn,["#3B5F8C","#22395A"],.8,Yp],leather:["Leather",pn,["#A0643C","#4A2613"],.9,Hp],tin:["Rusty tin",pn,["#B9BBBB","#A2572D"],1.1,Gp],glitter:["Gold glitter",pn,["#D9A33C","#FFF0B8"],.5,am],glitterp:["Pink glitter",pn,["#E58AA4","#FFE3EA"],.5,am],foil:["Gold foil",pn,["#6E4512","#C08A2C","#E9C062","#FFF6D2"],1.1,rf],rosefoil:["Rose gold foil",pn,["#7E4238","#C88573","#EDB9A9","#FFF3EE"],1.1,rf],glowing:["Soft lights",pn,["#EBC9B4","#FFFFFF","#F9E2B4","#F6D6CF"],.95,z1],wildmix:["Wildflowers",ar,["#FBF6EC","#C9707F","#7E6BA6","#E3A72F","#6F8F6B"],.8,Jt([["daisy",1],["fl-cone",3,1.05],["sprig",4],["tulip",2,.9]],{n:26,turn:.22,dots:1})],poppies:["Poppies",ar,["#F7F1E6","#C6402F","#5F7F5B"],.7,Jt([["fl-poppy",1],["sprig",2,.85]],{n:20,turn:.4,dots:1})],lavender:["Lavender",ar,["#F7F3F8","#8C79B5","#83A086"],.65,Jt([["fl-lavender",1,1.12],["fl-bleaf",2,.8]],{n:24,turn:.25})],tropic:["Tropical leaves",ar,["#EAF3EC","#2F7A5F","#7DB08C","#1F5546"],.8,Jt([["monstera",1,1.1],["palmleaf",2,1.15],["fern",3,1.05]],{n:18,turn:2.6})],cottonb:["Cotton stems",ar,["#D9D3C7","#FFFFFF","#7A6450"],.7,Jt([["fl-cotton",1,1.05],["leaf",2,.7]],{n:20,turn:.5,dots:1})],olives:["Olive branches",ar,["#FAF7EF","#7F8F62","#4A4038"],.7,Jt([["olive",1,1,2],["olive",1,1,2]],{n:18,turn:1.4})],oranges:["Oranges",ar,["#FBF5E8","#F08A24","#4F7F4E"],.7,H1],palms:["Palm trees",ls,["#FCEFE2","#3F8579","#EE9A6B"],.65,Jt([["palm",1,1.08],["sun",2,.75]],{n:20,turn:.12,dots:1})],shells:["Seashells",ls,["#E5F1F0","#E89A85","#D9B27A","#7FB2B5"],.6,Jt([["shell",1],["shell",2],["star",3,.7]],{n:24,turn:.6,dots:1})],anchors:["Anchors",ls,[hs,Be],.55,Jt([["anchor",1]],{n:22,turn:.3})],flips:["Flip flops",ls,["#FFF6DA","#EE6F6B","#3FA7A3","#F2B63C"],.65,Jt([["flip",1],["flip",2],["sun",3,.8]],{n:22,turn:.4,dots:1})],surf:["Waves",ls,["#EFF7F8","#4E9CB0","#A5CFD8"],.55,G1],flstate:["Florida",ls,["#FFF3E4","#F0883B","#3F8F86"],.65,Jt([["florida",1,1.06],["palm",2,.9]],{n:20,turn:.14,dots:1})],fishing:["Gone fishing",ls,["#E6ECE4","#4F6F5E","#B5613B"],.7,Jt([["bass",1,1.08],["hook",2,.75]],{n:22,turn:.3,dots:1})],bucks:["Antlers and pines",ls,["#F2EADC","#7A5236","#4E6B52"],.7,Jt([["buck",1,1.05],["pinetree",2]],{n:20,turn:.06})],camping:["Camping",ls,["#F4EBDB","#3F6B63","#D9703A","#D9A33C"],.7,Jt([["camper",1,1.05],["campfire",2,.85],["pinetree",1,.95],["star",3,.45]],{n:23,turn:.1,dots:1})],crosses:["Little crosses",Ta,["#FBF8F2","#8A6B52"],.55,X1],crossbloom:["Crosses and sprigs",Ta,["#F6EFEA","#A5605C","#8AA08A"],.65,Jt([["cross",1,.95],["sprig",2]],{n:22,turn:.16,dots:1})],doves:["Doves and olive leaves",Ta,["#B4CEDB",Be,"#5F7F5B"],.7,Jt([["dove",1,1.05],["sprig",2]],{n:20,turn:.2})],chapels:["Little churches",Ta,["#EFF1EA","#8A4F4C","#6E8A6E","#C9A25A"],.7,Jt([["fl-church",1,1.02],["pinetree",2,.9],["heart",3,.45]],{n:20,turn:.06,dots:1})],bethstar:["Star of Bethlehem",Ta,["#25365A","#F3D98E",Be],.65,Jt([["bethstar",1],["star",2,.35]],{n:24,turn:0,dots:1})],hollies:["Holly",Vi,["#FAF5EA","#3F6B4C","#B5313A"],.6,Jt([["holly",1,1,2]],{n:22,turn:.5})],baubles:["Ornaments",Vi,["#F7F0E6","#B5313A","#3F6B4C","#D9A33C"],.6,Jt([["ball",1],["ball",2],["bell",3,.9],["snowflake",1,.7]],{n:24,turn:.2,dots:1})],socks:["Stockings and candy canes",Vi,["#DDEBE6","#B5313A","#3F6B4C"],.65,Jt([["stocking",1],["candycane",2,.95]],{n:22,turn:.22,dots:1})],snowmen:["Snowmen",Vi,["#A9CADB",Be,"#4F86A3","#B5313A"],.65,Jt([["snowman",1,1.05,3],["snowflake",2,.75]],{n:21,turn:.12,dots:1})],treetruck:["Truck and trees",Vi,["#F6F0E4","#B5313A","#3F6B4C"],.7,Jt([["truck",1,1.08],["tree",2,.95]],{n:20,turn:.06,dots:1})],leavesf:["Fall leaves",Vi,["#F8EFDF","#C8632F","#E0A33B","#8A3B2F","#7A6A3A"],.65,Jt([["hmaple",1],["hmaple",2,.9],["hacorn",4,.75],["hmaple",3,.85]],{n:24,turn:1.2,dots:1})],bats:["Bats and moons",Vi,["#E8862E","#231F2A","#FBE3B0"],.6,Jt([["hbat",1,1.1],["moon",2,.7]],{n:24,turn:.35,dots:1})],kisses:["Lips and hearts",Vi,["#FCE6EA","#C4304B","#E88AA0"],.6,Jt([["lips",1],["heart",2,.75]],{n:24,turn:.4,dots:1})],flags:["Stars and banners",Vi,["#F7F4EC","#B5313A","#2E4464"],.65,Jt([["flag",1,.75],["star",2,.8],["flag",2,.75],["star",1,.8]],{n:24,turn:.2,dots:1})],carrots:["Bunnies and carrots",Vi,["#EDF3E6","#B89A7E","#EC8A3C"],.6,Jt([["bunny",1,1.02],["carrot",2,.85]],{n:22,turn:.25,dots:1})],nurse:["Nurse",lr,["#E6F1F2","#3F7F8A","#D9707F"],.6,Jt([["steth",1],["heart",2,.6],["plus",1,.62]],{n:23,turn:.3,dots:1})],baking:["Baking day",lr,["#FBEDE6","#B5615C","#7F9A84","#D9A33C"],.65,Jt([["whisk",1],["cupcake",2,.9],["pin",3],["spatula",1]],{n:23,turn:.6,dots:1})],cafe:["Coffee",lr,["#F3E7D8","#7A4E33","#C98F5C"],.6,Jt([["coffee",1],["heart",2,.5]],{n:24,turn:.2,dots:1})],reading:["Books and coffee",lr,["#EFEDE3","#3F5F6E","#A5533F","#C99A45"],.65,Jt([["book",1],["book",2],["coffee",3,.85]],{n:22,turn:.25,dots:1})],tunes:["Music",lr,["#FBF7F0",th,"#C9707F"],.55,Jt([["music",1],["heart",2,.5]],{n:26,turn:.3,dots:1})],tools:["Workshop",lr,["#E3E0D8","#4A5560","#B5532F"],.6,Jt([["htool",1],["hhammer",2]],{n:22,turn:.3})],snaps:["Cameras",lr,["#F9E7E2","#5B4A48","#D98E93"],.6,Jt([["camera",1],["heart",2,.5]],{n:23,turn:.25,dots:1})],quilt:["Quilt blocks",wa,["#F7F0E2","#8E3B38","#3F5F78","#C9973F"],.8,V1],tractors:["Tractors",wa,["#F4EEDD","#4F7A4A","#C8492F","#D9A33C"],.7,Jt([["tractor",1,1.05],["tractor",2,1.05],["daisy",3,.6]],{n:20,turn:.08})],piggies:["Pigs",wa,["#EDF0E4","#E3939B","#7F9A6E"],.65,Jt([["pig",1,1.05],["clover",2,.55]],{n:22,turn:.12,dots:1})],chicks:["Chicks and eggs",wa,["#EAF2F1","#F0BC45","#D9B79A"],.55,Jt([["chick",1],["egg",2,.75]],{n:25,turn:.2,dots:1})],wheat:["Wheat",wa,["#F9F1DE","#C9973F","#A8763A"],.65,Jt([["fl-wheat",1,1.12],["fl-wheat",2,1.12]],{n:22,turn:.7})],safari:["Safari animals",oo,["#F6EFDD","#D09245","#8C9AA0","#7C9368"],.75,Jt([["giraffe",1,1.05],["elephant",2],["lion",1],["palmleaf",3,.85]],{n:21,turn:.1,dots:1})],balloons:["Hot air balloons",oo,["#DCEBF1","#E08A7F","#E9B95F",Be],.7,Jt([["hotair",1,1.08],["hotair",2,1.08],["cloud",3,.8]],{n:21,turn:.08})],rockets:["Rockets",oo,["#26355A","#E8735F","#F3D98E","#8FC1D0"],.65,Jt([["hrocket",1],["star",2,.5],["moon",2,.75],["hrocket",3]],{n:24,turn:.5,dots:1})],elephants:["Elephants",oo,["#F3EEF0","#97A7B0","#E7A7B2"],.65,Jt([["elephant",1,1.05],["heart",2,.5]],{n:21,turn:.1,dots:1})],owls:["Owls",oo,["#EFE9DC","#7F6A55","#C98F5C","#8AA08A"],.6,Jt([["owl",1],["owl",2],["leaf",3,.6]],{n:23,turn:.12,dots:1})],lambs:["Little lambs",oo,["#BFD6C6",Be,"#F1C7C4","#6E5A48"],.65,Jt([["lamb",1,1.05,3],["daisy",2,.55]],{n:21,turn:.1,dots:1})]});var Ye=(e,t=0,n=0)=>({x:[e,t,n],y:[e,t,n]}),ao=(e,t=0,n=0)=>({x:[e,t,n],y:[0]}),cs=(e,t=0,n=0)=>({x:[0],y:[e,t,n]}),dn=1/6,pf={gingham:Ye(dn,0,1/12),ginghams:Ye(1/14,0,1/28),buffalo:Ye(1/3,0,dn),buffalow:Ye(1/3,0,dn),checker:Ye(.25,0,.125),plaid:Ye(.5,.09),fplaid:Ye(1/3,1/15),fall:Ye(.5,.075),baby:Ye(1/3,1/15),tartan:Ye(.5,.1),window:Ye(.2,.1),graph:Ye(.1,.0495),tatter:Ye(.25,.12375),wavycheck:Ye(.5),harlequin:{x:[dn,0],y:[.25,0]},argyle:{x:[.5,0,.25],y:[1/3,0]},hound:Ye(1/7),stripes:ao(.125,0,.0625),stripesh:cs(.125,0,.0625),pinstripe:ao(1/14,.0392),ticking:ao(.2,0,.106),grainsack:ao(1),awning:ao(.25,0,.125),candy:Ye(.2),diag:Ye(1/7),retro:cs(.5),serape:{x:[.1,0],y:[1,0]},chevron:Ye(dn),zigzag:{x:[1/12,0],y:[1/12,0]},herring:{x:[.25,0],y:[1/36,0]},wavy:{x:[1/3,1/12],y:[.1,0]},groovy:{x:[1,.25],y:[.5,0]},polka:Ye(dn,1/24,1/12),polkab:Ye(1/3,1/12,dn),pin:Ye(1/12,1/48,1/24),scale:Ye(dn),scallops:Ye(dn),honey:{x:[dn,0],y:[dn,1/12]},quatre:Ye(.25),tri:Ye(dn),basket:Ye(1/3,0,dn),brick:{x:[.2,0],y:[1/12,0]},arches:{x:[.25,0],y:[dn,0]},lattice:{x:[dn,1/60],y:[dn,0]},aztec:Ye(.25),wire:{x:[dn,0],y:[dn,.1083]},bandana:Ye(.5),vines:{x:[.25,0],y:[.5,0]},crosses:Ye(dn),surf:{x:[.2,0],y:[.25,0]},notebook:{x:[-1,0],y:[1/14,0]},quilt:Ye(1/3),oak:cs(1/3),walnut:cs(1/3),pine:cs(dn),barnwood:cs(1/7),rustic:cs(1/7),shiplap:cs(dn),bluewood:cs(1/7),tin:ao(1/9),eucalyptus:{x:[dn,0],y:[.25,0]}};for(let e of["cherries","lemons","oranges","baseball","softball","football"])pf[e]={x:[dn,0],y:[.125,0]},Fs[e][3]=1;for(let e of["brushdots","sprinkles","cheetah","ditsy","cow","zebra","tiger","camo","pinkcamo"])pf[e]=Ye(1);var W1=new Set(["bubble","confetti","terrazzo","leopard","dalmatian","giraffe","daisies","retrof","blossoms","sunf","roses","leaves","glowing"]);for(let e of W1){let t=Fs[e],n=t[4],i=1e3/t[3];pf[e]=Ye(1),t[4]=(s,r)=>{s.save(),s.scale(1e3/i,1e3/i),St=i;try{n(s,r)}finally{St=1e3,s.restore()}},t[3]=1}var Y1=["snake","thanks","wheat","poppies","flags","cottonb","lavender"],XT=Object.keys(Fs).filter(e=>!Y1.includes(e));var WT=["Flowers","Papers and textures","Wood grain",...new Set(Object.values(Fs).map(e=>e[1]))].filter((e,t,n)=>n.indexOf(e)===t);var YT="bow1 bow2 bow3 muzzle foxface mane lambface hull sails chickenwire honeycomb lights waves cowspots".split(" ");function fm(e){let[t,n,i,s]=e.slice(2).split("|"),r=t.startsWith("toss.")?t.slice(5):"",a=r&&(q1[r]||[Ea]),l=r?["Your own","",[Dn,...a],.55,Jt([[r,1,1,a[1]?2:0]],{n:22,turn:.3})]:Fs[t];if(!l)return null;let h=(n||"").split(",").filter(u=>/^#[0-9a-f]{6}$/i.test(u));return{id:t,P:l,n:l[0],C:l[2].map((u,d)=>h[d]||u),s:Math.max(.1,Math.min(6,+i||1)),t:+s||0}}var q1={lion:["#D09245"],strawberry:["#D2374A","#6B9A5E"],holly:["#3F6B4C","#B5313A"],snowman:["#9DBFD1","#B5313A"],bee:["#3B2E1C","#E9A92F"],soccer:["#26302B",Be],lamb:["#D9CDBB","#6E5A48"],olive:["#7F8F62","#4A4038"]},lo=new Map,Z1={now:!1};function dm(e,t=1e3){let n=t<=260?256:t<=560?512:t<=1200||Z1.now&&e.P[4].slow?1024:2048,i=`${n}|${e.id}|${e.C}`,s=lo.get(i);if(s)return lo.delete(i),lo.set(i,s),s;s=ih(n,n);let r=s.getContext("2d",{willReadFrequently:e.id==="bandana"});r.scale(n/St,n/St);try{e.P[4](r,e.C)}catch(l){console.warn("pattern",e.id,l),he(r,e.C[0])}lo.set(i,s);let a=0;for(let[l,h]of[...lo].reverse())a+=h.width**2,a>26e6&&lo.delete(l);return s}var Ke=2048,ur=656,Ve=ur;function Gn(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var fr=(e=Ke,t=Ve)=>{let n=document.createElement("canvas");return n.width=e,n.height=t,n};function Ia(e,t,n,i,s,r=.35,a=8,l=1,h=1){let u=s()*6.28,d=Array.from({length:a},(m,g)=>{let y=u+g/a*Math.PI*2,b=i*(1-r+s()*r*2);return[t+Math.cos(y)*b*l,n+Math.sin(y)*b*h]});e.beginPath();let p=(m,g)=>[(m[0]+g[0])/2,(m[1]+g[1])/2];e.moveTo(...p(d[a-1],d[0]));for(let m=0;m<a;m++)e.quadraticCurveTo(...d[m],...p(d[m],d[(m+1)%a]));e.closePath()}function Ra(e,t,n,i,s,r,a,l=1){e.fillStyle=i,e.fillRect(0,0,t,n);for(let d=0;d<9;d++){let p=e.createLinearGradient(0,a()*n,0,a()*n);p.addColorStop(0,"transparent"),p.addColorStop(.5,d%2?r:s),p.addColorStop(1,"transparent"),e.globalAlpha=.08,e.fillStyle=p,e.fillRect(0,0,t,n)}let h=t*(.2+a()*.6),u=n*(.2+a()*.6);for(let d=-20;d<n+20;d+=(3+a()*6)/l){e.globalAlpha=.05+a()*.22,e.strokeStyle=a()>.3?s:r,e.lineWidth=.6+a()*1.8,e.beginPath();let p=.002+a()*.001,m=a()*.5;for(let g=0;g<=t;g+=32){let y=(d-u)/90,b=Math.exp(-((g-h)**2)/9e4)*Math.exp(-y*y)*Math.sign(y||1)*26,v=d+Math.sin(g*p+d*.012+m)*9+b;g?e.lineTo(g,v):e.moveTo(g,v)}e.stroke()}e.globalAlpha=.22,e.fillStyle=s;for(let d=0;d<t*n/5200;d++)e.fillRect(a()*t,a()*n,7+a()*22,1);e.globalAlpha=1}function hr(e,t,n,i=.035){e.fillStyle=t,e.fillRect(0,0,Ke,Ve);for(let s=0;s<900;s++)e.globalAlpha=n()*i,e.fillStyle=n()>.5?"#fff":"#6b5a4a",e.fillRect(n()*Ke-100,n()*Ve,80+n()*420,1+n()*2);e.globalAlpha=1}function fs(e,t,n,i){for(let s of[-Ke,0,Ke])for(let r of[-Ve,0,Ve])e+s>-n&&e+s<Ke+n&&t+r>-n&&t+r<Ve+n&&i(e+s,t+r)}function fi(e,t=Ke,n=Ve){let i=e.canvas,s=i.width/t;for(let[r,a,l]of[[1,0,.16],[0,1,.22]]){let h=fr(i.width,i.height),u=h.getContext("2d"),d=fr(h.width,h.height),p=d.getContext("2d");for(let m of[-.5,.5])u.drawImage(i,m*r*h.width,m*a*h.height);for(let m of[0,1]){let g=m?1-l:l,y=p.createLinearGradient(m*r*d.width,m*a*d.height,g*r*d.width,g*a*d.height);y.addColorStop(0,"#000"),y.addColorStop(.1,"#000"),y.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=y,p.fillRect(0,0,d.width,d.height)}u.globalCompositeOperation="destination-in",u.drawImage(d,0,0),e.drawImage(h,0,0,h.width,h.height,0,0,t,n)}}var oh=(e,t)=>e-t*Math.round(e/t),gf=(e,t)=>Math.hypot(oh(e.x-t.x,Ke),oh(e.y-t.y,Ve));function co(e,t,n=0,i=0,s=[],r=8){e=Math.round(e*Ve/ur);let a=Array.from({length:e},()=>({x:t()*Ke,y:t()*Ve,k:1+(t()*2-1)*n,seed:t()*1e9|0})),l=[...a,...s],h=Math.sqrt(Ke*Ve/(e+s.reduce((u,d)=>u+d.k*d.k,0)))*1.26;for(let u=0;u<110;u++)for(let d of a){let p=0,m=0;for(let g of l){if(g===d)continue;let y=oh(d.x-g.x,Ke),b=oh(d.y-g.y,Ve),v=Math.hypot(y,b)||1,x=h*(d.k+g.k)/2;if(v<x){let T=(x-v)/v;p+=y*T,m+=b*T}}d.x=(d.x+p*.16+Ke)%Ke,d.y=(d.y+m*.16+Ve)%Ve}if(i){for(let u=0;u<4;u++)for(let d of a)for(let p of l)if(p!==d){let m=gf(d,p)-r,g=p.r||i*p.k;if(m<d.k*i+g)if(p.r)d.k=Math.max(0,(m-g)/i);else{let y=m/(d.k*i+g);d.k*=y,p.k*=y}}}return a.filter(u=>u.k>.25)}function pm(e,t,n,i,s,r){let a=[];for(let l of co(t,e,.3,n*1.34,[],4)){let h=n*l.k;a.push(l),fs(l.x,l.y,n*1.6,(u,d)=>{let p=Gn(l.seed),m=p()*6.28,g=2+(p()*2.4|0),y=h,b=.86+p()*.34;s&&s(u,d,y,Gn(l.seed+9));for(let v=0;v<g;v++){let x=m+v*6.28/g,T=6.28/g*(.52+p()*.3),A=[];for(let E=0;E<=9;E++){let I=x+T*E/9,C=y*(.96+p()*.08);A.push([u+Math.cos(I)*C*b,d+Math.sin(I)*C/Math.sqrt(b),y*(.3+.26*Math.sin(Math.PI*E/9)+p()*.05)])}i(A)}})}for(let l of co(t*.55,e,.4,12,a.map(h=>({...h,k:h.k*1.5,r:h.k*n*1.36})),5))fs(l.x,l.y,40,(h,u)=>r(h,u,12*l.k,Gn(l.seed)))}var rh=e=>t=>t.forEach((n,i)=>{if(!i)return;let s=t[i-1];e.lineWidth=(n[2]+s[2])/2,e.beginPath(),e.moveTo(s[0],s[1]),e.lineTo(n[0],n[1]),e.stroke()});function _f(e,t,n,i,s,r,a,l="rgba(60,85,66,.35)"){e.save(),e.translate(t,n),e.rotate(i);let h=e.createLinearGradient(0,-r,0,r);h.addColorStop(0,a[0]),h.addColorStop(.5,a[1]),h.addColorStop(.52,a[2]),h.addColorStop(1,a[1]),e.fillStyle=h,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(s*.2,-r*1.25,s*.85,-r*1.1,s,0),e.bezierCurveTo(s*.85,r*1.1,s*.2,r*1.25,0,0),e.fill(),e.strokeStyle=l,e.lineWidth=2,e.beginPath(),e.moveTo(0,0),e.lineTo(s*.93,0),e.stroke(),e.lineWidth=1;for(let u=1;u<5;u++)for(let d of[-1,1])e.beginPath(),e.moveTo(s*u*.18,0),e.lineTo(s*(u*.18+.16),d*r*.62),e.stroke();e.restore()}function J1(e,t,n,i,s,r,a=1){let l=[["#A9C0AE","#8FAC97","#7C9A86"],["#C2D2C4","#A8BEAE","#93AC9B"],["#8CA795","#738F7E","#64806F"]],h=t,u=n,d=i;e.lineCap="round";let p=[];for(let m=0;m<s;m++){let g=h+Math.cos(d)*46*a,y=u+Math.sin(d)*46*a;e.strokeStyle="#7E8B6E",e.lineWidth=(5-3*m/s)*a,e.beginPath(),e.moveTo(h,u),e.lineTo(g,y),e.stroke();for(let b of[-1,1])p.push([g,y,d+b*(.85+r()*.35),(76-m*3)*a*(.85+r()*.3),(30-m)*a,l[r()*3|0]]);h=g,u=y,d+=(r()-.5)*.1}p.push([h,u,d,66*a,25*a,l[1]]),p.forEach(m=>_f(e,...m))}function mm(e,t,n,i,s,r,a,l,h="rgba(120,60,60,.25)"){let u=l()*6;for(let d=0;d<2;d++)for(let p=0;p<s;p++){e.save(),e.translate(t,n),e.rotate(u+(p+d*.5)*6.283/s);let m=i*(d?.78:1),g=e.createLinearGradient(0,0,m,0);g.addColorStop(0,r[1]),g.addColorStop(1,r[0]),e.fillStyle=g,e.strokeStyle=h,e.lineWidth=1.6,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(m*.3,-m*.42,m*1.05,-m*.34,m,0),e.bezierCurveTo(m*1.05,m*.34,m*.3,m*.42,0,0),e.fill(),e.stroke(),e.restore()}e.fillStyle=a,e.beginPath(),e.arc(t,n,i*.23,0,7),e.fill(),e.fillStyle="rgba(80,45,10,.45)";for(let d=0;d<16;d++){let p=l()*7,m=l()*i*.19;e.beginPath(),e.arc(t+Math.cos(p)*m,n+Math.sin(p)*m,i*.022+.6,0,7),e.fill()}}function $1(e,t,n,i,s){for(let a=0;a<3;a++)for(let h=0;h<17;h++){e.save(),e.translate(t,n),e.rotate((h+a*.37)*6.283/17+(s()-.5)*.1);let u=i*(1-a*.13)*(.92+s()*.13),d=i*.15,p=e.createLinearGradient(i*.25,0,u,0);p.addColorStop(0,["#C77C10","#DB9214","#E5A11B"][a]),p.addColorStop(1,["#F0B326","#F9C534","#FFD24A"][a]),e.fillStyle=p,e.strokeStyle="#6B3D0B",e.lineWidth=2,e.beginPath(),e.moveTo(i*.2,0),e.quadraticCurveTo(u*.6,-d*1.5,u,0),e.quadraticCurveTo(u*.6,d*1.5,i*.2,0),e.fill(),e.stroke(),e.lineWidth=1,e.beginPath(),e.moveTo(i*.3,0),e.lineTo(u*.82,0),e.stroke(),e.restore()}let r=e.createRadialGradient(t,n,0,t,n,i*.36);r.addColorStop(0,"#2C1A10"),r.addColorStop(.6,"#4B2C16"),r.addColorStop(1,"#6E431D"),e.fillStyle=r,e.beginPath(),e.arc(t,n,i*.35,0,7),e.fill();for(let a=0;a<170;a++){let l=a*2.39996,h=Math.sqrt(a/170)*i*.33;e.fillStyle=a%3?"#8A5A28":"#2A180E",e.beginPath(),e.arc(t+Math.cos(l)*h,n+Math.sin(l)*h,i*.013,0,7),e.fill()}}function gm(e,t,n,i,s,r=.45,a=14){let l=(S,w)=>{let O=Array.from({length:S*w},()=>{let U=t()*6.283;return[Math.cos(U),Math.sin(U)]}),F=U=>U*U*U*(U*(U*6-15)+10);return(U,H)=>{let z=U/Ke*S,W=H/Ve*w,Y=Math.floor(z),$=Math.floor(W),J=z-Y,ut=W-$,nt=(Lt,tt)=>{let[Z,_t]=O[(($+tt)%w+w)%w*S+((Y+Lt)%S+S)%S];return Z*(J-Lt)+_t*(ut-tt)},ot=F(J),vt=F(ut);return(nt(0,0)*(1-ot)+nt(1,0)*ot)*(1-vt)+(nt(0,1)*(1-ot)+nt(1,1)*ot)*vt}},h=l(n,i),u=l(n*2,i*2),d=l(n*4,i*4),p=l(n,i),m=l(n,i),g=(S,w)=>{let O=S+p(S,w)*Ke/n*.7,F=w+m(S,w)*Ve/i*.7;return h(O,F)+u(O,F)*r+d(O,F)*r*.28},y=5,b=Math.ceil(Ke/a)+y*2,v=Math.ceil(Ve/a)+y*2,x=new Float32Array(b*v);for(let S=0;S<v;S++)for(let w=0;w<b;w++)x[S*b+w]=g((w-y)*a,(S-y)*a);let T=[...x].sort((S,w)=>w-S)[Math.floor(x.length*s)];for(let S=0;S<v;S++)for(let w=0;w<b;w++)(!w||!S||w===b-1||S===v-1)&&(x[S*b+w]=T-.01);let A=new Map,E={},I=(S,w)=>x[w*b+S]-T,C=(S,w,O)=>{let F=`${S},${w},${O}`;if(!E[F]){let U=I(S,w),H=O?I(S,w+1):I(S+1,w),z=U/(U-H);E[F]=[((O?S:S+z)-y)*a,((O?w+z:w)-y)*a]}return F};for(let S=0;S<v-1;S++)for(let w=0;w<b-1;w++){let O=I(w,S)>0,F=I(w+1,S)>0,U=I(w+1,S+1)>0,H=I(w,S+1)>0,z=()=>C(w,S,0),W=()=>C(w+1,S,1),Y=()=>C(w,S+1,0),$=()=>C(w,S,1),J=(ut,nt)=>A.set(ut,nt);switch(O+F*2+U*4+H*8){case 1:J(z(),$());break;case 2:J(W(),z());break;case 3:J(W(),$());break;case 4:J(Y(),W());break;case 5:J(z(),$()),J(Y(),W());break;case 6:J(Y(),z());break;case 7:J(Y(),$());break;case 8:J($(),Y());break;case 9:J(z(),Y());break;case 10:J(W(),z()),J($(),Y());break;case 11:J(W(),Y());break;case 12:J($(),W());break;case 13:J(z(),W());break;case 14:J($(),z())}}for(e.beginPath();A.size;){let S=[],w=A.keys().next().value;for(;A.has(w);){S.push(E[w]);let U=A.get(w);A.delete(w),w=U}if(S.length<9)continue;let O=S.map((U,H)=>{let z=S.at(H-1),W=S[(H+1)%S.length];return[(z[0]+U[0]*2+W[0])/4,(z[1]+U[1]*2+W[1])/4]}),F=(U,H)=>[(U[0]+H[0])/2,(U[1]+H[1])/2];e.moveTo(...F(O.at(-1),O[0])),O.forEach((U,H)=>e.quadraticCurveTo(...U,...F(U,O[(H+1)%O.length]))),e.closePath()}e.fill("evenodd")}var _m=()=>Ve/ur,ym=[["#A9BFAB","#8FAA93","#7D9A83"],["#BFCDB5","#A5B89B","#93A88A"]],mf={leopard(e,t,n){hr(e,"#F6EEE2",n),fi(e),t.strokeStyle="#5a5a5a",t.lineCap=e.lineCap="round",pm(n,92,40,i=>{e.strokeStyle="#4C3020",rh(e)(i),rh(t)(i)},(i,s,r,a)=>{e.fillStyle="#D3AE86",Ia(e,i,s,r*.8,a,.16,8),e.fill()},(i,s,r,a)=>{e.fillStyle="#4C3020",t.fillStyle="#5a5a5a";let l=a();for(let h of[e,t])Ia(h,i,s,r,Gn(l*1e9|0),.22,7,1.15,.9),h.fill()})},cow(e,t,n){hr(e,"#FCFAF6",n,.03),fi(e),e.fillStyle="#1D1A19",gm(e,n,12,4*_m(),.4,.32)},eucalyptus(e,t,n){hr(e,"#FBFAF6",n,.03),fi(e);let i=[],s=5,r=.94,a=46*r;for(let l=0;l<1500;l++){let h={x:n()*Ke,y:n()*Ve,seed:n()*1e9|0},u=-Math.PI/2+(n()-.5)*1.3,d=Array.from({length:7},(p,m)=>({x:h.x+Math.cos(u)*a*(m-2.6),y:h.y+Math.sin(u)*a*(m-2.6)}));i.some(p=>p.some(m=>d.some(g=>gf(m,g)<114)))||(i.push(d),fs(h.x,h.y,260,(p,m)=>J1(e,p-Math.cos(u)*a*2.8,m-Math.sin(u)*a*2.8,u,s,Gn(h.seed),r)))}for(let l=0;l<2500;l++){let h={x:n()*Ke,y:n()*Ve},u=n()*6.28,d=[0,30,60].map(m=>({x:h.x+Math.cos(u)*m,y:h.y+Math.sin(u)*m}));if(i.some(m=>m.some(g=>d.some(y=>gf(g,y)<(m.length>3?88:64)))))continue;i.push(d);let p=ym[l%2];fs(h.x,h.y,90,(m,g)=>_f(e,m,g,u,62,22,p))}},wildflower(e,t,n){hr(e,"#F8DED8",n,.03),fi(e);let i=[[["#FFFFFF","#F3E4DE"],"#E3B04B"],[["#E58E9B","#C96477"],"#F1C75B"],[["#C3A7D3","#9A7BB3"],"#F1C75B"],[["#F6C25B","#E29B2E"],"#7A4A20"],[["#8FB9C4","#6596A5"],"#F4E3B0"]],s=co(44,n,.24,64,[],10).map((r,a)=>({...r,i:a}));for(let r of s)fs(r.x,r.y,130,(a,l)=>{let h=Gn(r.seed)()*6.28;for(let u of[0,2.1,4.2])_f(e,a+Math.cos(h+u)*40,l+Math.sin(h+u)*40,h+u,58,17,ym[r.i%2])});for(let r of s){let[a,l]=i[r.i%5];fs(r.x,r.y,80,(h,u)=>mm(e,h,u,62*r.k,6+r.i%3,a,l,Gn(r.seed)))}for(let r of co(34,n,.2,21,s.map(a=>({...a,k:a.k*1.7,r:a.k*64}))))fs(r.x,r.y,40,(a,l)=>mm(e,a,l,20*r.k,5,["#fff","#F7D9D3"],"#E3B04B",Gn(r.seed)))},sunflower(e,t,n){Ra(e,Ke,Ve,"#E3C79A","#A67C48","#F6E6C8",n),fi(e),e.globalAlpha=.93,e.fillStyle="#4A3230";let i=co(12,n,.16,130,[],14);for(let s of co(34,n,.3,56,i.map(r=>({...r,k:r.k*1.75,r:r.k*130})),10))fs(s.x,s.y,120,(r,a)=>{Ia(e,r,a,44*s.k,Gn(s.seed),.26,9,1.1,.9),e.fill()});e.globalAlpha=1;for(let s of i)fs(s.x,s.y,160,(r,a)=>$1(e,r,a,126*s.k,Gn(s.seed)))},camo(e,t,n){Ra(e,Ke,Ve,"#B98A4C","#7A5427","#DDB67C",n),fi(e);for(let[i,s,r,a]of[["#8E6632",.42,7,4],["#5A3C1C",.3,7,4],["#D3A96C",.22,8,5]])e.globalAlpha=.9,e.fillStyle=i,gm(e,n,r,a*_m(),s,.6);e.globalAlpha=1},engraved(e,t,n){Ra(e,Ke,Ve,"#C28D4B","#7C4F20","#E3B777",n),fi(e),t.strokeStyle="#222",t.lineCap=e.lineCap="round",pm(n,92,38,i=>{e.strokeStyle="rgba(74,43,17,.92)",rh(e)(i),rh(t)(i)},null,(i,s,r,a)=>{e.fillStyle="rgba(74,43,17,.92)",t.fillStyle="#222";let l=a();for(let h of[e,t])Ia(h,i,s,r,Gn(l*1e9|0),.22,7,1.15,.9),h.fill()})},gingham(e,t,n){e.fillStyle="#FCFAF6",e.fillRect(0,0,Ke,Ve);let i=82,s=Ke/24;e.fillStyle="rgba(126,155,136,.5)";for(let r=0;r<24;r+=2)e.fillRect(r*s,0,s,Ve);for(let r=0;r<Ve;r+=i*2)e.fillRect(0,r,Ke,i);e.globalAlpha=.09,e.strokeStyle="#4d6455",e.lineWidth=1;for(let r=-Ve;r<Ke;r+=7)e.beginPath(),e.moveTo(r,0),e.lineTo(r+Ve,Ve),e.stroke();e.globalAlpha=1},white(e,t,n){hr(e,"#FCF9F5",n,.05),fi(e)},blush(e,t,n){hr(e,"#F2C3BB",n,.05),fi(e)},sage(e,t,n){hr(e,"#ACBEB2",n,.05),fi(e)},wood(e,t,n){Ra(e,Ke,Ve,"#DDB47A","#A8783F","#F3D9AE",n),fi(e)}};function dr(e,t){Ve=t?ur*2:ur;let n=fr(Ke,Ve),i=fr(t?2:Ke/2,t?2:Ve/2),s=n.getContext("2d"),r=i.getContext("2d");if(r.fillStyle="#fff",r.fillRect(0,0,Ke,Ve),r.scale(.5,.5),!mf[e]&&Fs[e]){let l=Ke/3,h=dm(fm(`p:${e}|||`),l),u=Math.max(1,Math.round(Ve/l));Ve=ur;for(let d=0;d<3;d++)for(let p=0;p<u;p++)s.drawImage(h,d*l,p*n.height/u,l,n.height/u);return{color:n,height:i,cut:!1}}try{(mf[e]||mf.white)(s,r,Gn(e.length*97+e.charCodeAt(0)*7))}finally{Ve=ur}return{color:n,height:i,cut:e==="leopard"||e==="engraved"}}function Ns(e){let t={light:["#E0B77D","#A8783F","#F5DDB4"],walnut:["#6A452B","#3B2314","#8D6240"]}[e],n=fr(1024,512);return Ra(n.getContext("2d"),1024,512,...t,Gn(e.length*31),1.1),fi(n.getContext("2d"),1024,512),n}function vm(){let e=fr(1024,512),t=e.getContext("2d"),n=Gn(5);t.fillStyle="#B4681F",t.fillRect(0,0,1024,512);for(let i=0;i<90;i++)t.globalAlpha=.28+n()*.3,t.fillStyle=["#3A1B0A","#5B2B0E","#D98A33"][i%3],Ia(t,n()*1024,n()*512,26+n()*60,n,.45,8,1.3,.8),t.fill();return e}function La(){let e=fr(512,512),t=e.getContext("2d"),n=Gn(23);t.fillStyle="#FAFAFA",t.fillRect(0,0,512,512);for(let i=0;i<1500;i++){t.globalAlpha=.05+n()*.1,t.strokeStyle=i%2?"#fff":"#C9C4C0",t.lineWidth=.6+n()*1.6;let s=n()*512,r=n()*512,a=40+n()*120;t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+a/2,r+n()*8-4,s+a,r+n()*6-3),t.stroke()}return e}var ah=class extends Ss{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new jn;t.deleteAttribute("uv");let n=new je({side:An}),i=new je,s=new ia(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new We(t,n);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Js(t,i,6),l=new Hn;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let h=new We(t,ho(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let u=new We(t,ho(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let d=new We(t,ho(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let p=new We(t,ho(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let m=new We(t,ho(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new We(t,ho(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){super.dispose();let t=new Set;this.traverse(n=>{n.isMesh&&(t.add(n.geometry),t.add(n.material))});for(let n of t)n.dispose()}};function ho(e){return new jo({color:0,emissive:16777215,emissiveIntensity:e})}var uo=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,K1=1.55,j1=1.2,Q1=105e4,tM=16;function fo(e,{bg:t="#F3EDE6",fov:n=24,floor:i=0,reach:s=8,shade:r=.3,key:a=[-5,9,6],tick:l,place:h}){let u=new Hc({antialias:!1,alpha:!0,stencil:!1,depth:!1,powerPreference:"high-performance"});u.setClearColor(0,0),u.shadowMap.enabled=!0,u.shadowMap.type=js,u.shadowMap.autoUpdate=!1,u.toneMapping=oa;let d=u.domElement;d.setAttribute("aria-hidden","true"),e.replaceChildren(d);let p=new Ss,m=new Rn(n,1,.5,120),g=new no(u);p.environment=g.fromScene(new ah,.04,.1,100,{size:128}).texture,p.environmentIntensity=.46;let y=new Jr("#FFF7EE",K1),b=new Jr("#FFFFFF",j1),v=new q(...a).setLength(20);y.castShadow=!0,y.shadow.mapSize.set(1536,1536),y.shadow.normalBias=.014,y.shadow.bias=-3e-4,y.shadow.radius=5,Object.assign(y.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:42}),b.position.set(1,12,5),p.add(y,b);let x=new We(new Li(120,120),new Ko({color:"#5A3B2E",opacity:r}));x.rotation.x=-Math.PI/2,x.position.y=i-.004,x.receiveShadow=!0,p.add(x);let T=new Ks(-1,1,1,-1,0,1),A=new We(new Li(2,2)),E=new Ss;E.add(A),A.frustumCulled=!1;let I="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",C={depthTest:!1,depthWrite:!1,vertexShader:I},S=new ii({...C,uniforms:{t:{value:null}},fragmentShader:"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=min(texture2D(t,vUv),vec4(4.));}",blending:Kl,blendSrc:tr,blendDst:tr,blendSrcAlpha:tr,blendDstAlpha:tr,toneMapped:!1}),w=new ii({...C,uniforms:{t:{value:null},s:{value:1}},fragmentShader:`uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){vec4 p=texture2D(t,vUv)*s;gl_FragColor=vec4(p.a>.0001?p.rgb/p.a:vec3(0.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*p.a,p.a);}`,blending:ns,transparent:!0}),O={type:ri},F=new wn(1,1,{...O,samples:4}),U=new wn(1,1,O),H=new wn(1,1,{...O,depthBuffer:!1}),z=new Set,W=new Nt,Y=0,$=!0,J=!1,ut=!0,nt=!0,ot=yt=>{u.getDrawingBufferSize(W),(yt.width!==W.x||yt.height!==W.y)&&yt.setSize(W.x,W.y)},vt=(yt,at)=>{A.material=w,w.uniforms.t.value=yt,w.uniforms.s.value=at,u.setRenderTarget(null),u.render(E,T)},Lt=(yt,at)=>{let pt=1,oe=0;for(;yt>0;)pt/=at,oe+=pt*(yt%at),yt=Math.floor(yt/at);return oe},tt=()=>{z.forEach(yt=>{yt.castShadow=!1}),u.shadowMap.needsUpdate=!0};function Z(){J&&(Y&&(Y=0,$=!0),$&&(y.position.copy(v),tt(),$=!1),ot(F),u.setRenderTarget(F),u.render(p,m),vt(F.texture,1))}function _t(){ot(U),ot(H);let yt=W.x,at=W.y,pt=Y+1,oe=Lt(pt,2),$t=Lt(pt,3);y.position.copy(v),y.position.x+=(oe-.5)*5,y.position.y+=($t-.5)*3.6,y.position.z+=(Lt(pt,5)-.5)*5,tt(),m.setViewOffset(yt,at,oe-.5,$t-.5,yt,at),u.setRenderTarget(U),u.render(p,m),m.clearViewOffset(),A.material=S,S.uniforms.t.value=U.texture,u.setRenderTarget(H),Y||u.clear(),u.autoClear=!1,u.render(E,T),u.autoClear=!0,u.setRenderTarget(null),Y++,$=!0}let It=0,zt=0,Ct=0,Yt=0,ae=0,qt=()=>{!It&&ut&&nt&&(It=requestAnimationFrame(Kt))};function Kt(yt){if(It=0,!ut)return;Vt(yt-zt);let at=Math.min(.045,(yt-zt)/1e3||.016);zt=yt;let pt=l?.(at);pt?(pt!==1&&($=!0),Z(),qt(),clearTimeout(Ct),Ct=0):(Z(),clearTimeout(Ct),Ct=setTimeout(re,220))}function re(){if(!(!ut||!nt||It||Yt>1||!J)){if(Y||($=!0),_t(),Y>=tM){vt(H.texture,1/Y);return}Ct=setTimeout(()=>requestAnimationFrame(re),24)}}let dt=new Uint8Array(4),ct=u.getContext(),At=()=>{ct.readPixels(0,0,1,1,ct.RGBA,ct.UNSIGNED_BYTE,dt);let yt=performance.now();return Z(),ct.readPixels(0,0,1,1,ct.RGBA,ct.UNSIGNED_BYTE,dt),performance.now()-yt};function Vt(yt){if(!(yt>600||document.hidden)){if(yt<34){ae=Math.max(0,ae-.5);return}if(!(++ae<6||Yt>2)){if(At()<18){ae=-60;return}ae=0,Yt++,Yt===2&&(y.shadow.mapSize.set(768,768),y.shadow.map?.dispose(),y.shadow.map=null,$=!0),Gt()}}}let xt=()=>{clearTimeout(Ct),It||(zt=performance.now(),qt())},ne=(yt,at)=>{m.aspect=yt/at,m.updateProjectionMatrix(),h?.(m)};function Gt(){let yt=e.clientWidth,at=e.clientHeight;!yt||!at||(u.setPixelRatio(Math.min(devicePixelRatio||1,1.5,Math.sqrt(Q1/(yt*at)))*[1,.8,.62,.5][Yt]),u.setSize(yt,at),ne(yt,at),$=!0,Z(),xt())}let fe=0,Me=0,ce=new ResizeObserver(()=>{(e.clientWidth!==fe||e.clientHeight!==Me)&&(fe=e.clientWidth,Me=e.clientHeight,Gt())});ce.observe(e);let B=new IntersectionObserver(([yt])=>{nt=yt.isIntersecting,nt?xt():(cancelAnimationFrame(It),It=0,clearTimeout(Ct))});return B.observe(e),{scene:p,cam:m,renderer:u,cv:d,soft:z,wake:xt,size:Gt,begin:()=>{u.setRenderTarget(F);let yt=u.compileAsync(p,m);return u.setRenderTarget(null),yt.catch(()=>{}).then(()=>{ut&&(J=!0,Gt())})},touch:()=>{$=!0,xt()},quick:Z,get slow(){return Yt},photo(yt,at,pt=20){let oe=u.getPixelRatio();u.setPixelRatio(1),u.setSize(yt,at,!1),ne(yt,at),Y=0;for(let N=0;N<pt;N++)_t();vt(H.texture,1/Y);let $t=document.createElement("canvas");$t.width=yt,$t.height=at;let jt=$t.getContext("2d");return jt.fillStyle=t,jt.fillRect(0,0,yt,at),jt.drawImage(d,0,0),u.setPixelRatio(oe),$t},dispose(){ut=!1,cancelAnimationFrame(It),clearTimeout(Ct),ce.disconnect(),B.disconnect(),p.traverse(yt=>{yt.geometry?.dispose(),yt.material&&[].concat(yt.material).forEach(at=>at.dispose())}),[F,U,H].forEach(yt=>yt.dispose()),g.dispose(),u.dispose(),u.forceContextLoss()}}}var Hi=(e,t,n,i=170,s=16)=>(e.v+=((t-e.x)*i-e.v*s)*n,e.x+=e.v*n,Math.abs(t-e.x)+Math.abs(e.v)*.05>.0015);var Gi=17,mr=6.2,Fa=9.7,uh=3.1,Zn=new q,pr=new q;function yf(e){let t=e.y/mr,n=(mr+e.z)*Math.sin(t),i=(mr+e.z)*Math.cos(t)-mr,s=e.x/Gi;return e.set((Gi+i)*Math.sin(s),n,(Gi+i)*Math.cos(s)-Gi)}function lh(e){let t=e.attributes.position,n=e.attributes.normal;for(let i=0;i<t.count;i++){Zn.fromBufferAttribute(t,i),pr.fromBufferAttribute(n,i);let s=Zn.y/mr,r=Zn.x/Gi,a=pr.y*Math.cos(s)+pr.z*Math.sin(s),l=-pr.y*Math.sin(s)+pr.z*Math.cos(s);n.setXYZ(i,pr.x*Math.cos(r)+l*Math.sin(r),a,-pr.x*Math.sin(r)+l*Math.cos(r)),yf(Zn),t.setXYZ(i,Zn.x,Zn.y,Zn.z)}return e.computeBoundingSphere(),e}var eM=new Zc(.6,18);function Da(e,t,n=.03,i=0,s=2,r=10){let a=new ni(e,{depth:t,bevelEnabled:n>0,bevelThickness:n,bevelSize:n,bevelOffset:-n,bevelSegments:s,curveSegments:r});return[0,1].map(l=>{let h={position:[],normal:[],uv:[]};a.groups.filter(d=>d.materialIndex===l).forEach(d=>{for(let p in h){let m=a.attributes[p];for(let g=d.start*m.itemSize,y=(d.start+d.count)*m.itemSize;g<y;g++)h[p].push(m.array[g])}});let u=new fn;for(let d in h)u.setAttribute(d,new Pe(h[d],d==="uv"?2:3));return u=eM.modify(u),u.translate(0,0,i),a.dispose(),u})}function ch(e,t,n){let i=e.attributes.position,s=[];for(let r=0;r<i.count;r++)s.push(i.getX(r)/t+.5,i.getY(r)/n+.5);return e.setAttribute("uv",new Pe(s,2)),e}function hh(e,t,n){let i=new ei,s=-e/2,r=-t/2;return i.moveTo(s+n,r),i.lineTo(s+e-n,r),i.absarc(s+e-n,r+n,n,-Math.PI/2,0),i.lineTo(s+e,r+t-n),i.absarc(s+e-n,r+t-n,n,0,Math.PI/2),i.lineTo(s+n,r+t),i.absarc(s+n,r+t-n,n,Math.PI/2,Math.PI),i.lineTo(s,r+n),i.absarc(s+n,r+n,n,Math.PI,Math.PI*1.5),i}var ge=1e3;function gr(e,t){let n=[],i=0,s="";for(let r of t){let a=e[r];if(!a)continue;s&&e.kern&&(i+=e.kern(s,r)),s=r;let l=null,h=0,u=0,d=a.p.split(" ");for(let p=0;p<d.length;){let m=d[p++],g=()=>+d[p++];if(m==="M")l&&n.push(l),h=g(),u=g(),l=[[i+h,u]];else if(m==="L")h=g(),u=g(),l.push([i+h,u]);else if(m==="Q"||m==="C"){let y=g(),b=g(),v=g(),x=g(),T=m==="C",A=T?g():0,E=T?g():0;for(let I=1;I<=7;I++){let C=I/7,S=1-C;l.push(T?[i+S**3*h+3*S*S*C*y+3*S*C*C*v+C**3*A,S**3*u+3*S*S*C*b+3*S*C*C*x+C**3*E]:[i+S*S*h+2*S*C*y+C*C*v,S*S*u+2*S*C*b+C*C*x])}[h,u]=T?[A,E]:[v,x]}else p++}l&&n.push(l),i+=a.a}return n}function _r(e){let t=new be.default.Clipper,n=new be.default.Paths;return t.AddPaths(e,be.default.PolyType.ptSubject,!0),t.Execute(be.default.ClipType.ctUnion,n,be.default.PolyFillType.pftNonZero,be.default.PolyFillType.pftNonZero),be.default.Clipper.CleanPolygons(n,2)}function nM(e,t,n,i=100){let s=new be.default.Clipper,r=new be.default.PolyTree,a=[],l=p=>p.map(m=>m.map(([g,y])=>({X:Math.round(g*i),Y:Math.round(y*i)}))),h=p=>be.default.Clipper.CleanPolygon(p,1.2).map(m=>[m.X/i,m.Y/i]),u=be.default.PolyFillType.pftEvenOdd;e.length&&s.AddPaths(l(e),be.default.PolyType.ptSubject,!0),t.length&&s.AddPaths(l(t),be.default.PolyType.ptClip,!0),s.Execute({unite:be.default.ClipType.ctUnion,sub:be.default.ClipType.ctDifference,int:be.default.ClipType.ctIntersection,xor:be.default.ClipType.ctXor}[n],r,u,u);let d=p=>p.Childs().forEach(m=>{let g=h(m.Contour());g.length>2&&a.push({o:g,h:m.Childs().map(y=>h(y.Contour())).filter(y=>y.length>2)}),m.Childs().forEach(d)});return d(r),a}function xm(e,t="nonzero",n=100){let i=new be.default.Clipper,s=new be.default.PolyTree,r=[],a=t==="evenodd"?be.default.PolyFillType.pftEvenOdd:be.default.PolyFillType.pftNonZero,l=u=>be.default.Clipper.CleanPolygon(u,1.2).map(d=>[d.X/n,d.Y/n]);i.AddPaths(e.map(u=>u.map(([d,p])=>({X:Math.round(d*n),Y:Math.round(p*n)}))),be.default.PolyType.ptSubject,!0),i.Execute(be.default.ClipType.ctUnion,s,a,a);let h=u=>u.Childs().forEach(d=>{let p=l(d.Contour());p.length>2&&r.push({o:p,h:d.Childs().map(m=>l(m.Contour())).filter(m=>m.length>2)}),d.Childs().forEach(h)});return h(s),r}var Mm=(e,t,n,i)=>{let s=new be.default.ClipperOffset(2,6),r=new be.default.Paths,l=(h=>h.map(u=>u.map(([d,p])=>({X:Math.round(d*i),Y:Math.round(p*i)}))))(e);return n===be.default.EndType.etClosedPolygon&&(l=be.default.Clipper.SimplifyPolygons(l,be.default.PolyFillType.pftEvenOdd)),s.AddPaths(l,be.default.JoinType.jtRound,n),s.Execute(r,t*i),xm(r.map(h=>h.map(u=>[u.X/i,u.Y/i])),"nonzero",i)},iM=(e,t,n=100)=>Mm(e,t,be.default.EndType.etClosedPolygon,n),sM=(e,t,n=100)=>Mm(e,t/2,be.default.EndType.etOpenRound,n);function rM(e,t,n=100){let i=new be.default.Clipper,s=new be.default.PolyTree,r=a=>a.map(l=>l.map(([h,u])=>({X:Math.round(h*n),Y:Math.round(u*n)})));return i.AddPaths(r(e),be.default.PolyType.ptSubject,!1),i.AddPaths(r(t),be.default.PolyType.ptClip,!0),i.Execute(be.default.ClipType.ctIntersection,s,be.default.PolyFillType.pftEvenOdd,be.default.PolyFillType.pftEvenOdd),be.default.Clipper.OpenPathsFromPolyTree(s).map(a=>a.map(l=>[l.X/n,l.Y/n]))}function di(e,t){let n=new be.default.ClipperOffset(2,4),i=new be.default.Paths;return n.AddPaths(e,be.default.JoinType.jtRound,be.default.EndType.etClosedPolygon),n.Execute(i,t*ge),i}function Na(e,t){let n=new be.default.Clipper,i=new be.default.PolyTree,s=[];n.AddPaths(e,be.default.PolyType.ptSubject,!0),n.Execute(be.default.ClipType.ctUnion,i,be.default.PolyFillType.pftNonZero,be.default.PolyFillType.pftNonZero);let r=l=>l.map(h=>new Nt(h.X/ge,h.Y/ge)),a=l=>l.Childs().forEach(h=>{if(h.Contour().length<3)return;let u=new ei(r(h.Contour()));h.Childs().forEach(d=>{d.Contour().length>2&&(!t||Math.abs(be.default.Clipper.Area(d.Contour()))/ge/ge>t)&&u.holes.push(new es(r(d.Contour()))),a(d)}),s.push(u)});return a(i),s}function Sm(e,t){let n=t.extra!=="none",i=n?6.5:8.9,s=(n?1.08:0)+(t.x||0),r=gr(e,t.name.trim()),a=r.flatMap(A=>A.map(E=>E[0])),l=r.flatMap(A=>A.map(E=>E[1]));if(!a.length)return null;let h=Math.min(...a),u=Math.max(...a),d=Math.min(...l),p=Math.max(...l),m=(h+u)/2,g=(d+p)/2,y=Math.min(Math.min((i-.3)/(u-h),2.32/(p-d),.0031)*(t.size||1),(i+.3)/(u-h),2.8/(p-d)),b=(u-h)*y/2,v=(p-d)*y/2,x=Math.max(-4.72+b,Math.min(4.72-b,s)),T=Math.max(-1.46+v,Math.min(1.46-v,t.y||0));return _r(r.map(A=>A.map(E=>({X:Math.round(((E[0]-m)*y+x)*ge),Y:Math.round(((E[1]-g)*y+T)*ge)}))))}var bm=e=>{let t=new ei;return t.moveTo(0,-.62*e),t.bezierCurveTo(-1.15*e,.05*e,-.62*e,.92*e,0,.36*e),t.bezierCurveTo(.62*e,.92*e,1.15*e,.05*e,0,-.62*e),t};function vf(e,t,n,i){let s=g=>g.map(y=>({X:Math.round(y.x*ge),Y:Math.round(y.y*ge)})),r=g=>g.flatMap(y=>[s(y.getPoints(24)),...y.holes.map(b=>s(b.getPoints(24)))]),a=e.name.trim()?Sm(t[e.font]||t.brush,e):null,l=(g,y)=>g==="wood"||g==="walnut"?{n:y[g]?.[0]||g,k:"wood",dark:g==="walnut"}:{n:y[g]?.[0]||g,k:"paint",c:y[g]?.[1]||"#fff"},h=a&&e.back!=="none"?r(Na(di(a,.125),.03)):null,u=a?r(Na(a)):null,d=l(e.color,i.colors),p=h||u,m=[{n:"Front",f:e.front==="wood"?l("wood",i.fronts):{n:i.fronts[e.front]?.[0]||e.front,k:"pattern",p:e.front},tile:[Fa,uh],l:r([hh(Fa,uh,.36)]),g:p?di(p,-.05):[]}];return h&&m.push({n:"Edge",f:l(e.back,i.backs),l:h,g:di(u,-.05)}),u&&m.push({n:"Letters",f:d,l:u}),e.extra==="heart"&&m.push({n:"Heart",f:d,l:r([bm(1.02)])}),{k:n/Fa,parts:m}}function oM(e,{fonts:t,options:n,design:i,onReady:s,spin:r=!1,interactive:a=!0}){let l=()=>!1,h=()=>{},u=fo(e,{shade:n.shade??.3,bg:n.stage||"#F3EDE6",floor:-2.86,reach:9,key:[-7,11,10],tick:K=>l(K),place:()=>h()}),{scene:d,cam:p,renderer:m,cv:g}=u,y=new qe;y.position.y=.25,d.add(y);let b={},v=m.capabilities.getMaxAnisotropy(),x=(K,rt=!0,et)=>{let Tt=new Qi(K);return rt&&(Tt.colorSpace=vn),Tt.anisotropy=v,et&&(Tt.wrapS=Tt.wrapT=Ms),Tt},T=(K,rt)=>b[K]||=rt(),A=K=>new je({roughness:.62,metalness:0,envMapIntensity:.8,...K}),E=K=>A({map:T("w"+K,()=>x(Ns(K),!0,!0)),roughness:.72}),I=(K,rt)=>K==="wood"?E("light"):K==="walnut"?E("walnut"):A({color:rt[K]?.[1]||"#fff",map:T("pg",()=>x(La(),!0,!0)),bumpMap:T("pb",()=>x(La(),!1,!0)),bumpScale:.5,roughness:.52}),C=A({color:"#4A2C18",roughness:.85}),S=new je({color:"#D9B25C",metalness:1,roughness:.28}),w=K=>A({color:K,roughness:.78});function O(K){let rt={clear:["#EAF1F1",.46,.06],sage:["#8A9E8F",1,.42],blush:["#DFA7A2",1,.4],lavender:["#B79DBB",1,.36],cream:["#EFE4C9",1,.3],tortoise:["#ffffff",1,.1],black:["#171514",1,.16]}[K]||["#fff",1,.3];return new je({color:rt[0],transparent:rt[1]<1,opacity:rt[1],roughness:rt[2],envMapIntensity:K==="clear"?1.9:1.15,map:K==="tortoise"?T("tort",()=>x(vm(),!0,!0)):null,side:K==="clear"?En:Fi,depthWrite:K!=="clear"})}let F=(K,rt,et=y,Tt={})=>{let Ft=new We(K,rt);return Ft.castShadow=Tt.cast!==!1,Ft.receiveShadow=!0,et.add(Ft),Ft},U=new qe,H=[];y.add(U);let z=K=>{let rt=F(K,null,U);return H.push(rt),rt};function W(K,rt){Da(hh(10.35,3.62,.5),.2,.09,-.34,4).forEach(Ft=>{lh(Ft),ch(Ft,7,3.5),K.add(z(Ft))});let et=new ei;et.moveTo(.12,0),et.bezierCurveTo(.16,-.62,-.18,-1.2,-1.42,-1.36),et.quadraticCurveTo(-1.62,-1.36,-1.52,-1.2),et.bezierCurveTo(-.62,-1.02,-.34,-.55,-.3,0),et.closePath();for(let Ft=0;Ft<8;Ft++){let V=(Ft-3.5)*1.22+rt;if(Math.abs(V)>4.8)continue;let j=new ni(et,{depth:.34,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:3,curveSegments:14});if(j.translate(0,0,-.17),j.rotateY(-Math.PI/2),j.scale(-1,1,1),!j.index){let Zt=j.attributes.position.array,me=j.attributes.normal.array;for(let Rt=0;Rt<Zt.length;Rt+=9)for(let xe of[Zt,me])for(let ie=0;ie<3;ie++){let k=xe[Rt+3+ie];xe[Rt+3+ie]=xe[Rt+6+ie],xe[Rt+6+ie]=k}}let Dt=Vp(j,.7),Xt=z(Dt);yf(Zn.set(V,-1.62,-.24)),Xt.position.copy(Zn),K.add(Xt)}let Tt=new qe;Da(hh(3,1.75,.42),.16,.07,0,3).forEach(Ft=>{ch(Ft,7,3.5),Tt.add(z(Ft))}),Tt.position.set(0,2.32,-.72),Tt.rotation.x=.2,K.add(Tt);for(let Ft of[-.95,.95]){let V=new zo(.15,.5,6,12);V.rotateX(Math.PI/2);let j=z(V);j.position.set(Ft,1.62,-.98),K.add(j)}}let Y=new qe,$=new qe,J=new qe;J.position.set(0,1.62,-1.375),U.add(Y,J),J.add($),W(Y,0),W($,.61),$.rotation.y=Math.PI,$.position.set(0,-1.62,-1.375);{let K=[];for(let et=0;et<=220;et++){let Tt=et/220;K.push(new q(-.6+1.2*Tt,1.62+.2*Math.sin(Tt*56),-1.375+.2*Math.cos(Tt*56)))}F(new Di(new Mi(K),330,.035,6),S);let rt=F(new Qn(.05,.05,2.3,12),S);rt.rotation.z=Math.PI/2,rt.position.set(0,1.62,-1.375)}let[ut,nt]=Da(hh(Fa,uh,.36),.1,.025,-.01).map(lh);ch(ut,1,1);{let K=ut.attributes.position,rt=[];for(let et=0;et<K.count;et++){let Tt=Math.atan2(K.getX(et),Gi+K.getZ(et)),Ft=Math.hypot(K.getX(et),Gi+K.getZ(et))-Gi,V=Math.atan2(K.getY(et),mr+Ft);rt.push(Tt*Gi/Fa+.5,V*mr/uh+.5)}ut.setAttribute("uv",new Pe(rt,2))}let ot=F(ut,A({})),vt=F(nt,C);vt.castShadow=!1;let Lt=new qe;y.add(Lt);let tt=[];function Z(K,rt){let et=new qe;if(K==="none")return et;let Tt=(Ft,V,j)=>new ni(Ft,{depth:V,bevelEnabled:!0,bevelThickness:j,bevelSize:j,bevelOffset:-j*.5,bevelSegments:7,curveSegments:20});if(K==="bow"){let Ft=w("#E09A93");tt.push(Ft);for(let j of[-1,1]){let Mt=new ei;Mt.moveTo(0,0),Mt.bezierCurveTo(.25*j,.5,.95*j,.78,1.12*j,.5),Mt.quadraticCurveTo(1.22*j,0,1.12*j,-.5),Mt.bezierCurveTo(.95*j,-.78,.25*j,-.5,0,0);let Dt=F(Tt(Mt,.06,.15),Ft,et);Dt.position.z=.14;let Xt=new ei;Xt.moveTo(0,0),Xt.bezierCurveTo(.1*j,-.5,.32*j,-.9,.5*j,-1.22),Xt.lineTo(.66*j,-.98),Xt.lineTo(.92*j,-1.02),Xt.bezierCurveTo(.66*j,-.6,.4*j,-.25,.1*j,.05);let Zt=F(Tt(Xt,.03,.08),Ft,et);Zt.position.z=.06}let V=F(new Xn(.24,28,20),Ft,et);V.scale.set(1,1.15,.85),V.position.z=.32,et.scale.setScalar(.92),et.position.y=.2}else if(K==="flowers"){let Ft=(j,Mt,Dt,Xt,Zt,me)=>{let Rt=w(Xt),xe=w(Zt);tt.push(Rt,xe);for(let k=0;k<2;k++)for(let st=0;st<me;st++){let wt=(st+k*.5)*6.283/me,Bt=F(new Xn(Dt*.36,18,12),Rt,et),Wt=Dt*(k?.38:.62);Bt.scale.set(1.25,.8,.34),Bt.rotation.z=wt,Bt.position.set(j+Math.cos(wt)*Wt,Mt+Math.sin(wt)*Wt,.08+k*.09)}let ie=F(new Xn(Dt*.24,18,12),xe,et);ie.position.set(j,Mt,.22),ie.scale.z=.6},V=w("#7E9A7C");tt.push(V);for(let[j,Mt,Dt]of[[-.78,-.62,3.9],[.82,-.5,-.5],[.1,.98,1.5],[-.88,.5,2.6]]){let Xt=F(new Xn(.3,16,12),V,et);Xt.scale.set(1.35,.55,.22),Xt.rotation.z=Dt,Xt.position.set(j,Mt,.05)}Ft(-.36,.3,.62,"#D9707F","#F0C04E",7),Ft(.48,.22,.48,"#FFF9F0","#E9B23C",8),Ft(.05,-.6,.5,"#B49CCB","#F6E3A6",7)}else{let[Ft,V]=Da(bm(1.02),.12,.03,.1),j=A({color:rt,roughness:.4});tt.push(j),F(Ft,j,et),F(V,C,et)}return et}let _t=10.35/5,It=-2.86,zt=n.ruler?new qe:null,Ct={x:1,v:0},Yt=K=>zt?(n.lens?.[K?.len]?.[1]||1)*.8:1,ae=K=>{y.scale.setScalar(K),y.position.set(zt?-(1-K)*5.175:0,zt?It+3.11*K:.25,0)};if(zt){let K=5.3*_t,rt=1.02,et=document.createElement("canvas"),Tt=et.getContext("2d"),Ft=2120/K;et.width=2120,et.height=Math.round(rt*Ft),Tt.fillStyle="#E3BF86",Tt.fillRect(0,0,et.width,et.height),Tt.globalAlpha=.35,Tt.drawImage(Ns("light"),0,0,et.width,et.height),Tt.globalAlpha=1,Tt.fillStyle="#3B2A1C",Tt.textAlign="center",Tt.textBaseline="alphabetic",Tt.font="700 104px Mulish, Arial, sans-serif";for(let j=0;j<=40;j++){let Mt=(.15+j/8)*_t*Ft,Dt=j%8===0;Tt.fillRect(Mt-(Dt?4:2.5),0,Dt?8:5,Dt?86:j%4===0?62:j%2===0?44:28),Dt&&j&&Tt.fillText(j/8,Mt+(j===40?-44:0),182)}let V=new We(new jn(K,rt,.09),[0,1,2,3,4,5].map(j=>j===4?A({map:T("rule",()=>x(et)),roughness:.7}):E("light")));V.castShadow=V.receiveShadow=!0,V.rotation.x=-.95,V.position.y=rt/2*Math.cos(.95)+.03,zt.add(V),zt.position.set(-.5,It,1.5),d.add(zt)}let qt="",Kt=null;function re(K){ce&&(ce.d=null);let rt=JSON.stringify(K);if(rt===qt)return;let et=Kt||{};if(qt=rt,Kt={...K},K.claw!==et.claw){U.userData.m?.dispose();let j=U.userData.m=O(K.claw);H.forEach(Mt=>{Mt.material=j;let Dt=K.claw==="clear";Mt.castShadow=!Dt,u.soft[Dt?"add":"delete"](Mt)})}if(K.front!==et.front||K.own!==et.own){let j;K.front==="own"?(b.own?.map.dispose(),j=b.own={map:x(n.own()),bump:null}):j=T("f"+K.front,()=>{let Mt=dr(K.front);return{map:x(Mt.color),bump:Mt.cut?x(Mt.height,!1):null}}),ot.material.dispose(),ot.material=A({map:j.map,bumpMap:j.bump,bumpScale:j.bump?2.4:0,roughness:.66})}Lt.traverse(j=>j.geometry?.dispose()),Lt.clear(),tt.forEach(j=>j.dispose()),tt=[];let Tt=K.extra!=="none",Ft=K.name.trim(),V=t[K.font]||t.brush;if(Ft){let j=Sm(V,K);if(j){let Mt=K.back==="none"?.11:.21,Dt=(Xt,Zt,me,Rt,xe)=>{let[ie,k]=Da(Na(Xt,xe),Zt,.022,me);ch(ie,6,3),lh(ie),lh(k),tt.push(Rt),F(ie,Rt,Lt),F(k,C,Lt)};K.back!=="none"&&Dt(di(j,.125),.085,.11,I(K.back,n.backs),.03),Dt(j,.11,Mt,I(K.color,n.colors))}}if(Tt){let j=Z(K.extra,n.colors[K.color==="wood"?"red":K.color][1]);yf(Zn.set(Ft?-3.6:0,0,.1)),j.position.x+=Zn.x,j.position.y+=Zn.y,j.position.z+=Zn.z,j.rotation.y=Zn.x/Gi,Lt.add(j)}(et.name===void 0||uo())&&ae(Ct.x=Yt(K)),et.name!==void 0&&it(),Kt&&et.name!==void 0&&et.len===K.len&&!uo()&&(bt.x=1,bt.v=0),u.touch()}let dt=new q(0,.1,-.7),ct=new qc(p,g);ct.target.copy(dt),ct.enablePan=!1,ct.enableZoom=!1,ct.enableDamping=!0,ct.dampingFactor=.08,ct.minPolarAngle=.75,ct.maxPolarAngle=1.75,ct.rotateSpeed=.75,ct.enabled=a,g.style.touchAction="pan-y";let At=()=>zt?.1-.25-(1-Ct.x)*1.35:.1;dt.y=At(),ct.target=dt;let Vt=1,xt=-.34,ne=1.4,Gt=null,fe=r,Me=0,ce=null,B=0,bt={x:0,v:0},yt={x:0,v:0},at=()=>u.wake(),pt=uo(),oe=()=>{let K=Math.tan(p.fov*Math.PI/360);return Math.max(12.7/(2*K*p.aspect),7.6/(2*K))/Vt+1.2};h=()=>{p.position.set(dt.x+oe()*Math.sin(ne)*Math.sin(xt),dt.y+oe()*Math.cos(ne),dt.z+oe()*Math.sin(ne)*Math.cos(xt)),p.lookAt(dt)};let $t={front:[0,1.5],angle:[-.34,1.4],side:[-1.12,1.36],back:[Math.PI-.25,1.32],top:[-.1,.85]};l=K=>{let rt=!1;if(Gt){let Ft=Gt[0]-xt;Ft=Math.atan2(Math.sin(Ft),Math.cos(Ft));let V=1-Math.exp(-K*7),j=Gt[2]-Vt;xt+=Ft*V,ne+=(Gt[1]-ne)*V,Vt+=j*V,Math.abs(Ft)+Math.abs(Gt[1]-ne)+Math.abs(j)<.002?Gt=null:rt=!0,h()}else if(ce){ce.t=Math.min(1,ce.t+K/1.15);let Ft=ce.t<.5?4*ce.t**3:1-(2-2*ce.t)**3/2;if(xt=ce.from+(ce.to-ce.from)*Ft,ce.d&&Ft>.45){let V=ce.d;ce.d=null,Ht.set(V)}ce.t===1&&(xt=ce.to-2*Math.PI,ce=null,B=0),h(),rt=!0}else fe==="sway"?(B+=K,xt+=(-.05+.42*Math.sin(B*1.1)-xt)*Math.min(1,K*2.2),h(),rt=!0):fe==="slow"?(u.slow>1?(R(),mt([...$t.angle,Vt])):(xt+=K*(.24+.3*(1-Math.cos(xt-$t.angle[0]))/2),h()),rt=!0):fe&&(xt+=K*.6,h(),rt=!0);let et=p.position.clone();ct.update(),Gt||(xt=ct.getAzimuthalAngle(),ne=ct.getPolarAngle()),et.distanceToSquared(p.position)>1e-6&&(rt=!0);let Tt=!1;return Kt&&Hi(Ct,Yt(Kt),K,120,17)&&(Tt=!0,ae(Ct.x),dt.y=At(),h()),Hi(bt,0,K,260,19)&&(Tt=!0),Lt.position.z=Math.max(-.02,bt.x*.9),Me>0&&(Me-=K,Tt=!0),Hi(yt,Me>0?.52:0,K,150,13)&&(Tt=!0),J.rotation.x=Math.max(-.02,yt.x),Tt?2:rt?1:0};let jt=!!n.idle&&!pt,N=0,R=()=>{jt&&(jt=!1,clearTimeout(N),e.dispatchEvent(new CustomEvent("gx-idle")))};function it(){jt&&(clearTimeout(N),fe==="slow"&&!ce&&mt([...$t.angle,Vt]),N=setTimeout(()=>{jt&&(Gt=null,fe="slow",at())},6e3))}ct.addEventListener("start",()=>{R(),Gt=null,ce=null,fe=!1,e.dispatchEvent(new CustomEvent("gx-drag")),at()}),ct.addEventListener("change",at);let Et=null;g.addEventListener("pointerdown",K=>{Et=[K.clientX,K.clientY,K.timeStamp]}),g.addEventListener("pointerup",K=>{Et&&a&&Math.hypot(K.clientX-Et[0],K.clientY-Et[1])<6&&K.timeStamp-Et[2]<350&&e.dispatchEvent(new CustomEvent("gx-tap")),Et=null});let mt=K=>{fe=!1,ce=null,Gt=K,pt&&([xt,ne,Vt]=K,Gt=null,h()),at()},Ht={set:re,view:K=>{R(),mt([...$t[K],Vt])},get idle(){return jt},zoom:K=>{jt&&it(),mt([xt,ne,Math.min(1.9/Math.sqrt(Ct.x),Math.max(.8,Vt*K))])},turn:(K,rt)=>mt([xt+K,Math.min(1.7,Math.max(.8,ne+rt)),Vt]),twirl:K=>{if(pt)return re(K);Gt=null,fe==="slow"&&(fe=!1),jt&&it(),ce={t:0,from:xt,to:2*Math.PI-.05,d:K},at()},spin:K=>{jt=!1,clearTimeout(N),Gt=null,fe=K,at()},get spinning(){return fe},squeeze:()=>{Me=.32,at()},snapshot(K,rt,et="angle",Tt=20){let Ft=[xt,ne,Vt],V=Gt;Gt=null,bt.x=0,Lt.position.z=0,[xt,ne]=$t[et],Vt=1;let j=Ct.x,Mt=zt;Mt&&(Mt.visible=!1,y.scale.setScalar(1),y.position.set(0,.25,0),dt.y=.1,h());let Dt=u.photo(K,rt,Tt);return[xt,ne,Vt]=Ft,Gt=V,Mt&&(Mt.visible=!0,ae(Ct.x=j),dt.y=At(),h()),u.size(),Dt},dispose(){clearTimeout(N),jt=!1,ct.dispose(),Object.values(b).forEach(K=>K.map?(K.map.dispose(),K.bump?.dispose()):K.dispose()),u.dispose()}};return re(i),u.size(),jt&&(N=setTimeout(()=>{jt&&(fe="slow",at())},1600)),Ht.ready=u.begin(),s?.(Ht),Ht}var Tm=1.72,fh=1.06,xf=.9,Ba=e=>new q((e%3-1)*Tm,0,((e/3|0)-.5)*Tm),Oa=(e,t,n,i=ei)=>{let s=new i,r=-e/2,a=-t/2;return s.moveTo(r+n,a),s.lineTo(r+e-n,a),s.absarc(r+e-n,a+n,n,-Math.PI/2,0),s.lineTo(r+e,a+t-n),s.absarc(r+e-n,a+t-n,n,0,Math.PI/2),s.lineTo(r+n,a+t),s.absarc(r+n,a+t-n,n,Math.PI/2,Math.PI),s.lineTo(r,a+n),s.absarc(r+n,a+n,n,Math.PI,Math.PI*1.5),s};function aM(e,t,n,i=.9,s=.1){let r=new ni(Oa(e,e,n),{depth:t-s*2,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelOffset:-s,bevelSegments:7,curveSegments:12});r.rotateX(-Math.PI/2),r.translate(0,s,0);let a=r.attributes.position;for(let l=0;l<a.count;l++){let h=i+(1-i)*a.getY(l)/t;a.setX(l,a.getX(l)*h),a.setZ(l,a.getZ(l)*h)}return r}function lM(e,t,n,i=.9){let s=(d,p,m=e)=>Oa(m*d,m*d,n*d).getPoints(10).map(g=>[g.x,p,g.y]),r=[s(1,t),s(.97,t*.7),s(i+.02,.12),s(i-.03,.03),s(i-.12,0),s(1,0).map(()=>[0,0,0])],a=[],l=[],h=r[0].length;r.forEach(d=>d.forEach(p=>a.push(...p)));for(let d=0;d<r.length-1;d++)for(let p=0;p<h-1;p++){let m=d*h+p;l.push(m,m+h,m+1,m+1,m+h,m+h+1)}let u=new fn;return u.setAttribute("position",new Pe(a,3)),u.setIndex(l),u.computeVertexNormals(),u}var cM=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.);}`;function hM(){let e={uA:{value:new Ce("#fff")},uB:{value:new Ce("#fff")},uMix:{value:0},uTwist:{value:0},uHeat:{value:0},uRip:{value:0},uTime:{value:0},uSeed:{value:0}},t=new je({roughness:.5});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vO=normal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;uniform vec3 uA,uB;uniform float uMix,uTwist,uHeat,uRip,uTime,uSeed;`+cM).replace("#include <color_fragment>",`
        vec2 c=vW.xz;float rr=length(c),an=uTwist*(2.6-rr*1.9);c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;
        vec3 q=vec3(c.x*1.5,vW.y*.55,c.y*1.5)+uSeed;float w=fbm(q+1.6*vec3(fbm(q+4.),0.,fbm(q*1.2+9.)));
        float lim=mix(.86,.5,uMix*2.);float k=uMix<=0.?0.:smoothstep(lim-.045,lim+.045,w+.12*(w-.5));
        vec3 wax=mix(uA,uB,k);wax*=1.+.05*(fbm(vW*7.+uSeed)-.5)*(1.-uHeat);wax=mix(wax,wax*wax*1.04,uHeat*.45);diffuseColor.rgb=wax;`).replace("#include <normal_fragment_maps>",`
        if(vO.y>.6){float d=length(vW.xz);float a=uRip*.32*sin(d*19.-uTime*17.)*exp(-d*1.6);vec2 g=d>.001?vW.xz/d*a:vec2(0.);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
        else normal=normalize(normal+.05*(1.-uHeat)*(vec3(n3(vW*9.),n3(vW*9.+5.),n3(vW*9.+9.))-.5));`)},t.userData.u=e,t}var wm=()=>new je({color:"#FFFBF6",roughness:.16,side:En});function uM(e,{stage:t="#E9EEE8",label:n,onReady:i,sound:s=()=>{}}){let r=uo(),a=r?6:1,l=()=>!1,h=()=>{},u=fo(e,{bg:t,fov:26,reach:7.5,key:[-6,11,4],tick:B=>l(B),place:()=>h()}),{scene:d,cam:p}=u,m=new je({color:"#F2F7F6",transparent:!0,opacity:.13,roughness:.05,envMapIntensity:2.4,side:En,depthWrite:!1}),g=m.clone();g.opacity=.24;let y=(B,bt,yt,at)=>{let pt=new We(B,bt);return pt.receiveShadow=!at,at?u.soft.add(pt):pt.castShadow=!0,yt.add(pt),pt},b=new qe;d.add(b);let v=lM(1.5,fh,.26),x=B=>{let bt=Oa(5.56,3.84,.34);if(B)for(let at=0;at<6;at++){let pt=Ba(at),oe=new es;Oa(1.5,1.5,.26).getPoints(8).reverse().forEach((jt,N)=>N?oe.lineTo(jt.x+pt.x,jt.y-pt.z):oe.moveTo(jt.x+pt.x,jt.y-pt.z)),bt.holes.push(oe)}let yt=new ni(bt,{depth:.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3,curveSegments:16});return yt.rotateX(-Math.PI/2),yt};for(let B=0;B<6;B++)y(v,m,b,!0).position.copy(Ba(B));y(x(!0),g,b,!0).position.y=fh-.01;let T=new qe;T.position.set(0,fh+.05,-1.92),b.add(T);{let B=new qe;B.position.z=1.92,T.add(B),y(x(!1),g,B,!0);let bt=new ni(Oa(5.1,3.4,.3),{depth:.02,bevelEnabled:!0,bevelThickness:.13,bevelSize:.13,bevelSegments:6,curveSegments:14});bt.rotateX(-Math.PI/2),y(bt,m,B,!0).position.y=.14}let A=document.createElement("canvas");A.width=1240,A.height=760;let E=new Qi(A);E.colorSpace=vn,E.anisotropy=8;let I=new We(new Li(3.1,1.9),new je({map:E,roughness:.8,side:En}));I.rotation.x=-Math.PI/2,I.position.set(0,.31,1.92),u.soft.add(I),I.receiveShadow=!0,T.add(I);let C=-1.95,S={x:C,v:0},w=!1,O=!1;T.rotation.x=C,T.visible=!1;let F=aM(1.4,xf,.22),U=[...Array(6)].map((B,bt)=>{let yt=new qe,at=hM(),pt=y(F,at,yt);at.userData.u.uSeed.value=bt*3.7,yt.position.copy(Ba(bt)),yt.position.y=.06,yt.visible=!1,b.add(yt);let oe=new qe;return yt.add(oe),{g:yt,c:pt,m:at,u:at.userData.u,tops:oe,level:0,mix:0,heat:0,rip:0,grow:0,mixTo:0,lift:{x:0,v:0},fly:-1,bits:[]}}),H=new qe,z=new qe;H.add(z),d.add(H);{let B=new $o([[0,0],[.62,0],[.7,.06],[.72,.2],[.68,1.25],[.66,1.62],[.7,1.68]].map(at=>new Nt(...at)),72),bt=B.attributes.position;for(let at=0;at<bt.count;at++){let pt=bt.getX(at),oe=bt.getY(at),$t=bt.getZ(at),jt=Math.atan2($t,-pt),N=Math.exp(-jt*jt*9)*Math.max(0,(oe-1.05)/.63)**1.6;bt.setX(at,pt-N*.42),bt.setZ(at,$t*(1-N*.35)),bt.setY(at,oe+N*.1)}B.computeVertexNormals(),y(B,wm(),z);let yt=new Mi([[.66,1.45,0],[1.05,1.5,0],[1.25,1.1,0],[1.1,.6,0],[.7,.42,0]].map(at=>new q(...at)));y(new Di(yt,40,.075,10),wm(),z)}let W=new je({color:"#fff",roughness:.1}),Y=y(new Vo(.655,48),W,z);Y.rotation.x=-Math.PI/2,Y.position.y=1.36,Y.castShadow=!1;let $=y(new Qn(1,.72,1,18,1),W,d);$.visible=!1;let J=new q(-1.1,1.72,0),ut=new q(5.6,0,1.4),nt=ut.clone(),ot=new q,vt=0,Lt=(()=>{let B=new Xn(.12,10,8);B.scale(1,.16,.55);let bt=B.attributes.position;for(let yt=0;yt<bt.count;yt++)bt.setY(yt,bt.getY(yt)+bt.getX(yt)**2*2.2);return B.computeVertexNormals(),B})(),tt=new Xn(.045,10,8);tt.scale(1.5,.8,.8);let Z=new Qn(.032,.032,.006,6),_t={petals:[Lt,()=>new je({roughness:.85,side:En}),15,["#D98C93","#E7B2AE","#C2707C","#F0D3C8"],1],lavender:[tt,()=>new je({roughness:.9}),34,["#8C76A8","#A48FC0","#6F5C8D","#9AA37C"],1],shimmer:[Z,()=>new je({metalness:1,roughness:.22}),90,["#E5BE6A","#F2DCA0","#D9A548"],.8]},It=new Ze,zt=new zn,Ct=new q,Yt=new q,ae=new ci;function qt(B,bt,yt){if(Kt(B),!_t[bt])return;let[at,pt,oe,$t,jt]=_t[bt],N=new Js(at,pt(),oe);N.castShadow=N.receiveShadow=!0,N.frustumCulled=!1,B.tops.add(N),B.bits=[];for(let R=0;R<oe;R++){let it=Math.sqrt(Math.random())*.54,Et=Math.random()*6.283;B.bits.push({x:Math.cos(Et)*it,z:Math.sin(Et)*it,y:yt?0:1.7+Math.random()*1.1+R/oe*1.3,v:0,rx:(Math.random()-.5)*.5,ry:Math.random()*6.3,rz:(Math.random()-.5)*.5,s:jt*(.75+Math.random()*.5),b:0}),N.setColorAt(R,new Ce($t[R%$t.length]))}B.inst=N,re(B,0)}function Kt(B){B.inst?.material.dispose(),B.inst?.dispose(),B.tops.clear(),B.inst=null,B.bits=[]}function re(B,bt){if(!B.inst)return!1;let yt=!1,at=xf+.012;return B.bits.forEach((pt,oe)=>{(pt.y>0||pt.v>0)&&(yt=!0,pt.v-=15*bt,pt.y+=pt.v*bt,pt.ry+=bt*5,pt.y<=0&&(pt.y=0,pt.b++<2&&pt.v<-1?pt.v*=-.28:pt.v=0));let $t=Math.min(1,pt.y);It.compose(Ct.set(pt.x,at+pt.y,pt.z),zt.setFromEuler(ae.set(pt.rx*(1+$t*5),pt.ry,pt.rz*(1+$t*5))),Yt.setScalar(pt.s)),B.inst.setMatrixAt(oe,It)}),B.inst.instanceMatrix.needsUpdate=!0,yt}let dt=[],ct=null,At=0,Vt=-1,xt=new Ce;function ne(B){let bt=U[B.i];ct={...B,t:0,phase:"go",c:bt,second:bt.level>.5},xt.set(B.color),ct.second?(bt.mix>.02&&bt.u.uA.value.lerp(bt.u.uB.value,.5),bt.u.uB.value.copy(xt),bt.mix=0,bt.u.uTwist.value=0,Kt(bt)):(bt.u.uA.value.copy(xt),bt.u.uMix.value=0,bt.mix=0,bt.u.uTwist.value=0),W.color.copy(xt).multiply(xt).lerp(xt,.55)}function Gt(B){let bt=(1+Math.min(dt.length,5)*.3)*a;B*=bt,!ct&&dt.length&&ne(dt.shift());let yt=new q,at=ct?.c,pt=0;if(ct){At=0;let N=Ba(ct.i);yt.set(N.x+1.72,1.55,N.z),pt=ct.phase==="pour"?1.02:ct.phase==="go"?.55:.3}else At+=B,yt.copy(At>.35?ut:nt);let oe=1-Math.exp(-B*(ct?9:4.5));nt.lerp(yt,oe);let $t=ct?0:Math.max(0,Math.sin(Math.min(1,At)*Math.PI)*.02);H.position.copy(nt),H.position.y+=$t,vt+=(pt-vt)*(1-Math.exp(-B*11)),z.rotation.z=vt,Y.rotation.y=0;let jt=nt.distanceTo(yt)>.012||Math.abs(pt-vt)>.004;if(ct){jt=!0,ct.t+=B,H.updateMatrixWorld(!0),ot.copy(J),z.localToWorld(ot);let N=.06+Math.max(.03,at.level*xf),R=ct.second?.7:1.05;if(ct.phase==="go"&&Math.hypot(nt.x-yt.x,nt.z-yt.z)<.07)ct.phase="pour",ct.t=0;else if(ct.phase==="pour"){let it=ct.t-.1;if(it>0){ct.rang||(ct.rang=!0,s("pour",R/bt));let Et=Math.min(1,it/.13),mt=Math.max(0,(it-R)/.13),Ht=ot.y-(ot.y-N)*mt,K=ot.y-(ot.y-N)*Et,rt=.075+.008*Math.sin(ct.t*38);if($.visible=mt<1,$.position.set(ot.x,(Ht+K)/2,ot.z),$.scale.set(rt,Math.max(.01,Ht-K),rt),Et>=1&&mt<1){at.g.visible=!0,at.heat=1,at.rip=1;let et=Math.min(1,(it-.13)/R);ct.second?(at.mix=.5*et,at.u.uTwist.value=et*1.5):at.level=Math.max(at.level,et)}mt>=1&&(at.level=1,ct.second&&(at.mix=.5),$.visible=!1,ct.phase="done",ct.t=0,s("plop"),e.dispatchEvent(new CustomEvent("wax-poured",{detail:ct.i})))}}else ct.phase==="done"&&(dt.length||ct.t>.12)&&(ct=null)}return jt||dt.length>0}l=B=>{let bt=Gt(B);U.forEach((at,pt)=>{if(at.fly>=0){at.fly+=B*a;let oe=at.fly/.55;at.g.position.y=.06+Math.sin(Math.min(1,oe)*1.9)*2.3,at.g.rotation.set(oe*2.2,oe*1.6,oe*.8),at.g.scale.setScalar(Math.max(.001,1-Math.max(0,oe-.45)/.55)),bt=!0,oe>=1&&(at.fly=-1,at.g.visible=!1,at.level=0,at.mix=0,at.lift.x=at.lift.v=0,at.g.rotation.set(0,0,0),at.g.scale.setScalar(1),at.g.position.y=.06,Kt(at));return}if(at.level>0){at.c.scale.y=Math.max(.03,at.level),at.heat>0&&ct?.c!==at&&(at.heat=Math.max(0,at.heat-B*.5*a),bt=!0),at.rip>0&&(ct?.c!==at&&(at.rip=Math.max(0,at.rip-B*1.1*a)),at.u.uTime.value+=B,at.mix>0&&at.heat>.2&&(at.u.uTwist.value+=B*at.heat*.35),bt=!0);let oe=at.heat*at.heat*(3-2*at.heat);at.u.uHeat.value=oe,at.u.uRip.value=at.rip,at.u.uMix.value=at.mix,at.m.roughness=.56-.46*oe,at.m.clearcoat=.15+.85*oe,at.m.clearcoatRoughness=.45-.4*oe}Hi(at.lift,pt===Vt&&at.level===1&&!w?.1:0,B,240,17)&&(bt=!0),at.g.position.y=.06+at.lift.x,re(at,B*a)&&(bt=!0)});let yt=w?0:C;return(Math.abs(S.x-yt)>.001||Math.abs(S.v)>.01)&&(bt=!0,S.v+=(w?1:-1)*15*(w?.6+(S.x-C):1)*B*a,S.x+=S.v*B,(w?S.x>=0:S.x<=C)&&(S.x=yt,Math.abs(S.v)>.9?(S.v*=-.16,w&&!O&&(O=!0,s("snap"))):S.v=0),T.rotation.x=S.x,T.visible=w||S.x>C+.02),bt};let fe=0;h=()=>{let B=p.aspect,bt=Math.tan(p.fov*Math.PI/360),yt=Math.max((B<1.1?6.3:8.2)/(2*bt*B),5.7/(2*bt)),at=fe===2?1.25:.9;p.position.set(0,.7+yt*Math.sin(at),yt*Math.cos(at)),p.lookAt(0,.55,-.05)};function Me(B,bt){let yt=A.getContext("2d");n(yt,A.width,A.height,B,bt),E.needsUpdate=!0,u.touch()}let ce={pour:(B,bt)=>{dt.push({i:B,color:bt}),u.touch()},busy:()=>!!ct||dt.length>0,top:(B,bt)=>{qt(U[B],bt),s("sprinkle"),u.touch()},pop:B=>{let bt=U[B];bt.level&&bt.fly<0&&(bt.fly=0,s("pop"),u.touch())},hover:B=>{B!==Vt&&(Vt=B,u.touch())},lid:B=>{w=B,B&&(T.visible=!0),O=!1,u.touch()},write:Me,load(B){dt.length=0,ct=null,$.visible=!1,U.forEach((bt,yt)=>{let at=B[yt];bt.fly=-1,bt.g.rotation.set(0,0,0),bt.g.scale.setScalar(1),Kt(bt),bt.heat=0,bt.rip=0,bt.g.visible=!!at,bt.level=at?1:0,bt.c.scale.y=1,bt.mix=0,at&&(bt.u.uA.value.set(at.colors[0]),at.colors[1]&&(bt.u.uB.value.set(at.colors[1]),bt.mix=.5,bt.u.uTwist.value=1.9),at.top&&qt(bt,at.top,!0)),bt.u.uMix.value=bt.mix,bt.u.uHeat.value=0,bt.u.uRip.value=0,bt.m.roughness=.56,bt.m.clearcoat=.15,bt.m.clearcoatRoughness=.45}),u.touch()},spots:()=>U.map((B,bt)=>{let yt=Ba(bt),at=[],pt=[];for(let[jt,N]of[[-.72,-.72],[.72,-.72],[.72,.72],[-.72,.72]])for(let R of[.3,fh]){let it=new q(yt.x+jt,R,yt.z+N).project(p);at.push(it.x/2+.5),pt.push(.5-it.y/2)}let oe=Math.min(...at),$t=Math.min(...pt);return{x:oe,y:$t,w:Math.max(...at)-oe,h:Math.max(...pt)-$t}}),snapshot(B,bt,yt=20,at=1){let pt=H.visible;H.visible=!1,fe=at;let oe=u.photo(B,bt,yt);return fe=0,H.visible=pt,u.size(),oe},size:u.size,dispose:u.dispose};return u.size(),U.forEach(B=>{B.g.visible=!0}),ce.ready=u.begin(),U.forEach(B=>{B.g.visible=B.level>0}),i?.(ce),ce}var bn=Va(xa());var rn=.13,Bs=7,ds=(e,t=1)=>e.map(([n,i])=>({X:Math.round(n*t*ge),Y:Math.round(i*t*ge)}));function Os(e,t,n){let i=new bn.default.Clipper,s=new bn.default.Paths;return i.AddPaths(t,bn.default.PolyType.ptSubject,!0),n.length&&i.AddPaths(n,bn.default.PolyType.ptClip,!0),i.Execute(bn.default.ClipType[e],s,bn.default.PolyFillType.pftNonZero,bn.default.PolyFillType.pftNonZero),s}var fM=e=>e.map(t=>bn.default.Clipper.Orientation(t)?t:[...t].reverse()),po=e=>Os("ctUnion",fM(e),[]),dh=(e,t)=>t.length?Os("ctDifference",e,po(t)):e,dM=e=>e.reduce((t,n)=>t+bn.default.Clipper.Area(n),0)/ge/ge,Xi=e=>{let t=1e9,n=-1e9,i=1e9,s=-1e9;for(let r of e)for(let a of r)t=Math.min(t,a.X),n=Math.max(n,a.X),i=Math.min(i,a.Y),s=Math.max(s,a.Y);return[t/ge,n/ge,i/ge,s/ge]},mo=(e,t)=>{let n=Math.cos(t.r||0),i=Math.sin(t.r||0);return e.map(s=>s.map(r=>({X:Math.round(r.X*n-r.Y*i+t.x*ge),Y:Math.round(r.X*i+r.Y*n+t.y*ge)})))};function ph(e,t){let n;if(e.type==="text"){let s=gr(t.fonts[e.font]||t.fonts.brush,e.text||" ");if(!s.length)return[];n=_r(s.map(u=>ds(u,.0017)));let[r,a,l,h]=Xi(n);n=n.map(u=>u.map(d=>({X:Math.round(d.X-(r+a)/2*ge),Y:Math.round(d.Y-(l+h)/2*ge)})))}else if(e.type==="shape"){let s=t.shapes[e.shape]||t.shapes.heart;n=dh(po(s.add.map(r=>ds(r,.026))),s.cut.map(r=>ds(r,.026)))}else n=e.paths.map(s=>{let r=[];for(let a=0;a<s.length;a+=2)r.push({X:s[a]*10,Y:s[a+1]*10});return r});let i=e.s||1;return n=n.map(s=>s.map(r=>({X:Math.round(r.X*i*(e.flip?-1:1)),Y:Math.round(r.Y*i)}))),e.flip&&n.forEach(s=>s.reverse()),n}var Mf=e=>{let t=di(e,.13);return Os("ctUnion",t,[]).filter(n=>bn.default.Clipper.Orientation(n)||Math.abs(bn.default.Clipper.Area(n))>.06*ge*ge)},Cm=(e,t,n)=>{let i=0;for(let s of e)i+=bn.default.Clipper.PointInPolygon({X:Math.round(t*ge),Y:Math.round(n*ge)},s)?1:0;return i%2},pM=(e,t,n)=>{let i=gr(e[t]||e.brush,n);if(!i.length)return 1;let s=i.flat().map(r=>r[0]);return(Math.max(...s)-Math.min(...s))*.0017};function mM(e,t){let n=t.blanks[e.blank],i=(e.mm||n.mm)/Bs,s=(e.base==="hug"?e.pieces:[]).map(u=>{let d=ph(u,t);return d.length?mo(d,u):null}).filter(Boolean),[r,a,l,h]=Xi(mh(e,t,s).l);return[(a-r)*i,(h-l)*i]}function mh(e,t,n){let i=t.blanks[e.blank],s;if(e.base==="hug")s=n.length?di(Os("ctUnion",di(po(n.flat()),.55),[]).filter(b=>bn.default.Clipper.Orientation(b)),-.22):po([ds(t.bases.circle[1][0],Bs/200)]);else{let b=t.bases[e.base]||t.bases.heart,v=x=>ds(x,Bs/100);s=dh(po(b[1].map(v)),(b[2]||[]).map(v))}if(i.hang==="clock"){let[b,v,x,T]=Xi(s),A=(b+v)/2,E=(x+T)/2,I=4.5*Bs/(e.mm||i.mm),C=[];for(let S=0;S<32;S++)C.push([A+I*Math.cos(S/32*6.2832),E+I*Math.sin(S/32*6.2832)]);return{l:dh(s,[ds(C)]),hole:[A,E]}}if(i.hang==="reel"){let[b,v,,x]=Xi(s);return{l:s,hole:[(b+v)/2,x]}}if(!i.hang)return{l:s,hole:null};let[r,a,l,h]=Xi(s),u=(b,v)=>Cm(s,b,v),d=0,p=h,m=(r+a)/2;for(d={bunny:-1.05,sitbunny:1.54}[e.base]??m;p>l&&!u(d,p);)p-=.03;let g=p;if(p-=.42,e.base==="hug"||!u(d-.3,p)||!u(d+.3,p)){p=g+.08;let b=[];for(let v=0;v<40;v++)b.push([d+.46*Math.cos(v/40*6.2832),p+.46*Math.sin(v/40*6.2832)]);s=Os("ctUnion",s,[ds(b)])}let y=[];for(let b=0;b<32;b++)y.push([d+.17*Math.cos(b/32*6.2832),p+.17*Math.sin(b/32*6.2832)]);return{l:dh(s,[ds(y)]),hole:[d,p]}}function Sf(e,t){let n=t.blanks[e.blank],i=l=>({...t.finish(l),dark:l==="walnut"}),s=[],r=[];e.pieces.forEach((l,h)=>{let u=ph(l,t);if(!u.length)return;let d=l.edge&&l.edge!=="none"?Mf(u):null,p=`${h+1} ${l.type==="text"?l.text:l.type==="shape"?t.shapes[l.shape].name:"drawing"}`;r.push(mo(d||u,l)),d&&s.push({n:`${p} edge, ${i(l.edge).n}`,f:i(l.edge),l:d,g:di(u,-.05)}),s.push({n:`${p}, ${i(l.fill).n}`,f:i(l.fill),l:u})});let a=mh(e,t,r);return s.unshift({n:"Board, "+i(e.fill).n,f:i(e.fill),l:a.l,g:r.flatMap(l=>Os("ctIntersection",di(po(l),-.05),a.l))}),{k:(e.mm||n.mm)/Bs,parts:n.pair?[...s,...s.map(l=>({...l,n:l.n+" (second earring)"}))]:s}}function gM(e,{lib:t,stage:n="#F3EDE6",onPick:i=()=>{},onEdit:s=()=>{},onStroke:r=()=>{},sound:a=()=>{},onReady:l,fixed:h}){let u=matchMedia("(prefers-reduced-motion: reduce)").matches,d=()=>!1,p=()=>{},m=fo(e,{bg:n,fov:26,reach:8.5,key:[-6,12,5],tick:k=>d(k),place:()=>p()}),{scene:g,cam:y,cv:b}=m,v=m.renderer.capabilities.getMaxAnisotropy();b.style.touchAction="none";let x=new qe,T=new qe;[x,T].forEach(k=>{k.rotation.x=-Math.PI/2,g.add(k)});let A={},E=k=>{let st=new Qi(k);return st.colorSpace=vn,st.wrapS=st.wrapT=Ms,st.anisotropy=v,st},I={},C=()=>{let k=document.createElement("canvas");k.width=k.height=512;let st=k.getContext("2d");st.fillStyle="#DCDCDC",st.fillRect(0,0,512,512);for(let wt=0;wt<16e3;wt++){let Bt=150+Math.random()*105|0;st.fillStyle=`rgb(${Bt},${Bt},${Bt})`,st.fillRect(Math.random()*512,Math.random()*512,1.5+Math.random()*3,1.5+Math.random()*3)}return k};function S(k){if(I[k])return I[k];let st=t.finish(k),wt=ee=>new je({roughness:.6,metalness:0,envMapIntensity:.8,...ee}),Bt=(ee,_e)=>A[ee]||=_e(),Wt;if(st.k==="wood")Wt=wt({map:Bt("w"+k,()=>E(Ns(k==="walnut"?"walnut":"light"))),roughness:.74});else if(st.k==="pattern")Wt=wt({map:Bt(k,()=>E(dr(st.p,1).color)),roughness:.66}),Wt.userData.wide=1;else if(st.k==="metal")Wt=wt({color:st.c,metalness:.82,roughness:.2,envMapIntensity:2.6});else if(st.k==="glitter"){let ee=Bt("gl",()=>E(C()));Wt=wt({color:st.c,map:ee,metalness:.25,roughness:.45,roughnessMap:ee,bumpMap:ee,bumpScale:1.2,envMapIntensity:1.7})}else st.k==="acrylic"?Wt=new je({color:st.c,transparent:!0,opacity:k==="clear"?.3:.62,roughness:.05,envMapIntensity:1.7}):Wt=wt({color:st.c,map:Bt("pg",()=>E(La()))});return I[k]=Wt}let w=new je({color:"#4A2C18",roughness:.85}),O=new je({color:"#D9B25C",metalness:1,roughness:.25}),F=new je({color:"#C9CDD0",metalness:1,roughness:.25}),U=new je({color:"#B58F5E",roughness:.95}),H=new je({color:"#211E1D",roughness:.5}),z=new je({color:"#D8DEE0",roughness:.2,transparent:!0,opacity:.75});function W(k,st,wt){let Bt=new ni(Na(k),{depth:rn-.04,bevelEnabled:!0,bevelThickness:.02,bevelSize:.016,bevelSegments:2,curveSegments:4}),Wt=S(st),ee=Bt.attributes.position,_e=new Float32Array(ee.count*2),[Se,Oe]=Wt.userData.wide?[9.7,6.2]:t.finish(st).k==="wood"?[6,3]:[3,3];for(let ln=0;ln<ee.count;ln++)_e[ln*2]=ee.getX(ln)/Se+.5,_e[ln*2+1]=ee.getY(ln)/Oe+.5;Bt.setAttribute("uv",new Un(_e,2)),Bt.translate(0,0,.02);let Ge=t.finish(st).k,Xe=new We(Bt,[Wt,Ge==="acrylic"||Ge==="metal"?Wt:w]);return Xe.castShadow=Xe.receiveShadow=!0,Xe.position.z=wt,Xe}let Y=null,$=[],J=null,ut="",nt=null,ot=null,vt=null,Lt=[Bs,Bs],tt=[0,0],Z=null,_t=!1,It=k=>$.find(st=>st.d.id===k),zt=k=>{k.traverse(st=>st.geometry?.dispose()),k.clear()};function Ct(k){zt(k.g),k.l=ph(k.d,t),k.box=k.l.length?Xi(k.l):[-.5,.5,-.5,.5],k.e=k.l.length&&k.d.edge&&k.d.edge!=="none"?Mf(k.l):null,k.l.length&&(k.e&&k.g.add(W(k.e,k.d.edge,0)),k.g.add(W(k.l,k.d.fill,k.e?rn:0))),k.h=k.e?rn*2:rn,k.made=Yt(k.d)}let Yt=k=>JSON.stringify([k.type,k.text,k.font,k.shape,k.s,k.flip,k.fill,k.edge,k.paths?.length,k.paths?.[0]?.length]);function ae(){let k=$.map(Se=>Se.l.length?mo(Se.e||Se.l,Se.d):[]);$.forEach((Se,Oe)=>{let Ge=rn;for(let Xe=0;Xe<Oe;Xe++)k[Oe].length&&k[Xe].length&&Math.abs(dM(Os("ctIntersection",k[Oe],k[Xe])))>.004&&(Ge=Math.max(Ge,$[Xe].z+$[Xe].h));Se.z=Ge});let st=JSON.stringify([Y.blank,Y.base,Y.fill,Y.base==="hug"?$.map(Se=>[Se.made,Se.d.x,Se.d.y,Se.d.r]):0]);if(st===ut)return;ut=st;let wt=mh(Y,t,k.filter(Se=>Se.length));J&&(J.geometry.dispose(),x.remove(J)),J=W(wt.l,Y.fill,0),x.add(J),nt&&(zt(nt),x.remove(nt)),nt=qt(t.blanks[Y.blank],wt),nt&&x.add(nt);let Bt=Xi(wt.l),Wt={hook:1.9,ring:2.3,twine:2.2,chain:2.6,reel:1.9}[t.blanks[Y.blank].hang]||0;Lt=[Bt[1]-Bt[0],Bt[3]-Bt[2]+Wt],tt=[(Bt[0]+Bt[1])/2,(Bt[2]+Bt[3]+Wt)/2];let ee=t.blanks[Y.blank].pair,_e=Lt[0]/2+.45;x.position.x=ee?-_e-tt[0]:-tt[0],T.position.x=_e-tt[0],T.visible=!!ee,x.position.z=T.position.z=tt[1],ee&&(Lt[0]=Lt[0]*2+.9),p()}function qt({hang:k,pegs:st},{l:wt,hole:Bt}){if(!Bt&&!st)return null;let Wt=new qe,ee=(Oe,Ge)=>{let Xe=new We(Oe,Ge);return Xe.castShadow=Xe.receiveShadow=!0,Wt.add(Xe),Xe},_e=(Oe,Ge,Xe,ln=60)=>ee(new Di(new Mi(Oe.map(pi=>new q(...pi))),ln,Ge,8),Xe);if(st){let[Oe,Ge,Xe,ln]=Xi(wt),pi=oi=>{let en=Xe;for(;en<ln&&!Cm(wt,oi,en);)en+=.04;return en},mi=(Ge-Oe)*.78;for(let oi=0;oi<st;oi++){let en=(Oe+Ge)/2-mi/2+mi*oi/(st-1),cn=pi(en)+.42,yr=ee(new Qn(.12,.12,.05,20),O);yr.rotation.x=Math.PI/2,yr.position.set(en,cn,rn+.02),_e([[en,cn,rn],[en,cn,rn+.3],[en,cn-.16,rn+.4],[en,cn-.36,rn+.42],[en,cn-.46,rn+.56],[en,cn-.36,rn+.7],[en,cn-.24,rn+.72]],.04,O,30)}}if(!Bt)return Wt;let Se=new qe;return Se.position.set(Bt[0],Bt[1],0),Kt(k,Se),Wt.add(Se),Wt}function Kt(k,st){let wt=(ee,_e)=>{let Se=new We(ee,_e);return Se.castShadow=Se.receiveShadow=!0,st.add(Se),Se},Bt=(ee,_e,Se,Oe=60)=>wt(new Di(new Mi(ee.map(Ge=>new q(...Ge))),Oe,_e,8),Se),Wt=(ee,_e,Se,Oe,Ge)=>{let Xe=wt(new Zr(_e,Se,12,48),Oe);Xe.position.set(0,ee,rn*.7),Xe.rotation.x=Ge};if(k==="hook")Wt(.24,.27,.035,O,.55),Bt([[0,.5,.16],[0,.95,.16],[.12,1.35,.16],[.42,1.5,.16],[.68,1.28,.14],[.72,.8,.1],[.7,.35,.06]],.032,O),wt(new Xn(.09,16,12),O).position.set(0,.72,.16);else if(k==="ring")Wt(.26,.3,.05,F,.55),Wt(.72,.26,.045,F,-.5),Wt(1.5,.72,.07,F,.12);else if(k==="chain"){Wt(.2,.24,.035,O,.55);for(let ee of[-1,1])for(let _e=0;_e<17;_e++){let Se=_e/16,Oe=wt(new Zr(.085,.022,8,18),O);Oe.scale.set(1,1.35,1),Oe.position.set(ee*(.05+1.5*Se+.5*Se*Se),.5+2*Se-.1*Se*Se,.09),Oe.rotation.set(0,_e%2?1.1:.2,-ee*(.65+.15*Se))}}else if(k==="reel"){let ee=wt(new Qn(1.15,1.15,.12,48),H);ee.rotation.x=Math.PI/2,ee.position.set(0,.15,-.07);let _e=new jn(.5,.8,.06);wt(_e,z).position.set(0,1.5,-.05);let Oe=wt(new Qn(.09,.09,.06,20),F);Oe.rotation.x=Math.PI/2,Oe.position.set(0,1.65,.01)}else if(k==="clock"){let ee=(Se,Oe,Ge,Xe)=>{let ln=wt(new jn(Oe,Se,.035),H);ln.position.set(Math.sin(Ge)*(Se/2-.22),Math.cos(Ge)*(Se/2-.22),Xe),ln.rotation.z=-Ge};ee(1.75,.17,-.98,rn*3.4),ee(2.6,.11,1.05,rn*3.8);let _e=wt(new Qn(.16,.16,rn*4,24),H);_e.rotation.x=Math.PI/2,_e.position.z=rn*2.2}else{for(let ee of[-1,1])Bt([[0,-.02,.02],[.1*ee,.25,.2],[.42*ee,1,.1],[.3*ee,1.75,.07],[0,2.05,.08+ee*.02]],.05,U);for(let ee=0;ee<2;ee++)wt(new Xn(.17,20,16),S("wood")).position.set(0,.34+ee*.3,.2)}return st}function re(){T.visible&&((_t||T.children.length!==x.children.length)&&(T.clear(),x.children.forEach(k=>T.add(k.clone(!0))),_t=!1),x.children.forEach((k,st)=>{T.children[st].position.copy(k.position),T.children[st].quaternion.copy(k.quaternion),T.children[st].scale.copy(k.scale)}))}function dt(k,st){let wt=$;Y=k,$=k.pieces.map(Bt=>{let Wt=wt.find(_e=>_e.d.id===Bt.id),ee=!Wt;return Wt||(Wt={g:new qe,z:rn,lift:{x:st||u?0:1.6,v:0},wx:{x:0,v:0},wy:{x:0,v:0}}),Wt.d=Bt,ee&&x.add(Wt.g),Wt.made!==Yt(Bt)&&Ct(Wt),Wt}),wt.filter(Bt=>!$.includes(Bt)).forEach(Bt=>{zt(Bt.g),x.remove(Bt.g)}),ot&&!It(ot)&&(ot=null),vt&&!$.includes(vt.p)&&(vt=null),ae(),$.forEach(Bt=>{Bt.at||=Bt.z}),_t=!0,m.touch()}let ct={x:0,y:.36},At={x:0,y:.36},Vt=1;p=()=>{let k=Math.tan(y.fov*Math.PI/360),st=Math.max((Lt[0]+1.2)/(2*k*y.aspect),(Lt[1]+1.3)/(2*k))/Vt+.6,wt=Math.max(.015,ct.y);y.position.set(st*Math.sin(wt)*Math.sin(ct.x),st*Math.cos(wt),st*Math.sin(wt)*Math.cos(ct.x)),y.lookAt(0,0,0)},d=k=>{let st=!1,wt=1-Math.exp(-k*9);for(let Wt of["x","y"]){let ee=At[Wt]-ct[Wt];Math.abs(ee)>8e-4&&(ct[Wt]+=ee*wt,st=!0)}st&&p();let Bt=!1;return $.forEach(Wt=>{let ee=vt?.p===Wt;Hi(Wt.lift,ee?.5:0,k,260,ee?22:17)&&(Bt=!0),Wt.lift.x<0&&(Wt.lift.x=0,Wt.lift.v<-1.2&&!Wt.quiet&&a("click"),Wt.lift.v*=-.25);let _e=Wt.z-Wt.at;Math.abs(_e)>.001&&(Wt.at+=_e*wt*1.4,Bt=!0),Hi(Wt.wx,0,k,170,13)&&(Bt=!0),Hi(Wt.wy,0,k,170,13)&&(Bt=!0),Wt.g.position.set(Wt.d.x,Wt.d.y,Wt.at+Wt.lift.x+.002),Wt.g.rotation.set(Wt.wx.x,Wt.wy.x,Wt.d.r||0,"XYZ")}),(vt||Ht||it)&&(Bt=!0),re(),yt(),Bt?2:st?1:0};let xt=document.createElement("div");xt.className="bd-ov",xt.innerHTML='<svg aria-hidden="true"><polygon/></svg><button type="button" class="bd-turn" aria-label="Turn and resize. Drag it."><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5"/></svg></button><button type="button" class="bd-del" aria-label="Remove this piece"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><canvas aria-hidden="true"></canvas>',xt.hidden=!1,e.append(xt);let ne=xt.querySelector("polygon"),Gt=xt.querySelector(".bd-turn"),fe=xt.querySelector(".bd-del"),Me=xt.querySelector("canvas"),ce=new q,B=0,bt=(k,st,wt)=>(ce.set(k,st,wt),(B?T:x).updateWorldMatrix(!0,!1),ce.applyMatrix4((B?T:x).matrixWorld).project(y),[(ce.x/2+.5)*e.clientWidth,(.5-ce.y/2)*e.clientHeight]);function yt(){let k=ot&&It(ot);if(xt.classList.toggle("on",!!k),!k)return;let st=.16,[wt,Bt,Wt,ee]=k.box,_e=Math.cos(k.d.r||0),Se=Math.sin(k.d.r||0),Oe=k.at+k.h+k.lift.x,Ge=[[wt-st,ee+st],[Bt+st,ee+st],[Bt+st,Wt-st],[wt-st,Wt-st]].map(([en,cn])=>bt(k.d.x+en*_e-cn*Se,k.d.y+en*Se+cn*_e,Oe));ne.setAttribute("points",Ge.map(en=>en.map(cn=>cn.toFixed(1)).join()).join(" "));let Xe=([en,cn])=>[Math.max(20,Math.min(e.clientWidth-20,en)),Math.max(20,Math.min(e.clientHeight-20,cn))],[ln,pi]=Xe(Ge[1]),[mi,oi]=Xe(Ge[0]);Gt.style.transform=`translate(${ln}px,${pi}px)`,fe.style.transform=`translate(${mi}px,${oi}px)`}let at=new sa,pt=new Nt,oe=new On(new q(0,1,0),0),$t=new q,jt=k=>{let st=b.getBoundingClientRect();pt.set((k.clientX-st.left)/st.width*2-1,1-(k.clientY-st.top)/st.height*2),at.setFromCamera(pt,y)},N=(k,st)=>{if(jt(k),oe.constant=-st,!at.ray.intersectPlane(oe,$t))return null;let wt=B?T:x;return[$t.x-wt.position.x,-($t.z-wt.position.z)]},R=new Map,it=null,Et=null,mt=null,Ht=null,K=!1;function rt(k){if(h)return null;jt(k);for(let[st,wt]of[[0,x],[1,T]]){if(!wt.visible)continue;let Bt=[];$.forEach((ee,_e)=>{(st?wt.children[x.children.indexOf(ee.g)]:ee.g)?.children.forEach(Oe=>{Oe.userData.p=_e,Bt.push(Oe)})});let Wt=at.intersectObjects(Bt,!1)[0];if(Wt)return B=st,$[Wt.object.userData.p]}return null}let et=k=>{ot=k,yt(),m.wake()};function Tt(k){if(k.button)return;if(b.setPointerCapture?.(k.pointerId),R.set(k.pointerId,k),Z){B=0;let wt=N(k,rn);wt&&(T.visible&&wt[0]>Lt[0]/4+.5&&(B=1),mt=[N(k,rn)],Rt());return}if(R.size===2&&ot){let wt=It(ot),[Bt,Wt]=[...R.values()];vt=null,it={p:wt,d:Math.hypot(Bt.clientX-Wt.clientX,Bt.clientY-Wt.clientY),a:Math.atan2(Wt.clientY-Bt.clientY,Wt.clientX-Bt.clientX),s:wt.d.s,r:wt.d.r||0};return}let st=rt(k);if(K=!1,st){let wt=st.at+st.h,Bt=N(k,wt);vt={p:st,z:wt,dx:st.d.x-Bt[0],dy:st.d.y-Bt[1],x:st.d.x,y:st.d.y},ot!==st.d.id&&(ot=st.d.id,i(st.d.id)),b.classList.add("grab"),m.wake()}else Et={x:k.clientX,y:k.clientY,a:At.x,b:At.y}}function Ft(k){if(R.has(k.pointerId)&&R.set(k.pointerId,k),mt){let st=N(k,rn),wt=mt[mt.length-1];st&&Math.hypot(st[0]-wt[0],st[1]-wt[1])>.04&&(mt.push(st),Rt());return}if(it&&R.size===2){let[st,wt]=[...R.values()],Bt=Math.hypot(st.clientX-wt.clientX,st.clientY-wt.clientY),Wt=Math.atan2(wt.clientY-st.clientY,wt.clientX-st.clientX);Mt(it.p,it.s*Bt/it.d,it.r-(Wt-it.a));return}if(vt){let st=N(k,vt.z);if(!st)return;let wt=st[0]+vt.dx,Bt=st[1]+vt.dy;if(!K&&Math.hypot(wt-vt.x,Bt-vt.y)<.06)return;K=!0;let Wt=5;wt=Math.max(-Wt,Math.min(Wt,wt)),Bt=Math.max(-Wt,Math.min(Wt,Bt));let ee=Math.abs(wt)<.09;ee&&!vt.snap&&a("tick"),vt.snap=ee,ee&&(wt=0);let _e=vt.p;_e.wy.v+=(wt-_e.d.x)*5,_e.wx.v-=(Bt-_e.d.y)*5,_e.wy.v=Math.max(-5,Math.min(5,_e.wy.v)),_e.wx.v=Math.max(-5,Math.min(5,_e.wx.v)),_e.d.x=wt,_e.d.y=Bt,m.wake();return}Et&&(!K&&Math.hypot(k.clientX-Et.x,k.clientY-Et.y)>5&&(K=!0),At.x=Math.max(-1.3,Math.min(1.3,Et.a-(k.clientX-Et.x)*.006)),At.y=Math.max(0,Math.min(1.15,Et.b-(k.clientY-Et.y)*.005)),m.wake())}function V(k){if(R.delete(k.pointerId),b.classList.remove("grab"),mt){let st=mt;mt=null,Rt(),r(st);return}if(it){it=null,Dt(),j();return}if(vt){let st=vt;vt=null,K&&(ae(),j()),m.wake();return}Et&&!K&&k.type==="pointerup"&&(ot=null,i(null),yt(),m.wake()),Et=null}let j=()=>{$.forEach(k=>{for(let st of["x","y","r","s"])k.d[st]&&(k.d[st]=Math.round(k.d[st]*1e3)/1e3)}),s(Y)};function Mt(k,st,wt){st=Math.max(.25,Math.min(3.4,st));let Bt=Math.round(wt/(Math.PI/12))*(Math.PI/12);Math.abs(wt-Bt)<.05&&(wt=Bt);let Wt=st/(k.cut||=k.d.s);k.g.scale.set(Wt,Wt,1);let ee=st/k.d.s;k.box=k.box.map(_e=>_e*ee),k.d.s=st,k.d.r=wt,m.wake()}function Dt(){$.forEach(k=>{k.cut&&(k.cut=0,k.g.scale.set(1,1,1),Ct(k))}),_t=!0,ae(),m.wake()}b.addEventListener("pointerdown",Tt),b.addEventListener("pointermove",Ft),b.addEventListener("pointerup",V),b.addEventListener("pointercancel",V);let Xt=k=>{k.pointerType==="mouse"&&!R.size&&(b.style.cursor=Z?"crosshair":rt(k)?"move":"grab")},Zt=0;b.addEventListener("pointermove",k=>{Zt||(Zt=setTimeout(()=>{Zt=0,Xt(k)},120))}),Gt.addEventListener("pointerdown",k=>{let st=It(ot);if(!st)return;k.preventDefault(),Gt.setPointerCapture(k.pointerId);let wt=N(k,st.at+st.h),Bt=wt[0]-st.d.x,Wt=wt[1]-st.d.y;Ht={p:st,d:Math.hypot(Bt,Wt)||.1,a:Math.atan2(Wt,Bt),s:st.d.s,r:st.d.r||0}}),Gt.addEventListener("pointermove",k=>{if(!Ht)return;let st=Ht.p,wt=N(k,st.at+st.h),Bt=wt[0]-st.d.x,Wt=wt[1]-st.d.y;Mt(st,Ht.s*Math.hypot(Bt,Wt)/Ht.d,Ht.r+Math.atan2(Wt,Bt)-Ht.a)});let me=()=>{Ht&&(Ht=null,Dt(),j(),a("click"))};Gt.addEventListener("pointerup",me),Gt.addEventListener("pointercancel",me),fe.addEventListener("click",()=>{let k=ot;k&&(Y.pieces=Y.pieces.filter(st=>st.id!==k),ot=null,a("pop"),dt(Y),s(Y),i(null))});function Rt(){let k=e.clientWidth,st=e.clientHeight,wt=Math.min(2,devicePixelRatio||1);Me.width!==k*wt&&(Me.width=k*wt,Me.height=st*wt);let Bt=Me.getContext("2d");if(Bt.setTransform(wt,0,0,wt,0,0),Bt.clearRect(0,0,k,st),!mt)return;let Wt=bt(0,0,rn),ee=bt(1,0,rn);if(Bt.lineWidth=Math.max(2,(ee[0]-Wt[0])*Z.w),Bt.lineCap=Bt.lineJoin="round",Bt.strokeStyle=Z.color,Bt.beginPath(),mt.forEach((_e,Se)=>{let Oe=bt(_e[0],_e[1],rn);Se?Bt.lineTo(...Oe):Bt.moveTo(Oe[0],Oe[1]+.01)}),mt.length===1){let _e=bt(mt[0][0],mt[0][1],rn);Bt.lineTo(_e[0]+.1,_e[1])}Bt.stroke()}let xe=new ResizeObserver(()=>requestAnimationFrame(yt));xe.observe(e);let ie={load:dt,select:et,get picked(){return ot},recut:()=>{Dt()},pen:k=>{Z=k,b.style.cursor=k?"crosshair":"",k&&(At.x=0,At.y=.02,et(null))},nudge(k,st){let wt=It(ot);wt&&(wt.d.x+=k,wt.d.y+=st,ae(),j(),m.wake())},spin(k,st){let wt=It(ot);wt&&Mt(wt,st??wt.d.s,k??wt.d.r??0)},settle(){Dt(),j()},view:k=>{[At.x,At.y]={top:[0,.02],front:[0,.36],tilt:[-.62,.98]}[k],u&&(Object.assign(ct,At),p()),m.wake()},zoom:k=>{Vt=Math.max(.8,Math.min(2.2,Vt*k)),p(),m.wake()},snapshot(k,st,wt=16){let Bt=[ct.x,ct.y,Vt];ct.x=-.12,ct.y=.36,Vt=1,$.forEach(ee=>{ee.lift.x=0,ee.at=ee.z,ee.g.position.set(ee.d.x,ee.d.y,ee.z+.002),ee.g.rotation.set(0,0,ee.d.r||0)}),re();let Wt=m.photo(k,st,wt);return[ct.x,ct.y,Vt]=Bt,m.size(),Wt},dispose(){xe.disconnect(),clearTimeout(Zt),Object.values(A).forEach(k=>k.dispose()),m.dispose(),xt.remove()}};return m.size(),ie.ready=m.begin(),l?.(ie),ie}function _M(e,t){let n=new bn.default.ClipperOffset(2,6),i=new bn.default.Paths;e.forEach(p=>n.AddPath(ds(p.length>1?p:[p[0],[p[0][0]+.01,p[0][1]]]),bn.default.JoinType.jtRound,bn.default.EndType.etOpenRound)),n.Execute(i,t/2*ge);let s=Os("ctUnion",i,[]),[r,a,l,h]=Xi(s),u=(r+a)/2,d=(l+h)/2;return{x:u,y:d,paths:s.map(p=>p.flatMap(m=>[Math.round((m.X-u*ge)/10),Math.round((m.Y-d*ge)/10)]))}}var Am=new Map,Em=e=>{let t=Am.get(e);if(!t){let n=Pm({blank:"sign",base:"circle",fill:"white",pieces:[{type:"shape",shape:e,x:0,y:0,r:0,s:1,fill:"black",edge:"none"}]},{shapes:GXS.shapes,bases:GXS.bases,blanks:GX.blanks,finish:i=>FIN[i]||FIN.white},!0);Am.set(e,t={p:new Path2D(n.list[0].d),w:n.w,h:n.h})}return t};hf((e,t,n)=>{let i=Em(e),s=new Path2D;return s.addPath(i.p,new DOMMatrix([t/i.w,0,0,n/i.h,-t/2,-n/2])),s},e=>{let t=Em(e);return t.w/t.h});function Pm(e,t,n){let i=t.blanks[e.blank],s=(e.mm||i.mm)/Bs,r=g=>t.finish(g),a=[],l=[];for(let g of e.pieces){let y=ph(g,t);if(!y.length)continue;let b=g.edge&&g.edge!=="none"?Mf(y):null;b&&l.push([mo(b,g),r(g.edge)]),l.push([mo(y,g),r(g.fill)]),a.push(mo(b||y,g))}n||l.unshift([mh(e,t,a).l,r(e.fill)]);let[h,u,d,p]=Xi(l.flatMap(g=>g[0])),m=g=>+g.toFixed(2);return{w:m((u-h)*s),h:m((p-d)*s),list:l.map(([g,y])=>({f:y,d:g.map(b=>"M"+b.map(v=>`${m((v.X/ge-h)*s)} ${m((p-v.Y/ge)*s)}`).join("L")+"Z").join("")}))}}var Tn=Va(xa());var Bn=Va(xa());var Ef=[300,284],yh=[426,312],Us=4,yM=.6,zs=e=>+e.toFixed(2),Cf=e=>["metal","glitter","acrylic"].includes(e.k),ms=e=>{let t=1e12,n=-1e12,i=1e12,s=-1e12;for(let r of e)for(let a of r)t=Math.min(t,a.X),n=Math.max(n,a.X),i=Math.min(i,a.Y),s=Math.max(s,a.Y);return[t/ge,n/ge,i/ge,s/ge]},go=(e,t,n)=>{let i=new Bn.default.Clipper,s=new Bn.default.Paths;return i.AddPaths(t,Bn.default.PolyType.ptSubject,!0),i.AddPaths(n,Bn.default.PolyType.ptClip,!0),i.Execute(Bn.default.ClipType[e],s,Bn.default.PolyFillType.pftNonZero,Bn.default.PolyFillType.pftNonZero),s},Tf=e=>Math.abs(e.reduce((t,n)=>t+Bn.default.Clipper.Area(n),0)),Wi=e=>e.map(t=>t.map(n=>({X:-n.Y,Y:n.X}))),Ua=14,bf=4,ps=6.5;function vM(e,t,n){let i=Ua-ps,s=Math.asin(bf/ps),r=[[e-bf*.9,t]];for(let a=0;a<=26;a++){let l=-Math.PI/2-s-(Math.PI*2-s*2)*a/26;r.push([e+ps*Math.cos(l),t+i+ps*Math.sin(l)])}return r.push([e+bf*.9,t]),r.map(([a,l])=>({X:Math.round(e*n+(a-e)*n),Y:Math.round(t*n+(l-t)*n)}))}var ks=Math.round,Pf=(e,t,n,i,s)=>[[e,n],[t,n],[t,i],[e,i]].map(([r,a])=>({X:ks(r*s),Y:ks(a*s)})),xh=(e,t)=>ms(e).map(n=>n*ge/t),Dm=(e,t,n)=>{let[i,s]=xh(e,n);return go("ctIntersection",e,[Pf(i-1,s+1,t-2/n,t+2/n,n)]).map(r=>r.map(a=>a.X/n)).map(r=>[Math.min(...r),Math.max(...r)]).sort((r,a)=>r[0]-a[0])};function wf(e,t,n,i){let s=[];for(let[r,a]of Dm(e,t,n)){let l=a-r;if(l<ps*2+8)continue;let h=Math.max(1,ks(l/90));for(let u=0;u<h;u++)for(let d of[0,12,-12,24,-24,36,-36]){let p=r+l*(u+.5)/h+d,m=[Pf(p-ps-3.5,p+ps+3.5,t-3,t+Ua+3.5,n)];if(!(i.some(g=>Math.abs(g-p)<ps+6)||s.some(g=>Math.abs(g-p)<ps*2+8)||Tf(go("ctDifference",m,e))>.002*Tf(m))){s.push(p);break}}}return s.sort((r,a)=>r-a)}function Im(e,t,n,i){let[s,r,a,l]=xh(e,n),h=ks(t*n),u=ks((s-50)*n),d=ks((r+50)*n),p=[{X:u,Y:h},...i.flatMap(m=>vM(m,t,n).map((g,y,b)=>y===0||y===b.length-1?{X:g.X,Y:h}:g)),{X:d,Y:h}];return[a-50,l+50].map(m=>{let g=[...p,{X:d,Y:ks(m*n)},{X:u,Y:ks(m*n)}];return go("ctIntersection",e,[Bn.default.Clipper.Orientation(g)?g:g.reverse()])})}var xM=(e,t)=>e<=t+.01?1:1+Math.ceil((e-t)/(t-Ua)-.001);function Rm(e,t,n){let[,,i,s]=xh(e,n),r=xM(s-i,t),a=[],l=i;for(let h=1;h<r;h++){let u=l+t-Ua,d=Math.max(l+20,s-t-(r-1-h)*(t-Ua)),p=Math.max(d,Math.min(u,i+(s-i)*h/r));if(!wf(e,p,n,[]).length){let m=1e9;for(let g=0;g<=30;g++){let y=d+(u-d)*g/30,b=Dm(e,y,n).reduce((v,[x,T])=>v+T-x,0)+Math.abs(y-p)*.02;b<m&&(m=b,p=y)}}a.push(p),l=p}return a}function gh(e,t,n,i){let s=Rm(e,n,i),[r,a,l,h]=xh(e,i),u=[l-1,...s,h+1],d=u.slice(1).map((g,y)=>Rm(Wi(go("ctIntersection",e,[Pf(r-1,a+1,u[y],g,i)])),t,i)),p=e,m=[];return s.forEach((g,y)=>{let[b,v]=Im(p,g,i,wf(p,g,i,[...d[y],...d[y+1]]));m.push(b),p=v}),m.push(p),m.flatMap((g,y)=>{let b=Wi(g),v=[];for(let x of d[y]){let[T,A]=Im(b,x,i,wf(b,x,i,[]));v.push(T),b=A}return[...v,b].map(Af)})}var Af=e=>Wi(Wi(Wi(e)));function Fm(e,t,n){let i=ge/t,[s,r,a,l]=ms(e).map(m=>m*t);if(r-s<=n[0]+.01&&l-a<=n[1]+.01)return null;if(r-s<=n[1]+.01&&l-a<=n[0]+.01)return{turn:1,list:[Wi(e)]};let h=Wi(e),[u,d]=n;return[[0,gh(e,u,d,i)],[0,gh(h,d,u,i).map(Af)],[1,gh(h,u,d,i)],[1,gh(Wi(h),d,u,i).map(Af)]].map(([m,g])=>({turn:m,list:g.filter(y=>Tf(y)>4*i*i)})).reduce((m,g)=>g.list.length<m.list.length?g:m)}function MM(e,t,n){let i=new Bn.default.PolyTree,s=new Bn.default.Clipper,r=[];s.AddPaths(e,Bn.default.PolyType.ptSubject,!0),s.Execute(Bn.default.ClipType.ctUnion,i,Bn.default.PolyFillType.pftNonZero,Bn.default.PolyFillType.pftNonZero);let a=T=>{for(let A of T.Childs())r.push([A.Contour(),...A.Childs().map(E=>E.Contour())]),A.Childs().forEach(a)};if(a(i),r.length<2)return[e];let[l,h,u,d]=ms(e),p=h-l>=d-u,m=T=>{let A=ms(T);return p?A[0]:-A[3]},g=T=>{let A=ms(T),E=(A[1]-A[0])*t,I=(A[3]-A[2])*t;return E<=n[0]&&I<=n[1]||E<=n[1]&&I<=n[0]};r.sort((T,A)=>m(T)-m(A));let y=r.map(T=>ms(T)),b=T=>T?p?y[T][0]-Math.max(...y.slice(0,T).map(A=>A[1])):Math.min(...y.slice(0,T).map(A=>A[2]))-y[T][3]:0,v=[[0,0,-1]];for(let T=1;T<=r.length;T++){v[T]=[1e9,0,T-1];for(let A=T-1;A>=0&&!(A<T-1&&!g(r.slice(A,T).flat()));A--){let E=v[A][0]+1,I=v[A][1]+b(A)*t;(E<v[T][0]||E===v[T][0]&&I>v[T][1])&&(v[T]=[E,I,A])}}let x=[];for(let T=r.length;T>0;T=v[T][2])x.unshift(r.slice(v[T][2],T).flat());return x}var Nm=(e,t,n)=>{let i=n||Cf(e.f)||e.f.k==="wood"&&!e.f.dark&&!e.g?.length&&!e.art?yh:Ef;if(!Fm(e.l,t,i))return[e];let s=MM(e.l,t,i);return s.flatMap((r,a)=>SM({...e,l:r,n:s.length>1?`${e.n} (part ${a+1} of ${s.length})`:e.n},t,i))},SM=(e,t,n)=>{let i=Fm(e.l,t,n);if(!i)return[e];let s=e.g?.length?i.turn?Wi(e.g):e.g:[],r=e.art?.map(a=>({...a,l:i.turn?Wi(a.l):a.l}));return i.list.map((a,l)=>({...e,l:a,g:s.length?go("ctIntersection",s,a):[],turned:i.turn,...r?{art:r.map(h=>({...h,l:go("ctIntersection",h.l,a)})).filter(h=>h.l.length)}:{},n:i.list.length>1?`${e.n} (puzzle piece ${l+1} of ${i.list.length})`:e.n,puzzle:i.list.length>1}))};function Lm(e,t,n){let i=new Map,s=n?yh:Ef;for(let a of e){let l=ms(a.l),h={...a,o:l,w:(l[1]-l[0])*t,h:(l[3]-l[2])*t},u=Cf(a.f)?a.f.n:"";i.has(u)||i.set(u,[]),i.get(u).push(h)}let r=[];for(let[a,l]of i){let h=a?yh:s,u=Math.max(h[0],...l.map(v=>v.w)),d=Math.max(h[1],...l.map(v=>v.h)),p=null,m=0,g=0,y=0,b=()=>{p={mat:a,parts:[],w:0,h:0},r.push(p),m=g=y=0};b();for(let v of l)m&&m+v.w>u+.01&&(m=0,g+=y+Us,y=0),g&&g+v.h>d+.01&&b(),p.parts.push({...v,x:m,y:g}),p.w=Math.max(p.w,m+v.w),p.h=Math.max(p.h,g+v.h),m+=v.w+Us,y=Math.max(y,v.h)}return r}var _h=96/25.4,vh=(e,t,n,i=1)=>e.map(s=>"M"+s.map(r=>`${zs(((r.X/ge-t.o[0])*n+t.x)*i)} ${zs(((t.o[3]-r.Y/ge)*n+t.y)*i)}`).join("L")+"Z").join(""),bM=(e,t,n)=>`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${zs(e.w)}mm" height="${zs(e.h)}mm" viewBox="0 0 ${zs(e.w*_h)} ${zs(e.h*_h)}">
${e.parts.map(i=>{let s=i.n.replace(/[&<>"]/g,"");return`<g id="${s.replace(/[^\w]+/g,"-")}"><title>${s}</title>${n&&i.g?.length?`<path fill="none" stroke="#0000FF" stroke-width="0.38" d="${vh(i.g,i,t,_h)}"/>`:""}<path fill="none" stroke="#FF0000" stroke-width="0.38" d="${vh(i.l,i,t,_h)}"/></g>
`}).join("")}</svg>
`;function TM(e,t){let n=Math.min(11.811023622047244,9e3/Math.max(e.w,e.h),Math.sqrt(4e7/(e.w*e.h))),i=document.createElement("canvas");i.width=Math.round(e.w*n),i.height=Math.round(e.h*n);let s=i.getContext("2d"),r=!1;s.scale(i.width/e.w,i.height/e.h),s.lineJoin="round";for(let a of e.parts.flatMap(l=>[l,...(l.art||[]).map(h=>({...l,f:h.f,l:h.l,g:null,thin:1}))])){let l=a,h=l.f;if(!(h.k==="wood"&&!h.dark)){r=!0;let d=h.c,p=h.k==="pattern"?dr(h.p,!l.tile).color:h.k==="wood"?Ns("walnut"):null;if(p){let[g,y]=(l.tile||(h.k==="wood"?[6,3]:[9.7,6.2])).map(v=>v*(l.by||1));d=s.createPattern(p,"repeat");let b=new DOMMatrix([1,0,0,1,l.x-l.o[0]*t,l.y+l.o[3]*t]);l.turned&&b.rotateSelf(-90),d.setTransform(b.translateSelf(-g*t/2,-y*t/2).scaleSelf(g*t/p.width,y*t/p.height))}let m=new Path2D(vh(l.l,l,t));s.fillStyle=s.strokeStyle=d,s.lineWidth=yM*2,s.fill(m,"evenodd"),l.thin||s.stroke(m)}l.g?.length&&(r=!0,s.strokeStyle="#8A7A6C",s.lineWidth=.25,s.stroke(new Path2D(vh(l.g,l,t))))}return r?{canvas:i,dpi:i.width/e.w*25.4}:null}var wM=(e,t,n)=>{let i=e.flatMap(l=>Nm(l,t,n)),s=l=>{let h=ms(l.l);return h[3]-h[2]},r=Lm(i,t,n),a=Lm([...i].sort((l,h)=>s(h)-s(l)),t,n);return a.length<r.length?a:r},If=(e,t,n)=>wM(e,t,n).map(i=>Bm(i,t,n)),AM=(e,t)=>{let{parts:n,k:i}=Sf(e,t);return If(n,i,e.kit)};function EM(e){let t=[],n=(r,a)=>r.x<a.x+a.w-.01&&a.x<r.x+r.w-.01&&r.y<a.y+a.h-.01&&a.y<r.y+r.h-.01,i=(r,a)=>r.x>=a.x-.01&&r.y>=a.y-.01&&r.x+r.w<=a.x+a.w+.01&&r.y+r.h<=a.y+a.h+.01,s=e.map(r=>{let a=ms(r.l);return{...r,o:a,w:a[1]-a[0],h:a[3]-a[2],mat:Cf(r.f)?r.f.n:""}}).sort((r,a)=>Math.max(a.w,a.h)-Math.max(r.w,r.h)||a.w*a.h-r.w*r.h);for(let r of s){let a=r.mat?yh:Ef,l=r.w+Us,h=r.h+Us,u=null;for(let g of t)if(g.mat===r.mat){for(let y of g.free)if(l<=y.w+.01&&h<=y.h+.01){let b=Math.min(y.w-l,y.h-h);(!u||b<u.spare)&&(u={s:g,r:y,spare:b})}if(u)break}if(!u){let g={mat:r.mat,parts:[],w:0,h:0,free:[{x:0,y:0,w:Math.max(a[0],r.w)+Us,h:Math.max(a[1],r.h)+Us}]};t.push(g),u={s:g,r:g.free[0]}}let{s:d,r:p}=u,m={x:p.x,y:p.y,w:l,h};d.parts.push({...r,x:m.x,y:m.y}),d.w=Math.max(d.w,m.x+r.w),d.h=Math.max(d.h,m.y+r.h),d.free=d.free.flatMap(g=>n(g,m)?[{...g,w:m.x-g.x},{...g,x:m.x+l,w:g.x+g.w-m.x-l},{...g,h:m.y-g.y},{...g,y:m.y+h,h:g.y+g.h-m.y-h}].filter(y=>y.w>Us&&y.h>Us):[g]),d.free=d.free.filter((g,y)=>!d.free.some((b,v)=>y!==v&&i(g,b)&&(!i(b,g)||v<y)))}return t}var Bm=(e,t,n)=>({w:zs(e.w),h:zs(e.h),mat:e.mat,puzzle:e.parts.some(i=>i.puzzle),svg:bM(e,t,n),print:()=>e.mat||n?null:TM(e,t)}),CM=(e,t,n)=>EM(e.flatMap(i=>{let{parts:s,k:r}=i.clip?vf(i.clip,t.fonts||t,i.mm,n):Sf(i.board,t),a=h=>h.map(u=>u.map(d=>({X:Math.round(d.X*r),Y:Math.round(d.Y*r)}))),l=s.flatMap(h=>Nm(h,r)).map(h=>({...h,n:`${i.no} ${h.n}`,by:r,l:a(h.l),g:h.g?.length?a(h.g):h.g,...h.art?{art:h.art.map(u=>({...u,l:a(u.l)}))}:{}}));return Array.from({length:i.qty},()=>l).flat()})).map(i=>Bm(i,1)),Om=e=>If(e,1),PM=(e,t,n,i)=>{let{parts:s,k:r}=vf(e,t,n,i);return If(s,r)};var Vs=(e,t,n)=>{let i=new Tn.default.Clipper,s=new Tn.default.Paths;return i.AddPaths(t,Tn.default.PolyType.ptSubject,!0),n.length&&i.AddPaths(n,Tn.default.PolyType.ptClip,!0),i.Execute(Tn.default.ClipType[e],s,Tn.default.PolyFillType.pftNonZero,Tn.default.PolyFillType.pftNonZero),s},yo=e=>{let t=1e12,n=-1e12,i=1e12,s=-1e12;for(let r of e)for(let a of r)t=Math.min(t,a.X),n=Math.max(n,a.X),i=Math.min(i,a.Y),s=Math.max(s,a.Y);return[t/ge,n/ge,i/ge,s/ge]},_o=e=>e.filter(t=>Tn.default.Clipper.Orientation(t)),Mh=(e,t,n,i=48)=>Array.from({length:i},(s,r)=>({X:Math.round((e+n*Math.cos(r/i*Math.PI*2))*ge),Y:Math.round((t+n*Math.sin(r/i*Math.PI*2))*ge)})),km=e=>e.map(([t,n])=>({X:Math.round(t*ge),Y:Math.round(n*ge)})),Sh=e=>_o(e).length,IM=e=>Tn.default.Clipper.CleanPolygons(e,40).filter(t=>t.length>2),gs=(e,t)=>{let n=new Tn.default.ClipperOffset(2,30),i=new Tn.default.Paths;return n.AddPaths(e,Tn.default.JoinType.jtRound,Tn.default.EndType.etClosedPolygon),n.Execute(i,t*ge),IM(i)};function RM(e,t){let n=e.lines.filter(r=>r.text.trim()).map(r=>{let a=t[r.font]||t.brush,l=[],h=0;if(e.space)for(let d of r.text){let p=gr(a,d),m=a[d]?.a||0;p.forEach(g=>l.push(g.map(([y,b])=>[y+h,b]))),h+=m+e.space*1e3}else l.push(...gr(a,r.text));let u=r.s||1;return l.length?_r(l.map(d=>d.map(([p,m])=>({X:Math.round(p*u*10),Y:Math.round(m*u*10)})))):null}).filter(Boolean),i=0,s=[];for(let r of n){let[a,l,h,u]=yo(r),d=u-h,p=-(a+l)/2*ge,m=s.length?(i-u-(e.leading??.12)*d)*ge:-u*ge;s.push(...r.map(g=>g.map(y=>({X:Math.round(y.X+p),Y:Math.round(y.Y+m)})))),i=h+m/ge}return s.length?Vs("ctUnion",s,[]):s}function Um(e,t,n){let i=Math.min(2.5,t*.8),s=v=>Sh(v)<2&&Sh(gs(v,-i))<2,r=_o(gs(e,t));if(s(r))return r;let a=v=>_o(gs(_o(gs(e,t+v)),-v)),l=n*.45,h=1,u=a(h),d=0;for(;!s(u)&&h<l;)d=h,h=Math.min(l,h*2),u=a(h);if(s(u)){for(let v=0;v<3;v++){let x=(d+h)/2,T=a(x);s(T)?(h=x,u=T):d=x}return u}let p=_o(r),m=[],g=v=>{let[x,T,A,E]=yo([v]);return[(x+T)/2,(A+E)/2]},y=Math.max(2.5,t*.8),b=[p.shift()];for(;p.length;){let v=null;for(let w of p)for(let O of b){let[F,U]=g(w),[H,z]=g(O),W=Math.hypot(F-H,U-z);(!v||W<v.D)&&(v={D:W,p:w,a:[F,U],b:[H,z]})}let[x,T]=v.a,[A,E]=v.b,I=v.D||1,C=-(E-T)/I*y,S=(A-x)/I*y;m.push(km([[x+C,T+S],[A+C,E+S],[A-C,E-S],[x-C,T-S]])),b.push(v.p),p=p.filter(w=>w!==v.p)}return r=Vs("ctUnion",[...r,...m.map(v=>Tn.default.Clipper.Orientation(v)?v:v.reverse())],[]),_o(gs(gs(r,1),-1))}function zm(e,t){let n=RM(e,t.fonts);if(!n.length)return null;let[i,s]=yo(n),r=e.b1,a=e.edge2&&e.edge2!=="none"?e.b2:0,l=Math.max(5,e.mm-2*(r+a))/(s-i),h=Tn.default.Clipper.CleanPolygons(Vs("ctUnion",n.map(S=>S.map(w=>({X:Math.round(w.X*l),Y:Math.round(w.Y*l)}))),[]),40).filter(S=>S.length>2),[,,u,d]=yo(h),p=d-u,m=Um(h,r,p),g=a?Um(m,a,p):null,y=g||m,[b,v,x,T]=yo(y),A=S=>({...t.finish(S),dark:S==="walnut"}),E=(S,w)=>{let O=w?x:T,F=w?.2:-.2;for(let U=0;U<4e3&&!y.some(H=>Tn.default.Clipper.PointInPolygon({X:S*ge,Y:Math.round(O*ge)},H));U++)O+=F;return O};if(e.extra==="ring"){let S=b+Math.max(3.4,Math.min(8,(v-b)*.06)),w=E(S)+1.2;y=Vs("ctDifference",Vs("ctUnion",y,[Mh(S,w,5)]),[Mh(S,w,2.2)])}if(e.extra==="hang"){let S=[b+(v-b)*.28,b+(v-b)*.72].map(w=>[w,E(w)+.8]);y=Vs("ctDifference",Vs("ctUnion",y,S.map(([w,O])=>Mh(w,O,6))),S.map(([w,O])=>Mh(w,O,2.4)))}if(e.extra==="cake"){let S=[b+(v-b)*.3,b+(v-b)*.7].map(w=>{let O=E(w,!0)+4;return km([[w-3,O],[w-3,x-62],[w,x-74],[w+3,x-62],[w+3,O]])}).map(w=>Tn.default.Clipper.Orientation(w)?w:w.reverse());y=Vs("ctUnion",y,S)}let I={n:"Letters, "+A(e.ink).n,f:A(e.ink),l:h},C=[];return e.flat?C.push({n:"Name, all one piece",f:A(g?e.edge2:e.edge),l:y,art:[...g?[{l:m,f:A(e.edge)}]:[],{l:h,f:I.f}]}):g?C.push({n:"Outside border, "+A(e.edge2).n,f:A(e.edge2),l:y,g:gs(m,-.5)},{n:"Border, "+A(e.edge).n,f:A(e.edge),l:m,g:gs(h,-.4)},I):C.push({n:"Border, "+A(e.edge).n,f:A(e.edge),l:y,g:gs(h,-.4)},I),{k:1,parts:C,layers:[[y,A(g?e.edge2:e.edge)],...g?[[m,A(e.edge)]]:[],[h,I.f]],apart:Sh(h)>1,pieces:Sh(y)}}function LM(e,t){let n=zm(e,t);if(!n)return null;let[i,s,r,a]=yo(n.layers[0][0]),l=h=>+h.toFixed(2);return{w:l(s-i),h:l(a-r),pieces:n.pieces,layers:n.layers.map(([h,u])=>({f:u,d:h.map(d=>"M"+d.map(p=>`${l(p.X/ge-i)} ${l(a-p.Y/ge)}`).join("L")+"Z").join("")}))}}var DM=(e,t)=>{let n=zm(e,t);return n?Om(n.parts):[]};function FM(e,{mode:t="lines",level:n=.14,bold:i=.03}={}){let s=Math.min(1,720/Math.max(e.width,e.height)),r=Math.max(8,Math.round(e.width*s)),a=Math.max(8,Math.round(e.height*s)),l=document.createElement("canvas");l.width=r,l.height=a;let h=l.getContext("2d",{willReadFrequently:!0});h.fillStyle="#fff",h.fillRect(0,0,r,a),h.drawImage(e,0,0,r,a);let u=h.getImageData(0,0,r,a).data,d=r*a,p=new Float32Array(d),m=new Uint32Array(256);for(let tt=0;tt<d;tt++)p[tt]=Math.min(u[tt*4],u[tt*4+1],u[tt*4+2]),m[p[tt]|0]++;let g=255;for(let tt=0;g>0&&tt<d*.12;g--)tt+=m[g];let y=new Float64Array((r+1)*(a+1));for(let tt=0;tt<a;tt++){let Z=0;for(let _t=0;_t<r;_t++)Z+=p[tt*r+_t],y[(tt+1)*(r+1)+_t+1]=y[tt*(r+1)+_t+1]+Z}let b=Math.round(Math.max(r,a)/9),v=new Uint8Array(d);for(let tt=0;tt<a;tt++)for(let Z=0;Z<r;Z++){let _t=Math.max(0,Z-b),It=Math.min(r,Z+b+1),zt=Math.max(0,tt-b),Ct=Math.min(a,tt+b+1),Yt=(y[Ct*(r+1)+It]-y[zt*(r+1)+It]-y[Ct*(r+1)+_t]+y[zt*(r+1)+_t])/((It-_t)*(Ct-zt));(p[tt*r+Z]<Yt*(1-n)||p[tt*r+Z]<g*(.62-n))&&(v[tt*r+Z]=1)}let x=new Int32Array(d),T=[];for(let tt=0;tt<d;tt++)if(v[tt]&&!x[tt]){let Z=T.length+1,_t=[tt],It=0,zt=0;for(x[tt]=Z;_t.length;){let Ct=_t.pop(),Yt=Ct%r,ae=Ct/r|0;It++,(!Yt||!ae||Yt===r-1||ae===a-1)&&zt++;for(let qt=-1;qt<2;qt++)for(let Kt=-1;Kt<2;Kt++){let re=Yt+qt,dt=ae+Kt;if(re<0||dt<0||re>=r||dt>=a)continue;let ct=dt*r+re;v[ct]&&!x[ct]&&(x[ct]=Z,_t.push(ct))}}T.push({n:It,rim:zt})}let A=tt=>tt.rim>2&&tt.rim*tt.rim>tt.n*1.5,E=Math.max(0,...T.filter(tt=>!A(tt)).map(tt=>tt.n)),I=T.map(tt=>tt.n>Math.max(22,E*.012)&&(!A(tt)||!E)),C=(tt,Z)=>tt>=0&&Z>=0&&tt<r&&Z<a&&x[Z*r+tt]>0&&I[x[Z*r+tt]-1],S=new Map,w=(tt,Z)=>Z*(r+1)+tt,O=(tt,Z)=>{let _t=S.get(tt);_t?_t.push(Z):S.set(tt,[Z])};for(let tt=0;tt<a;tt++)for(let Z=0;Z<r;Z++)C(Z,tt)&&(C(Z,tt-1)||O(w(Z,tt),w(Z+1,tt)),C(Z+1,tt)||O(w(Z+1,tt),w(Z+1,tt+1)),C(Z,tt+1)||O(w(Z+1,tt+1),w(Z,tt+1)),C(Z-1,tt)||O(w(Z,tt+1),w(Z,tt)));let F=[];for(let[tt,Z]of S)for(;Z.length;){let _t=[],It=tt;do{_t.push([It%(r+1),It/(r+1)|0]);let zt=S.get(It);if(!zt?.length)break;It=zt.pop()}while(It!==tt);_t.length>7&&F.push(_t)}let U=tt=>{let Z=tt.length,_t=Math.min(4,Z/6|0);return tt.map((It,zt)=>{let Ct=0,Yt=0,ae=0;for(let qt=-_t;qt<=_t;qt++){let Kt=tt[(zt+qt+Z)%Z],re=_t+1-Math.abs(qt);Ct+=Kt[0]*re,Yt+=Kt[1]*re,ae+=re}return[Ct/ae,Yt/ae]})},H=(tt,Z)=>{let _t=new Uint8Array(tt.length),It=[[0,tt.length-1]];for(_t[0]=_t[tt.length-1]=1;It.length;){let[zt,Ct]=It.pop(),Yt=0,ae=0,[qt,Kt]=tt[zt],re=tt[Ct][0]-qt,dt=tt[Ct][1]-Kt,ct=Math.hypot(re,dt)||1e-6;for(let At=zt+1;At<Ct;At++){let Vt=ct<.01?Math.hypot(tt[At][0]-qt,tt[At][1]-Kt):Math.abs(dt*(tt[At][0]-qt)-re*(tt[At][1]-Kt))/ct;Vt>Yt&&(Yt=Vt,ae=At)}Yt>Z&&(_t[ae]=1,It.push([zt,ae],[ae,Ct]))}return tt.filter((zt,Ct)=>_t[Ct])},z=tt=>tt.reduce((Z,_t,It)=>{let zt=tt[(It+1)%tt.length];return Z+_t[0]*zt[1]-zt[0]*_t[1]},0)/2,W=F.map(tt=>H(U(tt),.5)).filter(tt=>tt.length>3);if(t==="solid"&&(W=W.filter(tt=>z(tt)>0)),!W.length)return null;let Y=W.flat().map(tt=>tt[0]),$=W.flat().map(tt=>tt[1]),J=Math.min(...Y),ut=Math.max(...Y),nt=Math.min(...$),ot=Math.max(...$),vt=3.6/Math.max(ut-J,ot-nt),Lt=_r(W.map(tt=>tt.map(Z=>({X:Math.round((Z[0]-(J+ut)/2)*vt*ge),Y:Math.round(((nt+ot)/2-Z[1])*vt*ge)})).reverse()));return i&&(Lt=di(Lt,i*Math.max(.3,Math.min(1,1.6*Math.min(ut-J,ot-nt)/Math.max(ut-J,ot-nt))))),Lt.map(tt=>tt.flatMap(Z=>[Math.round(Z.X/10),Math.round(Z.Y/10)]))}export{AM as boardSheets,mM as boardSize,nM as boolLoops,rM as clipLines,PM as clipSheets,gM as createBoard,oM as createStudio,uM as createWaxBar,Pm as flatParts,dr as front,iM as growLoops,CM as manySheets,DM as nameSheets,LM as nameView,sM as strokeLoops,_M as strokePiece,FM as trace,xm as weldLoops,Ns as woodTile,pM as wordWidth};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
