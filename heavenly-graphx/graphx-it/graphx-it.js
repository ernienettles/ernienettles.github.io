var Ef=Object.create;var th=Object.defineProperty;var Pf=Object.getOwnPropertyDescriptor;var Cf=Object.getOwnPropertyNames;var If=Object.getPrototypeOf,Rf=Object.prototype.hasOwnProperty;var Lf=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Df=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Cf(t))!Rf.call(n,r)&&r!==e&&th(n,r,{get:()=>t[r],enumerable:!(i=Pf(t,r))||i.enumerable});return n};var Nf=(n,t,e)=>(e=n!=null?Ef(If(n)):{},Df(t||!n||!n.__esModule?th(e,"default",{value:n,enumerable:!0}):e,n));var hf=Lf((NS,al)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof al<"u"&&al.exports?(al.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var r={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?r.chrome=1:r.chrome=0,i.indexOf("chromium")!=-1?r.chromium=1:r.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?r.safari=1:r.safari=0,i.indexOf("firefox")!=-1?r.firefox=1:r.firefox=0,i.indexOf("firefox/17")!=-1?r.firefox17=1:r.firefox17=0,i.indexOf("firefox/15")!=-1?r.firefox15=1:r.firefox15=0,i.indexOf("firefox/3")!=-1?r.firefox3=1:r.firefox3=0,i.indexOf("opera")!=-1?r.opera=1:r.opera=0,i.indexOf("msie 10")!=-1?r.msie10=1:r.msie10=0,i.indexOf("msie 9")!=-1?r.msie9=1:r.msie9=0,i.indexOf("msie 8")!=-1?r.msie8=1:r.msie8=0,i.indexOf("msie 7")!=-1?r.msie7=1:r.msie7=0,i.indexOf("msie ")!=-1?r.msie=1:r.msie=0,n.biginteger_used=null;var a,l=0xdeadbeefcafe,u=(l&16777215)==15715070;function h(s,o,c){n.biginteger_used=1,s!=null&&(typeof s=="number"&&typeof o>"u"?this.fromInt(s):typeof s=="number"?this.fromNumber(s,o,c):o==null&&typeof s!="string"?this.fromString(s,256):this.fromString(s,o))}function f(){return new h(null,void 0,void 0)}function p(s,o,c,d,m,b){for(;--b>=0;){var E=o*this[s++]+c[d]+m;m=Math.floor(E/67108864),c[d++]=E&67108863}return m}function _(s,o,c,d,m,b){for(var E=o&32767,z=o>>15;--b>=0;){var U=this[s]&32767,it=this[s++]>>15,Mt=z*U+it*E;U=E*U+((Mt&32767)<<15)+c[d]+(m&1073741823),m=(U>>>30)+(Mt>>>15)+z*it+(m>>>30),c[d++]=U&1073741823}return m}function g(s,o,c,d,m,b){for(var E=o&16383,z=o>>14;--b>=0;){var U=this[s]&16383,it=this[s++]>>14,Mt=z*U+it*E;U=E*U+((Mt&16383)<<14)+c[d]+m,m=(U>>28)+(Mt>>14)+z*it,c[d++]=U&268435455}return m}u&&e=="Microsoft Internet Explorer"?(h.prototype.am=_,a=30):u&&e!="Netscape"?(h.prototype.am=p,a=26):(h.prototype.am=g,a=28),h.prototype.DB=a,h.prototype.DM=(1<<a)-1,h.prototype.DV=1<<a;var x=52;h.prototype.FV=Math.pow(2,x),h.prototype.F1=x-a,h.prototype.F2=2*a-x;var v="0123456789abcdefghijklmnopqrstuvwxyz",P=new Array,M,y;for(M=48,y=0;y<=9;++y)P[M++]=y;for(M=97,y=10;y<36;++y)P[M++]=y;for(M=65,y=10;y<36;++y)P[M++]=y;function L(s){return v.charAt(s)}function O(s,o){var c=P[s.charCodeAt(o)];return c??-1}function I(s){for(var o=this.t-1;o>=0;--o)s[o]=this[o];s.t=this.t,s.s=this.s}function D(s){this.t=1,this.s=s<0?-1:0,s>0?this[0]=s:s<-1?this[0]=s+this.DV:this.t=0}function w(s){var o=f();return o.fromInt(s),o}function S(s,o){var c;if(o==16)c=4;else if(o==8)c=3;else if(o==256)c=8;else if(o==2)c=1;else if(o==32)c=5;else if(o==4)c=2;else{this.fromRadix(s,o);return}this.t=0,this.s=0;for(var d=s.length,m=!1,b=0;--d>=0;){var E=c==8?s[d]&255:O(s,d);if(E<0){s.charAt(d)=="-"&&(m=!0);continue}m=!1,b==0?this[this.t++]=E:b+c>this.DB?(this[this.t-1]|=(E&(1<<this.DB-b)-1)<<b,this[this.t++]=E>>this.DB-b):this[this.t-1]|=E<<b,b+=c,b>=this.DB&&(b-=this.DB)}c==8&&(s[0]&128)!=0&&(this.s=-1,b>0&&(this[this.t-1]|=(1<<this.DB-b)-1<<b)),this.clamp(),m&&h.ZERO.subTo(this,this)}function R(){for(var s=this.s&this.DM;this.t>0&&this[this.t-1]==s;)--this.t}function k(s){if(this.s<0)return"-"+this.negate().toString(s);var o;if(s==16)o=4;else if(s==8)o=3;else if(s==2)o=1;else if(s==32)o=5;else if(s==4)o=2;else return this.toRadix(s);var c=(1<<o)-1,d,m=!1,b="",E=this.t,z=this.DB-E*this.DB%o;if(E-- >0)for(z<this.DB&&(d=this[E]>>z)>0&&(m=!0,b=L(d));E>=0;)z<o?(d=(this[E]&(1<<z)-1)<<o-z,d|=this[--E]>>(z+=this.DB-o)):(d=this[E]>>(z-=o)&c,z<=0&&(z+=this.DB,--E)),d>0&&(m=!0),m&&(b+=L(d));return m?b:"0"}function F(){var s=f();return h.ZERO.subTo(this,s),s}function H(){return this.s<0?this.negate():this}function X(s){var o=this.s-s.s;if(o!=0)return o;var c=this.t;if(o=c-s.t,o!=0)return this.s<0?-o:o;for(;--c>=0;)if((o=this[c]-s[c])!=0)return o;return 0}function B(s){var o=1,c;return(c=s>>>16)!=0&&(s=c,o+=16),(c=s>>8)!=0&&(s=c,o+=8),(c=s>>4)!=0&&(s=c,o+=4),(c=s>>2)!=0&&(s=c,o+=2),(c=s>>1)!=0&&(s=c,o+=1),o}function Y(){return this.t<=0?0:this.DB*(this.t-1)+B(this[this.t-1]^this.s&this.DM)}function J(s,o){var c;for(c=this.t-1;c>=0;--c)o[c+s]=this[c];for(c=s-1;c>=0;--c)o[c]=0;o.t=this.t+s,o.s=this.s}function et(s,o){for(var c=s;c<this.t;++c)o[c-s]=this[c];o.t=Math.max(this.t-s,0),o.s=this.s}function Z(s,o){var c=s%this.DB,d=this.DB-c,m=(1<<d)-1,b=Math.floor(s/this.DB),E=this.s<<c&this.DM,z;for(z=this.t-1;z>=0;--z)o[z+b+1]=this[z]>>d|E,E=(this[z]&m)<<c;for(z=b-1;z>=0;--z)o[z]=0;o[b]=E,o.t=this.t+b+1,o.s=this.s,o.clamp()}function at(s,o){o.s=this.s;var c=Math.floor(s/this.DB);if(c>=this.t){o.t=0;return}var d=s%this.DB,m=this.DB-d,b=(1<<d)-1;o[0]=this[c]>>d;for(var E=c+1;E<this.t;++E)o[E-c-1]|=(this[E]&b)<<m,o[E-c]=this[E]>>d;d>0&&(o[this.t-c-1]|=(this.s&b)<<m),o.t=this.t-c,o.clamp()}function Q(s,o){for(var c=0,d=0,m=Math.min(s.t,this.t);c<m;)d+=this[c]-s[c],o[c++]=d&this.DM,d>>=this.DB;if(s.t<this.t){for(d-=s.s;c<this.t;)d+=this[c],o[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<s.t;)d-=s[c],o[c++]=d&this.DM,d>>=this.DB;d-=s.s}o.s=d<0?-1:0,d<-1?o[c++]=this.DV+d:d>0&&(o[c++]=d),o.t=c,o.clamp()}function lt(s,o){var c=this.abs(),d=s.abs(),m=c.t;for(o.t=m+d.t;--m>=0;)o[m]=0;for(m=0;m<d.t;++m)o[m+c.t]=c.am(0,d[m],o,m,0,c.t);o.s=0,o.clamp(),this.s!=s.s&&h.ZERO.subTo(o,o)}function Tt(s){for(var o=this.abs(),c=s.t=2*o.t;--c>=0;)s[c]=0;for(c=0;c<o.t-1;++c){var d=o.am(c,o[c],s,2*c,0,1);(s[c+o.t]+=o.am(c+1,2*o[c],s,2*c+1,d,o.t-c-1))>=o.DV&&(s[c+o.t]-=o.DV,s[c+o.t+1]=1)}s.t>0&&(s[s.t-1]+=o.am(c,o[c],s,2*c,0,1)),s.s=0,s.clamp()}function Pt(s,o,c){var d=s.abs();if(!(d.t<=0)){var m=this.abs();if(m.t<d.t){o?.fromInt(0),c!=null&&this.copyTo(c);return}c==null&&(c=f());var b=f(),E=this.s,z=s.s,U=this.DB-B(d[d.t-1]);U>0?(d.lShiftTo(U,b),m.lShiftTo(U,c)):(d.copyTo(b),m.copyTo(c));var it=b.t,Mt=b[it-1];if(Mt!=0){var gt=Mt*(1<<this.F1)+(it>1?b[it-2]>>this.F2:0),St=this.FV/gt,Qt=(1<<this.F1)/gt,ce=1<<this.F2,ne=c.t,de=ne-it,Ie=o??f();for(b.dlShiftTo(de,Ie),c.compareTo(Ie)>=0&&(c[c.t++]=1,c.subTo(Ie,c)),h.ONE.dlShiftTo(it,Ie),Ie.subTo(b,b);b.t<it;)b[b.t++]=0;for(;--de>=0;){var ln=c[--ne]==Mt?this.DM:Math.floor(c[ne]*St+(c[ne-1]+ce)*Qt);if((c[ne]+=b.am(0,ln,c,de,0,it))<ln)for(b.dlShiftTo(de,Ie),c.subTo(Ie,c);c[ne]<--ln;)c.subTo(Ie,c)}o!=null&&(c.drShiftTo(it,o),E!=z&&h.ZERO.subTo(o,o)),c.t=it,c.clamp(),U>0&&c.rShiftTo(U,c),E<0&&h.ZERO.subTo(c,c)}}}function Kt(s){var o=f();return this.abs().divRemTo(s,null,o),this.s<0&&o.compareTo(h.ZERO)>0&&s.subTo(o,o),o}function st(s){this.m=s}function Rt(s){return s.s<0||s.compareTo(this.m)>=0?s.mod(this.m):s}function zt(s){return s}function $t(s){s.divRemTo(this.m,null,s)}function Lt(s,o,c){s.multiplyTo(o,c),this.reduce(c)}function Xt(s,o){s.squareTo(o),this.reduce(o)}st.prototype.convert=Rt,st.prototype.revert=zt,st.prototype.reduce=$t,st.prototype.mulTo=Lt,st.prototype.sqrTo=Xt;function Vt(){if(this.t<1)return 0;var s=this[0];if((s&1)==0)return 0;var o=s&3;return o=o*(2-(s&15)*o)&15,o=o*(2-(s&255)*o)&255,o=o*(2-((s&65535)*o&65535))&65535,o=o*(2-s*o%this.DV)%this.DV,o>0?this.DV-o:-o}function At(s){this.m=s,this.mp=s.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<s.DB-15)-1,this.mt2=2*s.t}function Ot(s){var o=f();return s.abs().dlShiftTo(this.m.t,o),o.divRemTo(this.m,null,o),s.s<0&&o.compareTo(h.ZERO)>0&&this.m.subTo(o,o),o}function Zt(s){var o=f();return s.copyTo(o),this.reduce(o),o}function rt(s){for(;s.t<=this.mt2;)s[s.t++]=0;for(var o=0;o<this.m.t;++o){var c=s[o]&32767,d=c*this.mpl+((c*this.mph+(s[o]>>15)*this.mpl&this.um)<<15)&s.DM;for(c=o+this.m.t,s[c]+=this.m.am(0,d,s,o,0,this.m.t);s[c]>=s.DV;)s[c]-=s.DV,s[++c]++}s.clamp(),s.drShiftTo(this.m.t,s),s.compareTo(this.m)>=0&&s.subTo(this.m,s)}function ct(s,o){s.squareTo(o),this.reduce(o)}function yt(s,o,c){s.multiplyTo(o,c),this.reduce(c)}At.prototype.convert=Ot,At.prototype.revert=Zt,At.prototype.reduce=rt,At.prototype.mulTo=yt,At.prototype.sqrTo=ct;function Ut(){return(this.t>0?this[0]&1:this.s)==0}function bt(s,o){if(s>4294967295||s<1)return h.ONE;var c=f(),d=f(),m=o.convert(this),b=B(s)-1;for(m.copyTo(c);--b>=0;)if(o.sqrTo(c,d),(s&1<<b)>0)o.mulTo(d,m,c);else{var E=c;c=d,d=E}return o.revert(c)}function ee(s,o){var c;return s<256||o.isEven()?c=new st(o):c=new At(o),this.exp(s,c)}h.prototype.copyTo=I,h.prototype.fromInt=D,h.prototype.fromString=S,h.prototype.clamp=R,h.prototype.dlShiftTo=J,h.prototype.drShiftTo=et,h.prototype.lShiftTo=Z,h.prototype.rShiftTo=at,h.prototype.subTo=Q,h.prototype.multiplyTo=lt,h.prototype.squareTo=Tt,h.prototype.divRemTo=Pt,h.prototype.invDigit=Vt,h.prototype.isEven=Ut,h.prototype.exp=bt,h.prototype.toString=k,h.prototype.negate=F,h.prototype.abs=H,h.prototype.compareTo=X,h.prototype.bitLength=Y,h.prototype.mod=Kt,h.prototype.modPowInt=ee,h.ZERO=w(0),h.ONE=w(1);function Wt(){var s=f();return this.copyTo(s),s}function fe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function ge(){return this.t==0?this.s:this[0]<<24>>24}function ve(){return this.t==0?this.s:this[0]<<16>>16}function A(s){return Math.floor(Math.LN2*this.DB/Math.log(s))}function nt(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function dt(s){if(s==null&&(s=10),this.signum()==0||s<2||s>36)return"0";var o=this.chunkSize(s),c=Math.pow(s,o),d=w(c),m=f(),b=f(),E="";for(this.divRemTo(d,m,b);m.signum()>0;)E=(c+b.intValue()).toString(s).substr(1)+E,m.divRemTo(d,m,b);return b.intValue().toString(s)+E}function j(s,o){this.fromInt(0),o==null&&(o=10);for(var c=this.chunkSize(o),d=Math.pow(o,c),m=!1,b=0,E=0,z=0;z<s.length;++z){var U=O(s,z);if(U<0){s.charAt(z)=="-"&&this.signum()==0&&(m=!0);continue}E=o*E+U,++b>=c&&(this.dMultiply(d),this.dAddOffset(E,0),b=0,E=0)}b>0&&(this.dMultiply(Math.pow(o,b)),this.dAddOffset(E,0)),m&&h.ZERO.subTo(this,this)}function K(s,o,c){if(typeof o=="number")if(s<2)this.fromInt(1);else for(this.fromNumber(s,c),this.testBit(s-1)||this.bitwiseTo(h.ONE.shiftLeft(s-1),ut,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(o);)this.dAddOffset(2,0),this.bitLength()>s&&this.subTo(h.ONE.shiftLeft(s-1),this);else{var d=new Array,m=s&7;d.length=(s>>3)+1,o.nextBytes(d),m>0?d[0]&=(1<<m)-1:d[0]=0,this.fromString(d,256)}}function Bt(){var s=this.t,o=new Array;o[0]=this.s;var c=this.DB-s*this.DB%8,d,m=0;if(s-- >0)for(c<this.DB&&(d=this[s]>>c)!=(this.s&this.DM)>>c&&(o[m++]=d|this.s<<this.DB-c);s>=0;)c<8?(d=(this[s]&(1<<c)-1)<<8-c,d|=this[--s]>>(c+=this.DB-8)):(d=this[s]>>(c-=8)&255,c<=0&&(c+=this.DB,--s)),(d&128)!=0&&(d|=-256),m==0&&(this.s&128)!=(d&128)&&++m,(m>0||d!=this.s)&&(o[m++]=d);return o}function mt(s){return this.compareTo(s)==0}function Ft(s){return this.compareTo(s)<0?this:s}function N(s){return this.compareTo(s)>0?this:s}function T(s,o,c){var d,m,b=Math.min(s.t,this.t);for(d=0;d<b;++d)c[d]=o(this[d],s[d]);if(s.t<this.t){for(m=s.s&this.DM,d=b;d<this.t;++d)c[d]=o(this[d],m);c.t=this.t}else{for(m=this.s&this.DM,d=b;d<s.t;++d)c[d]=o(m,s[d]);c.t=s.t}c.s=o(this.s,s.s),c.clamp()}function q(s,o){return s&o}function _t(s){var o=f();return this.bitwiseTo(s,q,o),o}function ut(s,o){return s|o}function It(s){var o=f();return this.bitwiseTo(s,ut,o),o}function Ct(s,o){return s^o}function ht(s){var o=f();return this.bitwiseTo(s,Ct,o),o}function ft(s,o){return s&~o}function Nt(s){var o=f();return this.bitwiseTo(s,ft,o),o}function jt(){for(var s=f(),o=0;o<this.t;++o)s[o]=this.DM&~this[o];return s.t=this.t,s.s=~this.s,s}function G(s){var o=f();return s<0?this.rShiftTo(-s,o):this.lShiftTo(s,o),o}function pt(s){var o=f();return s<0?this.lShiftTo(-s,o):this.rShiftTo(s,o),o}function wt(s){if(s==0)return-1;var o=0;return(s&65535)==0&&(s>>=16,o+=16),(s&255)==0&&(s>>=8,o+=8),(s&15)==0&&(s>>=4,o+=4),(s&3)==0&&(s>>=2,o+=2),(s&1)==0&&++o,o}function Dt(){for(var s=0;s<this.t;++s)if(this[s]!=0)return s*this.DB+wt(this[s]);return this.s<0?this.t*this.DB:-1}function Ht(s){for(var o=0;s!=0;)s&=s-1,++o;return o}function Yt(){for(var s=0,o=this.s&this.DM,c=0;c<this.t;++c)s+=Ht(this[c]^o);return s}function ae(s){var o=Math.floor(s/this.DB);return o>=this.t?this.s!=0:(this[o]&1<<s%this.DB)!=0}function Et(s,o){var c=h.ONE.shiftLeft(s);return this.bitwiseTo(c,o,c),c}function _e(s){return this.changeBit(s,ut)}function se(s){return this.changeBit(s,ft)}function qt(s){return this.changeBit(s,Ct)}function ye(s,o){for(var c=0,d=0,m=Math.min(s.t,this.t);c<m;)d+=this[c]+s[c],o[c++]=d&this.DM,d>>=this.DB;if(s.t<this.t){for(d+=s.s;c<this.t;)d+=this[c],o[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<s.t;)d+=s[c],o[c++]=d&this.DM,d>>=this.DB;d+=s.s}o.s=d<0?-1:0,d>0?o[c++]=d:d<-1&&(o[c++]=this.DV+d),o.t=c,o.clamp()}function Oe(s){var o=f();return this.addTo(s,o),o}function an(s){var o=f();return this.subTo(s,o),o}function Zr(s){var o=f();return this.multiplyTo(s,o),o}function Ns(){var s=f();return this.squareTo(s),s}function gl(s){var o=f();return this.divRemTo(s,o,null),o}function Jr(s){var o=f();return this.divRemTo(s,null,o),o}function Kr(s){var o=f(),c=f();return this.divRemTo(s,o,c),new Array(o,c)}function Xn(s){this[this.t]=this.am(0,s-1,this,0,0,this.t),++this.t,this.clamp()}function Os(s,o){if(s!=0){for(;this.t<=o;)this[this.t++]=0;for(this[o]+=s;this[o]>=this.DV;)this[o]-=this.DV,++o>=this.t&&(this[this.t++]=0),++this[o]}}function ni(){}function Fs(s){return s}function Hi(s,o,c){s.multiplyTo(o,c)}function $r(s,o){s.squareTo(o)}ni.prototype.convert=Fs,ni.prototype.revert=Fs,ni.prototype.mulTo=Hi,ni.prototype.sqrTo=$r;function jr(s){return this.exp(s,new ni)}function vi(s,o,c){var d=Math.min(this.t+s.t,o);for(c.s=0,c.t=d;d>0;)c[--d]=0;var m;for(m=c.t-this.t;d<m;++d)c[d+this.t]=this.am(0,s[d],c,d,0,this.t);for(m=Math.min(s.t,o);d<m;++d)this.am(0,s[d],c,d,0,o-d);c.clamp()}function _l(s,o,c){--o;var d=c.t=this.t+s.t-o;for(c.s=0;--d>=0;)c[d]=0;for(d=Math.max(o-this.t,0);d<s.t;++d)c[this.t+d-o]=this.am(o-d,s[d],c,0,0,this.t+d-o);c.clamp(),c.drShiftTo(1,c)}function Wn(s){this.r2=f(),this.q3=f(),h.ONE.dlShiftTo(2*s.t,this.r2),this.mu=this.r2.divide(s),this.m=s}function Qr(s){if(s.s<0||s.t>2*this.m.t)return s.mod(this.m);if(s.compareTo(this.m)<0)return s;var o=f();return s.copyTo(o),this.reduce(o),o}function xl(s){return s}function yl(s){for(s.drShiftTo(this.m.t-1,this.r2),s.t>this.m.t+1&&(s.t=this.m.t+1,s.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);s.compareTo(this.r2)<0;)s.dAddOffset(1,this.m.t+1);for(s.subTo(this.r2,s);s.compareTo(this.m)>=0;)s.subTo(this.m,s)}function vl(s,o){s.squareTo(o),this.reduce(o)}function to(s,o,c){s.multiplyTo(o,c),this.reduce(c)}Wn.prototype.convert=Qr,Wn.prototype.revert=xl,Wn.prototype.reduce=yl,Wn.prototype.mulTo=to,Wn.prototype.sqrTo=vl;function C(s,o){var c=s.bitLength(),d,m=w(1),b;if(c<=0)return m;c<18?d=1:c<48?d=3:c<144?d=4:c<768?d=5:d=6,c<8?b=new st(o):o.isEven()?b=new Wn(o):b=new At(o);var E=new Array,z=3,U=d-1,it=(1<<d)-1;if(E[1]=b.convert(this),d>1){var Mt=f();for(b.sqrTo(E[1],Mt);z<=it;)E[z]=f(),b.mulTo(Mt,E[z-2],E[z]),z+=2}var gt=s.t-1,St,Qt=!0,ce=f(),ne;for(c=B(s[gt])-1;gt>=0;){for(c>=U?St=s[gt]>>c-U&it:(St=(s[gt]&(1<<c+1)-1)<<U-c,gt>0&&(St|=s[gt-1]>>this.DB+c-U)),z=d;(St&1)==0;)St>>=1,--z;if((c-=z)<0&&(c+=this.DB,--gt),Qt)E[St].copyTo(m),Qt=!1;else{for(;z>1;)b.sqrTo(m,ce),b.sqrTo(ce,m),z-=2;z>0?b.sqrTo(m,ce):(ne=m,m=ce,ce=ne),b.mulTo(ce,E[St],m)}for(;gt>=0&&(s[gt]&1<<c)==0;)b.sqrTo(m,ce),ne=m,m=ce,ce=ne,--c<0&&(c=this.DB-1,--gt)}return b.revert(m)}function W(s){var o=this.s<0?this.negate():this.clone(),c=s.s<0?s.negate():s.clone();if(o.compareTo(c)<0){var d=o;o=c,c=d}var m=o.getLowestSetBit(),b=c.getLowestSetBit();if(b<0)return o;for(m<b&&(b=m),b>0&&(o.rShiftTo(b,o),c.rShiftTo(b,c));o.signum()>0;)(m=o.getLowestSetBit())>0&&o.rShiftTo(m,o),(m=c.getLowestSetBit())>0&&c.rShiftTo(m,c),o.compareTo(c)>=0?(o.subTo(c,o),o.rShiftTo(1,o)):(c.subTo(o,c),c.rShiftTo(1,c));return b>0&&c.lShiftTo(b,c),c}function ot(s){if(s<=0)return 0;var o=this.DV%s,c=this.s<0?s-1:0;if(this.t>0)if(o==0)c=this[0]%s;else for(var d=this.t-1;d>=0;--d)c=(o*c+this[d])%s;return c}function tt(s){var o=s.isEven();if(this.isEven()&&o||s.signum()==0)return h.ZERO;for(var c=s.clone(),d=this.clone(),m=w(1),b=w(0),E=w(0),z=w(1);c.signum()!=0;){for(;c.isEven();)c.rShiftTo(1,c),o?((!m.isEven()||!b.isEven())&&(m.addTo(this,m),b.subTo(s,b)),m.rShiftTo(1,m)):b.isEven()||b.subTo(s,b),b.rShiftTo(1,b);for(;d.isEven();)d.rShiftTo(1,d),o?((!E.isEven()||!z.isEven())&&(E.addTo(this,E),z.subTo(s,z)),E.rShiftTo(1,E)):z.isEven()||z.subTo(s,z),z.rShiftTo(1,z);c.compareTo(d)>=0?(c.subTo(d,c),o&&m.subTo(E,m),b.subTo(z,b)):(d.subTo(c,d),o&&E.subTo(m,E),z.subTo(b,z))}if(d.compareTo(h.ONE)!=0)return h.ZERO;if(z.compareTo(s)>=0)return z.subtract(s);if(z.signum()<0)z.addTo(s,z);else return z;return z.signum()<0?z.add(s):z}var $=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],kt=(1<<26)/$[$.length-1];function te(s){var o,c=this.abs();if(c.t==1&&c[0]<=$[$.length-1]){for(o=0;o<$.length;++o)if(c[0]==$[o])return!0;return!1}if(c.isEven())return!1;for(o=1;o<$.length;){for(var d=$[o],m=o+1;m<$.length&&d<kt;)d*=$[m++];for(d=c.modInt(d);o<m;)if(d%$[o++]==0)return!1}return c.millerRabin(s)}function Gt(s){var o=this.subtract(h.ONE),c=o.getLowestSetBit();if(c<=0)return!1;var d=o.shiftRight(c);s=s+1>>1,s>$.length&&(s=$.length);for(var m=f(),b=0;b<s;++b){m.fromInt($[Math.floor(Math.random()*$.length)]);var E=m.modPow(d,this);if(E.compareTo(h.ONE)!=0&&E.compareTo(o)!=0){for(var z=1;z++<c&&E.compareTo(o)!=0;)if(E=E.modPowInt(2,this),E.compareTo(h.ONE)==0)return!1;if(E.compareTo(o)!=0)return!1}}return!0}h.prototype.chunkSize=A,h.prototype.toRadix=dt,h.prototype.fromRadix=j,h.prototype.fromNumber=K,h.prototype.bitwiseTo=T,h.prototype.changeBit=Et,h.prototype.addTo=ye,h.prototype.dMultiply=Xn,h.prototype.dAddOffset=Os,h.prototype.multiplyLowerTo=vi,h.prototype.multiplyUpperTo=_l,h.prototype.modInt=ot,h.prototype.millerRabin=Gt,h.prototype.clone=Wt,h.prototype.intValue=fe,h.prototype.byteValue=ge,h.prototype.shortValue=ve,h.prototype.signum=nt,h.prototype.toByteArray=Bt,h.prototype.equals=mt,h.prototype.min=Ft,h.prototype.max=N,h.prototype.and=_t,h.prototype.or=It,h.prototype.xor=ht,h.prototype.andNot=Nt,h.prototype.not=jt,h.prototype.shiftLeft=G,h.prototype.shiftRight=pt,h.prototype.getLowestSetBit=Dt,h.prototype.bitCount=Yt,h.prototype.testBit=ae,h.prototype.setBit=_e,h.prototype.clearBit=se,h.prototype.flipBit=qt,h.prototype.add=Oe,h.prototype.subtract=an,h.prototype.multiply=Zr,h.prototype.divide=gl,h.prototype.remainder=Jr,h.prototype.divideAndRemainder=Kr,h.prototype.modPow=C,h.prototype.modInverse=tt,h.prototype.pow=jr,h.prototype.gcd=W,h.prototype.isProbablePrime=te,h.prototype.square=Ns;var vt=h;vt.prototype.IsNegative=function(){return this.compareTo(vt.ZERO)==-1},vt.op_Equality=function(s,o){return s.compareTo(o)==0},vt.op_Inequality=function(s,o){return s.compareTo(o)!=0},vt.op_GreaterThan=function(s,o){return s.compareTo(o)>0},vt.op_LessThan=function(s,o){return s.compareTo(o)<0},vt.op_Addition=function(s,o){return new vt(s,void 0,void 0).add(new vt(o,void 0,void 0))},vt.op_Subtraction=function(s,o){return new vt(s,void 0,void 0).subtract(new vt(o,void 0,void 0))},vt.Int128Mul=function(s,o){return new vt(s,void 0,void 0).multiply(new vt(o,void 0,void 0))},vt.op_Division=function(s,o){return s.divide(o)},vt.prototype.ToDouble=function(){return parseFloat(this.toString())};var re=function(s,o){var c;if(typeof Object.getOwnPropertyNames>"u"){for(c in o.prototype)(typeof s.prototype[c]>"u"||s.prototype[c]===Object.prototype[c])&&(s.prototype[c]=o.prototype[c]);for(c in o)typeof s[c]>"u"&&(s[c]=o[c]);s.$baseCtor=o}else{for(var d=Object.getOwnPropertyNames(o.prototype),m=0;m<d.length;m++)typeof Object.getOwnPropertyDescriptor(s.prototype,d[m])>"u"&&Object.defineProperty(s.prototype,d[m],Object.getOwnPropertyDescriptor(o.prototype,d[m]));for(c in o)typeof s[c]>"u"&&(s[c]=o[c]);s.$baseCtor=o}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var s=arguments;this.X=0,this.Y=0,s.length===1?(this.X=s[0].X,this.Y=s[0].Y):s.length===2&&(this.X=s[0],this.Y=s[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(s){this.X=s.X,this.Y=s.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(s,o){this.X=s,this.Y=o},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var s=!0,o=this.m_Parent;o!==null;)s=!s,o=o.m_Parent;return s},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(s){var o=this.m_Childs.length;this.m_Childs.push(s),s.m_Parent=this,s.m_Index=o},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var s=0,o=this.m_AllPolys.length;s<o;s++)this.m_AllPolys[s]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var s=this.m_AllPolys.length;return s>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&s--,s},re(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(s){return Math.abs(s)},n.Math_Max_Int32_Int32=function(s,o){return Math.max(s,o)},r.msie||r.opera||r.safari?n.Cast_Int32=function(s){return s|0}:n.Cast_Int32=function(s){return~~s},typeof Number.toInteger>"u"&&(Number.toInteger=null),r.chrome?n.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):~~s}:r.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(s){return Number.toInteger(s)}:r.msie7||r.msie8?n.Cast_Int64=function(s){return parseInt(s,10)}:r.msie?n.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):s|0}:n.Cast_Int64=function(s){return s<0?Math.ceil(s):Math.floor(s)},n.Clear=function(s){s.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var s=arguments,o=s.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,o===3)this.X=s[0],this.Y=s[1],this.Z=s[2];else if(o===2)this.X=s[0],this.Y=s[1],this.Z=0;else if(o===1)if(s[0]instanceof n.DoublePoint){var c=s[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y),this.Z=0}else{var d=s[0];typeof d.Z>"u"&&(d.Z=0),this.X=d.X,this.Y=d.Y,this.Z=d.Z}else this.X=0,this.Y=0,this.Z=0;else if(o===2)this.X=s[0],this.Y=s[1];else if(o===1)if(s[0]instanceof n.DoublePoint){var c=s[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y)}else{var d=s[0];this.X=d.X,this.Y=d.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(s,o){return s.X===o.X&&s.Y===o.Y},n.IntPoint.op_Inequality=function(s,o){return s.X!==o.X||s.Y!==o.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(s){this.X=s.X,this.Y=s.Y,n.use_xyz&&(typeof s.Z>"u"?this.Z=0:this.Z=s.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(s){this.X=n.Clipper.Round(s.X),this.Y=n.Clipper.Round(s.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(s,o,c){this.X=s,this.Y=o,n.use_xyz&&(typeof c>"u"?this.Z=0:this.Z=c)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var s=arguments,o=s.length;if(o===4)this.left=s[0],this.top=s[1],this.right=s[2],this.bottom=s[3];else if(o===1){var c=s[0];this.left=c.left,this.top=c.top,this.right=c.right,this.bottom=c.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(s){this.left=s.left,this.top=s.top,this.right=s.right,this.bottom=s.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(s,o,c,d){this.left=s,this.top=o,this.right=c,this.bottom=d},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(s,o){var c=o.Pt.Y-s.Pt.Y;return c>0?1:c<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(s){return s>-n.ClipperBase.tolerance&&s<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(s){return s.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(s,o){var c=o;do{if(n.IntPoint.op_Equality(c.Pt,s))return!0;c=c.Next}while(c!==o);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(s,o,c,d){return d?s.X===o.X&&s.Y===o.Y||s.X===c.X&&s.Y===c.Y||s.X>o.X==s.X<c.X&&s.Y>o.Y==s.Y<c.Y&&vt.op_Equality(vt.Int128Mul(s.X-o.X,c.Y-o.Y),vt.Int128Mul(c.X-o.X,s.Y-o.Y)):s.X===o.X&&s.Y===o.Y||s.X===c.X&&s.Y===c.Y||s.X>o.X==s.X<c.X&&s.Y>o.Y==s.Y<c.Y&&(s.X-o.X)*(c.Y-o.Y)===(c.X-o.X)*(s.Y-o.Y)},n.ClipperBase.prototype.PointOnPolygon=function(s,o,c){for(var d=o;;){if(this.PointOnLineSegment(s,d.Pt,d.Next.Pt,c))return!0;if(d=d.Next,d===o)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var s=arguments,o=s.length,c,d,m,b,E,z,U;return o===3?(c=s[0],d=s[1],U=s[2],U?vt.op_Equality(vt.Int128Mul(c.Delta.Y,d.Delta.X),vt.Int128Mul(c.Delta.X,d.Delta.Y)):n.Cast_Int64(c.Delta.Y*d.Delta.X)===n.Cast_Int64(c.Delta.X*d.Delta.Y)):o===4?(m=s[0],b=s[1],E=s[2],U=s[3],U?vt.op_Equality(vt.Int128Mul(m.Y-b.Y,b.X-E.X),vt.Int128Mul(m.X-b.X,b.Y-E.Y)):n.Cast_Int64((m.Y-b.Y)*(b.X-E.X))-n.Cast_Int64((m.X-b.X)*(b.Y-E.Y))===0):(m=s[0],b=s[1],E=s[2],z=s[3],U=s[4],U?vt.op_Equality(vt.Int128Mul(m.Y-b.Y,E.X-z.X),vt.Int128Mul(m.X-b.X,E.Y-z.Y)):n.Cast_Int64((m.Y-b.Y)*(E.X-z.X))-n.Cast_Int64((m.X-b.X)*(E.Y-z.Y))===0)},n.ClipperBase.SlopesEqual3=function(s,o,c){return c?vt.op_Equality(vt.Int128Mul(s.Delta.Y,o.Delta.X),vt.Int128Mul(s.Delta.X,o.Delta.Y)):n.Cast_Int64(s.Delta.Y*o.Delta.X)===n.Cast_Int64(s.Delta.X*o.Delta.Y)},n.ClipperBase.SlopesEqual4=function(s,o,c,d){return d?vt.op_Equality(vt.Int128Mul(s.Y-o.Y,o.X-c.X),vt.Int128Mul(s.X-o.X,o.Y-c.Y)):n.Cast_Int64((s.Y-o.Y)*(o.X-c.X))-n.Cast_Int64((s.X-o.X)*(o.Y-c.Y))===0},n.ClipperBase.SlopesEqual5=function(s,o,c,d,m){return m?vt.op_Equality(vt.Int128Mul(s.Y-o.Y,c.X-d.X),vt.Int128Mul(s.X-o.X,c.Y-d.Y)):n.Cast_Int64((s.Y-o.Y)*(c.X-d.X))-n.Cast_Int64((s.X-o.X)*(c.Y-d.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var s=0,o=this.m_edges.length;s<o;++s){for(var c=0,d=this.m_edges[s].length;c<d;++c)this.m_edges[s][c]=null;n.Clear(this.m_edges[s])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var s=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=s}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(s,o){o.Value?(s.X>n.ClipperBase.hiRange||s.Y>n.ClipperBase.hiRange||-s.X>n.ClipperBase.hiRange||-s.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(s.X>n.ClipperBase.loRange||s.Y>n.ClipperBase.loRange||-s.X>n.ClipperBase.loRange||-s.Y>n.ClipperBase.loRange)&&(o.Value=!0,this.RangeTest(s,o))},n.ClipperBase.prototype.InitEdge=function(s,o,c,d){s.Next=o,s.Prev=c,s.Curr.X=d.X,s.Curr.Y=d.Y,n.use_xyz&&(s.Curr.Z=d.Z),s.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(s,o){s.Curr.Y>=s.Next.Curr.Y?(s.Bot.X=s.Curr.X,s.Bot.Y=s.Curr.Y,n.use_xyz&&(s.Bot.Z=s.Curr.Z),s.Top.X=s.Next.Curr.X,s.Top.Y=s.Next.Curr.Y,n.use_xyz&&(s.Top.Z=s.Next.Curr.Z)):(s.Top.X=s.Curr.X,s.Top.Y=s.Curr.Y,n.use_xyz&&(s.Top.Z=s.Curr.Z),s.Bot.X=s.Next.Curr.X,s.Bot.Y=s.Next.Curr.Y,n.use_xyz&&(s.Bot.Z=s.Next.Curr.Z)),this.SetDx(s),s.PolyTyp=o},n.ClipperBase.prototype.FindNextLocMin=function(s){for(var o;;){for(;n.IntPoint.op_Inequality(s.Bot,s.Prev.Bot)||n.IntPoint.op_Equality(s.Curr,s.Top);)s=s.Next;if(s.Dx!==n.ClipperBase.horizontal&&s.Prev.Dx!==n.ClipperBase.horizontal)break;for(;s.Prev.Dx===n.ClipperBase.horizontal;)s=s.Prev;for(o=s;s.Dx===n.ClipperBase.horizontal;)s=s.Next;if(s.Top.Y!==s.Prev.Bot.Y){o.Prev.Bot.X<s.Bot.X&&(s=o);break}}return s},n.ClipperBase.prototype.ProcessBound=function(s,o){var c,d=s,m;if(d.OutIdx===n.ClipperBase.Skip){if(s=d,o){for(;s.Top.Y===s.Next.Bot.Y;)s=s.Next;for(;s!==d&&s.Dx===n.ClipperBase.horizontal;)s=s.Prev}else{for(;s.Top.Y===s.Prev.Bot.Y;)s=s.Prev;for(;s!==d&&s.Dx===n.ClipperBase.horizontal;)s=s.Next}if(s===d)o?d=s.Next:d=s.Prev;else{o?s=d.Next:s=d.Prev;var b=new n.LocalMinima;b.Next=null,b.Y=s.Bot.Y,b.LeftBound=null,b.RightBound=s,s.WindDelta=0,d=this.ProcessBound(s,o),this.InsertLocalMinima(b)}return d}if(s.Dx===n.ClipperBase.horizontal&&(o?c=s.Prev:c=s.Next,c.Dx===n.ClipperBase.horizontal?c.Bot.X!==s.Bot.X&&c.Top.X!==s.Bot.X&&this.ReverseHorizontal(s):c.Bot.X!==s.Bot.X&&this.ReverseHorizontal(s)),c=s,o){for(;d.Top.Y===d.Next.Bot.Y&&d.Next.OutIdx!==n.ClipperBase.Skip;)d=d.Next;if(d.Dx===n.ClipperBase.horizontal&&d.Next.OutIdx!==n.ClipperBase.Skip){for(m=d;m.Prev.Dx===n.ClipperBase.horizontal;)m=m.Prev;m.Prev.Top.X>d.Next.Top.X&&(d=m.Prev)}for(;s!==d;)s.NextInLML=s.Next,s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),s=s.Next;s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),d=d.Next}else{for(;d.Top.Y===d.Prev.Bot.Y&&d.Prev.OutIdx!==n.ClipperBase.Skip;)d=d.Prev;if(d.Dx===n.ClipperBase.horizontal&&d.Prev.OutIdx!==n.ClipperBase.Skip){for(m=d;m.Next.Dx===n.ClipperBase.horizontal;)m=m.Next;(m.Next.Top.X===d.Prev.Top.X||m.Next.Top.X>d.Prev.Top.X)&&(d=m.Next)}for(;s!==d;)s.NextInLML=s.Prev,s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),s=s.Prev;s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),d=d.Prev}return d},n.ClipperBase.prototype.AddPath=function(s,o,c){n.use_lines?!c&&o===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):c||n.Error("AddPath: Open paths have been disabled.");var d=s.length-1;if(c)for(;d>0&&n.IntPoint.op_Equality(s[d],s[0]);)--d;for(;d>0&&n.IntPoint.op_Equality(s[d],s[d-1]);)--d;if(c&&d<2||!c&&d<1)return!1;for(var m=new Array,b=0;b<=d;b++)m.push(new n.TEdge);var E=!0;m[1].Curr.X=s[1].X,m[1].Curr.Y=s[1].Y,n.use_xyz&&(m[1].Curr.Z=s[1].Z);var z={Value:this.m_UseFullRange};this.RangeTest(s[0],z),this.m_UseFullRange=z.Value,z.Value=this.m_UseFullRange,this.RangeTest(s[d],z),this.m_UseFullRange=z.Value,this.InitEdge(m[0],m[1],m[d],s[0]),this.InitEdge(m[d],m[0],m[d-1],s[d]);for(var b=d-1;b>=1;--b)z.Value=this.m_UseFullRange,this.RangeTest(s[b],z),this.m_UseFullRange=z.Value,this.InitEdge(m[b],m[b+1],m[b-1],s[b]);for(var U=m[0],it=U,Mt=U;;){if(it.Curr===it.Next.Curr&&(c||it.Next!==U)){if(it===it.Next)break;it===U&&(U=it.Next),it=this.RemoveEdge(it),Mt=it;continue}if(it.Prev===it.Next)break;if(c&&n.ClipperBase.SlopesEqual4(it.Prev.Curr,it.Curr,it.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(it.Prev.Curr,it.Curr,it.Next.Curr))){it===U&&(U=it.Next),it=this.RemoveEdge(it),it=it.Prev,Mt=it;continue}if(it=it.Next,it===Mt||!c&&it.Next===U)break}if(!c&&it===it.Next||c&&it.Prev===it.Next)return!1;c||(this.m_HasOpenPaths=!0,U.Prev.OutIdx=n.ClipperBase.Skip),it=U;do this.InitEdge2(it,o),it=it.Next,E&&it.Curr.Y!==U.Curr.Y&&(E=!1);while(it!==U);if(E){if(c)return!1;it.Prev.OutIdx=n.ClipperBase.Skip;var gt=new n.LocalMinima;for(gt.Next=null,gt.Y=it.Bot.Y,gt.LeftBound=null,gt.RightBound=it,gt.RightBound.Side=n.EdgeSide.esRight,gt.RightBound.WindDelta=0;it.Bot.X!==it.Prev.Top.X&&this.ReverseHorizontal(it),it.Next.OutIdx!==n.ClipperBase.Skip;)it.NextInLML=it.Next,it=it.Next;return this.InsertLocalMinima(gt),this.m_edges.push(m),!0}this.m_edges.push(m);var St,Qt=null;for(n.IntPoint.op_Equality(it.Prev.Bot,it.Prev.Top)&&(it=it.Next);it=this.FindNextLocMin(it),it!==Qt;){Qt===null&&(Qt=it);var gt=new n.LocalMinima;gt.Next=null,gt.Y=it.Bot.Y,it.Dx<it.Prev.Dx?(gt.LeftBound=it.Prev,gt.RightBound=it,St=!1):(gt.LeftBound=it,gt.RightBound=it.Prev,St=!0),gt.LeftBound.Side=n.EdgeSide.esLeft,gt.RightBound.Side=n.EdgeSide.esRight,c?gt.LeftBound.Next===gt.RightBound?gt.LeftBound.WindDelta=-1:gt.LeftBound.WindDelta=1:gt.LeftBound.WindDelta=0,gt.RightBound.WindDelta=-gt.LeftBound.WindDelta,it=this.ProcessBound(gt.LeftBound,St),it.OutIdx===n.ClipperBase.Skip&&(it=this.ProcessBound(it,St));var ce=this.ProcessBound(gt.RightBound,!St);ce.OutIdx===n.ClipperBase.Skip&&(ce=this.ProcessBound(ce,!St)),gt.LeftBound.OutIdx===n.ClipperBase.Skip?gt.LeftBound=null:gt.RightBound.OutIdx===n.ClipperBase.Skip&&(gt.RightBound=null),this.InsertLocalMinima(gt),St||(it=ce)}return!0},n.ClipperBase.prototype.AddPaths=function(s,o,c){for(var d=!1,m=0,b=s.length;m<b;++m)this.AddPath(s[m],o,c)&&(d=!0);return d},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(s,o,c){return n.IntPoint.op_Equality(s,c)||n.IntPoint.op_Equality(s,o)||n.IntPoint.op_Equality(c,o)?!1:s.X!==c.X?o.X>s.X==o.X<c.X:o.Y>s.Y==o.Y<c.Y},n.ClipperBase.prototype.RemoveEdge=function(s){s.Prev.Next=s.Next,s.Next.Prev=s.Prev;var o=s.Next;return s.Prev=null,o},n.ClipperBase.prototype.SetDx=function(s){s.Delta.X=s.Top.X-s.Bot.X,s.Delta.Y=s.Top.Y-s.Bot.Y,s.Delta.Y===0?s.Dx=n.ClipperBase.horizontal:s.Dx=s.Delta.X/s.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(s){if(this.m_MinimaList===null)this.m_MinimaList=s;else if(s.Y>=this.m_MinimaList.Y)s.Next=this.m_MinimaList,this.m_MinimaList=s;else{for(var o=this.m_MinimaList;o.Next!==null&&s.Y<o.Next.Y;)o=o.Next;s.Next=o.Next,o.Next=s}},n.ClipperBase.prototype.PopLocalMinima=function(s,o){return o.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===s?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(s){var o=s.Top.X;s.Top.X=s.Bot.X,s.Bot.X=o,n.use_xyz&&(o=s.Top.Z,s.Top.Z=s.Bot.Z,s.Bot.Z=o)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var s=this.m_MinimaList;s!==null;){this.InsertScanbeam(s.Y);var o=s.LeftBound;o!==null&&(o.Curr.X=o.Bot.X,o.Curr.Y=o.Bot.Y,n.use_xyz&&(o.Curr.Z=o.Bot.Z),o.OutIdx=n.ClipperBase.Unassigned),o=s.RightBound,o!==null&&(o.Curr.X=o.Bot.X,o.Curr.Y=o.Bot.Y,n.use_xyz&&(o.Curr.Z=o.Bot.Z),o.OutIdx=n.ClipperBase.Unassigned),s=s.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(s){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=s;else if(s>this.m_Scanbeam.Y){var o=new n.Scanbeam;o.Y=s,o.Next=this.m_Scanbeam,this.m_Scanbeam=o}else{for(var c=this.m_Scanbeam;c.Next!==null&&s<=c.Next.Y;)c=c.Next;if(s===c.Y)return;var d=new n.Scanbeam;d.Y=s,d.Next=c.Next,c.Next=d}},n.ClipperBase.prototype.PopScanbeam=function(s){return this.m_Scanbeam===null?(s.v=0,!1):(s.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var s=new n.OutRec;return s.Idx=n.ClipperBase.Unassigned,s.IsHole=!1,s.IsOpen=!1,s.FirstLeft=null,s.Pts=null,s.BottomPt=null,s.PolyNode=null,this.m_PolyOuts.push(s),s.Idx=this.m_PolyOuts.length-1,s},n.ClipperBase.prototype.DisposeOutRec=function(s){var o=this.m_PolyOuts[s];o.Pts=null,o=null,this.m_PolyOuts[s]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(s){s.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var o=s.PrevInAEL,c=s.NextInAEL;return s.NextInLML.OutIdx=s.OutIdx,o!==null?o.NextInAEL=s.NextInLML:this.m_ActiveEdges=s.NextInLML,c!==null&&(c.PrevInAEL=s.NextInLML),s.NextInLML.Side=s.Side,s.NextInLML.WindDelta=s.WindDelta,s.NextInLML.WindCnt=s.WindCnt,s.NextInLML.WindCnt2=s.WindCnt2,s=s.NextInLML,s.Curr.X=s.Bot.X,s.Curr.Y=s.Bot.Y,s.PrevInAEL=o,s.NextInAEL=c,n.ClipperBase.IsHorizontal(s)||this.InsertScanbeam(s.Top.Y),s},n.ClipperBase.prototype.SwapPositionsInAEL=function(s,o){if(!(s.NextInAEL===s.PrevInAEL||o.NextInAEL===o.PrevInAEL)){if(s.NextInAEL===o){var c=o.NextInAEL;c!==null&&(c.PrevInAEL=s);var d=s.PrevInAEL;d!==null&&(d.NextInAEL=o),o.PrevInAEL=d,o.NextInAEL=s,s.PrevInAEL=o,s.NextInAEL=c}else if(o.NextInAEL===s){var m=s.NextInAEL;m!==null&&(m.PrevInAEL=o);var b=o.PrevInAEL;b!==null&&(b.NextInAEL=s),s.PrevInAEL=b,s.NextInAEL=o,o.PrevInAEL=s,o.NextInAEL=m}else{var E=s.NextInAEL,z=s.PrevInAEL;s.NextInAEL=o.NextInAEL,s.NextInAEL!==null&&(s.NextInAEL.PrevInAEL=s),s.PrevInAEL=o.PrevInAEL,s.PrevInAEL!==null&&(s.PrevInAEL.NextInAEL=s),o.NextInAEL=E,o.NextInAEL!==null&&(o.NextInAEL.PrevInAEL=o),o.PrevInAEL=z,o.PrevInAEL!==null&&(o.PrevInAEL.NextInAEL=o)}s.PrevInAEL===null?this.m_ActiveEdges=s:o.PrevInAEL===null&&(this.m_ActiveEdges=o)}},n.ClipperBase.prototype.DeleteFromAEL=function(s){var o=s.PrevInAEL,c=s.NextInAEL;o===null&&c===null&&s!==this.m_ActiveEdges||(o!==null?o.NextInAEL=c:this.m_ActiveEdges=c,c!==null&&(c.PrevInAEL=o),s.NextInAEL=null,s.PrevInAEL=null)},n.Clipper=function(s){typeof s>"u"&&(s=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&s)!==0,this.StrictlySimple=(2&s)!==0,this.PreserveCollinear=(4&s)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(s){var o=new n.Maxima;if(o.X=s,this.m_Maxima===null)this.m_Maxima=o,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(s<this.m_Maxima.X)o.Next=this.m_Maxima,o.Prev=null,this.m_Maxima=o;else{for(var c=this.m_Maxima;c.Next!==null&&s>=c.Next.X;)c=c.Next;if(s===c.X)return;o.Next=c.Next,o.Prev=c,c.Next!==null&&(c.Next.Prev=o),c.Next=o}},n.Clipper.prototype.Execute=function(){var s=arguments,o=s.length,c=s[1]instanceof n.PolyTree;if(o===4&&!c){var d=s[0],m=s[1],b=s[2],E=s[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(m),this.m_SubjFillType=b,this.m_ClipFillType=E,this.m_ClipType=d,this.m_UsingPolyTree=!1;try{var z=this.ExecuteInternal();z&&this.BuildResult(m)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return z}else if(o===4&&c){var d=s[0],U=s[1],b=s[2],E=s[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=b,this.m_ClipFillType=E,this.m_ClipType=d,this.m_UsingPolyTree=!0;try{var z=this.ExecuteInternal();z&&this.BuildResult2(U)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return z}else if(o===2&&!c){var d=s[0],m=s[1];return this.Execute(d,m,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(o===2&&c){var d=s[0],U=s[1];return this.Execute(d,U,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(s){if(!(s.FirstLeft===null||s.IsHole!==s.FirstLeft.IsHole&&s.FirstLeft.Pts!==null)){for(var o=s.FirstLeft;o!==null&&(o.IsHole===s.IsHole||o.Pts===null);)o=o.FirstLeft;s.FirstLeft=o}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var s={},o={};if(!this.PopScanbeam(s))return!1;for(this.InsertLocalMinimaIntoAEL(s.v);this.PopScanbeam(o)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(o.v))return!1;this.ProcessEdgesAtTopOfScanbeam(o.v),s.v=o.v,this.InsertLocalMinimaIntoAEL(s.v)}var c,d,m;for(d=0,m=this.m_PolyOuts.length;d<m;d++)c=this.m_PolyOuts[d],!(c.Pts===null||c.IsOpen)&&(c.IsHole^this.ReverseSolution)==this.Area$1(c)>0&&this.ReversePolyPtLinks(c.Pts);for(this.JoinCommonEdges(),d=0,m=this.m_PolyOuts.length;d<m;d++)c=this.m_PolyOuts[d],c.Pts!==null&&(c.IsOpen?this.FixupOutPolyline(c):this.FixupOutPolygon(c));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var s=0,o=this.m_PolyOuts.length;s<o;++s)this.DisposeOutRec(s);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(s,o,c){var d=new n.Join;d.OutPt1=s,d.OutPt2=o,d.OffPt.X=c.X,d.OffPt.Y=c.Y,n.use_xyz&&(d.OffPt.Z=c.Z),this.m_Joins.push(d)},n.Clipper.prototype.AddGhostJoin=function(s,o){var c=new n.Join;c.OutPt1=s,c.OffPt.X=o.X,c.OffPt.Y=o.Y,n.use_xyz&&(c.OffPt.Z=o.Z),this.m_GhostJoins.push(c)},n.Clipper.prototype.SetZ=function(s,o,c){if(this.ZFillFunction!==null){if(s.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(s,o.Bot)?s.Z=o.Bot.Z:n.IntPoint.op_Equality(s,o.Top)?s.Z=o.Top.Z:n.IntPoint.op_Equality(s,c.Bot)?s.Z=c.Bot.Z:n.IntPoint.op_Equality(s,c.Top)?s.Z=c.Top.Z:this.ZFillFunction(o.Bot,o.Top,c.Bot,c.Top,s)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(s){for(var o={},c,d;this.PopLocalMinima(s,o);){c=o.v.LeftBound,d=o.v.RightBound;var m=null;if(c===null?(this.InsertEdgeIntoAEL(d,null),this.SetWindingCount(d),this.IsContributing(d)&&(m=this.AddOutPt(d,d.Bot))):d===null?(this.InsertEdgeIntoAEL(c,null),this.SetWindingCount(c),this.IsContributing(c)&&(m=this.AddOutPt(c,c.Bot)),this.InsertScanbeam(c.Top.Y)):(this.InsertEdgeIntoAEL(c,null),this.InsertEdgeIntoAEL(d,c),this.SetWindingCount(c),d.WindCnt=c.WindCnt,d.WindCnt2=c.WindCnt2,this.IsContributing(c)&&(m=this.AddLocalMinPoly(c,d,c.Bot)),this.InsertScanbeam(c.Top.Y)),d!==null&&(n.ClipperBase.IsHorizontal(d)?(d.NextInLML!==null&&this.InsertScanbeam(d.NextInLML.Top.Y),this.AddEdgeToSEL(d)):this.InsertScanbeam(d.Top.Y)),!(c===null||d===null)){if(m!==null&&n.ClipperBase.IsHorizontal(d)&&this.m_GhostJoins.length>0&&d.WindDelta!==0)for(var b=0,E=this.m_GhostJoins.length;b<E;b++){var z=this.m_GhostJoins[b];this.HorzSegmentsOverlap(z.OutPt1.Pt.X,z.OffPt.X,d.Bot.X,d.Top.X)&&this.AddJoin(z.OutPt1,m,z.OffPt)}if(c.OutIdx>=0&&c.PrevInAEL!==null&&c.PrevInAEL.Curr.X===c.Bot.X&&c.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(c.PrevInAEL.Curr,c.PrevInAEL.Top,c.Curr,c.Top,this.m_UseFullRange)&&c.WindDelta!==0&&c.PrevInAEL.WindDelta!==0){var U=this.AddOutPt(c.PrevInAEL,c.Bot);this.AddJoin(m,U,c.Top)}if(c.NextInAEL!==d){if(d.OutIdx>=0&&d.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(d.PrevInAEL.Curr,d.PrevInAEL.Top,d.Curr,d.Top,this.m_UseFullRange)&&d.WindDelta!==0&&d.PrevInAEL.WindDelta!==0){var U=this.AddOutPt(d.PrevInAEL,d.Bot);this.AddJoin(m,U,d.Top)}var it=c.NextInAEL;if(it!==null)for(;it!==d;)this.IntersectEdges(d,it,c.Curr),it=it.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(s,o){if(this.m_ActiveEdges===null)s.PrevInAEL=null,s.NextInAEL=null,this.m_ActiveEdges=s;else if(o===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,s))s.PrevInAEL=null,s.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=s,this.m_ActiveEdges=s;else{for(o===null&&(o=this.m_ActiveEdges);o.NextInAEL!==null&&!this.E2InsertsBeforeE1(o.NextInAEL,s);)o=o.NextInAEL;s.NextInAEL=o.NextInAEL,o.NextInAEL!==null&&(o.NextInAEL.PrevInAEL=s),s.PrevInAEL=o,o.NextInAEL=s}},n.Clipper.prototype.E2InsertsBeforeE1=function(s,o){return o.Curr.X===s.Curr.X?o.Top.Y>s.Top.Y?o.Top.X<n.Clipper.TopX(s,o.Top.Y):s.Top.X>n.Clipper.TopX(o,s.Top.Y):o.Curr.X<s.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(s){return s.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(s){return s.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(s){var o,c;switch(s.PolyTyp===n.PolyType.ptSubject?(o=this.m_SubjFillType,c=this.m_ClipFillType):(o=this.m_ClipFillType,c=this.m_SubjFillType),o){case n.PolyFillType.pftEvenOdd:if(s.WindDelta===0&&s.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(s.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(s.WindCnt!==1)return!1;break;default:if(s.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2!==0;case n.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case n.ClipType.ctUnion:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}case n.ClipType.ctDifference:if(s.PolyTyp===n.PolyType.ptSubject)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2!==0;case n.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case n.ClipType.ctXor:if(s.WindDelta===0)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(s){for(var o=s.PrevInAEL;o!==null&&(o.PolyTyp!==s.PolyTyp||o.WindDelta===0);)o=o.PrevInAEL;if(o===null){var c=s.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;s.WindDelta===0?s.WindCnt=c===n.PolyFillType.pftNegative?-1:1:s.WindCnt=s.WindDelta,s.WindCnt2=0,o=this.m_ActiveEdges}else if(s.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)s.WindCnt=1,s.WindCnt2=o.WindCnt2,o=o.NextInAEL;else if(this.IsEvenOddFillType(s)){if(s.WindDelta===0){for(var d=!0,m=o.PrevInAEL;m!==null;)m.PolyTyp===o.PolyTyp&&m.WindDelta!==0&&(d=!d),m=m.PrevInAEL;s.WindCnt=d?0:1}else s.WindCnt=s.WindDelta;s.WindCnt2=o.WindCnt2,o=o.NextInAEL}else o.WindCnt*o.WindDelta<0?Math.abs(o.WindCnt)>1?o.WindDelta*s.WindDelta<0?s.WindCnt=o.WindCnt:s.WindCnt=o.WindCnt+s.WindDelta:s.WindCnt=s.WindDelta===0?1:s.WindDelta:s.WindDelta===0?s.WindCnt=o.WindCnt<0?o.WindCnt-1:o.WindCnt+1:o.WindDelta*s.WindDelta<0?s.WindCnt=o.WindCnt:s.WindCnt=o.WindCnt+s.WindDelta,s.WindCnt2=o.WindCnt2,o=o.NextInAEL;if(this.IsEvenOddAltFillType(s))for(;o!==s;)o.WindDelta!==0&&(s.WindCnt2=s.WindCnt2===0?1:0),o=o.NextInAEL;else for(;o!==s;)s.WindCnt2+=o.WindDelta,o=o.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(s){this.m_SortedEdges===null?(this.m_SortedEdges=s,s.PrevInSEL=null,s.NextInSEL=null):(s.NextInSEL=this.m_SortedEdges,s.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=s,this.m_SortedEdges=s)},n.Clipper.prototype.PopEdgeFromSEL=function(s){if(s.v=this.m_SortedEdges,s.v===null)return!1;var o=s.v;return this.m_SortedEdges=s.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),o.NextInSEL=null,o.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var s=this.m_ActiveEdges;for(this.m_SortedEdges=s;s!==null;)s.PrevInSEL=s.PrevInAEL,s.NextInSEL=s.NextInAEL,s=s.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(s,o){if(!(s.NextInSEL===null&&s.PrevInSEL===null)&&!(o.NextInSEL===null&&o.PrevInSEL===null)){if(s.NextInSEL===o){var c=o.NextInSEL;c!==null&&(c.PrevInSEL=s);var d=s.PrevInSEL;d!==null&&(d.NextInSEL=o),o.PrevInSEL=d,o.NextInSEL=s,s.PrevInSEL=o,s.NextInSEL=c}else if(o.NextInSEL===s){var c=s.NextInSEL;c!==null&&(c.PrevInSEL=o);var d=o.PrevInSEL;d!==null&&(d.NextInSEL=s),s.PrevInSEL=d,s.NextInSEL=o,o.PrevInSEL=s,o.NextInSEL=c}else{var c=s.NextInSEL,d=s.PrevInSEL;s.NextInSEL=o.NextInSEL,s.NextInSEL!==null&&(s.NextInSEL.PrevInSEL=s),s.PrevInSEL=o.PrevInSEL,s.PrevInSEL!==null&&(s.PrevInSEL.NextInSEL=s),o.NextInSEL=c,o.NextInSEL!==null&&(o.NextInSEL.PrevInSEL=o),o.PrevInSEL=d,o.PrevInSEL!==null&&(o.PrevInSEL.NextInSEL=o)}s.PrevInSEL===null?this.m_SortedEdges=s:o.PrevInSEL===null&&(this.m_SortedEdges=o)}},n.Clipper.prototype.AddLocalMaxPoly=function(s,o,c){this.AddOutPt(s,c),o.WindDelta===0&&this.AddOutPt(o,c),s.OutIdx===o.OutIdx?(s.OutIdx=-1,o.OutIdx=-1):s.OutIdx<o.OutIdx?this.AppendPolygon(s,o):this.AppendPolygon(o,s)},n.Clipper.prototype.AddLocalMinPoly=function(s,o,c){var d,m,b;if(n.ClipperBase.IsHorizontal(o)||s.Dx>o.Dx?(d=this.AddOutPt(s,c),o.OutIdx=s.OutIdx,s.Side=n.EdgeSide.esLeft,o.Side=n.EdgeSide.esRight,m=s,m.PrevInAEL===o?b=o.PrevInAEL:b=m.PrevInAEL):(d=this.AddOutPt(o,c),s.OutIdx=o.OutIdx,s.Side=n.EdgeSide.esRight,o.Side=n.EdgeSide.esLeft,m=o,m.PrevInAEL===s?b=s.PrevInAEL:b=m.PrevInAEL),b!==null&&b.OutIdx>=0&&b.Top.Y<c.Y&&m.Top.Y<c.Y){var E=n.Clipper.TopX(b,c.Y),z=n.Clipper.TopX(m,c.Y);if(E===z&&m.WindDelta!==0&&b.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(E,c.Y),b.Top,new n.IntPoint2(z,c.Y),m.Top,this.m_UseFullRange)){var U=this.AddOutPt(b,c);this.AddJoin(d,U,m.Top)}}return d},n.Clipper.prototype.AddOutPt=function(s,o){if(s.OutIdx<0){var c=this.CreateOutRec();c.IsOpen=s.WindDelta===0;var d=new n.OutPt;return c.Pts=d,d.Idx=c.Idx,d.Pt.X=o.X,d.Pt.Y=o.Y,n.use_xyz&&(d.Pt.Z=o.Z),d.Next=d,d.Prev=d,c.IsOpen||this.SetHoleState(s,c),s.OutIdx=c.Idx,d}else{var c=this.m_PolyOuts[s.OutIdx],m=c.Pts,b=s.Side===n.EdgeSide.esLeft;if(b&&n.IntPoint.op_Equality(o,m.Pt))return m;if(!b&&n.IntPoint.op_Equality(o,m.Prev.Pt))return m.Prev;var d=new n.OutPt;return d.Idx=c.Idx,d.Pt.X=o.X,d.Pt.Y=o.Y,n.use_xyz&&(d.Pt.Z=o.Z),d.Next=m,d.Prev=m.Prev,d.Prev.Next=d,m.Prev=d,b&&(c.Pts=d),d}},n.Clipper.prototype.GetLastOutPt=function(s){var o=this.m_PolyOuts[s.OutIdx];return s.Side===n.EdgeSide.esLeft?o.Pts:o.Pts.Prev},n.Clipper.prototype.SwapPoints=function(s,o){var c=new n.IntPoint1(s.Value);s.Value.X=o.Value.X,s.Value.Y=o.Value.Y,n.use_xyz&&(s.Value.Z=o.Value.Z),o.Value.X=c.X,o.Value.Y=c.Y,n.use_xyz&&(o.Value.Z=c.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(s,o,c,d){var m;return s>o&&(m=s,s=o,o=m),c>d&&(m=c,c=d,d=m),s<d&&c<o},n.Clipper.prototype.SetHoleState=function(s,o){for(var c=s.PrevInAEL,d=null;c!==null;)c.OutIdx>=0&&c.WindDelta!==0&&(d===null?d=c:d.OutIdx===c.OutIdx&&(d=null)),c=c.PrevInAEL;d===null?(o.FirstLeft=null,o.IsHole=!1):(o.FirstLeft=this.m_PolyOuts[d.OutIdx],o.IsHole=!o.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(s,o){return s.Y===o.Y?n.ClipperBase.horizontal:(o.X-s.X)/(o.Y-s.Y)},n.Clipper.prototype.FirstIsBottomPt=function(s,o){for(var c=s.Prev;n.IntPoint.op_Equality(c.Pt,s.Pt)&&c!==s;)c=c.Prev;var d=Math.abs(this.GetDx(s.Pt,c.Pt));for(c=s.Next;n.IntPoint.op_Equality(c.Pt,s.Pt)&&c!==s;)c=c.Next;var m=Math.abs(this.GetDx(s.Pt,c.Pt));for(c=o.Prev;n.IntPoint.op_Equality(c.Pt,o.Pt)&&c!==o;)c=c.Prev;var b=Math.abs(this.GetDx(o.Pt,c.Pt));for(c=o.Next;n.IntPoint.op_Equality(c.Pt,o.Pt)&&c!==o;)c=c.Next;var E=Math.abs(this.GetDx(o.Pt,c.Pt));return Math.max(d,m)===Math.max(b,E)&&Math.min(d,m)===Math.min(b,E)?this.Area(s)>0:d>=b&&d>=E||m>=b&&m>=E},n.Clipper.prototype.GetBottomPt=function(s){for(var o=null,c=s.Next;c!==s;)c.Pt.Y>s.Pt.Y?(s=c,o=null):c.Pt.Y===s.Pt.Y&&c.Pt.X<=s.Pt.X&&(c.Pt.X<s.Pt.X?(o=null,s=c):c.Next!==s&&c.Prev!==s&&(o=c)),c=c.Next;if(o!==null)for(;o!==c;)for(this.FirstIsBottomPt(c,o)||(s=o),o=o.Next;n.IntPoint.op_Inequality(o.Pt,s.Pt);)o=o.Next;return s},n.Clipper.prototype.GetLowermostRec=function(s,o){s.BottomPt===null&&(s.BottomPt=this.GetBottomPt(s.Pts)),o.BottomPt===null&&(o.BottomPt=this.GetBottomPt(o.Pts));var c=s.BottomPt,d=o.BottomPt;return c.Pt.Y>d.Pt.Y?s:c.Pt.Y<d.Pt.Y?o:c.Pt.X<d.Pt.X?s:c.Pt.X>d.Pt.X||c.Next===c?o:d.Next===d||this.FirstIsBottomPt(c,d)?s:o},n.Clipper.prototype.OutRec1RightOfOutRec2=function(s,o){do if(s=s.FirstLeft,s===o)return!0;while(s!==null);return!1},n.Clipper.prototype.GetOutRec=function(s){for(var o=this.m_PolyOuts[s];o!==this.m_PolyOuts[o.Idx];)o=this.m_PolyOuts[o.Idx];return o},n.Clipper.prototype.AppendPolygon=function(s,o){var c=this.m_PolyOuts[s.OutIdx],d=this.m_PolyOuts[o.OutIdx],m;this.OutRec1RightOfOutRec2(c,d)?m=d:this.OutRec1RightOfOutRec2(d,c)?m=c:m=this.GetLowermostRec(c,d);var b=c.Pts,E=b.Prev,z=d.Pts,U=z.Prev;s.Side===n.EdgeSide.esLeft?o.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(z),z.Next=b,b.Prev=z,E.Next=U,U.Prev=E,c.Pts=U):(U.Next=b,b.Prev=U,z.Prev=E,E.Next=z,c.Pts=z):o.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(z),E.Next=U,U.Prev=E,z.Next=b,b.Prev=z):(E.Next=z,z.Prev=E,b.Prev=U,U.Next=b),c.BottomPt=null,m===d&&(d.FirstLeft!==c&&(c.FirstLeft=d.FirstLeft),c.IsHole=d.IsHole),d.Pts=null,d.BottomPt=null,d.FirstLeft=c;var it=s.OutIdx,Mt=o.OutIdx;s.OutIdx=-1,o.OutIdx=-1;for(var gt=this.m_ActiveEdges;gt!==null;){if(gt.OutIdx===Mt){gt.OutIdx=it,gt.Side=s.Side;break}gt=gt.NextInAEL}d.Idx=c.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(s){if(s!==null){var o,c;o=s;do c=o.Next,o.Next=o.Prev,o.Prev=c,o=c;while(o!==s)}},n.Clipper.SwapSides=function(s,o){var c=s.Side;s.Side=o.Side,o.Side=c},n.Clipper.SwapPolyIndexes=function(s,o){var c=s.OutIdx;s.OutIdx=o.OutIdx,o.OutIdx=c},n.Clipper.prototype.IntersectEdges=function(s,o,c){var d=s.OutIdx>=0,m=o.OutIdx>=0;if(n.use_xyz&&this.SetZ(c,s,o),n.use_lines&&(s.WindDelta===0||o.WindDelta===0)){if(s.WindDelta===0&&o.WindDelta===0)return;s.PolyTyp===o.PolyTyp&&s.WindDelta!==o.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?s.WindDelta===0?m&&(this.AddOutPt(s,c),d&&(s.OutIdx=-1)):d&&(this.AddOutPt(o,c),m&&(o.OutIdx=-1)):s.PolyTyp!==o.PolyTyp&&(s.WindDelta===0&&Math.abs(o.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||o.WindCnt2===0)?(this.AddOutPt(s,c),d&&(s.OutIdx=-1)):o.WindDelta===0&&Math.abs(s.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||s.WindCnt2===0)&&(this.AddOutPt(o,c),m&&(o.OutIdx=-1)));return}if(s.PolyTyp===o.PolyTyp)if(this.IsEvenOddFillType(s)){var b=s.WindCnt;s.WindCnt=o.WindCnt,o.WindCnt=b}else s.WindCnt+o.WindDelta===0?s.WindCnt=-s.WindCnt:s.WindCnt+=o.WindDelta,o.WindCnt-s.WindDelta===0?o.WindCnt=-o.WindCnt:o.WindCnt-=s.WindDelta;else this.IsEvenOddFillType(o)?s.WindCnt2=s.WindCnt2===0?1:0:s.WindCnt2+=o.WindDelta,this.IsEvenOddFillType(s)?o.WindCnt2=o.WindCnt2===0?1:0:o.WindCnt2-=s.WindDelta;var E,z,U,it;s.PolyTyp===n.PolyType.ptSubject?(E=this.m_SubjFillType,U=this.m_ClipFillType):(E=this.m_ClipFillType,U=this.m_SubjFillType),o.PolyTyp===n.PolyType.ptSubject?(z=this.m_SubjFillType,it=this.m_ClipFillType):(z=this.m_ClipFillType,it=this.m_SubjFillType);var Mt,gt;switch(E){case n.PolyFillType.pftPositive:Mt=s.WindCnt;break;case n.PolyFillType.pftNegative:Mt=-s.WindCnt;break;default:Mt=Math.abs(s.WindCnt);break}switch(z){case n.PolyFillType.pftPositive:gt=o.WindCnt;break;case n.PolyFillType.pftNegative:gt=-o.WindCnt;break;default:gt=Math.abs(o.WindCnt);break}if(d&&m)Mt!==0&&Mt!==1||gt!==0&&gt!==1||s.PolyTyp!==o.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(s,o,c):(this.AddOutPt(s,c),this.AddOutPt(o,c),n.Clipper.SwapSides(s,o),n.Clipper.SwapPolyIndexes(s,o));else if(d)(gt===0||gt===1)&&(this.AddOutPt(s,c),n.Clipper.SwapSides(s,o),n.Clipper.SwapPolyIndexes(s,o));else if(m)(Mt===0||Mt===1)&&(this.AddOutPt(o,c),n.Clipper.SwapSides(s,o),n.Clipper.SwapPolyIndexes(s,o));else if((Mt===0||Mt===1)&&(gt===0||gt===1)){var St,Qt;switch(U){case n.PolyFillType.pftPositive:St=s.WindCnt2;break;case n.PolyFillType.pftNegative:St=-s.WindCnt2;break;default:St=Math.abs(s.WindCnt2);break}switch(it){case n.PolyFillType.pftPositive:Qt=o.WindCnt2;break;case n.PolyFillType.pftNegative:Qt=-o.WindCnt2;break;default:Qt=Math.abs(o.WindCnt2);break}if(s.PolyTyp!==o.PolyTyp)this.AddLocalMinPoly(s,o,c);else if(Mt===1&&gt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:St>0&&Qt>0&&this.AddLocalMinPoly(s,o,c);break;case n.ClipType.ctUnion:St<=0&&Qt<=0&&this.AddLocalMinPoly(s,o,c);break;case n.ClipType.ctDifference:(s.PolyTyp===n.PolyType.ptClip&&St>0&&Qt>0||s.PolyTyp===n.PolyType.ptSubject&&St<=0&&Qt<=0)&&this.AddLocalMinPoly(s,o,c);break;case n.ClipType.ctXor:this.AddLocalMinPoly(s,o,c);break}else n.Clipper.SwapSides(s,o)}},n.Clipper.prototype.DeleteFromSEL=function(s){var o=s.PrevInSEL,c=s.NextInSEL;o===null&&c===null&&s!==this.m_SortedEdges||(o!==null?o.NextInSEL=c:this.m_SortedEdges=c,c!==null&&(c.PrevInSEL=o),s.NextInSEL=null,s.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var s={};this.PopEdgeFromSEL(s);)this.ProcessHorizontal(s.v)},n.Clipper.prototype.GetHorzDirection=function(s,o){s.Bot.X<s.Top.X?(o.Left=s.Bot.X,o.Right=s.Top.X,o.Dir=n.Direction.dLeftToRight):(o.Left=s.Top.X,o.Right=s.Bot.X,o.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(s){var o={Dir:null,Left:null,Right:null};this.GetHorzDirection(s,o);for(var c=o.Dir,d=o.Left,m=o.Right,b=s.WindDelta===0,E=s,z=null;E.NextInLML!==null&&n.ClipperBase.IsHorizontal(E.NextInLML);)E=E.NextInLML;E.NextInLML===null&&(z=this.GetMaximaPair(E));var U=this.m_Maxima;if(U!==null)if(c===n.Direction.dLeftToRight){for(;U!==null&&U.X<=s.Bot.X;)U=U.Next;U!==null&&U.X>=E.Top.X&&(U=null)}else{for(;U.Next!==null&&U.Next.X<s.Bot.X;)U=U.Next;U.X<=E.Top.X&&(U=null)}for(var it=null;;){for(var Mt=s===E,gt=this.GetNextInAEL(s,c);gt!==null;){if(U!==null)if(c===n.Direction.dLeftToRight)for(;U!==null&&U.X<gt.Curr.X;)s.OutIdx>=0&&!b&&this.AddOutPt(s,new n.IntPoint2(U.X,s.Bot.Y)),U=U.Next;else for(;U!==null&&U.X>gt.Curr.X;)s.OutIdx>=0&&!b&&this.AddOutPt(s,new n.IntPoint2(U.X,s.Bot.Y)),U=U.Prev;if(c===n.Direction.dLeftToRight&&gt.Curr.X>m||c===n.Direction.dRightToLeft&&gt.Curr.X<d||gt.Curr.X===s.Top.X&&s.NextInLML!==null&&gt.Dx<s.NextInLML.Dx)break;if(s.OutIdx>=0&&!b){n.use_xyz&&(c===n.Direction.dLeftToRight?this.SetZ(gt.Curr,s,gt):this.SetZ(gt.Curr,gt,s)),it=this.AddOutPt(s,gt.Curr);for(var St=this.m_SortedEdges;St!==null;){if(St.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,St.Bot.X,St.Top.X)){var Qt=this.GetLastOutPt(St);this.AddJoin(Qt,it,St.Top)}St=St.NextInSEL}this.AddGhostJoin(it,s.Bot)}if(gt===z&&Mt){s.OutIdx>=0&&this.AddLocalMaxPoly(s,z,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(z);return}if(c===n.Direction.dLeftToRight){var ce=new n.IntPoint2(gt.Curr.X,s.Curr.Y);this.IntersectEdges(s,gt,ce)}else{var ce=new n.IntPoint2(gt.Curr.X,s.Curr.Y);this.IntersectEdges(gt,s,ce)}var ne=this.GetNextInAEL(gt,c);this.SwapPositionsInAEL(s,gt),gt=ne}if(s.NextInLML===null||!n.ClipperBase.IsHorizontal(s.NextInLML))break;s=this.UpdateEdgeIntoAEL(s),s.OutIdx>=0&&this.AddOutPt(s,s.Bot),o={Dir:c,Left:d,Right:m},this.GetHorzDirection(s,o),c=o.Dir,d=o.Left,m=o.Right}if(s.OutIdx>=0&&it===null){it=this.GetLastOutPt(s);for(var St=this.m_SortedEdges;St!==null;){if(St.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,St.Bot.X,St.Top.X)){var Qt=this.GetLastOutPt(St);this.AddJoin(Qt,it,St.Top)}St=St.NextInSEL}this.AddGhostJoin(it,s.Top)}if(s.NextInLML!==null)if(s.OutIdx>=0){if(it=this.AddOutPt(s,s.Top),s=this.UpdateEdgeIntoAEL(s),s.WindDelta===0)return;var de=s.PrevInAEL,ne=s.NextInAEL;if(de!==null&&de.Curr.X===s.Bot.X&&de.Curr.Y===s.Bot.Y&&de.WindDelta===0&&de.OutIdx>=0&&de.Curr.Y>de.Top.Y&&n.ClipperBase.SlopesEqual3(s,de,this.m_UseFullRange)){var Qt=this.AddOutPt(de,s.Bot);this.AddJoin(it,Qt,s.Top)}else if(ne!==null&&ne.Curr.X===s.Bot.X&&ne.Curr.Y===s.Bot.Y&&ne.WindDelta!==0&&ne.OutIdx>=0&&ne.Curr.Y>ne.Top.Y&&n.ClipperBase.SlopesEqual3(s,ne,this.m_UseFullRange)){var Qt=this.AddOutPt(ne,s.Bot);this.AddJoin(it,Qt,s.Top)}}else s=this.UpdateEdgeIntoAEL(s);else s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s)},n.Clipper.prototype.GetNextInAEL=function(s,o){return o===n.Direction.dLeftToRight?s.NextInAEL:s.PrevInAEL},n.Clipper.prototype.IsMinima=function(s){return s!==null&&s.Prev.NextInLML!==s&&s.Next.NextInLML!==s},n.Clipper.prototype.IsMaxima=function(s,o){return s!==null&&s.Top.Y===o&&s.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(s,o){return s.Top.Y===o&&s.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(s){return n.IntPoint.op_Equality(s.Next.Top,s.Top)&&s.Next.NextInLML===null?s.Next:n.IntPoint.op_Equality(s.Prev.Top,s.Top)&&s.Prev.NextInLML===null?s.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(s){var o=this.GetMaximaPair(s);return o===null||o.OutIdx===n.ClipperBase.Skip||o.NextInAEL===o.PrevInAEL&&!n.ClipperBase.IsHorizontal(o)?null:o},n.Clipper.prototype.ProcessIntersections=function(s){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(s),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(s){if(this.m_ActiveEdges!==null){var o=this.m_ActiveEdges;for(this.m_SortedEdges=o;o!==null;)o.PrevInSEL=o.PrevInAEL,o.NextInSEL=o.NextInAEL,o.Curr.X=n.Clipper.TopX(o,s),o=o.NextInAEL;for(var c=!0;c&&this.m_SortedEdges!==null;){for(c=!1,o=this.m_SortedEdges;o.NextInSEL!==null;){var d=o.NextInSEL,m=new n.IntPoint0;if(o.Curr.X>d.Curr.X){this.IntersectPoint(o,d,m),m.Y<s&&(m=new n.IntPoint2(n.Clipper.TopX(o,s),s));var b=new n.IntersectNode;b.Edge1=o,b.Edge2=d,b.Pt.X=m.X,b.Pt.Y=m.Y,n.use_xyz&&(b.Pt.Z=m.Z),this.m_IntersectList.push(b),this.SwapPositionsInSEL(o,d),c=!0}else o=d}if(o.PrevInSEL!==null)o.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(s){return s.Edge1.NextInSEL===s.Edge2||s.Edge1.PrevInSEL===s.Edge2},n.Clipper.IntersectNodeSort=function(s,o){return o.Pt.Y-s.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var s=this.m_IntersectList.length,o=0;o<s;o++){if(!this.EdgesAdjacent(this.m_IntersectList[o])){for(var c=o+1;c<s&&!this.EdgesAdjacent(this.m_IntersectList[c]);)c++;if(c===s)return!1;var d=this.m_IntersectList[o];this.m_IntersectList[o]=this.m_IntersectList[c],this.m_IntersectList[c]=d}this.SwapPositionsInSEL(this.m_IntersectList[o].Edge1,this.m_IntersectList[o].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var s=0,o=this.m_IntersectList.length;s<o;s++){var c=this.m_IntersectList[s];this.IntersectEdges(c.Edge1,c.Edge2,c.Pt),this.SwapPositionsInAEL(c.Edge1,c.Edge2)}this.m_IntersectList.length=0};var le=function(s){return s<0?Math.ceil(s-.5):Math.round(s)},be=function(s){return s<0?Math.ceil(s-.5):Math.floor(s+.5)},ie=function(s){return s<0?-Math.round(Math.abs(s)):Math.round(s)},Se=function(s){return s<0?(s-=.5,s<-2147483648?Math.ceil(s):s|0):(s+=.5,s>2147483647?Math.floor(s):s|0)};r.msie?n.Clipper.Round=le:r.chromium?n.Clipper.Round=ie:r.safari?n.Clipper.Round=Se:n.Clipper.Round=be,n.Clipper.TopX=function(s,o){return o===s.Top.Y?s.Top.X:s.Bot.X+n.Clipper.Round(s.Dx*(o-s.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(s,o,c){c.X=0,c.Y=0;var d,m;if(s.Dx===o.Dx){c.Y=s.Curr.Y,c.X=n.Clipper.TopX(s,c.Y);return}if(s.Delta.X===0)c.X=s.Bot.X,n.ClipperBase.IsHorizontal(o)?c.Y=o.Bot.Y:(m=o.Bot.Y-o.Bot.X/o.Dx,c.Y=n.Clipper.Round(c.X/o.Dx+m));else if(o.Delta.X===0)c.X=o.Bot.X,n.ClipperBase.IsHorizontal(s)?c.Y=s.Bot.Y:(d=s.Bot.Y-s.Bot.X/s.Dx,c.Y=n.Clipper.Round(c.X/s.Dx+d));else{d=s.Bot.X-s.Bot.Y*s.Dx,m=o.Bot.X-o.Bot.Y*o.Dx;var b=(m-d)/(s.Dx-o.Dx);c.Y=n.Clipper.Round(b),Math.abs(s.Dx)<Math.abs(o.Dx)?c.X=n.Clipper.Round(s.Dx*b+d):c.X=n.Clipper.Round(o.Dx*b+m)}if(c.Y<s.Top.Y||c.Y<o.Top.Y){if(s.Top.Y>o.Top.Y)return c.Y=s.Top.Y,c.X=n.Clipper.TopX(o,s.Top.Y),c.X<s.Top.X;c.Y=o.Top.Y,Math.abs(s.Dx)<Math.abs(o.Dx)?c.X=n.Clipper.TopX(s,c.Y):c.X=n.Clipper.TopX(o,c.Y)}c.Y>s.Curr.Y&&(c.Y=s.Curr.Y,Math.abs(s.Dx)>Math.abs(o.Dx)?c.X=n.Clipper.TopX(o,c.Y):c.X=n.Clipper.TopX(s,c.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(s){for(var o=this.m_ActiveEdges;o!==null;){var c=this.IsMaxima(o,s);if(c){var d=this.GetMaximaPairEx(o);c=d===null||!n.ClipperBase.IsHorizontal(d)}if(c){this.StrictlySimple&&this.InsertMaxima(o.Top.X);var m=o.PrevInAEL;this.DoMaxima(o),m===null?o=this.m_ActiveEdges:o=m.NextInAEL}else{if(this.IsIntermediate(o,s)&&n.ClipperBase.IsHorizontal(o.NextInLML)?(o=this.UpdateEdgeIntoAEL(o),o.OutIdx>=0&&this.AddOutPt(o,o.Bot),this.AddEdgeToSEL(o)):(o.Curr.X=n.Clipper.TopX(o,s),o.Curr.Y=s),n.use_xyz&&(o.Top.Y===s?o.Curr.Z=o.Top.Z:o.Bot.Y===s?o.Curr.Z=o.Bot.Z:o.Curr.Z=0),this.StrictlySimple){var m=o.PrevInAEL;if(o.OutIdx>=0&&o.WindDelta!==0&&m!==null&&m.OutIdx>=0&&m.Curr.X===o.Curr.X&&m.WindDelta!==0){var b=new n.IntPoint1(o.Curr);n.use_xyz&&this.SetZ(b,m,o);var E=this.AddOutPt(m,b),z=this.AddOutPt(o,b);this.AddJoin(E,z,b)}}o=o.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,o=this.m_ActiveEdges;o!==null;){if(this.IsIntermediate(o,s)){var E=null;o.OutIdx>=0&&(E=this.AddOutPt(o,o.Top)),o=this.UpdateEdgeIntoAEL(o);var m=o.PrevInAEL,U=o.NextInAEL;if(m!==null&&m.Curr.X===o.Bot.X&&m.Curr.Y===o.Bot.Y&&E!==null&&m.OutIdx>=0&&m.Curr.Y===m.Top.Y&&n.ClipperBase.SlopesEqual5(o.Curr,o.Top,m.Curr,m.Top,this.m_UseFullRange)&&o.WindDelta!==0&&m.WindDelta!==0){var z=this.AddOutPt(ePrev2,o.Bot);this.AddJoin(E,z,o.Top)}else if(U!==null&&U.Curr.X===o.Bot.X&&U.Curr.Y===o.Bot.Y&&E!==null&&U.OutIdx>=0&&U.Curr.Y===U.Top.Y&&n.ClipperBase.SlopesEqual5(o.Curr,o.Top,U.Curr,U.Top,this.m_UseFullRange)&&o.WindDelta!==0&&U.WindDelta!==0){var z=this.AddOutPt(U,o.Bot);this.AddJoin(E,z,o.Top)}}o=o.NextInAEL}},n.Clipper.prototype.DoMaxima=function(s){var o=this.GetMaximaPairEx(s);if(o===null){s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s);return}for(var c=s.NextInAEL;c!==null&&c!==o;)this.IntersectEdges(s,c,s.Top),this.SwapPositionsInAEL(s,c),c=s.NextInAEL;s.OutIdx===-1&&o.OutIdx===-1?(this.DeleteFromAEL(s),this.DeleteFromAEL(o)):s.OutIdx>=0&&o.OutIdx>=0?(s.OutIdx>=0&&this.AddLocalMaxPoly(s,o,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(o)):n.use_lines&&s.WindDelta===0?(s.OutIdx>=0&&(this.AddOutPt(s,s.Top),s.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(s),o.OutIdx>=0&&(this.AddOutPt(o,s.Top),o.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(o)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(s){for(var o=0,c=s.length;o<c;o++)s[o].reverse()},n.Clipper.Orientation=function(s){return n.Clipper.Area(s)>=0},n.Clipper.prototype.PointCount=function(s){if(s===null)return 0;var o=0,c=s;do o++,c=c.Next;while(c!==s);return o},n.Clipper.prototype.BuildResult=function(s){n.Clear(s);for(var o=0,c=this.m_PolyOuts.length;o<c;o++){var d=this.m_PolyOuts[o];if(d.Pts!==null){var m=d.Pts.Prev,b=this.PointCount(m);if(!(b<2)){for(var E=new Array(b),z=0;z<b;z++)E[z]=m.Pt,m=m.Prev;s.push(E)}}}},n.Clipper.prototype.BuildResult2=function(s){s.Clear();for(var o=0,c=this.m_PolyOuts.length;o<c;o++){var d=this.m_PolyOuts[o],m=this.PointCount(d.Pts);if(!(d.IsOpen&&m<2||!d.IsOpen&&m<3)){this.FixHoleLinkage(d);var b=new n.PolyNode;s.m_AllPolys.push(b),d.PolyNode=b,b.m_polygon.length=m;for(var E=d.Pts.Prev,z=0;z<m;z++)b.m_polygon[z]=E.Pt,E=E.Prev}}for(var o=0,c=this.m_PolyOuts.length;o<c;o++){var d=this.m_PolyOuts[o];d.PolyNode!==null&&(d.IsOpen?(d.PolyNode.IsOpen=!0,s.AddChild(d.PolyNode)):d.FirstLeft!==null&&d.FirstLeft.PolyNode!==null?d.FirstLeft.PolyNode.AddChild(d.PolyNode):s.AddChild(d.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(s){for(var o=s.Pts,c=o.Prev;o!==c;)if(o=o.Next,n.IntPoint.op_Equality(o.Pt,o.Prev.Pt)){o===c&&(c=o.Prev);var d=o.Prev;d.Next=o.Next,o.Next.Prev=d,o=d}o===o.Prev&&(s.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(s){var o=null;s.BottomPt=null;for(var c=s.Pts,d=this.PreserveCollinear||this.StrictlySimple;;){if(c.Prev===c||c.Prev===c.Next){s.Pts=null;return}if(n.IntPoint.op_Equality(c.Pt,c.Next.Pt)||n.IntPoint.op_Equality(c.Pt,c.Prev.Pt)||n.ClipperBase.SlopesEqual4(c.Prev.Pt,c.Pt,c.Next.Pt,this.m_UseFullRange)&&(!d||!this.Pt2IsBetweenPt1AndPt3(c.Prev.Pt,c.Pt,c.Next.Pt)))o=null,c.Prev.Next=c.Next,c.Next.Prev=c.Prev,c=c.Prev;else{if(c===o)break;o===null&&(o=c),c=c.Next}}s.Pts=c},n.Clipper.prototype.DupOutPt=function(s,o){var c=new n.OutPt;return c.Pt.X=s.Pt.X,c.Pt.Y=s.Pt.Y,n.use_xyz&&(c.Pt.Z=s.Pt.Z),c.Idx=s.Idx,o?(c.Next=s.Next,c.Prev=s,s.Next.Prev=c,s.Next=c):(c.Prev=s.Prev,c.Next=s,s.Prev.Next=c,s.Prev=c),c},n.Clipper.prototype.GetOverlap=function(s,o,c,d,m){return s<o?c<d?(m.Left=Math.max(s,c),m.Right=Math.min(o,d)):(m.Left=Math.max(s,d),m.Right=Math.min(o,c)):c<d?(m.Left=Math.max(o,c),m.Right=Math.min(s,d)):(m.Left=Math.max(o,d),m.Right=Math.min(s,c)),m.Left<m.Right},n.Clipper.prototype.JoinHorz=function(s,o,c,d,m,b){var E=s.Pt.X>o.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,z=c.Pt.X>d.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(E===z)return!1;if(E===n.Direction.dLeftToRight){for(;s.Next.Pt.X<=m.X&&s.Next.Pt.X>=s.Pt.X&&s.Next.Pt.Y===m.Y;)s=s.Next;b&&s.Pt.X!==m.X&&(s=s.Next),o=this.DupOutPt(s,!b),n.IntPoint.op_Inequality(o.Pt,m)&&(s=o,s.Pt.X=m.X,s.Pt.Y=m.Y,n.use_xyz&&(s.Pt.Z=m.Z),o=this.DupOutPt(s,!b))}else{for(;s.Next.Pt.X>=m.X&&s.Next.Pt.X<=s.Pt.X&&s.Next.Pt.Y===m.Y;)s=s.Next;!b&&s.Pt.X!==m.X&&(s=s.Next),o=this.DupOutPt(s,b),n.IntPoint.op_Inequality(o.Pt,m)&&(s=o,s.Pt.X=m.X,s.Pt.Y=m.Y,n.use_xyz&&(s.Pt.Z=m.Z),o=this.DupOutPt(s,b))}if(z===n.Direction.dLeftToRight){for(;c.Next.Pt.X<=m.X&&c.Next.Pt.X>=c.Pt.X&&c.Next.Pt.Y===m.Y;)c=c.Next;b&&c.Pt.X!==m.X&&(c=c.Next),d=this.DupOutPt(c,!b),n.IntPoint.op_Inequality(d.Pt,m)&&(c=d,c.Pt.X=m.X,c.Pt.Y=m.Y,n.use_xyz&&(c.Pt.Z=m.Z),d=this.DupOutPt(c,!b))}else{for(;c.Next.Pt.X>=m.X&&c.Next.Pt.X<=c.Pt.X&&c.Next.Pt.Y===m.Y;)c=c.Next;!b&&c.Pt.X!==m.X&&(c=c.Next),d=this.DupOutPt(c,b),n.IntPoint.op_Inequality(d.Pt,m)&&(c=d,c.Pt.X=m.X,c.Pt.Y=m.Y,n.use_xyz&&(c.Pt.Z=m.Z),d=this.DupOutPt(c,b))}return E===n.Direction.dLeftToRight===b?(s.Prev=c,c.Next=s,o.Next=d,d.Prev=o):(s.Next=c,c.Prev=s,o.Prev=d,d.Next=o),!0},n.Clipper.prototype.JoinPoints=function(s,o,c){var d=s.OutPt1,m=new n.OutPt,b=s.OutPt2,E=new n.OutPt,z=s.OutPt1.Pt.Y===s.OffPt.Y;if(z&&n.IntPoint.op_Equality(s.OffPt,s.OutPt1.Pt)&&n.IntPoint.op_Equality(s.OffPt,s.OutPt2.Pt)){if(o!==c)return!1;for(m=s.OutPt1.Next;m!==d&&n.IntPoint.op_Equality(m.Pt,s.OffPt);)m=m.Next;var U=m.Pt.Y>s.OffPt.Y;for(E=s.OutPt2.Next;E!==b&&n.IntPoint.op_Equality(E.Pt,s.OffPt);)E=E.Next;var it=E.Pt.Y>s.OffPt.Y;return U===it?!1:U?(m=this.DupOutPt(d,!1),E=this.DupOutPt(b,!0),d.Prev=b,b.Next=d,m.Next=E,E.Prev=m,s.OutPt1=d,s.OutPt2=m,!0):(m=this.DupOutPt(d,!0),E=this.DupOutPt(b,!1),d.Next=b,b.Prev=d,m.Prev=E,E.Next=m,s.OutPt1=d,s.OutPt2=m,!0)}else if(z){for(m=d;d.Prev.Pt.Y===d.Pt.Y&&d.Prev!==m&&d.Prev!==b;)d=d.Prev;for(;m.Next.Pt.Y===m.Pt.Y&&m.Next!==d&&m.Next!==b;)m=m.Next;if(m.Next===d||m.Next===b)return!1;for(E=b;b.Prev.Pt.Y===b.Pt.Y&&b.Prev!==E&&b.Prev!==m;)b=b.Prev;for(;E.Next.Pt.Y===E.Pt.Y&&E.Next!==b&&E.Next!==d;)E=E.Next;if(E.Next===b||E.Next===d)return!1;var Mt={Left:null,Right:null};if(!this.GetOverlap(d.Pt.X,m.Pt.X,b.Pt.X,E.Pt.X,Mt))return!1;var gt=Mt.Left,St=Mt.Right,Qt=new n.IntPoint0,ce;return d.Pt.X>=gt&&d.Pt.X<=St?(Qt.X=d.Pt.X,Qt.Y=d.Pt.Y,n.use_xyz&&(Qt.Z=d.Pt.Z),ce=d.Pt.X>m.Pt.X):b.Pt.X>=gt&&b.Pt.X<=St?(Qt.X=b.Pt.X,Qt.Y=b.Pt.Y,n.use_xyz&&(Qt.Z=b.Pt.Z),ce=b.Pt.X>E.Pt.X):m.Pt.X>=gt&&m.Pt.X<=St?(Qt.X=m.Pt.X,Qt.Y=m.Pt.Y,n.use_xyz&&(Qt.Z=m.Pt.Z),ce=m.Pt.X>d.Pt.X):(Qt.X=E.Pt.X,Qt.Y=E.Pt.Y,n.use_xyz&&(Qt.Z=E.Pt.Z),ce=E.Pt.X>b.Pt.X),s.OutPt1=d,s.OutPt2=b,this.JoinHorz(d,m,b,E,Qt,ce)}else{for(m=d.Next;n.IntPoint.op_Equality(m.Pt,d.Pt)&&m!==d;)m=m.Next;var ne=m.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,m.Pt,s.OffPt,this.m_UseFullRange);if(ne){for(m=d.Prev;n.IntPoint.op_Equality(m.Pt,d.Pt)&&m!==d;)m=m.Prev;if(m.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,m.Pt,s.OffPt,this.m_UseFullRange))return!1}for(E=b.Next;n.IntPoint.op_Equality(E.Pt,b.Pt)&&E!==b;)E=E.Next;var de=E.Pt.Y>b.Pt.Y||!n.ClipperBase.SlopesEqual4(b.Pt,E.Pt,s.OffPt,this.m_UseFullRange);if(de){for(E=b.Prev;n.IntPoint.op_Equality(E.Pt,b.Pt)&&E!==b;)E=E.Prev;if(E.Pt.Y>b.Pt.Y||!n.ClipperBase.SlopesEqual4(b.Pt,E.Pt,s.OffPt,this.m_UseFullRange))return!1}return m===d||E===b||m===E||o===c&&ne===de?!1:ne?(m=this.DupOutPt(d,!1),E=this.DupOutPt(b,!0),d.Prev=b,b.Next=d,m.Next=E,E.Prev=m,s.OutPt1=d,s.OutPt2=m,!0):(m=this.DupOutPt(d,!0),E=this.DupOutPt(b,!1),d.Next=b,b.Prev=d,m.Prev=E,E.Next=m,s.OutPt1=d,s.OutPt2=m,!0)}},n.Clipper.GetBounds=function(s){for(var o=0,c=s.length;o<c&&s[o].length===0;)o++;if(o===c)return new n.IntRect(0,0,0,0);var d=new n.IntRect;for(d.left=s[o][0].X,d.right=d.left,d.top=s[o][0].Y,d.bottom=d.top;o<c;o++)for(var m=0,b=s[o].length;m<b;m++)s[o][m].X<d.left?d.left=s[o][m].X:s[o][m].X>d.right&&(d.right=s[o][m].X),s[o][m].Y<d.top?d.top=s[o][m].Y:s[o][m].Y>d.bottom&&(d.bottom=s[o][m].Y);return d},n.Clipper.prototype.GetBounds2=function(s){var o=s,c=new n.IntRect;for(c.left=s.Pt.X,c.right=s.Pt.X,c.top=s.Pt.Y,c.bottom=s.Pt.Y,s=s.Next;s!==o;)s.Pt.X<c.left&&(c.left=s.Pt.X),s.Pt.X>c.right&&(c.right=s.Pt.X),s.Pt.Y<c.top&&(c.top=s.Pt.Y),s.Pt.Y>c.bottom&&(c.bottom=s.Pt.Y),s=s.Next;return c},n.Clipper.PointInPolygon=function(s,o){var c=0,d=o.length;if(d<3)return 0;for(var m=o[0],b=1;b<=d;++b){var E=b===d?o[0]:o[b];if(E.Y===s.Y&&(E.X===s.X||m.Y===s.Y&&E.X>s.X==m.X<s.X))return-1;if(m.Y<s.Y!=E.Y<s.Y){if(m.X>=s.X)if(E.X>s.X)c=1-c;else{var z=(m.X-s.X)*(E.Y-s.Y)-(E.X-s.X)*(m.Y-s.Y);if(z===0)return-1;z>0==E.Y>m.Y&&(c=1-c)}else if(E.X>s.X){var z=(m.X-s.X)*(E.Y-s.Y)-(E.X-s.X)*(m.Y-s.Y);if(z===0)return-1;z>0==E.Y>m.Y&&(c=1-c)}}m=E}return c},n.Clipper.prototype.PointInPolygon=function(s,o){var c=0,d=o,m=s.X,b=s.Y,E=o.Pt.X,z=o.Pt.Y;do{o=o.Next;var U=o.Pt.X,it=o.Pt.Y;if(it===b&&(U===m||z===b&&U>m==E<m))return-1;if(z<b!=it<b){if(E>=m)if(U>m)c=1-c;else{var Mt=(E-m)*(it-b)-(U-m)*(z-b);if(Mt===0)return-1;Mt>0==it>z&&(c=1-c)}else if(U>m){var Mt=(E-m)*(it-b)-(U-m)*(z-b);if(Mt===0)return-1;Mt>0==it>z&&(c=1-c)}}E=U,z=it}while(d!==o);return c},n.Clipper.prototype.Poly2ContainsPoly1=function(s,o){var c=s;do{var d=this.PointInPolygon(c.Pt,o);if(d>=0)return d>0;c=c.Next}while(c!==s);return!0},n.Clipper.prototype.FixupFirstLefts1=function(s,o){for(var c,d,m=0,b=this.m_PolyOuts.length;m<b;m++)c=this.m_PolyOuts[m],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===s&&this.Poly2ContainsPoly1(c.Pts,o.Pts)&&(c.FirstLeft=o)},n.Clipper.prototype.FixupFirstLefts2=function(s,o){for(var c=o.FirstLeft,d,m,b=0,E=this.m_PolyOuts.length;b<E;b++)d=this.m_PolyOuts[b],!(d.Pts===null||d===o||d===s)&&(m=n.Clipper.ParseFirstLeft(d.FirstLeft),!(m!==c&&m!==s&&m!==o)&&(this.Poly2ContainsPoly1(d.Pts,s.Pts)?d.FirstLeft=s:this.Poly2ContainsPoly1(d.Pts,o.Pts)?d.FirstLeft=o:(d.FirstLeft===s||d.FirstLeft===o)&&(d.FirstLeft=c)))},n.Clipper.prototype.FixupFirstLefts3=function(s,o){for(var c,d,m=0,b=this.m_PolyOuts.length;m<b;m++)c=this.m_PolyOuts[m],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===s&&(c.FirstLeft=o)},n.Clipper.ParseFirstLeft=function(s){for(;s!==null&&s.Pts===null;)s=s.FirstLeft;return s},n.Clipper.prototype.JoinCommonEdges=function(){for(var s=0,o=this.m_Joins.length;s<o;s++){var c=this.m_Joins[s],d=this.GetOutRec(c.OutPt1.Idx),m=this.GetOutRec(c.OutPt2.Idx);if(!(d.Pts===null||m.Pts===null)&&!(d.IsOpen||m.IsOpen)){var b;d===m?b=d:this.OutRec1RightOfOutRec2(d,m)?b=m:this.OutRec1RightOfOutRec2(m,d)?b=d:b=this.GetLowermostRec(d,m),this.JoinPoints(c,d,m)&&(d===m?(d.Pts=c.OutPt1,d.BottomPt=null,m=this.CreateOutRec(),m.Pts=c.OutPt2,this.UpdateOutPtIdxs(m),this.Poly2ContainsPoly1(m.Pts,d.Pts)?(m.IsHole=!d.IsHole,m.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts2(m,d),(m.IsHole^this.ReverseSolution)==this.Area$1(m)>0&&this.ReversePolyPtLinks(m.Pts)):this.Poly2ContainsPoly1(d.Pts,m.Pts)?(m.IsHole=d.IsHole,d.IsHole=!m.IsHole,m.FirstLeft=d.FirstLeft,d.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts2(d,m),(d.IsHole^this.ReverseSolution)==this.Area$1(d)>0&&this.ReversePolyPtLinks(d.Pts)):(m.IsHole=d.IsHole,m.FirstLeft=d.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(d,m))):(m.Pts=null,m.BottomPt=null,m.Idx=d.Idx,d.IsHole=b.IsHole,b===m&&(d.FirstLeft=m.FirstLeft),m.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts3(m,d)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(s){var o=s.Pts;do o.Idx=s.Idx,o=o.Prev;while(o!==s.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var s=0;s<this.m_PolyOuts.length;){var o=this.m_PolyOuts[s++],c=o.Pts;if(!(c===null||o.IsOpen))do{for(var d=c.Next;d!==o.Pts;){if(n.IntPoint.op_Equality(c.Pt,d.Pt)&&d.Next!==c&&d.Prev!==c){var m=c.Prev,b=d.Prev;c.Prev=b,b.Next=c,d.Prev=m,m.Next=d,o.Pts=c;var E=this.CreateOutRec();E.Pts=d,this.UpdateOutPtIdxs(E),this.Poly2ContainsPoly1(E.Pts,o.Pts)?(E.IsHole=!o.IsHole,E.FirstLeft=o,this.m_UsingPolyTree&&this.FixupFirstLefts2(E,o)):this.Poly2ContainsPoly1(o.Pts,E.Pts)?(E.IsHole=o.IsHole,o.IsHole=!E.IsHole,E.FirstLeft=o.FirstLeft,o.FirstLeft=E,this.m_UsingPolyTree&&this.FixupFirstLefts2(o,E)):(E.IsHole=o.IsHole,E.FirstLeft=o.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(o,E)),d=c}d=d.Next}c=c.Next}while(c!==o.Pts)}},n.Clipper.Area=function(s){if(!Array.isArray(s))return 0;var o=s.length;if(o<3)return 0;for(var c=0,d=0,m=o-1;d<o;++d)c+=(s[m].X+s[d].X)*(s[m].Y-s[d].Y),m=d;return-c*.5},n.Clipper.prototype.Area=function(s){var o=s;if(s===null)return 0;var c=0;do c=c+(s.Prev.Pt.X+s.Pt.X)*(s.Prev.Pt.Y-s.Pt.Y),s=s.Next;while(s!==o);return c*.5},n.Clipper.prototype.Area$1=function(s){return this.Area(s.Pts)},n.Clipper.SimplifyPolygon=function(s,o){var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPath(s,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,o,o),c},n.Clipper.SimplifyPolygons=function(s,o){typeof o>"u"&&(o=n.PolyFillType.pftEvenOdd);var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPaths(s,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,o,o),c},n.Clipper.DistanceSqrd=function(s,o){var c=s.X-o.X,d=s.Y-o.Y;return c*c+d*d},n.Clipper.DistanceFromLineSqrd=function(s,o,c){var d=o.Y-c.Y,m=c.X-o.X,b=d*o.X+m*o.Y;return b=d*s.X+m*s.Y-b,b*b/(d*d+m*m)},n.Clipper.SlopesNearCollinear=function(s,o,c,d){return Math.abs(s.X-o.X)>Math.abs(s.Y-o.Y)?s.X>o.X==s.X<c.X?n.Clipper.DistanceFromLineSqrd(s,o,c)<d:o.X>s.X==o.X<c.X?n.Clipper.DistanceFromLineSqrd(o,s,c)<d:n.Clipper.DistanceFromLineSqrd(c,s,o)<d:s.Y>o.Y==s.Y<c.Y?n.Clipper.DistanceFromLineSqrd(s,o,c)<d:o.Y>s.Y==o.Y<c.Y?n.Clipper.DistanceFromLineSqrd(o,s,c)<d:n.Clipper.DistanceFromLineSqrd(c,s,o)<d},n.Clipper.PointsAreClose=function(s,o,c){var d=s.X-o.X,m=s.Y-o.Y;return d*d+m*m<=c},n.Clipper.ExcludeOp=function(s){var o=s.Prev;return o.Next=s.Next,s.Next.Prev=o,o.Idx=0,o},n.Clipper.CleanPolygon=function(s,o){typeof o>"u"&&(o=1.415);var c=s.length;if(c===0)return new Array;for(var d=new Array(c),m=0;m<c;++m)d[m]=new n.OutPt;for(var m=0;m<c;++m)d[m].Pt=s[m],d[m].Next=d[(m+1)%c],d[m].Next.Prev=d[m],d[m].Idx=0;for(var b=o*o,E=d[0];E.Idx===0&&E.Next!==E.Prev;)n.Clipper.PointsAreClose(E.Pt,E.Prev.Pt,b)?(E=n.Clipper.ExcludeOp(E),c--):n.Clipper.PointsAreClose(E.Prev.Pt,E.Next.Pt,b)?(n.Clipper.ExcludeOp(E.Next),E=n.Clipper.ExcludeOp(E),c-=2):n.Clipper.SlopesNearCollinear(E.Prev.Pt,E.Pt,E.Next.Pt,b)?(E=n.Clipper.ExcludeOp(E),c--):(E.Idx=1,E=E.Next);c<3&&(c=0);for(var z=new Array(c),m=0;m<c;++m)z[m]=new n.IntPoint1(E.Pt),E=E.Next;return d=null,z},n.Clipper.CleanPolygons=function(s,o){for(var c=new Array(s.length),d=0,m=s.length;d<m;d++)c[d]=n.Clipper.CleanPolygon(s[d],o);return c},n.Clipper.Minkowski=function(s,o,c,d){var m=d?1:0,b=s.length,E=o.length,z=new Array;if(c)for(var U=0;U<E;U++){for(var it=new Array(b),Mt=0,gt=s.length,St=s[Mt];Mt<gt;Mt++,St=s[Mt])it[Mt]=new n.IntPoint2(o[U].X+St.X,o[U].Y+St.Y);z.push(it)}else for(var U=0;U<E;U++){for(var it=new Array(b),Mt=0,gt=s.length,St=s[Mt];Mt<gt;Mt++,St=s[Mt])it[Mt]=new n.IntPoint2(o[U].X-St.X,o[U].Y-St.Y);z.push(it)}for(var Qt=new Array,U=0;U<E-1+m;U++)for(var Mt=0;Mt<b;Mt++){var ce=new Array;ce.push(z[U%E][Mt%b]),ce.push(z[(U+1)%E][Mt%b]),ce.push(z[(U+1)%E][(Mt+1)%b]),ce.push(z[U%E][(Mt+1)%b]),n.Clipper.Orientation(ce)||ce.reverse(),Qt.push(ce)}return Qt},n.Clipper.MinkowskiSum=function(s,o,c){if(o[0]instanceof Array){for(var m=o,E=new n.Paths,b=new n.Clipper,z=0;z<m.length;++z){var U=n.Clipper.Minkowski(s,m[z],!0,c);if(b.AddPaths(U,n.PolyType.ptSubject,!0),c){var d=n.Clipper.TranslatePath(m[z],s[0]);b.AddPath(d,n.PolyType.ptClip,!0)}}return b.Execute(n.ClipType.ctUnion,E,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),E}else{var d=o,m=n.Clipper.Minkowski(s,d,!0,c),b=new n.Clipper;return b.AddPaths(m,n.PolyType.ptSubject,!0),b.Execute(n.ClipType.ctUnion,m,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),m}},n.Clipper.TranslatePath=function(s,o){for(var c=new n.Path,d=0;d<s.length;d++)c.push(new n.IntPoint2(s[d].X+o.X,s[d].Y+o.Y));return c},n.Clipper.MinkowskiDiff=function(s,o){var c=n.Clipper.Minkowski(s,o,!1,!0),d=new n.Clipper;return d.AddPaths(c,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),c},n.Clipper.PolyTreeToPaths=function(s){var o=new Array;return n.Clipper.AddPolyNodeToPaths(s,n.Clipper.NodeType.ntAny,o),o},n.Clipper.AddPolyNodeToPaths=function(s,o,c){var d=!0;switch(o){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:d=!s.IsOpen;break;default:break}s.m_polygon.length>0&&d&&c.push(s.m_polygon);for(var m=0,b=s.Childs(),E=b.length,z=b[m];m<E;m++,z=b[m])n.Clipper.AddPolyNodeToPaths(z,o,c)},n.Clipper.OpenPathsFromPolyTree=function(s){for(var o=new n.Paths,c=0,d=s.ChildCount();c<d;c++)s.Childs()[c].IsOpen&&o.push(s.Childs()[c].m_polygon);return o},n.Clipper.ClosedPathsFromPolyTree=function(s){var o=new n.Paths;return n.Clipper.AddPolyNodeToPaths(s,n.Clipper.NodeType.ntClosed,o),o},re(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(s,o){typeof s>"u"&&(s=2),typeof o>"u"&&(o=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=s,this.ArcTolerance=o,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(s,o,c){var d=s.length-1;if(!(d<0)){var m=new n.PolyNode;if(m.m_jointype=o,m.m_endtype=c,c===n.EndType.etClosedLine||c===n.EndType.etClosedPolygon)for(;d>0&&n.IntPoint.op_Equality(s[0],s[d]);)d--;m.m_polygon.push(s[0]);for(var b=0,E=0,z=1;z<=d;z++)n.IntPoint.op_Inequality(m.m_polygon[b],s[z])&&(b++,m.m_polygon.push(s[z]),(s[z].Y>m.m_polygon[E].Y||s[z].Y===m.m_polygon[E].Y&&s[z].X<m.m_polygon[E].X)&&(E=b));if(!(c===n.EndType.etClosedPolygon&&b<2)&&(this.m_polyNodes.AddChild(m),c===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,E);else{var U=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(m.m_polygon[E].Y>U.Y||m.m_polygon[E].Y===U.Y&&m.m_polygon[E].X<U.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,E))}}},n.ClipperOffset.prototype.AddPaths=function(s,o,c){for(var d=0,m=s.length;d<m;d++)this.AddPath(s[d],o,c)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var s=0;s<this.m_polyNodes.ChildCount();s++){var o=this.m_polyNodes.Childs()[s];(o.m_endtype===n.EndType.etClosedPolygon||o.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(o.m_polygon))&&o.m_polygon.reverse()}else for(var s=0;s<this.m_polyNodes.ChildCount();s++){var o=this.m_polyNodes.Childs()[s];o.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(o.m_polygon)&&o.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(s,o){var c=o.X-s.X,d=o.Y-s.Y;if(c===0&&d===0)return new n.DoublePoint2(0,0);var m=1/Math.sqrt(c*c+d*d);return c*=m,d*=m,new n.DoublePoint2(d,-c)},n.ClipperOffset.prototype.DoOffset=function(s){if(this.m_destPolys=new Array,this.m_delta=s,n.ClipperBase.near_zero(s)){for(var o=0;o<this.m_polyNodes.ChildCount();o++){var c=this.m_polyNodes.Childs()[o];c.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(c.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var d;this.ArcTolerance<=0?d=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(s)*n.ClipperOffset.def_arc_tolerance?d=Math.abs(s)*n.ClipperOffset.def_arc_tolerance:d=this.ArcTolerance;var m=3.14159265358979/Math.acos(1-d/Math.abs(s));this.m_sin=Math.sin(n.ClipperOffset.two_pi/m),this.m_cos=Math.cos(n.ClipperOffset.two_pi/m),this.m_StepsPerRad=m/n.ClipperOffset.two_pi,s<0&&(this.m_sin=-this.m_sin);for(var o=0;o<this.m_polyNodes.ChildCount();o++){var c=this.m_polyNodes.Childs()[o];this.m_srcPoly=c.m_polygon;var b=this.m_srcPoly.length;if(!(b===0||s<=0&&(b<3||c.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,b===1){if(c.m_jointype===n.JoinType.jtRound)for(var E=1,z=0,U=1;U<=m;U++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+E*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+z*s)));var it=E;E=E*this.m_cos-this.m_sin*z,z=it*this.m_sin+z*this.m_cos}else for(var E=-1,z=-1,U=0;U<4;++U)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+E*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+z*s))),E<0?E=1:z<0?z=1:E=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var U=0;U<b-1;U++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[U],this.m_srcPoly[U+1]));if(c.m_endtype===n.EndType.etClosedLine||c.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[b-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[b-2])),c.m_endtype===n.EndType.etClosedPolygon){for(var Mt=b-1,U=0;U<b;U++)Mt=this.OffsetPoint(U,Mt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(c.m_endtype===n.EndType.etClosedLine){for(var Mt=b-1,U=0;U<b;U++)Mt=this.OffsetPoint(U,Mt,c.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var gt=this.m_normals[b-1],U=b-1;U>0;U--)this.m_normals[U]=new n.DoublePoint2(-this.m_normals[U-1].X,-this.m_normals[U-1].Y);this.m_normals[0]=new n.DoublePoint2(-gt.X,-gt.Y),Mt=0;for(var U=b-1;U>=0;U--)Mt=this.OffsetPoint(U,Mt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var Mt=0,U=1;U<b-1;++U)Mt=this.OffsetPoint(U,Mt,c.m_jointype);var St;if(c.m_endtype===n.EndType.etOpenButt){var U=b-1;St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[U].X+this.m_normals[U].X*s),n.ClipperOffset.Round(this.m_srcPoly[U].Y+this.m_normals[U].Y*s)),this.m_destPoly.push(St),St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[U].X-this.m_normals[U].X*s),n.ClipperOffset.Round(this.m_srcPoly[U].Y-this.m_normals[U].Y*s)),this.m_destPoly.push(St)}else{var U=b-1;Mt=b-2,this.m_sinA=0,this.m_normals[U]=new n.DoublePoint2(-this.m_normals[U].X,-this.m_normals[U].Y),c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(U,Mt):this.DoRound(U,Mt)}for(var U=b-1;U>0;U--)this.m_normals[U]=new n.DoublePoint2(-this.m_normals[U-1].X,-this.m_normals[U-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),Mt=b-1;for(var U=Mt-1;U>0;--U)Mt=this.OffsetPoint(U,Mt,c.m_jointype);c.m_endtype===n.EndType.etOpenButt?(St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*s)),this.m_destPoly.push(St),St=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*s)),this.m_destPoly.push(St)):(Mt=1,this.m_sinA=0,c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var s=arguments,o=s[0]instanceof n.PolyTree;if(o){var c=s[0],d=s[1];c.Clear(),this.FixOrientations(),this.DoOffset(d);var m=new n.Clipper(0);if(m.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var b=n.Clipper.GetBounds(this.m_destPolys),E=new n.Path;if(E.push(new n.IntPoint2(b.left-10,b.bottom+10)),E.push(new n.IntPoint2(b.right+10,b.bottom+10)),E.push(new n.IntPoint2(b.right+10,b.top-10)),E.push(new n.IntPoint2(b.left-10,b.top-10)),m.AddPath(E,n.PolyType.ptSubject,!0),m.ReverseSolution=!0,m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.ChildCount()===1&&c.Childs()[0].ChildCount()>0){var z=c.Childs()[0];c.Childs()[0]=z.Childs()[0],c.Childs()[0].m_Parent=c;for(var U=1;U<z.ChildCount();U++)c.AddChild(z.Childs()[U])}else c.Clear()}}else{var c=s[0],d=s[1];n.Clear(c),this.FixOrientations(),this.DoOffset(d);var m=new n.Clipper(0);if(m.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var b=n.Clipper.GetBounds(this.m_destPolys),E=new n.Path;E.push(new n.IntPoint2(b.left-10,b.bottom+10)),E.push(new n.IntPoint2(b.right+10,b.bottom+10)),E.push(new n.IntPoint2(b.right+10,b.top-10)),E.push(new n.IntPoint2(b.left-10,b.top-10)),m.AddPath(E,n.PolyType.ptSubject,!0),m.ReverseSolution=!0,m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.length>0&&c.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(s,o,c){if(this.m_sinA=this.m_normals[o].X*this.m_normals[s].Y-this.m_normals[s].X*this.m_normals[o].Y,Math.abs(this.m_sinA*this.m_delta)<1){var d=this.m_normals[o].X*this.m_normals[s].X+this.m_normals[s].Y*this.m_normals[o].Y;if(d>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[o].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[o].Y*this.m_delta))),o}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[o].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[o].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[s])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)));else switch(c){case n.JoinType.jtMiter:{var m=1+(this.m_normals[s].X*this.m_normals[o].X+this.m_normals[s].Y*this.m_normals[o].Y);m>=this.m_miterLim?this.DoMiter(s,o,m):this.DoSquare(s,o);break}case n.JoinType.jtSquare:this.DoSquare(s,o);break;case n.JoinType.jtRound:this.DoRound(s,o);break}return o=s,o},n.ClipperOffset.prototype.DoSquare=function(s,o){var c=Math.tan(Math.atan2(this.m_sinA,this.m_normals[o].X*this.m_normals[s].X+this.m_normals[o].Y*this.m_normals[s].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[o].X-this.m_normals[o].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[o].Y+this.m_normals[o].X*c)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[s].X+this.m_normals[s].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[s].Y-this.m_normals[s].X*c))))},n.ClipperOffset.prototype.DoMiter=function(s,o,c){var d=this.m_delta/c;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+(this.m_normals[o].X+this.m_normals[s].X)*d),n.ClipperOffset.Round(this.m_srcPoly[s].Y+(this.m_normals[o].Y+this.m_normals[s].Y)*d)))},n.ClipperOffset.prototype.DoRound=function(s,o){for(var c=Math.atan2(this.m_sinA,this.m_normals[o].X*this.m_normals[s].X+this.m_normals[o].Y*this.m_normals[s].Y),d=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(c))),1),m=this.m_normals[o].X,b=this.m_normals[o].Y,E,z=0;z<d;++z)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+m*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+b*this.m_delta))),E=m,m=m*this.m_cos-this.m_sin*b,b=E*this.m_sin+b*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)))},n.Error=function(s){try{throw new Error(s)}catch(o){alert(o.message)}},n.JS={},n.JS.AreaOfPolygon=function(s,o){return o||(o=1),n.Clipper.Area(s)/(o*o)},n.JS.AreaOfPolygons=function(s,o){o||(o=1);for(var c=0,d=0;d<s.length;d++)c+=n.Clipper.Area(s[d]);return c/(o*o)},n.JS.BoundsOfPath=function(s,o){return n.JS.BoundsOfPaths([s],o)},n.JS.BoundsOfPaths=function(s,o){o||(o=1);var c=n.Clipper.GetBounds(s);return c.left/=o,c.bottom/=o,c.right/=o,c.top/=o,c},n.JS.Clean=function(d,o){if(!(d instanceof Array))return[];var c=d[0]instanceof Array,d=n.JS.Clone(d);if(typeof o!="number"||o===null)return n.Error("Delta is not a number in Clean()."),d;if(d.length===0||d.length===1&&d[0].length===0||o<0)return d;c||(d=[d]);for(var m=d.length,b,E,z,U,it,Mt,gt,St=[],Qt=0;Qt<m;Qt++)if(E=d[Qt],b=E.length,b!==0){if(b<3){z=E,St.push(z);continue}for(z=E,U=o*o,it=E[0],Mt=1,gt=1;gt<b;gt++)(E[gt].X-it.X)*(E[gt].X-it.X)+(E[gt].Y-it.Y)*(E[gt].Y-it.Y)<=U||(z[Mt]=E[gt],it=E[gt],Mt++);it=E[Mt-1],(E[0].X-it.X)*(E[0].X-it.X)+(E[0].Y-it.Y)*(E[0].Y-it.Y)<=U&&Mt--,Mt<b&&z.splice(Mt,b-Mt),z.length&&St.push(z)}return!c&&St.length?St=St[0]:!c&&St.length===0?St=[]:c&&St.length===0&&(St=[[]]),St},n.JS.Clone=function(s){if(!(s instanceof Array))return[];if(s.length===0)return[];if(s.length===1&&s[0].length===0)return[[]];var o=s[0]instanceof Array;o||(s=[s]);var c=s.length,d,m,b,E,z=new Array(c);for(m=0;m<c;m++){for(d=s[m].length,E=new Array(d),b=0;b<d;b++)E[b]={X:s[m][b].X,Y:s[m][b].Y};z[m]=E}return o||(z=z[0]),z},n.JS.Lighten=function(s,o){if(!(s instanceof Array))return[];if(typeof o!="number"||o===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(s);if(s.length===0||s.length===1&&s[0].length===0||o<0)return n.JS.Clone(s);var c=s[0]instanceof Array;c||(s=[s]);var d,m,b,E,z,U,it,Mt,gt,St,Qt,ce,ne,de,Ie,ln,Xi,Af=s.length,wf=o*o,Wi=[];for(d=0;d<Af;d++)if(b=s[d],U=b.length,U!==0){for(E=0;E<1e6;E++){for(z=[],U=b.length,b[U-1].X!==b[0].X||b[U-1].Y!==b[0].Y?(ce=1,b.push({X:b[0].X,Y:b[0].Y}),U=b.length):ce=0,Qt=[],m=0;m<U-2;m++)it=b[m],gt=b[m+1],Mt=b[m+2],ln=it.X,Xi=it.Y,ne=Mt.X-ln,de=Mt.Y-Xi,(ne!==0||de!==0)&&(Ie=((gt.X-ln)*ne+(gt.Y-Xi)*de)/(ne*ne+de*de),Ie>1?(ln=Mt.X,Xi=Mt.Y):Ie>0&&(ln+=ne*Ie,Xi+=de*Ie)),ne=gt.X-ln,de=gt.Y-Xi,St=ne*ne+de*de,St<=wf&&(Qt[m+1]=1,m++);for(z.push({X:b[0].X,Y:b[0].Y}),m=1;m<U-1;m++)Qt[m]||z.push({X:b[m].X,Y:b[m].Y});if(z.push({X:b[U-1].X,Y:b[U-1].Y}),ce&&b.pop(),Qt.length)b=z;else break}U=z.length,z[U-1].X===z[0].X&&z[U-1].Y===z[0].Y&&z.pop(),z.length>2&&Wi.push(z)}return c||(Wi=Wi[0]),typeof Wi>"u"&&(Wi=[]),Wi},n.JS.PerimeterOfPath=function(s,o,c){if(typeof s>"u")return 0;var d=Math.sqrt,m=0,b,E,z=0,U=0,it=0,Mt=0,gt=s.length;if(gt<2)return 0;for(o&&(s[gt]=s[0],gt++);--gt;)b=s[gt],z=b.X,U=b.Y,E=s[gt-1],it=E.X,Mt=E.Y,m+=d((z-it)*(z-it)+(U-Mt)*(U-Mt));return o&&s.pop(),m/c},n.JS.PerimeterOfPaths=function(s,o,c){c||(c=1);for(var d=0,m=0;m<s.length;m++)d+=n.JS.PerimeterOfPath(s[m],o,c);return d},n.JS.ScaleDownPath=function(s,o){var c,d;for(o||(o=1),c=s.length;c--;)d=s[c],d.X=d.X/o,d.Y=d.Y/o},n.JS.ScaleDownPaths=function(s,o){var c,d,m;for(o||(o=1),c=s.length;c--;)for(d=s[c].length;d--;)m=s[c][d],m.X=m.X/o,m.Y=m.Y/o},n.JS.ScaleUpPath=function(s,o){var c,d,m=Math.round;for(o||(o=1),c=s.length;c--;)d=s[c],d.X=m(d.X*o),d.Y=m(d.Y*o)},n.JS.ScaleUpPaths=function(s,o){var c,d,m,b=Math.round;for(o||(o=1),c=s.length;c--;)for(d=s[c].length;d--;)m=s[c][d],m.X=b(m.X*o),m.Y=b(m.Y*o)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(s,o){var c=new n.ExPolygon;c.outer=s.Contour();var d=s.Childs(),m=d.length;c.holes=new Array(m);var b,E,z,U,it,Mt;for(z=0;z<m;z++)for(b=d[z],c.holes[z]=b.Contour(),U=0,it=b.Childs(),Mt=it.length;U<Mt;U++)E=it[U],n.JS.AddOuterPolyNodeToExPolygons(E,o);o.push(c)},n.JS.ExPolygonsToPaths=function(s){var o,c,d,m,b=new n.Paths;for(o=0,d=s.length;o<d;o++)for(b.push(s[o].outer),c=0,m=s[o].holes.length;c<m;c++)b.push(s[o].holes[c]);return b},n.JS.PolyTreeToExPolygons=function(s){var o=new n.ExPolygons,c,d,m,b;for(d=0,m=s.Childs(),b=m.length;d<b;d++)c=m[d],n.JS.AddOuterPolyNodeToExPolygons(c,o);return o}})()});var gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fh=0,ic=1,Uh=2;var Li=1,Bh=2,Ts=3,zn=0,Be=1,Xe=2,Di=0,As=1,sc=2,rc=3,oc=4,ha=5;var Ni=100,zh=101,kh=102,Gh=103,Vh=104,Hh=200,Tr=201,Xh=202,Wh=203,ac=204,lc=205,Yh=206,qh=207,Zh=208,Jh=209,Kh=210,$h=211,jh=212,Qh=213,tu=214,Lo=0,Do=1,No=2,as=3,Oo=4,Fo=5,Uo=6,Bo=7,ua=0,eu=1,nu=2,kn=0,cc=1,hc=2,uc=3,fc=4,dc=5,pc=6,Ar=7;var mc=300,ti=301,xi=302,wr=303,Er=304,ls=1e3,Nn=1001,zo=1002,Ne=1003,fa=1004;var gc=1005;var Ke=1006,iu=1007;var Oi=1008;var en=1009,_c=1010,xc=1011,ws=1012,da=1013,Cn=1014,nn=1015,sn=1016,pa=1017,ma=1018,Fi=1020,yc=35902,vc=35899,Sc=1021,Mc=1022,In=1023,On=1026,Gn=1027,ga=1028,_a=1029,yi=1030,xa=1031;var ya=1033,Pr=33776,Cr=33777,Ir=33778,Rr=33779,va=35840,Sa=35841,Ma=35842,ba=35843,Ta=36196,Aa=37492,wa=37496,Ea=37488,Pa=37489,Lr=37490,Ca=37491,Ia=37808,Ra=37809,La=37810,Da=37811,Na=37812,Oa=37813,Fa=37814,Ua=37815,Ba=37816,za=37817,ka=37818,Ga=37819,Va=37820,Ha=37821,Xa=36492,Wa=36494,Ya=36495,qa=36283,Za=36284,Dr=36285,Ja=36286;var Zs=2300,ko=2301,Io=2302,Yl=2303,ql=2400,Zl=2401,Jl=2402;var su=3200;var Nr=0,ru=1,ei="",He="srgb",Js="srgb-linear",Ks="linear",we="srgb";var Ro=7680;var ou=519,au=512,lu=513,cu=514,bc=515,hu=516,uu=517,Tc=518,Ac=519,fu=35044;var wc="300 es",yn=2e3,cs=2001;function Of(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Ff={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ff.Float16Array=Float16Array);function Uf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function du(){let n=$s("canvas");return n.style.display="block",n}var eh={},hs=null;function Ec(...n){let t="THREE."+n.shift();hs?hs("log",t,...n):console.log(t,...n)}function pu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ue(...n){n=pu(n);let t="THREE."+n.shift();if(hs)hs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function he(...n){n=pu(n);let t="THREE."+n.shift();if(hs)hs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function vn(...n){let t=n.join(" ");t in eh||(eh[t]=!0,ue(...n))}function mu(n,t,e){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}var gu={[Lo]:Lo,[No]:Uo,[Oo]:Oo,[as]:Fo,[Do]:Do,[Uo]:No,[Bo]:Bo,[Fo]:as},wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let a=0,l=r.length;a<l;a++)r[a].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nh=1234567,Xs=Math.PI/180,us=180/Math.PI;function Ui(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function xe(n,t,e){return Math.max(t,Math.min(e,n))}function Pc(n,t){return(n%t+t)%t}function Bf(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function zf(n,t,e){return n!==t?(e-n)/(t-n):0}function Ws(n,t,e){return(1-e)*n+e*t}function kf(n,t,e,i){return Ws(n,t,1-Math.exp(-e*i))}function Gf(n,t=1){return t-Math.abs(Pc(n,t*2)-t)}function Vf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Hf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Xf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Wf(n,t){return n+Math.random()*(t-n)}function Yf(n){return n*(.5-Math.random())}function qf(n){n!==void 0&&(nh=n);let t=nh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zf(n){return n*Xs}function Jf(n){return n*us}function Kf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $f(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Or(n){return Math.pow(2,Math.floor(Math.log2(n)))}function jf(n,t,e,i,r){let a=Math.cos,l=Math.sin,u=a(e/2),h=l(e/2),f=a((t+i)/2),p=l((t+i)/2),_=a((t-i)/2),g=l((t-i)/2),x=a((i-t)/2),v=l((i-t)/2);switch(r){case"XYX":n.set(u*p,h*_,h*g,u*f);break;case"YZY":n.set(h*g,u*p,h*_,u*f);break;case"ZXZ":n.set(h*_,h*g,u*p,u*f);break;case"XZX":n.set(u*p,h*v,h*x,u*f);break;case"YXY":n.set(h*x,u*p,h*v,u*f);break;case"ZYZ":n.set(h*v,h*x,u*p,u*f);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _u(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function xu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ka={DEG2RAD:Xs,RAD2DEG:us,generateUUID:Ui,clamp:xe,euclideanModulo:Pc,mapLinear:Bf,inverseLerp:zf,lerp:Ws,damp:kf,pingpong:Gf,smoothstep:Vf,smootherstep:Hf,randInt:Xf,randFloat:Wf,randFloatSpread:Yf,seededRandom:qf,degToRad:Zf,radToDeg:Jf,isPowerOfTwo:Kf,ceilPowerOfTwo:$f,floorPowerOfTwo:Or,setQuaternionFromProperEuler:jf,normalize:xu,denormalize:_u},xt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),a=this.x-t.x,l=this.y-t.y;return this.x=a*i-l*r+t.x,this.y=a*r+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,l,u){let h=i[r+0],f=i[r+1],p=i[r+2],_=i[r+3],g=a[l+0],x=a[l+1],v=a[l+2],P=a[l+3];if(_!==P||h!==g||f!==x||p!==v){let M=h*g+f*x+p*v+_*P;M<0&&(g=-g,x=-x,v=-v,P=-P,M=-M);let y=1-u;if(M<.9995){let L=Math.acos(M),O=Math.sin(L);y=Math.sin(y*L)/O,u=Math.sin(u*L)/O,h=h*y+g*u,f=f*y+x*u,p=p*y+v*u,_=_*y+P*u}else{h=h*y+g*u,f=f*y+x*u,p=p*y+v*u,_=_*y+P*u;let L=1/Math.sqrt(h*h+f*f+p*p+_*_);h*=L,f*=L,p*=L,_*=L}}t[e]=h,t[e+1]=f,t[e+2]=p,t[e+3]=_}static multiplyQuaternionsFlat(t,e,i,r,a,l){let u=i[r],h=i[r+1],f=i[r+2],p=i[r+3],_=a[l],g=a[l+1],x=a[l+2],v=a[l+3];return t[e]=u*v+p*_+h*x-f*g,t[e+1]=h*v+p*g+f*_-u*x,t[e+2]=f*v+p*x+u*g-h*_,t[e+3]=p*v-u*_-h*g-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,a=t._z,l=t._order,u=Math.cos,h=Math.sin,f=u(i/2),p=u(r/2),_=u(a/2),g=h(i/2),x=h(r/2),v=h(a/2);switch(l){case"XYZ":this._x=g*p*_+f*x*v,this._y=f*x*_-g*p*v,this._z=f*p*v+g*x*_,this._w=f*p*_-g*x*v;break;case"YXZ":this._x=g*p*_+f*x*v,this._y=f*x*_-g*p*v,this._z=f*p*v-g*x*_,this._w=f*p*_+g*x*v;break;case"ZXY":this._x=g*p*_-f*x*v,this._y=f*x*_+g*p*v,this._z=f*p*v+g*x*_,this._w=f*p*_-g*x*v;break;case"ZYX":this._x=g*p*_-f*x*v,this._y=f*x*_+g*p*v,this._z=f*p*v-g*x*_,this._w=f*p*_+g*x*v;break;case"YZX":this._x=g*p*_+f*x*v,this._y=f*x*_+g*p*v,this._z=f*p*v-g*x*_,this._w=f*p*_-g*x*v;break;case"XZY":this._x=g*p*_-f*x*v,this._y=f*x*_-g*p*v,this._z=f*p*v+g*x*_,this._w=f*p*_+g*x*v;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],a=e[8],l=e[1],u=e[5],h=e[9],f=e[2],p=e[6],_=e[10],g=i+u+_;if(g>0){let x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(p-h)*x,this._y=(a-f)*x,this._z=(l-r)*x}else if(i>u&&i>_){let x=2*Math.sqrt(1+i-u-_);this._w=(p-h)/x,this._x=.25*x,this._y=(r+l)/x,this._z=(a+f)/x}else if(u>_){let x=2*Math.sqrt(1+u-i-_);this._w=(a-f)/x,this._x=(r+l)/x,this._y=.25*x,this._z=(h+p)/x}else{let x=2*Math.sqrt(1+_-i-u);this._w=(l-r)/x,this._x=(a+f)/x,this._y=(h+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,a=t._z,l=t._w,u=e._x,h=e._y,f=e._z,p=e._w;return this._x=i*p+l*u+r*f-a*h,this._y=r*p+l*h+a*u-i*f,this._z=a*p+l*f+i*h-r*u,this._w=l*p-i*u-r*h-a*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,a=t._z,l=t._w,u=this.dot(t);u<0&&(i=-i,r=-r,a=-a,l=-l,u=-u);let h=1-e;if(u<.9995){let f=Math.acos(u),p=Math.sin(f);h=Math.sin(h*f)/p,e=Math.sin(e*f)/p,this._x=this._x*h+i*e,this._y=this._y*h+r*e,this._z=this._z*h+a*e,this._w=this._w*h+l*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+r*e,this._z=this._z*h+a*e,this._w=this._w*h+l*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*r,this.y=a[1]*e+a[4]*i+a[7]*r,this.z=a[2]*e+a[5]*i+a[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,a=t.elements,l=1/(a[3]*e+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*r+a[12])*l,this.y=(a[1]*e+a[5]*i+a[9]*r+a[13])*l,this.z=(a[2]*e+a[6]*i+a[10]*r+a[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,a=t.x,l=t.y,u=t.z,h=t.w,f=2*(l*r-u*i),p=2*(u*e-a*r),_=2*(a*i-l*e);return this.x=e+h*f+l*_-u*p,this.y=i+h*p+u*f-a*_,this.z=r+h*_+a*p-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r,this.y=a[1]*e+a[5]*i+a[9]*r,this.z=a[2]*e+a[6]*i+a[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,a=t.z,l=e.x,u=e.y,h=e.z;return this.x=r*h-a*u,this.y=a*l-i*h,this.z=i*u-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Sl.copy(this).projectOnVector(t),this.sub(Sl)}reflect(t){return this.sub(Sl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new V,ih=new $e,pe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,a,l,u,h,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,l,u,h,f)}set(t,e,i,r,a,l,u,h,f){let p=this.elements;return p[0]=t,p[1]=r,p[2]=u,p[3]=e,p[4]=a,p[5]=h,p[6]=i,p[7]=l,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,a=this.elements,l=i[0],u=i[3],h=i[6],f=i[1],p=i[4],_=i[7],g=i[2],x=i[5],v=i[8],P=r[0],M=r[3],y=r[6],L=r[1],O=r[4],I=r[7],D=r[2],w=r[5],S=r[8];return a[0]=l*P+u*L+h*D,a[3]=l*M+u*O+h*w,a[6]=l*y+u*I+h*S,a[1]=f*P+p*L+_*D,a[4]=f*M+p*O+_*w,a[7]=f*y+p*I+_*S,a[2]=g*P+x*L+v*D,a[5]=g*M+x*O+v*w,a[8]=g*y+x*I+v*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],u=t[5],h=t[6],f=t[7],p=t[8];return e*l*p-e*u*f-i*a*p+i*u*h+r*a*f-r*l*h}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],u=t[5],h=t[6],f=t[7],p=t[8],_=p*l-u*f,g=u*h-p*a,x=f*a-l*h,v=e*_+i*g+r*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/v;return t[0]=_*P,t[1]=(r*f-p*i)*P,t[2]=(u*i-r*l)*P,t[3]=g*P,t[4]=(p*e-r*h)*P,t[5]=(r*a-u*e)*P,t[6]=x*P,t[7]=(i*h-f*e)*P,t[8]=(l*e-i*a)*P,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,a,l,u){let h=Math.cos(a),f=Math.sin(a);return this.set(i*h,i*f,-i*(h*l+f*u)+l+t,-r*f,r*h,-r*(-f*l+h*u)+u+e,0,0,1),this}scale(t,e){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new pe,sh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qf(){let n={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(r,a,l){return this.enabled===!1||a===l||!a||!l||(this.spaces[a].transfer===we&&(r.r=$n(r.r),r.g=$n(r.g),r.b=$n(r.b)),this.spaces[a].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===we&&(r.r=os(r.r),r.g=os(r.g),r.b=os(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ei?Ks:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Js]:{primaries:t,whitePoint:i,transfer:Ks,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:we,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var Te=Qf();function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Yi,Go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yi===void 0&&(Yi=$s("canvas")),Yi.width=t.width,Yi.height=t.height;let r=Yi.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Yi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$s("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let l=0;l<a.length;l++)a[l]=$n(a[l]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($n(e[i]/255)*255):e[i]=$n(e[i]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},td=0,fs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Ui(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let l=0,u=r.length;l<u;l++)r[l].isDataTexture?a.push(bl(r[l].image)):a.push(bl(r[l]))}else a=bl(r);i.url=a}return e||(t.images[this.uuid]=i),i}};function bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var ed=0,Tl=new V,je=class n extends wn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Nn,r=Nn,a=Ke,l=Oi,u=In,h=en,f=n.DEFAULT_ANISOTROPY,p=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Ui(),this.name="",this.source=new fs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=l,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=h,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tl).x}get height(){return this.source.getSize(Tl).y}get depth(){return this.source.getSize(Tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case Nn:t.x=t.x<0?0:1;break;case zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case Nn:t.y=t.y<0?0:1;break;case zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=mc;je.DEFAULT_ANISOTROPY=1;var Ce=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,a=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*r+l[12]*a,this.y=l[1]*e+l[5]*i+l[9]*r+l[13]*a,this.z=l[2]*e+l[6]*i+l[10]*r+l[14]*a,this.w=l[3]*e+l[7]*i+l[11]*r+l[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,a,h=t.elements,f=h[0],p=h[4],_=h[8],g=h[1],x=h[5],v=h[9],P=h[2],M=h[6],y=h[10];if(Math.abs(p-g)<.01&&Math.abs(_-P)<.01&&Math.abs(v-M)<.01){if(Math.abs(p+g)<.1&&Math.abs(_+P)<.1&&Math.abs(v+M)<.1&&Math.abs(f+x+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(f+1)/2,I=(x+1)/2,D=(y+1)/2,w=(p+g)/4,S=(_+P)/4,R=(v+M)/4;return O>I&&O>D?O<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(O),r=w/i,a=S/i):I>D?I<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(I),i=w/r,a=R/r):D<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(D),i=S/a,r=R/a),this.set(i,r,a,e),this}let L=Math.sqrt((M-v)*(M-v)+(_-P)*(_-P)+(g-p)*(g-p));return Math.abs(L)<.001&&(L=1),this.x=(M-v)/L,this.y=(_-P)/L,this.z=(g-p)/L,this.w=Math.acos((f+x+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vo=class extends wn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new je({width:t,height:e,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,l=this.textures.length;a<l;a++){let u=this.textures[a],h=u.images?u.images[0]:u.image;h.width=t,h.height=e,h.depth=i,u.isData3DTexture!==!0&&(u.isArrayTexture=h.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new fs(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends Vo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},js=class extends je{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends je{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,a,l,u,h,f,p,_,g,x,v,P,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,a,l,u,h,f,p,_,g,x,v,P,M)}set(t,e,i,r,a,l,u,h,f,p,_,g,x,v,P,M){let y=this.elements;return y[0]=t,y[4]=e,y[8]=i,y[12]=r,y[1]=a,y[5]=l,y[9]=u,y[13]=h,y[2]=f,y[6]=p,y[10]=_,y[14]=g,y[3]=x,y[7]=v,y[11]=P,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/qi.setFromMatrixColumn(t,0).length(),a=1/qi.setFromMatrixColumn(t,1).length(),l=1/qi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,a=t.z,l=Math.cos(i),u=Math.sin(i),h=Math.cos(r),f=Math.sin(r),p=Math.cos(a),_=Math.sin(a);if(t.order==="XYZ"){let g=l*p,x=l*_,v=u*p,P=u*_;e[0]=h*p,e[4]=-h*_,e[8]=f,e[1]=x+v*f,e[5]=g-P*f,e[9]=-u*h,e[2]=P-g*f,e[6]=v+x*f,e[10]=l*h}else if(t.order==="YXZ"){let g=h*p,x=h*_,v=f*p,P=f*_;e[0]=g+P*u,e[4]=v*u-x,e[8]=l*f,e[1]=l*_,e[5]=l*p,e[9]=-u,e[2]=x*u-v,e[6]=P+g*u,e[10]=l*h}else if(t.order==="ZXY"){let g=h*p,x=h*_,v=f*p,P=f*_;e[0]=g-P*u,e[4]=-l*_,e[8]=v+x*u,e[1]=x+v*u,e[5]=l*p,e[9]=P-g*u,e[2]=-l*f,e[6]=u,e[10]=l*h}else if(t.order==="ZYX"){let g=l*p,x=l*_,v=u*p,P=u*_;e[0]=h*p,e[4]=v*f-x,e[8]=g*f+P,e[1]=h*_,e[5]=P*f+g,e[9]=x*f-v,e[2]=-f,e[6]=u*h,e[10]=l*h}else if(t.order==="YZX"){let g=l*h,x=l*f,v=u*h,P=u*f;e[0]=h*p,e[4]=P-g*_,e[8]=v*_+x,e[1]=_,e[5]=l*p,e[9]=-u*p,e[2]=-f*p,e[6]=x*_+v,e[10]=g-P*_}else if(t.order==="XZY"){let g=l*h,x=l*f,v=u*h,P=u*f;e[0]=h*p,e[4]=-_,e[8]=f*p,e[1]=g*_+P,e[5]=l*p,e[9]=x*_-v,e[2]=v*_-x,e[6]=u*p,e[10]=P*_+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nd,t,id)}lookAt(t,e,i){let r=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),ii.crossVectors(i,cn),ii.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),ii.crossVectors(i,cn)),ii.normalize(),eo.crossVectors(cn,ii),r[0]=ii.x,r[4]=eo.x,r[8]=cn.x,r[1]=ii.y,r[5]=eo.y,r[9]=cn.y,r[2]=ii.z,r[6]=eo.z,r[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,a=this.elements,l=i[0],u=i[4],h=i[8],f=i[12],p=i[1],_=i[5],g=i[9],x=i[13],v=i[2],P=i[6],M=i[10],y=i[14],L=i[3],O=i[7],I=i[11],D=i[15],w=r[0],S=r[4],R=r[8],k=r[12],F=r[1],H=r[5],X=r[9],B=r[13],Y=r[2],J=r[6],et=r[10],Z=r[14],at=r[3],Q=r[7],lt=r[11],Tt=r[15];return a[0]=l*w+u*F+h*Y+f*at,a[4]=l*S+u*H+h*J+f*Q,a[8]=l*R+u*X+h*et+f*lt,a[12]=l*k+u*B+h*Z+f*Tt,a[1]=p*w+_*F+g*Y+x*at,a[5]=p*S+_*H+g*J+x*Q,a[9]=p*R+_*X+g*et+x*lt,a[13]=p*k+_*B+g*Z+x*Tt,a[2]=v*w+P*F+M*Y+y*at,a[6]=v*S+P*H+M*J+y*Q,a[10]=v*R+P*X+M*et+y*lt,a[14]=v*k+P*B+M*Z+y*Tt,a[3]=L*w+O*F+I*Y+D*at,a[7]=L*S+O*H+I*J+D*Q,a[11]=L*R+O*X+I*et+D*lt,a[15]=L*k+O*B+I*Z+D*Tt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],a=t[12],l=t[1],u=t[5],h=t[9],f=t[13],p=t[2],_=t[6],g=t[10],x=t[14],v=t[3],P=t[7],M=t[11],y=t[15],L=h*x-f*g,O=u*x-f*_,I=u*g-h*_,D=l*x-f*p,w=l*g-h*p,S=l*_-u*p;return e*(P*L-M*O+y*I)-i*(v*L-M*D+y*w)+r*(v*O-P*D+y*S)-a*(v*I-P*w+M*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],a=t[1],l=t[5],u=t[9],h=t[2],f=t[6],p=t[10];return e*(l*p-u*f)-i*(a*p-u*h)+r*(a*f-l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],a=t[3],l=t[4],u=t[5],h=t[6],f=t[7],p=t[8],_=t[9],g=t[10],x=t[11],v=t[12],P=t[13],M=t[14],y=t[15],L=e*u-i*l,O=e*h-r*l,I=e*f-a*l,D=i*h-r*u,w=i*f-a*u,S=r*f-a*h,R=p*P-_*v,k=p*M-g*v,F=p*y-x*v,H=_*M-g*P,X=_*y-x*P,B=g*y-x*M,Y=L*B-O*X+I*H+D*F-w*k+S*R;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/Y;return t[0]=(u*B-h*X+f*H)*J,t[1]=(r*X-i*B-a*H)*J,t[2]=(P*S-M*w+y*D)*J,t[3]=(g*w-_*S-x*D)*J,t[4]=(h*F-l*B-f*k)*J,t[5]=(e*B-r*F+a*k)*J,t[6]=(M*I-v*S-y*O)*J,t[7]=(p*S-g*I+x*O)*J,t[8]=(l*X-u*F+f*R)*J,t[9]=(i*F-e*X-a*R)*J,t[10]=(v*w-P*I+y*L)*J,t[11]=(_*I-p*w-x*L)*J,t[12]=(u*k-l*H-h*R)*J,t[13]=(e*H-i*k+r*R)*J,t[14]=(P*O-v*D-M*L)*J,t[15]=(p*D-_*O+g*L)*J,this}scale(t){let e=this.elements,i=t.x,r=t.y,a=t.z;return e[0]*=i,e[4]*=r,e[8]*=a,e[1]*=i,e[5]*=r,e[9]*=a,e[2]*=i,e[6]*=r,e[10]*=a,e[3]*=i,e[7]*=r,e[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),a=1-i,l=t.x,u=t.y,h=t.z,f=a*l,p=a*u;return this.set(f*l+i,f*u-r*h,f*h+r*u,0,f*u+r*h,p*u+i,p*h-r*l,0,f*h-r*u,p*h+r*l,a*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,a,l){return this.set(1,i,a,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,a=e._x,l=e._y,u=e._z,h=e._w,f=a+a,p=l+l,_=u+u,g=a*f,x=a*p,v=a*_,P=l*p,M=l*_,y=u*_,L=h*f,O=h*p,I=h*_,D=i.x,w=i.y,S=i.z;return r[0]=(1-(P+y))*D,r[1]=(x+I)*D,r[2]=(v-O)*D,r[3]=0,r[4]=(x-I)*w,r[5]=(1-(g+y))*w,r[6]=(M+L)*w,r[7]=0,r[8]=(v+O)*S,r[9]=(M-L)*S,r[10]=(1-(g+P))*S,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),e.identity(),this;let l=qi.set(r[0],r[1],r[2]).length(),u=qi.set(r[4],r[5],r[6]).length(),h=qi.set(r[8],r[9],r[10]).length();a<0&&(l=-l),Mn.copy(this);let f=1/l,p=1/u,_=1/h;return Mn.elements[0]*=f,Mn.elements[1]*=f,Mn.elements[2]*=f,Mn.elements[4]*=p,Mn.elements[5]*=p,Mn.elements[6]*=p,Mn.elements[8]*=_,Mn.elements[9]*=_,Mn.elements[10]*=_,e.setFromRotationMatrix(Mn),i.x=l,i.y=u,i.z=h,this}makePerspective(t,e,i,r,a,l,u=yn,h=!1){let f=this.elements,p=2*a/(e-t),_=2*a/(i-r),g=(e+t)/(e-t),x=(i+r)/(i-r),v,P;if(h)v=a/(l-a),P=l*a/(l-a);else if(u===yn)v=-(l+a)/(l-a),P=-2*l*a/(l-a);else if(u===cs)v=-l/(l-a),P=-l*a/(l-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=_,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=v,f[14]=P,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,r,a,l,u=yn,h=!1){let f=this.elements,p=2/(e-t),_=2/(i-r),g=-(e+t)/(e-t),x=-(i+r)/(i-r),v,P;if(h)v=1/(l-a),P=l/(l-a);else if(u===yn)v=-2/(l-a),P=-(l+a)/(l-a);else if(u===cs)v=-1/(l-a),P=-a/(l-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=_,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=v,f[14]=P,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},qi=new V,Mn=new Ee,nd=new V(0,0,0),id=new V(1,1,1),ii=new V,eo=new V,cn=new V,oh=new Ee,ah=new $e,Sn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,a=r[0],l=r[4],u=r[8],h=r[1],f=r[5],p=r[9],_=r[2],g=r[6],x=r[10];switch(e){case"XYZ":this._y=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-l,a)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-_,a),this._z=0);break;case"ZXY":this._x=Math.asin(xe(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(h,a));break;case"ZYX":this._y=Math.asin(-xe(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(h,a)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-_,a)):(this._x=0,this._y=Math.atan2(u,x));break;case"XZY":this._z=Math.asin(-xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(u,a)):(this._x=Math.atan2(-p,x),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ah.setFromEuler(this),this.setFromQuaternion(ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sd=0,lh=new V,Zi=new $e,Yn=new Ee,no=new V,Us=new V,rd=new V,od=new $e,ch=new V(1,0,0),hh=new V(0,1,0),uh=new V(0,0,1),fh={type:"added"},ad={type:"removed"},Ji={type:"childadded",child:null},Al={type:"childremoved",child:null},wl=!0,El=!0,Qe=class n extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new Sn,i=new $e,r=new V(1,1,1);function a(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ee},normalMatrix:{value:new pe}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=wl,this.matrixWorldAutoUpdate=El,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(ch,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(uh,t)}translateOnAxis(t,e){return lh.copy(t).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ch,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?no.copy(t):no.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Us,no,this.up):Yn.lookAt(no,Us,this.up),this.quaternion.setFromRotationMatrix(Yn),r&&(Yn.extractRotation(r.matrixWorld),Zi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(he("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null):he("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ad),Al.child=t,this.dispatchEvent(Al),Al.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,a=this.matrix.elements;a[12]+=e-a[0]*e-a[4]*i-a[8]*r,a[13]+=i-a[1]*e-a[5]*i-a[9]*r,a[14]+=r-a[2]*e-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(u=>({...u})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let h=u.shapes;if(Array.isArray(h))for(let f=0,p=h.length;f<p;f++){let _=h[f];a(t.shapes,_)}else a(t.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let h=0,f=this.material.length;h<f;h++)u.push(a(t.materials,this.material[h]));r.material=u}else r.material=a(t.materials,this.material);if(this.children.length>0){r.children=[];for(let u=0;u<this.children.length;u++)r.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let u=0;u<this.animations.length;u++){let h=this.animations[u];r.animations.push(a(t.animations,h))}}if(e){let u=l(t.geometries),h=l(t.materials),f=l(t.textures),p=l(t.images),_=l(t.shapes),g=l(t.skeletons),x=l(t.animations),v=l(t.nodes);u.length>0&&(i.geometries=u),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),_.length>0&&(i.shapes=_),g.length>0&&(i.skeletons=g),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=r,i;function l(u){let h=[];for(let f in u){let p=u[f];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),El=t}};Qe.DEFAULT_UP=new V(0,1,0);var Le=class extends Qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},ld={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,l=null,u=this._targetRay,h=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(let P of t.hand.values()){let M=e.getJointPose(P,i),y=this._getHandJoint(f,P);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}let p=f.joints["index-finger-tip"],_=f.joints["thumb-tip"],g=p.position.distanceTo(_.position),x=.02,v=.005;f.inputState.pinching&&g>x+v?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&g<=x-v&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));u!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(ld)))}return u!==null&&(u.visible=r!==null),h!==null&&(h.visible=a!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Pl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var oe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Te.workingColorSpace){return this.r=t,this.g=e,this.b=i,Te.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Te.workingColorSpace){if(t=Pc(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,l=2*i-a;this.r=Pl(l,a,t+1/3),this.g=Pl(l,a,t),this.b=Pl(l,a,t-1/3)}return Te.colorSpaceToWorking(this,r),this}setStyle(t,e=He){function i(a){a!==void 0&&parseFloat(a)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,l=r[1],u=r[2];switch(l){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,e);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],l=a.length;if(l===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(a,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return Te.workingToColorSpace(Ye.copy(this),t),Math.round(xe(Ye.r*255,0,255))*65536+Math.round(xe(Ye.g*255,0,255))*256+Math.round(xe(Ye.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Te.workingColorSpace){Te.workingToColorSpace(Ye.copy(this),e);let i=Ye.r,r=Ye.g,a=Ye.b,l=Math.max(i,r,a),u=Math.min(i,r,a),h,f,p=(u+l)/2;if(u===l)h=0,f=0;else{let _=l-u;switch(f=p<=.5?_/(l+u):_/(2-l-u),l){case i:h=(r-a)/_+(r<a?6:0);break;case r:h=(a-i)/_+2;break;case a:h=(i-r)/_+4;break}h/=6}return t.h=h,t.s=f,t.l=p,t}getRGB(t,e=Te.workingColorSpace){return Te.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=He){Te.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,r=Ye.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(Si),bn.s===0&&(bn.h=Si.h),Si.s===0&&(Si.h=bn.h);let i=Ws(bn.h,Si.h,e),r=Ws(bn.s,Si.s,e),a=Ws(bn.l,Si.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new oe;oe.NAMES=yu;var ai=class extends Qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Tn=new V,qn=new V,Cl=new V,Zn=new V,Ki=new V,$i=new V,dh=new V,Il=new V,Rl=new V,Ll=new V,Dl=new Ce,Nl=new Ce,Ol=new Ce,tr=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Tn.subVectors(t,e),r.cross(Tn);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(t,e,i,r,a){Tn.subVectors(r,e),qn.subVectors(i,e),Cl.subVectors(t,e);let l=Tn.dot(Tn),u=Tn.dot(qn),h=Tn.dot(Cl),f=qn.dot(qn),p=qn.dot(Cl),_=l*f-u*u;if(_===0)return a.set(0,0,0),null;let g=1/_,x=(f*h-u*p)*g,v=(l*p-u*h)*g;return a.set(1-x-v,v,x)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,i,r,a,l,u,h){return this.getBarycoord(t,e,i,r,Zn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(a,Zn.x),h.addScaledVector(l,Zn.y),h.addScaledVector(u,Zn.z),h)}static getInterpolatedAttribute(t,e,i,r,a,l){return Dl.setScalar(0),Nl.setScalar(0),Ol.setScalar(0),Dl.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,i),Ol.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(Dl,a.x),l.addScaledVector(Nl,a.y),l.addScaledVector(Ol,a.z),l}static isFrontFacing(t,e,i,r){return Tn.subVectors(i,e),qn.subVectors(t,e),Tn.cross(qn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),Tn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,a){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,a)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,a=this.c,l,u;Ki.subVectors(r,i),$i.subVectors(a,i),Il.subVectors(t,i);let h=Ki.dot(Il),f=$i.dot(Il);if(h<=0&&f<=0)return e.copy(i);Rl.subVectors(t,r);let p=Ki.dot(Rl),_=$i.dot(Rl);if(p>=0&&_<=p)return e.copy(r);let g=h*_-p*f;if(g<=0&&h>=0&&p<=0&&h-p>0)return l=h/(h-p),e.copy(i).addScaledVector(Ki,l);Ll.subVectors(t,a);let x=Ki.dot(Ll),v=$i.dot(Ll);if(v>=0&&x<=v)return e.copy(a);let P=x*f-h*v;if(P<=0&&f>=0&&v<=0)return u=f/(f-v),e.copy(i).addScaledVector($i,u);let M=p*v-x*_;if(M<=0&&_-p>=0&&x-v>=0)return dh.subVectors(a,r),u=(_-p)/(_-p+(x-v)),e.copy(r).addScaledVector(dh,u);let y=1/(M+P+g);return l=P*y,u=g*y,e.copy(i).addScaledVector(Ki,l).addScaledVector($i,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,u=a.count;l<u;l++)t.isMesh===!0?t.getVertexPosition(l,An):An.fromBufferAttribute(a,l),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),io.copy(i.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}let r=t.children;for(let a=0,l=r.length;a<l;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Bs),so.subVectors(this.max,Bs),ji.subVectors(t.a,Bs),Qi.subVectors(t.b,Bs),ts.subVectors(t.c,Bs),!Fl(cd,ji,Qi,ts,so)))return!1;si.subVectors(Qi,ji),ri.subVectors(ts,Qi),Mi.subVectors(ji,ts);let e=[0,-si.z,si.y,0,-ri.z,ri.y,0,-Mi.z,Mi.y,si.z,0,-si.x,ri.z,0,-ri.x,Mi.z,0,-Mi.x,-si.y,si.x,0,-ri.y,ri.x,0,-Mi.y,Mi.x,0];return Fl(e,ji,Qi,ts,so)?(ro.crossVectors(si,ri),e=[ro.x,ro.y,ro.z],Fl(e,ji,Qi,ts,so)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new V,new V,new V,new V,new V,new V,new V,new V],An=new V,io=new Fn,ji=new V,Qi=new V,ts=new V,si=new V,ri=new V,Mi=new V,Bs=new V,so=new V,ro=new V,bi=new V,cd=[1,0,0,0,1,0,0,0,1];function Fl(n,t,e,i,r){for(let a=0,l=n.length-3;a<=l;a+=3){bi.fromArray(n,a);let u=r.x*Math.abs(bi.x)+r.y*Math.abs(bi.y)+r.z*Math.abs(bi.z),h=t.dot(bi),f=e.dot(bi),p=i.dot(bi);if(Math.max(-Math.max(h,f,p),Math.min(h,f,p))>u)return!1}return!0}var Ue=new V,oo=new xt,hd=0,fn=class extends wn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=fu,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=t!==void 0?Cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)oo.fromBufferAttribute(this,e),oo.applyMatrix3(t),this.setXY(e,oo.x,oo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_u(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):xu(t,this.array)}};var ps=class extends fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ms=class extends fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var me=class extends fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},ud=new Fn,zs=new V,Ul=new V,li=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ud.setFromPoints(t).getCenter(i);let r=0;for(let a=0,l=t.length;a<l;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(zs,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Ul)),this.expandByPoint(zs.copy(t.center).sub(Ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fd=0,xn=new Ee,Bl=new Qe,es=new V,hn=new Fn,ks=new Fn,Ln=new V,ao=new V,lo=new V,Fe=class n extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?ms:ps)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new pe().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,i){return xn.makeTranslation(t,e,i),this.applyMatrix4(xn),this}scale(t,e,i){return xn.makeScale(t,e,i),this.applyMatrix4(xn),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,a=t.length;r<a;r++){let l=t[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new me(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let a=t[r];e.setXYZ(r,a.x,a.y,a.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let a=e[i];hn.setFromBufferAttribute(a),this.morphTargetsRelative?(ao.addVectors(this.boundingBox.min,hn.min),lo.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ao),this.boundingBox.expandByPoint(lo)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&he('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){he("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let a=0,l=e.length;a<l;a++){let u=e[a];ks.setFromBufferAttribute(u),this.morphTargetsRelative?(ao.addVectors(hn.min,ks.min),lo.addVectors(hn.max,ks.max),hn.expandByPoint(ao),hn.expandByPoint(lo)):(hn.expandByPoint(ks.min),hn.expandByPoint(ks.max))}hn.getCenter(i);let r=0;for(let a=0,l=t.count;a<l;a++)Ln.fromBufferAttribute(t,a),r=Math.max(r,i.distanceToSquared(Ln));if(e)for(let a=0,l=e.length;a<l;a++){let u=e[a],h=this.morphTargetsRelative;for(let f=0,p=u.count;f<p;f++)Ln.fromBufferAttribute(u,f),h&&(es.fromBufferAttribute(t,f),Ln.add(es)),r=Math.max(r,i.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&he('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){he("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,a=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));let u=[],h=[],f=new Uint8Array(i.count);for(let k=0;k<i.count;k++)u[k]=new V,h[k]=new V;let p=new V,_=new V,g=new V,x=new xt,v=new xt,P=new xt,M=new V,y=new V;function L(k,F,H){f[k]=f[F]=f[H]=1,p.fromBufferAttribute(i,k),_.fromBufferAttribute(i,F),g.fromBufferAttribute(i,H),x.fromBufferAttribute(a,k),v.fromBufferAttribute(a,F),P.fromBufferAttribute(a,H),_.sub(p),g.sub(p),v.sub(x),P.sub(x);let X=1/(v.x*P.y-P.x*v.y);isFinite(X)&&(M.copy(_).multiplyScalar(P.y).addScaledVector(g,-v.y).multiplyScalar(X),y.copy(g).multiplyScalar(v.x).addScaledVector(_,-P.x).multiplyScalar(X),u[k].add(M),u[F].add(M),u[H].add(M),h[k].add(y),h[F].add(y),h[H].add(y))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let k=0,F=O.length;k<F;++k){let H=O[k],X=H.start,B=H.count;for(let Y=X,J=Math.min(t.count,X+B);Y<J;Y+=3)L(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let I=new V,D=new V,w=new V,S=new V;function R(k){w.fromBufferAttribute(r,k),S.copy(w);let F=u[k];I.copy(F),I.sub(w.multiplyScalar(w.dot(F))).normalize(),I.lengthSq()===0&&(Math.abs(S.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(S,I).normalize()),D.crossVectors(S,F);let X=D.dot(h[k])<0?-1:1;l.setXYZW(k,I.x,I.y,I.z,X)}for(let k=0,F=i.count;k<F;++k)f[k]&&R(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let g=0,x=i.count;g<x;g++)i.setXYZ(g,0,0,0);let r=new V,a=new V,l=new V,u=new V,h=new V,f=new V,p=new V,_=new V;if(t)for(let g=0,x=t.count;g<x;g+=3){let v=t.getX(g+0),P=t.getX(g+1),M=t.getX(g+2);r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,P),l.fromBufferAttribute(e,M),p.subVectors(l,a),_.subVectors(r,a),p.cross(_),u.fromBufferAttribute(i,v),h.fromBufferAttribute(i,P),f.fromBufferAttribute(i,M),u.add(p),h.add(p),f.add(p),i.setXYZ(v,u.x,u.y,u.z),i.setXYZ(P,h.x,h.y,h.z),i.setXYZ(M,f.x,f.y,f.z)}else for(let g=0,x=e.count;g<x;g+=3)r.fromBufferAttribute(e,g+0),a.fromBufferAttribute(e,g+1),l.fromBufferAttribute(e,g+2),p.subVectors(l,a),_.subVectors(r,a),p.cross(_),i.setXYZ(g+0,p.x,p.y,p.z),i.setXYZ(g+1,p.x,p.y,p.z),i.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(u,h){let f=u.array,p=u.itemSize,_=u.normalized,g=new f.constructor(h.length*p),x=0,v=0;for(let P=0,M=h.length;P<M;P++){u.isInterleavedBufferAttribute?x=h[P]*u.data.stride+u.offset:x=h[P]*p;for(let y=0;y<p;y++)g[v++]=f[x++]}return new fn(g,p,_)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let u in r){let h=r[u],f=t(h,i);e.setAttribute(u,f)}let a=this.morphAttributes;for(let u in a){let h=[],f=a[u];for(let p=0,_=f.length;p<_;p++){let g=f[p],x=t(g,i);h.push(x)}e.morphAttributes[u]=h}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let u=0,h=l.length;u<h;u++){let f=l[u];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let f in h)h[f]!==void 0&&(t[f]=h[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let f=i[h];t.data.attributes[h]=f.toJSON(t.data)}let r={},a=!1;for(let h in this.morphAttributes){let f=this.morphAttributes[h],p=[];for(let _=0,g=f.length;_<g;_++){let x=f[_];p.push(x.toJSON(t.data))}p.length>0&&(r[h]=p,a=!0)}a&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere=u.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let f in r){let p=r[f];this.setAttribute(f,p.clone(e))}let a=t.morphAttributes;for(let f in a){let p=[],_=a[f];for(let g=0,x=_.length;g<x;g++)p.push(_[g].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let f=0,p=l.length;f<p;f++){let _=l[f];this.addGroup(_.start,_.count,_.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zl=new V,dd=new V,pd=new pe,un=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=zl.subVectors(i,e).cross(dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(zl),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(r,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||pd.getNormalMatrix(t),r=this.coplanarPoint(zl).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},md=0,Un=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ui(),this.name="",this.type="Material",this.blending=As,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=lc,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let l=[];for(let u in a){let h=a[u];delete h.metadata,l.push(h)}return l}if(e){let a=r(t.textures),l=r(t.images);a.length>0&&(i.textures=a),l.length>0&&(i.images=l)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new un().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Kn=new V,kl=new V,co=new V,ho=new V,gs=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){kl.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),ho.copy(this.origin).sub(kl);let a=t.distanceTo(e)*.5,l=-this.direction.dot(co),u=ho.dot(this.direction),h=-ho.dot(co),f=ho.lengthSq(),p=Math.abs(1-l*l),_,g,x,v;if(p>0)if(_=l*h-u,g=l*u-h,v=a*p,_>=0)if(g>=-v)if(g<=v){let P=1/p;_*=P,g*=P,x=_*(_+l*g+2*u)+g*(l*_+g+2*h)+f}else g=a,_=Math.max(0,-(l*g+u)),x=-_*_+g*(g+2*h)+f;else g=-a,_=Math.max(0,-(l*g+u)),x=-_*_+g*(g+2*h)+f;else g<=-v?(_=Math.max(0,-(-l*a+u)),g=_>0?-a:Math.min(Math.max(-a,-h),a),x=-_*_+g*(g+2*h)+f):g<=v?(_=0,g=Math.min(Math.max(-a,-h),a),x=g*(g+2*h)+f):(_=Math.max(0,-(l*a+u)),g=_>0?a:Math.min(Math.max(-a,-h),a),x=-_*_+g*(g+2*h)+f);else g=l>0?-a:a,_=Math.max(0,-(l*g+u)),x=-_*_+g*(g+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,_),r&&r.copy(kl).addScaledVector(co,g),x}intersectSphere(t,e){if(t.radius<0)return null;Kn.subVectors(t.center,this.origin);let i=Kn.dot(this.direction),r=Kn.dot(Kn)-i*i,a=t.radius*t.radius;if(r>a)return null;let l=Math.sqrt(a-r),u=i-l,h=i+l;return h<0?null:u<0?this.at(h,e):this.at(u,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,l,u,h,f=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,g=this.origin;return f>=0?(i=(t.min.x-g.x)*f,r=(t.max.x-g.x)*f):(i=(t.max.x-g.x)*f,r=(t.min.x-g.x)*f),p>=0?(a=(t.min.y-g.y)*p,l=(t.max.y-g.y)*p):(a=(t.max.y-g.y)*p,l=(t.min.y-g.y)*p),i>l||a>r||((a>i||isNaN(i))&&(i=a),(l<r||isNaN(r))&&(r=l),_>=0?(u=(t.min.z-g.z)*_,h=(t.max.z-g.z)*_):(u=(t.max.z-g.z)*_,h=(t.min.z-g.z)*_),i>h||u>r)||((u>i||i!==i)&&(i=u),(h<r||r!==r)&&(r=h),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,i,r,a){let l=this.origin,u=this.direction,h=u.x,f=u.y,p=u.z,_=t.x-l.x,g=t.y-l.y,x=t.z-l.z,v=e.x-l.x,P=e.y-l.y,M=e.z-l.z,y=i.x-l.x,L=i.y-l.y,O=i.z-l.z,I=Math.abs(h),D=Math.abs(f),w=Math.abs(p),S,R,k,F,H,X,B,Y,J,et,Z,at;if(I>=D&&I>=w?(k=h,X=_,J=v,at=y,h>=0?(S=f,R=p,F=g,H=x,B=P,Y=M,et=L,Z=O):(S=p,R=f,F=x,H=g,B=M,Y=P,et=O,Z=L)):D>=w?(k=f,X=g,J=P,at=L,f>=0?(S=p,R=h,F=x,H=_,B=M,Y=v,et=O,Z=y):(S=h,R=p,F=_,H=x,B=v,Y=M,et=y,Z=O)):(k=p,X=x,J=M,at=O,p>=0?(S=h,R=f,F=_,H=g,B=v,Y=P,et=y,Z=L):(S=f,R=h,F=g,H=_,B=P,Y=v,et=L,Z=y)),k===0)return null;let Q=S/k,lt=R/k,Tt=1/k,Pt=F-Q*X,Kt=H-lt*X,st=B-Q*J,Rt=Y-lt*J,zt=et-Q*at,$t=Z-lt*at,Lt=zt*Rt-$t*st,Xt=Pt*$t-Kt*zt,Vt=st*Kt-Rt*Pt;if(r){if(Lt<0||Xt<0||Vt<0)return null}else if((Lt<0||Xt<0||Vt<0)&&(Lt>0||Xt>0||Vt>0))return null;let At=Lt+Xt+Vt;if(At===0)return null;let Ot=Tt*(Lt*X+Xt*J+Vt*at);return(At>0?Ot<0:Ot>0)?null:this.at(Ot/At,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_s=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ph=new Ee,Ti=new gs,uo=new li,mh=new V,fo=new V,po=new V,mo=new V,gh=new V,_h=new V,xh=new V,go=new xt,_o=new xt,xo=new xt,Gl=new Ce,yo=new Ce,yh=new V,vo=new V,Pe=class extends Qe{constructor(t=new Fe,e=new _s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,l=r.length;a<l;a++){let u=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=a}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,a=r.attributes[t],l=r.morphAttributes[t],u=r.morphTargetsRelative;i.fromBufferAttribute(a,e);let h=this.morphTargetInfluences;if(l&&h){yo.setScalar(0);for(let f=0,p=l.length;f<p;f++){let _=h[f];_!==0&&(Gl.fromBufferAttribute(l[f],e),u?yo.addScaledVector(Gl,_):yo.addScaledVector(Gl.sub(i),_))}i.add(yo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),uo.copy(i.boundingSphere),uo.applyMatrix4(a),Ti.copy(t.ray).recast(t.near),!(uo.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(uo,mh)===null||Ti.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(a).invert(),Ti.copy(t.ray).applyMatrix4(ph),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ti)))}_computeIntersections(t,e,i){let r,a=this.geometry,l=this.material,u=a.index,h=a.attributes.position,f=a.attributes.uv,p=a.attributes.uv1,_=a.attributes.normal,g=a.groups,x=a.drawRange;if(u!==null)if(Array.isArray(l))for(let v=0,P=g.length;v<P;v++){let M=g[v],y=l[M.materialIndex],L=Math.max(M.start,x.start),O=Math.min(u.count,Math.min(M.start+M.count,x.start+x.count));for(let I=L,D=O;I<D;I+=3){let w=u.getX(I),S=u.getX(I+1),R=u.getX(I+2);r=So(this,y,t,i,f,p,_,w,S,R),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=M.materialIndex,e.push(r))}}else{let v=Math.max(0,x.start),P=Math.min(u.count,x.start+x.count);for(let M=v,y=P;M<y;M+=3){let L=u.getX(M),O=u.getX(M+1),I=u.getX(M+2);r=So(this,l,t,i,f,p,_,L,O,I),r&&(r.faceIndex=Math.floor(M/3),e.push(r))}}else if(h!==void 0)if(Array.isArray(l))for(let v=0,P=g.length;v<P;v++){let M=g[v],y=l[M.materialIndex],L=Math.max(M.start,x.start),O=Math.min(h.count,Math.min(M.start+M.count,x.start+x.count));for(let I=L,D=O;I<D;I+=3){let w=I,S=I+1,R=I+2;r=So(this,y,t,i,f,p,_,w,S,R),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=M.materialIndex,e.push(r))}}else{let v=Math.max(0,x.start),P=Math.min(h.count,x.start+x.count);for(let M=v,y=P;M<y;M+=3){let L=M,O=M+1,I=M+2;r=So(this,l,t,i,f,p,_,L,O,I),r&&(r.faceIndex=Math.floor(M/3),e.push(r))}}}};function gd(n,t,e,i,r,a,l,u){let h;if(t.side===Be?h=i.intersectTriangle(l,a,r,!0,u):h=i.intersectTriangle(r,a,l,t.side===zn,u),h===null)return null;vo.copy(u),vo.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(vo);return f<e.near||f>e.far?null:{distance:f,point:vo.clone(),object:n}}function So(n,t,e,i,r,a,l,u,h,f){n.getVertexAttribute("position",u,fo),n.getVertexAttribute("position",h,po),n.getVertexAttribute("position",f,mo);let p=gd(n,t,e,i,fo,po,mo,yh);if(p){let _=new V;tr.getBarycoord(yh,fo,po,mo,_),r&&(n.getVertexAttribute("uv",u,go),n.getVertexAttribute("uv",h,_o),n.getVertexAttribute("uv",f,xo),p.uv=new xt().addScaledVector(go,_.x).addScaledVector(_o,_.y).addScaledVector(xo,_.z)),a&&(n.getVertexAttribute("uv1",u,go),n.getVertexAttribute("uv1",h,_o),n.getVertexAttribute("uv1",f,xo),p.uv1=new xt().addScaledVector(go,_.x).addScaledVector(_o,_.y).addScaledVector(xo,_.z)),l&&(n.getVertexAttribute("normal",u,gh),n.getVertexAttribute("normal",h,_h),n.getVertexAttribute("normal",f,xh),p.normal=new V().addScaledVector(gh,_.x).addScaledVector(_h,_.y).addScaledVector(xh,_.z),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let g={a:u,b:h,c:f,normal:new V,materialIndex:0};tr.getNormal(fo,po,mo,g.normal),p.face=g,p.barycoord=_}return p}var er=class extends je{constructor(t=null,e=1,i=1,r,a,l,u,h,f=Ne,p=Ne,_,g){super(null,l,u,h,f,p,r,a,_,g),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xs=class extends fn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ns=new Ee,vh=new Ee,Mo=[],Sh=new Fn,_d=new Ee,Gs=new Pe,Vs=new li,Ei=class extends Pe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_d)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ns),Sh.copy(t.boundingBox).applyMatrix4(ns),this.boundingBox.union(Sh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ns),Vs.copy(t.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Vs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,l=t*a+1;for(let u=0;u<i.length;u++)i[u]=r[l+u]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vs.copy(this.boundingSphere),Vs.applyMatrix4(i),t.ray.intersectsSphere(Vs)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ns),vh.multiplyMatrices(i,ns),Gs.matrixWorld=vh,Gs.raycast(t,Mo);for(let l=0,u=Mo.length;l<u;l++){let h=Mo[l];h.instanceId=a,h.object=this,e.push(h)}Mo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new er(new Float32Array(r*this.count),r,this.count,ga,nn));let a=this.morphTexture.source.data.data,l=0;for(let f=0;f<i.length;f++)l+=i[f];let u=this.geometry.morphTargetsRelative?1:1-l,h=r*t;return a[h]=u,a.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ai=new li,xd=new xt(.5,.5),bo=new V,ci=class{constructor(t=new un,e=new un,i=new un,r=new un,a=new un,l=new un){this.planes=[t,e,i,r,a,l]}set(t,e,i,r,a,l){let u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(i),u[3].copy(r),u[4].copy(a),u[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yn,i=!1){let r=this.planes,a=t.elements,l=a[0],u=a[1],h=a[2],f=a[3],p=a[4],_=a[5],g=a[6],x=a[7],v=a[8],P=a[9],M=a[10],y=a[11],L=a[12],O=a[13],I=a[14],D=a[15];if(r[0].setComponents(f-l,x-p,y-v,D-L).normalize(),r[1].setComponents(f+l,x+p,y+v,D+L).normalize(),r[2].setComponents(f+u,x+_,y+P,D+O).normalize(),r[3].setComponents(f-u,x-_,y-P,D-O).normalize(),i)r[4].setComponents(h,g,M,I).normalize(),r[5].setComponents(f-h,x-g,y-M,D-I).normalize();else if(r[4].setComponents(f-h,x-g,y-M,D-I).normalize(),e===yn)r[5].setComponents(f+h,x+g,y+M,D+I).normalize();else if(e===cs)r[5].setComponents(h,g,M,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ai)}intersectsSprite(t){Ai.center.set(0,0,0);let e=xd.distanceTo(t.center);return Ai.radius=.7071067811865476+e,Ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ai)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(bo.x=r.normal.x>0?t.max.x:t.min.x,bo.y=r.normal.y>0?t.max.y:t.min.y,bo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Mh=new Ee,Xo=class n{constructor(){this.coordinateSystem=yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let a=e[r];Mh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new ci),i[r].setFromProjectionMatrix(Mh,a.coordinateSystem,a.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new ci),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var nr=class extends je{constructor(t=[],e=ti,i,r,a,l,u,h,f,p){super(t,e,i,r,a,l,u,h,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pi=class extends je{constructor(t,e,i,r,a,l,u,h,f){super(t,e,i,r,a,l,u,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends je{constructor(t,e,i=Cn,r,a,l,u=Ne,h=Ne,f,p=On,_=1){if(p!==On&&p!==Gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:_};super(g,r,a,l,u,h,p,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ir=class extends jn{constructor(t,e=Cn,i=ti,r,a,l=Ne,u=Ne,h,f=On){let p={width:t,height:t,depth:1},_=[p,p,p,p,p,p];super(t,t,e,i,r,a,l,u,h,f),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},sr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hi=class n extends Fe{constructor(t=1,e=1,i=1,r=1,a=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:a,depthSegments:l};let u=this;r=Math.floor(r),a=Math.floor(a),l=Math.floor(l);let h=[],f=[],p=[],_=[],g=0,x=0;v("z","y","x",-1,-1,i,e,t,l,a,0),v("z","y","x",1,-1,i,e,-t,l,a,1),v("x","z","y",1,1,t,i,e,r,l,2),v("x","z","y",1,-1,t,i,-e,r,l,3),v("x","y","z",1,-1,t,e,i,r,a,4),v("x","y","z",-1,-1,t,e,-i,r,a,5),this.setIndex(h),this.setAttribute("position",new me(f,3)),this.setAttribute("normal",new me(p,3)),this.setAttribute("uv",new me(_,2));function v(P,M,y,L,O,I,D,w,S,R,k){let F=I/S,H=D/R,X=I/2,B=D/2,Y=w/2,J=S+1,et=R+1,Z=0,at=0,Q=new V;for(let lt=0;lt<et;lt++){let Tt=lt*H-B;for(let Pt=0;Pt<J;Pt++){let Kt=Pt*F-X;Q[P]=Kt*L,Q[M]=Tt*O,Q[y]=Y,f.push(Q.x,Q.y,Q.z),Q[P]=0,Q[M]=0,Q[y]=w>0?1:-1,p.push(Q.x,Q.y,Q.z),_.push(Pt/S),_.push(1-lt/R),Z+=1}}for(let lt=0;lt<R;lt++)for(let Tt=0;Tt<S;Tt++){let Pt=g+Tt+J*lt,Kt=g+Tt+J*(lt+1),st=g+(Tt+1)+J*(lt+1),Rt=g+(Tt+1)+J*lt;h.push(Pt,Kt,Rt),h.push(Kt,st,Rt),at+=6}u.addGroup(x,at,k),x+=at,g+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rr=class n extends Fe{constructor(t=1,e=1,i=4,r=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:a},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),a=Math.max(1,Math.floor(a));let l=[],u=[],h=[],f=[],p=e/2,_=Math.PI/2*t,g=e,x=2*_+g,v=i*2+a,P=r+1,M=new V,y=new V;for(let L=0;L<=v;L++){let O=0,I=0,D=0,w=0;if(L<=i){let k=L/i,F=k*Math.PI/2;I=-p-t*Math.cos(F),D=t*Math.sin(F),w=-t*Math.cos(F),O=k*_}else if(L<=i+a){let k=(L-i)/a;I=-p+k*e,D=t,w=0,O=_+k*g}else{let k=(L-i-a)/i,F=k*Math.PI/2;I=p+t*Math.sin(F),D=t*Math.cos(F),w=t*Math.sin(F),O=_+g+k*_}let S=Math.max(0,Math.min(1,O/x)),R=0;L===0?R=-.5/r:L===v&&(R=.5/r);for(let k=0;k<=r;k++){let F=k/r,H=F*Math.PI*2,X=Math.sin(H),B=Math.cos(H);y.x=-D*B,y.y=I,y.z=D*X,u.push(y.x,y.y,y.z),M.set(-D*B,w,D*X),M.normalize(),h.push(M.x,M.y,M.z),f.push(F+R,S)}if(L>0){let k=(L-1)*P;for(let F=0;F<r;F++){let H=k+F,X=k+F+1,B=L*P+F,Y=L*P+F+1;l.push(H,X,B),l.push(X,Y,B)}}}this.setIndex(l),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},or=class n extends Fe{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let a=[],l=[],u=[],h=[],f=new V,p=new xt;l.push(0,0,0),u.push(0,0,1),h.push(.5,.5);for(let _=0,g=3;_<=e;_++,g+=3){let x=i+_/e*r;f.x=t*Math.cos(x),f.y=t*Math.sin(x),l.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(l[g]/t+1)/2,p.y=(l[g+1]/t+1)/2,h.push(p.x,p.y)}for(let _=1;_<=e;_++)a.push(_,_+1,0);this.setIndex(a),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ui=class n extends Fe{constructor(t=1,e=1,i=1,r=32,a=1,l=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:u,thetaLength:h};let f=this;r=Math.floor(r),a=Math.floor(a);let p=[],_=[],g=[],x=[],v=0,P=[],M=i/2,y=0;L(),l===!1&&(t>0&&O(!0),e>0&&O(!1)),this.setIndex(p),this.setAttribute("position",new me(_,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(x,2));function L(){let I=new V,D=new V,w=0,S=(e-t)/i;for(let R=0;R<=a;R++){let k=[],F=R/a,H=F*(e-t)+t;for(let X=0;X<=r;X++){let B=X/r,Y=B*h+u,J=Math.sin(Y),et=Math.cos(Y);D.x=H*J,D.y=-F*i+M,D.z=H*et,_.push(D.x,D.y,D.z),I.set(J,S,et).normalize(),g.push(I.x,I.y,I.z),x.push(B,1-F),k.push(v++)}P.push(k)}for(let R=0;R<r;R++)for(let k=0;k<a;k++){let F=P[k][R],H=P[k+1][R],X=P[k+1][R+1],B=P[k][R+1];(t>0||k!==0)&&(p.push(F,H,B),w+=3),(e>0||k!==a-1)&&(p.push(H,X,B),w+=3)}f.addGroup(y,w,0),y+=w}function O(I){let D=v,w=new xt,S=new V,R=0,k=I===!0?t:e,F=I===!0?1:-1;for(let X=1;X<=r;X++)_.push(0,M*F,0),g.push(0,F,0),x.push(.5,.5),v++;let H=v;for(let X=0;X<=r;X++){let Y=X/r*h+u,J=Math.cos(Y),et=Math.sin(Y);S.x=k*et,S.y=M*F,S.z=k*J,_.push(S.x,S.y,S.z),g.push(0,F,0),w.x=J*.5+.5,w.y=et*.5*F+.5,x.push(w.x,w.y),v++}for(let X=0;X<r;X++){let B=D+X,Y=H+X;I===!0?p.push(Y,Y+1,B):p.push(Y+1,Y,B),R+=3}f.addGroup(y,R,I===!0?1:2),y+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),a=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),a+=i.distanceTo(r),e.push(a),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,a=i.length,l;e?l=e:l=t*i[a-1];let u=0,h=a-1,f;for(;u<=h;)if(r=Math.floor(u+(h-u)/2),f=i[r]-l,f<0)u=r+1;else if(f>0)h=r-1;else{h=r;break}if(r=h,i[r]===l)return r/(a-1);let p=i[r],g=i[r+1]-p,x=(l-p)/g;return(r+x)/(a-1)}getTangent(t,e){let r=t-1e-4,a=t+1e-4;r<0&&(r=0),a>1&&(a=1);let l=this.getPoint(r),u=this.getPoint(a),h=e||(l.isVector2?new xt:new V);return h.copy(u).sub(l).normalize(),h}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,r=[],a=[],l=[],u=new V,h=new Ee;for(let x=0;x<=t;x++){let v=x/t;r[x]=this.getTangentAt(v,new V)}a[0]=new V,l[0]=new V;let f=Number.MAX_VALUE,p=Math.abs(r[0].x),_=Math.abs(r[0].y),g=Math.abs(r[0].z);p<=f&&(f=p,i.set(1,0,0)),_<=f&&(f=_,i.set(0,1,0)),g<=f&&i.set(0,0,1),u.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],u),l[0].crossVectors(r[0],a[0]);for(let x=1;x<=t;x++){if(a[x]=a[x-1].clone(),l[x]=l[x-1].clone(),u.crossVectors(r[x-1],r[x]),u.length()>Number.EPSILON){u.normalize();let v=Math.acos(xe(r[x-1].dot(r[x]),-1,1));a[x].applyMatrix4(h.makeRotationAxis(u,v))}l[x].crossVectors(r[x],a[x])}if(e===!0){let x=Math.acos(xe(a[0].dot(a[t]),-1,1));x/=t,r[0].dot(u.crossVectors(a[0],a[t]))>0&&(x=-x);for(let v=1;v<=t;v++)a[v].applyMatrix4(h.makeRotationAxis(r[v],x*v)),l[v].crossVectors(r[v],a[v])}return{tangents:r,normals:a,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ys=class extends dn{constructor(t=0,e=0,i=1,r=1,a=0,l=Math.PI*2,u=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=l,this.aClockwise=u,this.aRotation=h}getPoint(t,e=new xt){let i=e,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,l=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(l?a=0:a=r),this.aClockwise===!0&&!l&&(a===r?a=-r:a=a-r);let u=this.aStartAngle+t*a,h=this.aX+this.xRadius*Math.cos(u),f=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){let p=Math.cos(this.aRotation),_=Math.sin(this.aRotation),g=h-this.aX,x=f-this.aY;h=g*p-x*_+this.aX,f=g*_+x*p+this.aY}return i.set(h,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wo=class extends ys{constructor(t,e,i,r,a,l){super(t,e,i,i,r,a,l),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let n=0,t=0,e=0,i=0;function r(a,l,u,h){n=a,t=u,e=-3*a+3*l-2*u-h,i=2*a-2*l+u+h}return{initCatmullRom:function(a,l,u,h,f){r(l,u,f*(u-a),f*(h-l))},initNonuniformCatmullRom:function(a,l,u,h,f,p,_){let g=(l-a)/f-(u-a)/(f+p)+(u-l)/p,x=(u-l)/p-(h-l)/(p+_)+(h-u)/_;g*=p,x*=p,r(l,u,g,x)},calc:function(a){let l=a*a,u=l*a;return n+t*a+e*l+i*u}}}var bh=new V,Th=new V,Vl=new Ic,Hl=new Ic,Xl=new Ic,fi=class extends dn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new V){let i=e,r=this.points,a=r.length,l=(a-(this.closed?0:1))*t,u=Math.floor(l),h=l-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/a)+1)*a:h===0&&u===a-1&&(u=a-2,h=1);let f,p;this.closed||u>0?f=r[(u-1)%a]:(Th.subVectors(r[0],r[1]).add(r[0]),f=Th);let _=r[u%a],g=r[(u+1)%a];if(this.closed||u+2<a?p=r[(u+2)%a]:(bh.subVectors(r[a-1],r[a-2]).add(r[a-1]),p=bh),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,v=Math.pow(f.distanceToSquared(_),x),P=Math.pow(_.distanceToSquared(g),x),M=Math.pow(g.distanceToSquared(p),x);P<1e-4&&(P=1),v<1e-4&&(v=P),M<1e-4&&(M=P),Vl.initNonuniformCatmullRom(f.x,_.x,g.x,p.x,v,P,M),Hl.initNonuniformCatmullRom(f.y,_.y,g.y,p.y,v,P,M),Xl.initNonuniformCatmullRom(f.z,_.z,g.z,p.z,v,P,M)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(f.x,_.x,g.x,p.x,this.tension),Hl.initCatmullRom(f.y,_.y,g.y,p.y,this.tension),Xl.initCatmullRom(f.z,_.z,g.z,p.z,this.tension));return i.set(Vl.calc(h),Hl.calc(h),Xl.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new V().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ah(n,t,e,i,r){let a=(i-t)*.5,l=(r-e)*.5,u=n*n,h=n*u;return(2*e-2*i+a+l)*h+(-3*e+3*i-2*a-l)*u+a*n+e}function yd(n,t){let e=1-n;return e*e*t}function vd(n,t){return 2*(1-n)*n*t}function Sd(n,t){return n*n*t}function Ys(n,t,e,i){return yd(n,t)+vd(n,e)+Sd(n,i)}function Md(n,t){let e=1-n;return e*e*e*t}function bd(n,t){let e=1-n;return 3*e*e*n*t}function Td(n,t){return 3*(1-n)*n*n*t}function Ad(n,t){return n*n*n*t}function qs(n,t,e,i,r){return Md(n,t)+bd(n,e)+Td(n,i)+Ad(n,r)}var ar=class extends dn{constructor(t=new xt,e=new xt,i=new xt,r=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new xt){let i=e,r=this.v0,a=this.v1,l=this.v2,u=this.v3;return i.set(qs(t,r.x,a.x,l.x,u.x),qs(t,r.y,a.y,l.y,u.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yo=class extends dn{constructor(t=new V,e=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new V){let i=e,r=this.v0,a=this.v1,l=this.v2,u=this.v3;return i.set(qs(t,r.x,a.x,l.x,u.x),qs(t,r.y,a.y,l.y,u.y),qs(t,r.z,a.z,l.z,u.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},lr=class extends dn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends dn{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},cr=class extends dn{constructor(t=new xt,e=new xt,i=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new xt){let i=e,r=this.v0,a=this.v1,l=this.v2;return i.set(Ys(t,r.x,a.x,l.x),Ys(t,r.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hr=class extends dn{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,r=this.v0,a=this.v1,l=this.v2;return i.set(Ys(t,r.x,a.x,l.x),Ys(t,r.y,a.y,l.y),Ys(t,r.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let i=e,r=this.points,a=(r.length-1)*t,l=Math.floor(a),u=a-l,h=r[l===0?l:l-1],f=r[l],p=r[l>r.length-2?r.length-1:l+1],_=r[l>r.length-3?r.length-1:l+2];return i.set(Ah(u,h.x,f.x,p.x,_.x),Ah(u,h.y,f.y,p.y,_.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new xt().fromArray(r))}return this}},Zo=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:fi,CubicBezierCurve:ar,CubicBezierCurve3:Yo,EllipseCurve:ys,LineCurve:lr,LineCurve3:qo,QuadraticBezierCurve:cr,QuadraticBezierCurve3:hr,SplineCurve:ur}),Jo=class extends dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zo[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let l=r[a]-i,u=this.curves[a],h=u.getLength(),f=h===0?0:1-l/h;return u.getPointAt(f,e)}a++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,a=this.curves;r<a.length;r++){let l=a[r],u=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(u);for(let f=0;f<h.length;f++){let p=h[f];i&&i.equals(p)||(e.push(p),i=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new Zo[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Qn=class extends Jo{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new lr(this.currentPoint.clone(),new xt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let a=new cr(this.currentPoint.clone(),new xt(t,e),new xt(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,a,l){let u=new ar(this.currentPoint.clone(),new xt(t,e),new xt(i,r),new xt(a,l));return this.curves.push(u),this.currentPoint.set(a,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ur(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,a,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+u,e+h,i,r,a,l),this}absarc(t,e,i,r,a,l){return this.absellipse(t,e,i,i,r,a,l),this}ellipse(t,e,i,r,a,l,u,h){let f=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+f,e+p,i,r,a,l,u,h),this}absellipse(t,e,i,r,a,l,u,h){let f=new ys(t,e,i,r,a,l,u,h);if(this.curves.length>0){let _=f.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(f);let p=f.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},pn=class extends Qn{constructor(t){super(t),this.uuid=Ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new Qn().fromJSON(r))}return this}};function wd(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,a=vu(n,0,r,e,!0),l=[];if(!a||a.next===a.prev)return l;let u,h,f;if(i&&(a=Rd(n,t,a,e)),n.length>80*e){u=n[0],h=n[1];let p=u,_=h;for(let g=e;g<r;g+=e){let x=n[g],v=n[g+1];x<u&&(u=x),v<h&&(h=v),x>p&&(p=x),v>_&&(_=v)}f=Math.max(p-u,_-h),f=f!==0?32767/f:0}return fr(a,l,e,u,h,f,0),l}function vu(n,t,e,i,r){let a;if(r===Vd(n,t,e,i)>0)for(let l=t;l<e;l+=i)a=wh(l/i|0,n[l],n[l+1],a);else for(let l=e-i;l>=t;l-=i)a=wh(l/i|0,n[l],n[l+1],a);return a&&vs(a,a.next)&&(pr(a),a=a.next),a}function Ci(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(vs(e,e.next)||De(e.prev,e,e.next)===0)){if(pr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fr(n,t,e,i,r,a,l){if(!n)return;!l&&a&&Fd(n,i,r,a);let u=n;for(;n.prev!==n.next;){let h=n.prev,f=n.next;if(a?Pd(n,i,r,a):Ed(n)){t.push(h.i,n.i,f.i),pr(n),n=f.next,u=f.next;continue}if(n=f,n===u){l?l===1?(n=Cd(Ci(n),t),fr(n,t,e,i,r,a,2)):l===2&&Id(n,t,e,i,r,a):fr(Ci(n),t,e,i,r,a,1);break}}}function Ed(n){let t=n.prev,e=n,i=n.next;if(De(t,e,i)>=0)return!1;let r=t.x,a=e.x,l=i.x,u=t.y,h=e.y,f=i.y,p=Math.min(r,a,l),_=Math.min(u,h,f),g=Math.max(r,a,l),x=Math.max(u,h,f),v=i.next;for(;v!==t;){if(v.x>=p&&v.x<=g&&v.y>=_&&v.y<=x&&Hs(r,u,a,h,l,f,v.x,v.y)&&De(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Pd(n,t,e,i){let r=n.prev,a=n,l=n.next;if(De(r,a,l)>=0)return!1;let u=r.x,h=a.x,f=l.x,p=r.y,_=a.y,g=l.y,x=Math.min(u,h,f),v=Math.min(p,_,g),P=Math.max(u,h,f),M=Math.max(p,_,g),y=Kl(x,v,t,e,i),L=Kl(P,M,t,e,i),O=n.prevZ,I=n.nextZ;for(;O&&O.z>=y&&I&&I.z<=L;){if(O.x>=x&&O.x<=P&&O.y>=v&&O.y<=M&&O!==r&&O!==l&&Hs(u,p,h,_,f,g,O.x,O.y)&&De(O.prev,O,O.next)>=0||(O=O.prevZ,I.x>=x&&I.x<=P&&I.y>=v&&I.y<=M&&I!==r&&I!==l&&Hs(u,p,h,_,f,g,I.x,I.y)&&De(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;O&&O.z>=y;){if(O.x>=x&&O.x<=P&&O.y>=v&&O.y<=M&&O!==r&&O!==l&&Hs(u,p,h,_,f,g,O.x,O.y)&&De(O.prev,O,O.next)>=0)return!1;O=O.prevZ}for(;I&&I.z<=L;){if(I.x>=x&&I.x<=P&&I.y>=v&&I.y<=M&&I!==r&&I!==l&&Hs(u,p,h,_,f,g,I.x,I.y)&&De(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function Cd(n,t){let e=n;do{let i=e.prev,r=e.next.next;!vs(i,r)&&Mu(i,e,e.next,r)&&dr(i,r)&&dr(r,i)&&(t.push(i.i,e.i,r.i),pr(e),pr(e.next),e=n=r),e=e.next}while(e!==n);return Ci(e)}function Id(n,t,e,i,r,a){let l=n;do{let u=l.next.next;for(;u!==l.prev;){if(l.i!==u.i&&zd(l,u)){let h=bu(l,u);l=Ci(l,l.next),h=Ci(h,h.next),fr(l,t,e,i,r,a,0),fr(h,t,e,i,r,a,0);return}u=u.next}l=l.next}while(l!==n)}function Rd(n,t,e,i){let r=[];for(let a=0,l=t.length;a<l;a++){let u=t[a]*i,h=a<l-1?t[a+1]*i:n.length,f=vu(n,u,h,i,!1);f===f.next&&(f.steiner=!0),r.push(Bd(f))}r.sort(Ld);for(let a=0;a<r.length;a++)e=Dd(r[a],e);return e}function Ld(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Dd(n,t){let e=Nd(n,t);if(!e)return t;let i=bu(e,n);return Ci(i,i.next),Ci(e,e.next)}function Nd(n,t){let e=t,i=n.x,r=n.y,a=-1/0,l;if(vs(n,e))return e;do{if(vs(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let _=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(_<=i&&_>a&&(a=_,l=e.x<e.next.x?e:e.next,_===i))return l}e=e.next}while(e!==t);if(!l)return null;let u=l,h=l.x,f=l.y,p=1/0;e=l;do{if(i>=e.x&&e.x>=h&&i!==e.x&&Su(r<f?i:a,r,h,f,r<f?a:i,r,e.x,e.y)){let _=Math.abs(r-e.y)/(i-e.x);dr(e,n)&&(_<p||_===p&&(e.x>l.x||e.x===l.x&&Od(l,e)))&&(l=e,p=_)}e=e.next}while(e!==u);return l}function Od(n,t){return De(n.prev,n,t.prev)<0&&De(t.next,n,n.next)<0}function Fd(n,t,e,i){let r=n;do r.z===0&&(r.z=Kl(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Ud(r)}function Ud(n){let t,e=1;do{let i=n,r;n=null;let a=null;for(t=0;i;){t++;let l=i,u=0;for(let f=0;f<e&&(u++,l=l.nextZ,!!l);f++);let h=e;for(;u>0||h>0&&l;)u!==0&&(h===0||!l||i.z<=l.z)?(r=i,i=i.nextZ,u--):(r=l,l=l.nextZ,h--),a?a.nextZ=r:n=r,r.prevZ=a,a=r;i=l}a.nextZ=null,e*=2}while(t>1);return n}function Kl(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Bd(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Su(n,t,e,i,r,a,l,u){return(r-l)*(t-u)>=(n-l)*(a-u)&&(n-l)*(i-u)>=(e-l)*(t-u)&&(e-l)*(a-u)>=(r-l)*(i-u)}function Hs(n,t,e,i,r,a,l,u){return!(n===l&&t===u)&&Su(n,t,e,i,r,a,l,u)}function zd(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!kd(n,t)&&(dr(n,t)&&dr(t,n)&&Gd(n,t)&&(De(n.prev,n,t.prev)||De(n,t.prev,t))||vs(n,t)&&De(n.prev,n,n.next)>0&&De(t.prev,t,t.next)>0)}function De(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function vs(n,t){return n.x===t.x&&n.y===t.y}function Mu(n,t,e,i){let r=Ao(De(n,t,e)),a=Ao(De(n,t,i)),l=Ao(De(e,i,n)),u=Ao(De(e,i,t));return!!(r!==a&&l!==u||r===0&&To(n,e,t)||a===0&&To(n,i,t)||l===0&&To(e,n,i)||u===0&&To(e,t,i))}function To(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ao(n){return n>0?1:n<0?-1:0}function kd(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Mu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function dr(n,t){return De(n.prev,n,n.next)<0?De(n,t,n.next)>=0&&De(n,n.prev,t)>=0:De(n,t,n.prev)<0||De(n,n.next,t)<0}function Gd(n,t){let e=n,i=!1,r=(n.x+t.x)/2,a=(n.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&r<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function bu(n,t){let e=$l(n.i,n.x,n.y),i=$l(t.i,t.x,t.y),r=n.next,a=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,a.next=i,i.prev=a,i}function wh(n,t,e,i){let r=$l(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function pr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function $l(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vd(n,t,e,i){let r=0;for(let a=t,l=e-i;a<e;a+=i)r+=(n[l]-n[a])*(n[a+1]+n[l+1]),l=a;return r}var jl=class{static triangulate(t,e,i=2){return wd(t,e,i)}},wi=class n{static area(t){let e=t.length,i=0;for(let r=e-1,a=0;a<e;r=a++)i+=t[r].x*t[a].y-t[a].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],a=[];Eh(t),Ph(i,t);let l=t.length;e.forEach(Eh);for(let h=0;h<e.length;h++)r.push(l),l+=e[h].length,Ph(i,e[h]);let u=jl.triangulate(i,r);for(let h=0;h<u.length;h+=3)a.push(u.slice(h,h+3));return a}};function Eh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ph(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var En=class n extends Fe{constructor(t=new pn([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],a=[];for(let u=0,h=t.length;u<h;u++){let f=t[u];l(f)}this.setAttribute("position",new me(r,3)),this.setAttribute("uv",new me(a,2)),this.computeVertexNormals();function l(u){let h=[],f=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,_=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,x=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:x-.1,P=e.bevelOffset!==void 0?e.bevelOffset:0,M=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,L=e.UVGenerator!==void 0?e.UVGenerator:Hd,O,I=!1,D,w,S,R;if(y){O=y.getSpacedPoints(p),I=!0,g=!1;let rt=y.isCatmullRomCurve3?y.closed:!1;D=y.computeFrenetFrames(p,rt),w=new V,S=new V,R=new V}g||(M=0,x=0,v=0,P=0);let k=u.extractPoints(f),F=k.shape,H=k.holes;!wi.isClockWise(F)&&(F=F.reverse());for(let rt=0,ct=H.length;rt<ct;rt++){let yt=H[rt];wi.isClockWise(yt)&&(H[rt]=yt.reverse())}function B(rt){let yt=10000000000000001e-36,Ut=rt[0];for(let bt=1;bt<=rt.length;bt++){let ee=bt%rt.length,Wt=rt[ee],fe=Wt.x-Ut.x,ge=Wt.y-Ut.y,ve=fe*fe+ge*ge,A=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(Ut.x),Math.abs(Ut.y)),nt=yt*A*A;if(ve<=nt){rt.splice(ee,1),bt--;continue}Ut=Wt}}B(F),H.forEach(B);let Y=H.length,J=F;for(let rt=0;rt<Y;rt++){let ct=H[rt];F=F.concat(ct)}function et(rt,ct,yt){return ct||he("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(ct,yt)}let Z=F.length;function at(rt,ct,yt){let Ut,bt,ee,Wt=rt.x-ct.x,fe=rt.y-ct.y,ge=yt.x-rt.x,ve=yt.y-rt.y,A=Wt*Wt+fe*fe,nt=Wt*ve-fe*ge;if(Math.abs(nt)>Number.EPSILON){let dt=Math.sqrt(A),j=Math.sqrt(ge*ge+ve*ve),K=ct.x-fe/dt,Bt=ct.y+Wt/dt,mt=yt.x-ve/j,Ft=yt.y+ge/j,N=((mt-K)*ve-(Ft-Bt)*ge)/(Wt*ve-fe*ge);Ut=K+Wt*N-rt.x,bt=Bt+fe*N-rt.y;let T=Ut*Ut+bt*bt;if(T<=2)return new xt(Ut,bt);ee=Math.sqrt(T/2)}else{let dt=!1;Wt>Number.EPSILON?ge>Number.EPSILON&&(dt=!0):Wt<-Number.EPSILON?ge<-Number.EPSILON&&(dt=!0):Math.sign(fe)===Math.sign(ve)&&(dt=!0),dt?(Ut=-fe,bt=Wt,ee=Math.sqrt(A)):(Ut=Wt,bt=fe,ee=Math.sqrt(A/2))}return new xt(Ut/ee,bt/ee)}let Q=[];for(let rt=0,ct=J.length,yt=ct-1,Ut=rt+1;rt<ct;rt++,yt++,Ut++)yt===ct&&(yt=0),Ut===ct&&(Ut=0),Q[rt]=at(J[rt],J[yt],J[Ut]);let lt=[],Tt,Pt=Q.concat();for(let rt=0,ct=Y;rt<ct;rt++){let yt=H[rt];Tt=[];for(let Ut=0,bt=yt.length,ee=bt-1,Wt=Ut+1;Ut<bt;Ut++,ee++,Wt++)ee===bt&&(ee=0),Wt===bt&&(Wt=0),Tt[Ut]=at(yt[Ut],yt[ee],yt[Wt]);lt.push(Tt),Pt=Pt.concat(Tt)}let Kt;if(M===0)Kt=wi.triangulateShape(J,H);else{let rt=[],ct=[];for(let yt=0;yt<M;yt++){let Ut=yt/M,bt=x*Math.cos(Ut*Math.PI/2),ee=v*Math.sin(Ut*Math.PI/2)+P;for(let Wt=0,fe=J.length;Wt<fe;Wt++){let ge=et(J[Wt],Q[Wt],ee);Xt(ge.x,ge.y,-bt),Ut===0&&rt.push(ge)}for(let Wt=0,fe=Y;Wt<fe;Wt++){let ge=H[Wt];Tt=lt[Wt];let ve=[];for(let A=0,nt=ge.length;A<nt;A++){let dt=et(ge[A],Tt[A],ee);Xt(dt.x,dt.y,-bt),Ut===0&&ve.push(dt)}Ut===0&&ct.push(ve)}}Kt=wi.triangulateShape(rt,ct)}let st=Kt.length,Rt=v+P;for(let rt=0;rt<Z;rt++){let ct=g?et(F[rt],Pt[rt],Rt):F[rt];I?(S.copy(D.normals[0]).multiplyScalar(ct.x),w.copy(D.binormals[0]).multiplyScalar(ct.y),R.copy(O[0]).add(S).add(w),Xt(R.x,R.y,R.z)):Xt(ct.x,ct.y,0)}for(let rt=1;rt<=p;rt++)for(let ct=0;ct<Z;ct++){let yt=g?et(F[ct],Pt[ct],Rt):F[ct];I?(S.copy(D.normals[rt]).multiplyScalar(yt.x),w.copy(D.binormals[rt]).multiplyScalar(yt.y),R.copy(O[rt]).add(S).add(w),Xt(R.x,R.y,R.z)):Xt(yt.x,yt.y,_/p*rt)}for(let rt=M-1;rt>=0;rt--){let ct=rt/M,yt=x*Math.cos(ct*Math.PI/2),Ut=v*Math.sin(ct*Math.PI/2)+P;for(let bt=0,ee=J.length;bt<ee;bt++){let Wt=et(J[bt],Q[bt],Ut);Xt(Wt.x,Wt.y,_+yt)}for(let bt=0,ee=H.length;bt<ee;bt++){let Wt=H[bt];Tt=lt[bt];for(let fe=0,ge=Wt.length;fe<ge;fe++){let ve=et(Wt[fe],Tt[fe],Ut);I?Xt(ve.x,ve.y+O[p-1].y,O[p-1].x+yt):Xt(ve.x,ve.y,_+yt)}}}zt(),$t();function zt(){let rt=r.length/3;if(g){let ct=0,yt=Z*ct;for(let Ut=0;Ut<st;Ut++){let bt=Kt[Ut];Vt(bt[2]+yt,bt[1]+yt,bt[0]+yt)}ct=p+M*2,yt=Z*ct;for(let Ut=0;Ut<st;Ut++){let bt=Kt[Ut];Vt(bt[0]+yt,bt[1]+yt,bt[2]+yt)}}else{for(let ct=0;ct<st;ct++){let yt=Kt[ct];Vt(yt[2],yt[1],yt[0])}for(let ct=0;ct<st;ct++){let yt=Kt[ct];Vt(yt[0]+Z*p,yt[1]+Z*p,yt[2]+Z*p)}}i.addGroup(rt,r.length/3-rt,0)}function $t(){let rt=r.length/3,ct=0;Lt(J,ct),ct+=J.length;for(let yt=0,Ut=H.length;yt<Ut;yt++){let bt=H[yt];Lt(bt,ct),ct+=bt.length}i.addGroup(rt,r.length/3-rt,1)}function Lt(rt,ct){let yt=rt.length;for(;--yt>=0;){let Ut=yt,bt=yt-1;bt<0&&(bt=rt.length-1);for(let ee=0,Wt=p+M*2;ee<Wt;ee++){let fe=Z*ee,ge=Z*(ee+1),ve=ct+Ut+fe,A=ct+bt+fe,nt=ct+bt+ge,dt=ct+Ut+ge;At(ve,A,nt,dt)}}}function Xt(rt,ct,yt){h.push(rt),h.push(ct),h.push(yt)}function Vt(rt,ct,yt){Ot(rt),Ot(ct),Ot(yt);let Ut=r.length/3,bt=L.generateTopUV(i,r,Ut-3,Ut-2,Ut-1);Zt(bt[0]),Zt(bt[1]),Zt(bt[2])}function At(rt,ct,yt,Ut){Ot(rt),Ot(ct),Ot(Ut),Ot(ct),Ot(yt),Ot(Ut);let bt=r.length/3,ee=L.generateSideWallUV(i,r,bt-6,bt-3,bt-2,bt-1);Zt(ee[0]),Zt(ee[1]),Zt(ee[3]),Zt(ee[1]),Zt(ee[2]),Zt(ee[3])}function Ot(rt){r.push(h[rt*3+0]),r.push(h[rt*3+1]),r.push(h[rt*3+2])}function Zt(rt){a.push(rt.x),a.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Xd(e,i,t)}static fromJSON(t,e){let i=[];for(let a=0,l=t.shapes.length;a<l;a++){let u=e[t.shapes[a]];i.push(u)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Zo[r.type]().fromJSON(r)),new n(i,t.options)}},Hd={generateTopUV:function(n,t,e,i,r){let a=t[e*3],l=t[e*3+1],u=t[i*3],h=t[i*3+1],f=t[r*3],p=t[r*3+1];return[new xt(a,l),new xt(u,h),new xt(f,p)]},generateSideWallUV:function(n,t,e,i,r,a){let l=t[e*3],u=t[e*3+1],h=t[e*3+2],f=t[i*3],p=t[i*3+1],_=t[i*3+2],g=t[r*3],x=t[r*3+1],v=t[r*3+2],P=t[a*3],M=t[a*3+1],y=t[a*3+2];return Math.abs(u-p)<Math.abs(l-f)?[new xt(l,1-h),new xt(f,1-_),new xt(g,1-v),new xt(P,1-y)]:[new xt(u,1-h),new xt(p,1-_),new xt(x,1-v),new xt(M,1-y)]}};function Xd(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let a=n[i];e.shapes.push(a.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mr=class n extends Fe{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=xe(r,0,Math.PI*2);let a=[],l=[],u=[],h=[],f=[],p=1/e,_=new V,g=new xt,x=new V,v=new V,P=new V,M=0,y=0;for(let L=0;L<=t.length-1;L++)switch(L){case 0:M=t[L+1].x-t[L].x,y=t[L+1].y-t[L].y,x.x=y*1,x.y=-M,x.z=y*0,P.copy(x),x.normalize(),h.push(x.x,x.y,x.z);break;case t.length-1:P.normalize(),h.push(P.x,P.y,P.z);break;default:M=t[L+1].x-t[L].x,y=t[L+1].y-t[L].y,x.x=y*1,x.y=-M,x.z=y*0,v.copy(x),x.x+=P.x,x.y+=P.y,x.z+=P.z,x.normalize(),h.push(x.x,x.y,x.z),P.copy(v)}for(let L=0;L<=e;L++){let O=i+L*p*r,I=Math.sin(O),D=Math.cos(O);for(let w=0;w<=t.length-1;w++){_.x=t[w].x*I,_.y=t[w].y,_.z=t[w].x*D,l.push(_.x,_.y,_.z),g.x=L/e,g.y=w/(t.length-1),u.push(g.x,g.y);let S=h[3*w+0]*I,R=h[3*w+1],k=h[3*w+0]*D;f.push(S,R,k)}}for(let L=0;L<e;L++)for(let O=0;O<t.length-1;O++){let I=O+L*t.length,D=I,w=I+t.length,S=I+t.length+1,R=I+1;a.push(D,w,R),a.push(S,R,w)}this.setIndex(a),this.setAttribute("position",new me(l,3)),this.setAttribute("uv",new me(u,2)),this.setAttribute("normal",new me(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Bn=class n extends Fe{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let a=t/2,l=e/2,u=Math.floor(i),h=Math.floor(r),f=u+1,p=h+1,_=t/u,g=e/h,x=[],v=[],P=[],M=[];for(let y=0;y<p;y++){let L=y*g-l;for(let O=0;O<f;O++){let I=O*_-a;v.push(I,-L,0),P.push(0,0,1),M.push(O/u),M.push(1-y/h)}}for(let y=0;y<h;y++)for(let L=0;L<u;L++){let O=L+f*y,I=L+f*(y+1),D=L+1+f*(y+1),w=L+1+f*y;x.push(O,I,w),x.push(I,D,w)}this.setIndex(x),this.setAttribute("position",new me(v,3)),this.setAttribute("normal",new me(P,3)),this.setAttribute("uv",new me(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var mn=class n extends Fe{constructor(t=1,e=32,i=16,r=0,a=Math.PI*2,l=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:a,thetaStart:l,thetaLength:u},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(l+u,Math.PI),f=0,p=[],_=new V,g=new V,x=[],v=[],P=[],M=[];for(let y=0;y<=i;y++){let L=[],O=y/i,I=l+O*u,D=t*Math.cos(I),w=Math.sqrt(t*t-D*D),S=0;y===0&&l===0?S=.5/e:y===i&&h===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){let k=R/e,F=r+k*a;_.x=-w*Math.cos(F),_.y=D,_.z=w*Math.sin(F),v.push(_.x,_.y,_.z),g.copy(_).normalize(),P.push(g.x,g.y,g.z),M.push(k+S,1-O),L.push(f++)}p.push(L)}for(let y=0;y<i;y++)for(let L=0;L<e;L++){let O=p[y][L+1],I=p[y][L],D=p[y+1][L],w=p[y+1][L+1];(y!==0||l>0)&&x.push(O,I,w),(y!==i-1||h<Math.PI)&&x.push(I,D,w)}this.setIndex(x),this.setAttribute("position",new me(v,3)),this.setAttribute("normal",new me(P,3)),this.setAttribute("uv",new me(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ii=class n extends Fe{constructor(t=new hr(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,i=1,r=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:a};let l=t.computeFrenetFrames(e,a);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let u=new V,h=new V,f=new xt,p=new V,_=[],g=[],x=[],v=[];P(),this.setIndex(v),this.setAttribute("position",new me(_,3)),this.setAttribute("normal",new me(g,3)),this.setAttribute("uv",new me(x,2));function P(){for(let O=0;O<e;O++)M(O);M(a===!1?e:0),L(),y()}function M(O){p=t.getPointAt(O/e,p);let I=l.normals[O],D=l.binormals[O];for(let w=0;w<=r;w++){let S=w/r*Math.PI*2,R=Math.sin(S),k=-Math.cos(S);h.x=k*I.x+R*D.x,h.y=k*I.y+R*D.y,h.z=k*I.z+R*D.z,h.normalize(),g.push(h.x,h.y,h.z),u.x=p.x+i*h.x,u.y=p.y+i*h.y,u.z=p.z+i*h.z,_.push(u.x,u.y,u.z)}}function y(){for(let O=1;O<=e;O++)for(let I=1;I<=r;I++){let D=(r+1)*(O-1)+(I-1),w=(r+1)*O+(I-1),S=(r+1)*O+I,R=(r+1)*(O-1)+I;v.push(D,w,R),v.push(w,S,R)}}function L(){for(let O=0;O<=e;O++)for(let I=0;I<=r;I++)f.x=O/e,f.y=I/r,x.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Zo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var gr=class extends Un{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new oe(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Bi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Ch(r))r.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Ch(r[0])){let a=[];for(let l=0,u=r.length;l<u;l++)a[l]=r[l].clone();t[e][i]=a}else t[e][i]=r.slice();else t[e][i]=r}}return t}function Je(n){let t={};for(let e=0;e<n.length;e++){let i=Bi(n[e]);for(let r in i)t[r]=i[r]}return t}function Ch(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Rc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Te.workingColorSpace}var Tu={clone:Bi,merge:Je},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=qd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bi(t.uniforms),this.uniformsGroups=Wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new xt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ce().fromArray(r.value);break;case"m3":this.uniforms[i].value=new pe().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ee().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ko=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends Un{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pn=class extends tn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){vn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var _r=class extends Un{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nr,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=ua,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},$o=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=su,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function is(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function wo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var di=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],a=e[i-1];n:{t:{let l;e:{i:if(!(t<r)){for(let u=i+2;;){if(r===void 0){if(t<a)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(a=r,r=e[++i],t<r)break t}l=e.length;break e}if(!(t>=a)){let u=e[1];t<u&&(i=2,a=u);for(let h=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(r=a,a=e[--i-1],t>=a)break t}l=i,i=0;break e}break n}for(;i<l;){let u=i+l>>>1;t<e[u]?l=u:i=u+1}if(r=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=t*r;for(let l=0;l!==r;++l)e[l]=i[a+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends di{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(t,e,i){let r=this.parameterPositions,a=t-2,l=t+1,u=r[a],h=r[l];if(u===void 0)switch(this.getSettings_().endingStart){case Zl:a=t,u=2*e-i;break;case Jl:a=r.length-2,u=e+r[a]-r[a+1];break;default:a=t,u=i}if(h===void 0)switch(this.getSettings_().endingEnd){case Zl:l=t,h=2*i-e;break;case Jl:l=1,h=i+r[1]-r[0];break;default:l=t-1,h=e}let f=(i-e)*.5,p=this.valueSize;this._weightPrev=f/(e-u),this._weightNext=f/(h-i),this._offsetPrev=a*p,this._offsetNext=l*p}interpolate_(t,e,i,r){let a=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=t*u,f=h-u,p=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,x=this._weightNext,v=(i-e)/(r-e),P=v*v,M=P*v,y=-g*M+2*g*P-g*v,L=(1+g)*M+(-1.5-2*g)*P+(-.5+g)*v+1,O=(-1-x)*M+(1.5+x)*P+.5*v,I=x*M-x*P;for(let D=0;D!==u;++D)a[D]=y*l[p+D]+L*l[f+D]+O*l[h+D]+I*l[_+D];return a}},ta=class extends di{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=t*u,f=h-u,p=(i-e)/(r-e),_=1-p;for(let g=0;g!==u;++g)a[g]=l[f+g]*_+l[h+g]*p;return a}},ea=class extends di{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},na=class extends di{interpolate_(t,e,i,r){let a=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=t*u,f=h-u,p=this.inTangents,_=this.outTangents;if(!p||!_){let v=(i-e)/(r-e),P=1-v;for(let M=0;M!==u;++M)a[M]=l[f+M]*P+l[h+M]*v;return a}let g=u*2,x=t-1;for(let v=0;v!==u;++v){let P=l[f+v],M=l[h+v],y=x*g+v*2,L=_[y],O=_[y+1],I=t*g+v*2,D=p[I],w=p[I+1],S=Jd(i,e,L,D,r);a[v]=Au(S,P,O,w,M)}return a}};function Au(n,t,e,i,r){let a=1-n;return a*a*a*t+3*a*a*n*e+3*a*n*n*i+n*n*n*r}function Zd(n,t,e,i,r){let a=1-n;return 3*a*a*(e-t)+6*a*n*(i-e)+3*n*n*(r-i)}function Jd(n,t,e,i,r){let a=(n-t)/(r-t);for(let l=0;l<8;l++){let u=Au(a,t,e,i,r)-n;if(Math.abs(u)<1e-10)break;let h=Zd(a,t,e,i,r);if(Math.abs(h)<1e-10)break;a=Math.max(0,Math.min(1,a-u/h))}return a}var _n=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=is(e,this.TimeBufferType),this.values=is(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:is(t.times,Array),values:is(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),wo(t.settings)&&(i.settings={inTangents:is(t.settings.inTangents,Array),outTangents:is(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zs:e=this.InterpolantFactoryMethodDiscrete;break;case ko:e=this.InterpolantFactoryMethodLinear;break;case Io:e=this.InterpolantFactoryMethodSmooth;break;case Yl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zs;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Io;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;wo(this.settings)&&(Ih(this.settings.inTangents,t),Ih(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;wo(this.settings)&&(Rh(this.settings.inTangents,t),Rh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,a=0,l=r-1;for(;a!==r&&i[a]<t;)++a;for(;l!==-1&&i[l]>e;)--l;if(++l,a!==0||l!==r){a>=l&&(l=Math.max(l,1),a=l-1);let u=this.getValueSize();this.times=i.slice(a,l),this.values=this.values.slice(a*u,l*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(he("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,a=i.length;a===0&&(he("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let u=0;u!==a;u++){let h=i[u];if(typeof h=="number"&&isNaN(h)){he("KeyframeTrack: Time is not a valid number.",this,u,h),t=!1;break}if(l!==null&&l>h){he("KeyframeTrack: Out of order keys.",this,u,h,l),t=!1;break}l=h}if(r!==void 0&&Uf(r))for(let u=0,h=r.length;u!==h;++u){let f=r[u];if(isNaN(f)){he("KeyframeTrack: Value is not a valid number.",this,u,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Io,a=t.length-1,l=1;for(let u=1;u<a;++u){let h=!1,f=t[u],p=t[u+1];if(f!==p&&(u!==1||f!==t[0]))if(r)h=!0;else{let _=u*i,g=_-i,x=_+i;for(let v=0;v!==i;++v){let P=e[_+v];if(P!==e[g+v]||P!==e[x+v]){h=!0;break}}}if(h){if(u!==l){t[l]=t[u];let _=u*i,g=l*i;for(let x=0;x!==i;++x)e[g+x]=e[_+x]}++l}}if(a>0){t[l]=t[a];for(let u=a*i,h=l*i,f=0;f!==i;++f)e[h+f]=e[u+f];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,wo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ih(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Rh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}_n.prototype.ValueTypeName="";_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=ko;var pi=class extends _n{constructor(t,e,i){super(t,e,i)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Zs;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends _n{constructor(t,e,i,r){super(t,e,i,r)}};ia.prototype.ValueTypeName="color";var sa=class extends _n{constructor(t,e,i,r){super(t,e,i,r)}};sa.prototype.ValueTypeName="number";var ra=class extends di{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=(i-e)/(r-e),f=t*u;for(let p=f+u;f!==p;f+=4)$e.slerpFlat(a,0,l,f-u,l,f,h);return a}},xr=class extends _n{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends _n{constructor(t,e,i){super(t,e,i)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=Zs;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends _n{constructor(t,e,i,r){super(t,e,i,r)}};oa.prototype.ValueTypeName="vector";var aa=class{constructor(t,e,i){let r=this,a=!1,l=0,u=0,h,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){u++,a===!1&&r.onStart!==void 0&&r.onStart(p,l,u),a=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,u),l===u&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,_){return f.push(p,_),this},this.removeHandler=function(p){let _=f.indexOf(p);return _!==-1&&f.splice(_,2),this},this.getHandler=function(p){for(let _=0,g=f.length;_<g;_+=2){let x=f[_],v=f[_+1];if(x.global&&(x.lastIndex=0),x.test(p))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wu=new aa,la=class{constructor(t){this.manager=t!==void 0?t:wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,a){i.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=class extends Qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Wl=new Ee,Lh=new V,Dh=new V,vr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ci,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Dh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){Wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Wl,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,l=r?r.z/a.x:1,u=r?r.w/a.y:1,h=r?r.x/a.x:0,f=r?r.y/a.y:0;t.coordinateSystem===cs||t.reversedDepth?e.set(.5*l,0,0,.5*l+h,0,.5*u,0,.5*u+f,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+h,0,.5*u,0,.5*u+f,0,0,.5,.5,0,0,0,1),e.multiply(Wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new V,Po=new $e,Dn=new V,Sr=class extends Qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,Po,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Po,Dn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Eo,Po,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Po,Dn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},oi=new V,Nh=new xt,Oh=new xt,qe=class extends Sr{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Xs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Nh,Oh),e.subVectors(Oh,Nh)}setViewOffset(t,e,i,r,a,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xs*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let h=l.fullWidth,f=l.fullHeight;a+=l.offsetX*r/h,e-=l.offsetY*i/f,r*=l.width/h,i*=l.height/f}let u=this.filmOffset;u!==0&&(a+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ql=class extends vr{constructor(){super(new qe(90,1,.5,500)),this.isPointLightShadow=!0}},Mr=class extends yr{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Ql}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ri=class extends Sr{constructor(t=-1,e=1,i=1,r=-1,a=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-t,l=i+t,u=r+e,h=r-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=f*this.view.offsetX,l=a+f*this.view.width,u-=p*this.view.offsetY,h=u-p*this.view.height}this.projectionMatrix.makeOrthographic(a,l,u,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tc=class extends vr{constructor(){super(new Ri(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qe.DEFAULT_UP),this.updateMatrix(),this.target=new Qe,this.shadow=new tc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ss=-90,rs=1,Ms=class extends Qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new qe(ss,rs,t,e);r.layers=this.layers,this.add(r);let a=new qe(ss,rs,t,e);a.layers=this.layers,this.add(a);let l=new qe(ss,rs,t,e);l.layers=this.layers,this.add(l);let u=new qe(ss,rs,t,e);u.layers=this.layers,this.add(u);let h=new qe(ss,rs,t,e);h.layers=this.layers,this.add(h);let f=new qe(ss,rs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,a,l,u,h]=e;for(let f of e)this.remove(f);if(t===yn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,l,u,h,f,p]=this.children,_=t.getRenderTarget(),g=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let P=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,1,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,2,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(i,3,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=P,t.setRenderTarget(i,5,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(_,g,x),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ca=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Lc="\\[\\]\\.:\\/",Kd=new RegExp("["+Lc+"]","g"),Dc="[^"+Lc+"]",$d="[^"+Lc.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",Dc),Qd=/(WCOD+)?/.source.replace("WCOD",$d),tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),np=new RegExp("^"+jd+Qd+tp+ep+"$"),ip=["material","materials","bones","map"],Co=["__proto__","constructor","prototype"],ec=class{constructor(t,e,i){let r=i||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kd,"")}static parseTrackName(t){let e=np.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);ip.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(a){for(let l=0;l<a.length;l++){let u=a[l];if(u.name===e||u.uuid===e)return u;let h=i(u.children);if(h)return h}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,a=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Co.includes(i)||Co.includes(e.objectIndex)||Co.includes(r)||Co.includes(a)){he("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){he("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){he("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){he("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){he("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){he("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){he("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let l=t[r];if(l===void 0){let f=e.nodeName;he("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?u=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){he("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(l[a]===void 0){he("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=a}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=ec;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wx=new Float32Array(1);var bs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=xe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(xe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var nc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let a=this.elements;return a[0]=t,a[2]=e,a[1]=i,a[3]=r,this}};var br=class extends wn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Nc(n,t,e,i){let r=sp(i);switch(e){case Sc:return n*t;case ga:return n*t/r.components*r.byteLength;case _a:return n*t/r.components*r.byteLength;case yi:return n*t*2/r.components*r.byteLength;case xa:return n*t*2/r.components*r.byteLength;case Mc:return n*t*3/r.components*r.byteLength;case In:return n*t*4/r.components*r.byteLength;case ya:return n*t*4/r.components*r.byteLength;case Pr:case Cr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Rr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sa:case ba:return Math.max(n,16)*Math.max(t,8)/4;case va:case Ma:return Math.max(n,8)*Math.max(t,8)/2;case Ta:case Aa:case Ea:case Pa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wa:case Lr:case Ca:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case La:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Na:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xa:case Wa:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*16;case qa:case Za:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Dr:case Ja:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sp(n){switch(n){case en:case _c:return{byteLength:1,components:1};case ws:case xc:case sn:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case Cn:case da:case nn:return{byteLength:4,components:1};case yc:case vc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zu(){let n=null,t=!1,e=null,i=null;function r(a,l){i=n.requestAnimationFrame(r),e(a,l)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){n=a}}}function up(n){let t=new WeakMap;function e(h,f){let p=h.array,_=h.usage,g=p.byteLength,x=n.createBuffer();n.bindBuffer(f,x),n.bufferData(f,p,_),h.onUploadCallback();let v;if(p instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)v=n.HALF_FLOAT;else if(p instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)v=n.SHORT;else if(p instanceof Uint32Array)v=n.UNSIGNED_INT;else if(p instanceof Int32Array)v=n.INT;else if(p instanceof Int8Array)v=n.BYTE;else if(p instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:v,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:g}}function i(h,f,p){let _=f.array,g=f.updateRanges;if(n.bindBuffer(p,h),g.length===0)n.bufferSubData(p,0,_);else{g.sort(r);let x=0;for(let v=1;v<g.length;v++){let P=g[x],M=g[v];M.start<=P.start+P.count+1?P.count=Math.max(P.count,M.start+M.count-P.start):(++x,g[x]=M)}g.length=x+1;for(let v=0,P=g.length;v<P;v++){let M=g[v];n.bufferSubData(p,M.start*_.BYTES_PER_ELEMENT,_,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(h,f){return h.start-f.start}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=t.get(h);f&&(n.deleteBuffer(f.buffer),t.delete(h))}function u(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let _=t.get(h);(!_||_.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let p=t.get(h);if(p===void 0)t.set(h,e(h,f));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,h,f),p.version=h.version}}return{get:a,remove:l,update:u}}var fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Op=`#define PI 3.141592653589793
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
} // validated`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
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
}`,Qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,im=`#ifdef USE_ANISOTROPY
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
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
#endif`,cm=`uniform sampler2D dfgLUT;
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
}`,hm=`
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Am=`#if defined( USE_MORPHCOLORS )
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
#endif`,wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,$m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fg=`uniform sampler2D t2D;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform float backgroundBlurriness;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,vg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,Ug=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:fp,alphahash_pars_fragment:dp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:_p,aomap_fragment:xp,aomap_pars_fragment:yp,batching_pars_vertex:vp,batching_vertex:Sp,begin_vertex:Mp,beginnormal_vertex:bp,bsdfs:Tp,iridescence_fragment:Ap,bumpmap_pars_fragment:wp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Pp,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Ip,color_fragment:Rp,color_pars_fragment:Lp,color_pars_vertex:Dp,color_vertex:Np,common:Op,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Up,displacementmap_vertex:Bp,emissivemap_fragment:zp,emissivemap_pars_fragment:kp,colorspace_fragment:Gp,colorspace_pars_fragment:Vp,envmap_fragment:Hp,envmap_common_pars_fragment:Xp,envmap_pars_fragment:Wp,envmap_pars_vertex:Yp,envmap_physical_pars_fragment:im,envmap_vertex:qp,fog_vertex:Zp,fog_pars_vertex:Jp,fog_fragment:Kp,fog_pars_fragment:$p,gradientmap_pars_fragment:jp,lightmap_pars_fragment:Qp,lights_lambert_fragment:tm,lights_lambert_pars_fragment:em,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:rm,lights_phong_fragment:om,lights_phong_pars_fragment:am,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:fm,lightprobes_pars_fragment:dm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:_m,map_fragment:xm,map_pars_fragment:ym,map_particle_fragment:vm,map_particle_pars_fragment:Sm,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:bm,morphinstance_vertex:Tm,morphcolor_vertex:Am,morphnormal_vertex:wm,morphtarget_pars_vertex:Em,morphtarget_vertex:Pm,normal_fragment_begin:Cm,normal_fragment_maps:Im,normal_pars_fragment:Rm,normal_pars_vertex:Lm,normal_vertex:Dm,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Um,iridescence_pars_fragment:Bm,opaque_fragment:zm,packing:km,premultiplied_alpha_fragment:Gm,project_vertex:Vm,dithering_fragment:Hm,dithering_pars_fragment:Xm,roughnessmap_fragment:Wm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:qm,shadowmap_pars_vertex:Zm,shadowmap_vertex:Jm,shadowmask_pars_fragment:Km,skinbase_vertex:$m,skinning_pars_vertex:jm,skinning_vertex:Qm,skinnormal_vertex:tg,specularmap_fragment:eg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:og,uv_pars_fragment:ag,uv_pars_vertex:lg,uv_vertex:cg,worldpos_vertex:hg,background_vert:ug,background_frag:fg,backgroundCube_vert:dg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:_g,depth_frag:xg,distance_vert:yg,distance_frag:vg,equirect_vert:Sg,equirect_frag:Mg,linedashed_vert:bg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:wg,meshlambert_vert:Eg,meshlambert_frag:Pg,meshmatcap_vert:Cg,meshmatcap_frag:Ig,meshnormal_vert:Rg,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Ng,meshphysical_vert:Og,meshphysical_frag:Fg,meshtoon_vert:Ug,meshtoon_frag:Bg,points_vert:zg,points_frag:kg,shadow_vert:Gg,shadow_frag:Vg,sprite_vert:Hg,sprite_frag:Xg},Br=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new nr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hi(5,5,5),a=new gn({name:"CubemapFromEquirect",uniforms:Bi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Be,blending:Di});a.uniforms.tEquirect.value=e;let l=new Pe(r,a),u=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Ke),new Ms(1,10,this).update(t,l),e.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let a=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,r);t.setRenderTarget(a)}},Qa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new Pe(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ti||t.mapping===xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=t,a.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),a.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function tl(n,t,e){return new Br(n,{minFilter:Oi,generateMipmaps:t,type:sn,colorSpace:Js,depthBuffer:e})}function Cs(n,t,e){return new gn({name:n,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Be,blending:Di,depthTest:!1,depthWrite:!1})}function Eu(n){return Cs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pu(n){return Cs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wg=256,Cu=256,Yg=512,Uc=class{constructor(t){this._cubeMapGenerator=new Qa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(Or(6/a),16),Wg),u=Math.min(2*l,Cu),h=2/u,f=2/l,p=Math.max(Math.sqrt(Math.max(a*a-f*f/3-h*h/6,0)),.25*f);i!==null&&i.width!==l&&(i.dispose(),i=null),i===null&&(i=tl(l,!1,!1),i.texture.minFilter=Ke);let _=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=qg());let g=this._blurMaterial.uniforms;return g.envMap.value=_.texture,g.falloff.value=-.5/(p*p),g.level.value=Math.log2(_.width/u),g.sourceSize.value=u,g.radius.value=l>16?Math.ceil(4*p/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===ti||t.mapping===xi?e[0].width||e[0].image.width:e.width/8,a=Math.min(Math.max(Or(r),Cu),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=tl(a,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function qg(){return Cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Jt={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Hn={basic:{uniforms:Je([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Je([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Je([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Je([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Je([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new oe(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Je([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Je([Jt.points,Jt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Je([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Je([Jt.common,Jt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Je([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Je([Jt.sprite,Jt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Je([Jt.common,Jt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Je([Jt.lights,Jt.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};Hn.physical={uniforms:Je([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var $a={r:0,b:0,g:0},Zg=new Ee,Ju=new pe;Ju.set(-1,0,0,0,1,0,0,0,1);function Jg(n,t,e,i,r,a){let l=new oe(0),u=r===!0?0:1,h,f,p=null,_=0,g=null,x=new WeakMap,v=null;function P(D){let w=D.isScene===!0?D.background:null;if(w&&w.isTexture){let S=w.mapping;(S===ti||S===xi||S===wr||S===Er)&&D.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=M(D):w=t.get(w)}return w}function M(D){let w=D.background,S=x.get(D);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},x.set(D,S));let R=D.backgroundBlurriness;if(S.texture!==w||S.version!==w.pmremVersion||S.blurriness!==R){let k=w.image;if(!(k&&(w.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;v===null&&(v=new Uc(n)),S.renderTarget=v.fromTexture(w,R,S.renderTarget),S.texture!==w&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),w.addEventListener("dispose",S.onTextureDispose),S.texture=w),S.version=w.pmremVersion,S.blurriness=R}return S.renderTarget.texture}function y(D){let w=!1,S=P(D);S===null?O(l,u):S&&S.isColor&&(O(S,1),w=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function L(D,w){let S=P(w);S&&S.isCubeTexture?(f===void 0&&(f=new Pe(new hi(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:Bi(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,k,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(w.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Ju),f.material.toneMapped=Te.getTransfer(S.colorSpace)!==we,(p!==S||_!==S.version||g!==n.toneMapping)&&(f.material.needsUpdate=!0,p=S,_=S.version,g=n.toneMapping),f.layers.enableAll(),D.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Pe(new Bn(2,2),new gn({name:"BackgroundMaterial",uniforms:Bi(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.toneMapped=Te.getTransfer(S.colorSpace)!==we,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||_!==S.version||g!==n.toneMapping)&&(h.material.needsUpdate=!0,p=S,_=S.version,g=n.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null))}function O(D,w){D.getRGB($a,Rc(n)),e.buffers.color.setClear($a.r,$a.g,$a.b,w,a)}function I(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),x=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return l},setClearColor:function(D,w=1){l.set(D),u=w,O(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(D){u=D,O(l,u)},render:y,addToRenderList:L,dispose:I}}function Kg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=g(null),a=r,l=!1;function u(H,X,B,Y,J){let et=!1,Z=_(H,Y,B,X);a!==Z&&(a=Z,f(a.object)),et=x(H,Y,B,J),et&&v(H,Y,B,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(et||l)&&(l=!1,I(H,X,B,Y),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function h(){return n.createVertexArray()}function f(H){return n.bindVertexArray(H)}function p(H){return n.deleteVertexArray(H)}function _(H,X,B,Y){let J=Y.wireframe===!0,et=i[X.id];et===void 0&&(et={},i[X.id]=et);let Z=H.isInstancedMesh===!0?H.id:0,at=et[Z];at===void 0&&(at={},et[Z]=at);let Q=at[B.id];Q===void 0&&(Q={},at[B.id]=Q);let lt=Q[J];return lt===void 0&&(lt=g(h()),Q[J]=lt),lt}function g(H){let X=[],B=[],Y=[];for(let J=0;J<e;J++)X[J]=0,B[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:B,attributeDivisors:Y,object:H,attributes:{},index:null}}function x(H,X,B,Y){let J=a.attributes,et=X.attributes,Z=0,at=B.getAttributes();for(let Q in at)if(at[Q].location>=0){let Tt=J[Q],Pt=et[Q];if(Pt===void 0&&(Q==="instanceMatrix"&&H.instanceMatrix&&(Pt=H.instanceMatrix),Q==="instanceColor"&&H.instanceColor&&(Pt=H.instanceColor)),Tt===void 0||Tt.attribute!==Pt||Pt&&Tt.data!==Pt.data)return!0;Z++}return a.attributesNum!==Z||a.index!==Y}function v(H,X,B,Y){let J={},et=X.attributes,Z=0,at=B.getAttributes();for(let Q in at)if(at[Q].location>=0){let Tt=et[Q];Tt===void 0&&(Q==="instanceMatrix"&&H.instanceMatrix&&(Tt=H.instanceMatrix),Q==="instanceColor"&&H.instanceColor&&(Tt=H.instanceColor));let Pt={};Pt.attribute=Tt,Tt&&Tt.data&&(Pt.data=Tt.data),J[Q]=Pt,Z++}a.attributes=J,a.attributesNum=Z,a.index=Y}function P(){let H=a.newAttributes;for(let X=0,B=H.length;X<B;X++)H[X]=0}function M(H){y(H,0)}function y(H,X){let B=a.newAttributes,Y=a.enabledAttributes,J=a.attributeDivisors;B[H]=1,Y[H]===0&&(n.enableVertexAttribArray(H),Y[H]=1),J[H]!==X&&(n.vertexAttribDivisor(H,X),J[H]=X)}function L(){let H=a.newAttributes,X=a.enabledAttributes;for(let B=0,Y=X.length;B<Y;B++)X[B]!==H[B]&&(n.disableVertexAttribArray(B),X[B]=0)}function O(H,X,B,Y,J,et,Z){Z===!0?n.vertexAttribIPointer(H,X,B,J,et):n.vertexAttribPointer(H,X,B,Y,J,et)}function I(H,X,B,Y){P();let J=Y.attributes,et=B.getAttributes(),Z=X.defaultAttributeValues;for(let at in et){let Q=et[at];if(Q.location>=0){let lt=J[at];if(lt===void 0&&(at==="instanceMatrix"&&H.instanceMatrix&&(lt=H.instanceMatrix),at==="instanceColor"&&H.instanceColor&&(lt=H.instanceColor)),lt!==void 0){let Tt=lt.normalized,Pt=lt.itemSize,Kt=t.get(lt);if(Kt===void 0)continue;let st=Kt.buffer,Rt=Kt.type,zt=Kt.bytesPerElement,$t=Rt===n.INT||Rt===n.UNSIGNED_INT||lt.gpuType===da;if(lt.isInterleavedBufferAttribute){let Lt=lt.data,Xt=Lt.isInterleavedBuffer===!0?Lt.stride:Lt.itemSize,Vt=lt.offset;if(Lt.isInstancedInterleavedBuffer||Lt.isInstancedBufferAttribute){for(let At=0;At<Q.locationSize;At++)y(Q.location+At,Lt.meshPerAttribute);H.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let At=0;At<Q.locationSize;At++)M(Q.location+At);n.bindBuffer(n.ARRAY_BUFFER,st);for(let At=0;At<Q.locationSize;At++)O(Q.location+At,Pt/Q.locationSize,Rt,Tt,Xt*zt,(Vt+Pt/Q.locationSize*At)*zt,$t)}else{if(lt.isInstancedBufferAttribute){for(let Lt=0;Lt<Q.locationSize;Lt++)y(Q.location+Lt,lt.meshPerAttribute);H.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Lt=0;Lt<Q.locationSize;Lt++)M(Q.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Lt=0;Lt<Q.locationSize;Lt++)O(Q.location+Lt,Pt/Q.locationSize,Rt,Tt,Pt*zt,Pt/Q.locationSize*Lt*zt,$t)}}else if(Z!==void 0){let Tt=Z[at];if(Tt!==void 0)switch(Tt.length){case 2:n.vertexAttrib2fv(Q.location,Tt);break;case 3:n.vertexAttrib3fv(Q.location,Tt);break;case 4:n.vertexAttrib4fv(Q.location,Tt);break;default:n.vertexAttrib1fv(Q.location,Tt)}}}}L()}function D(){k();for(let H in i){let X=i[H];for(let B in X){let Y=X[B];for(let J in Y){let et=Y[J];for(let Z in et)p(et[Z].object),delete et[Z];delete Y[J]}}delete i[H]}}function w(H){if(i[H.id]===void 0)return;let X=i[H.id];for(let B in X){let Y=X[B];for(let J in Y){let et=Y[J];for(let Z in et)p(et[Z].object),delete et[Z];delete Y[J]}}delete i[H.id]}function S(H){for(let X in i){let B=i[X];for(let Y in B){let J=B[Y];if(J[H.id]===void 0)continue;let et=J[H.id];for(let Z in et)p(et[Z].object),delete et[Z];delete J[H.id]}}}function R(H){for(let X in i){let B=i[X],Y=H.isInstancedMesh===!0?H.id:0,J=B[Y];if(J!==void 0){for(let et in J){let Z=J[et];for(let at in Z)p(Z[at].object),delete Z[at];delete J[et]}delete B[Y],Object.keys(B).length===0&&delete i[X]}}}function k(){F(),l=!0,a!==r&&(a=r,f(a.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:u,reset:k,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfObject:R,releaseStatesOfProgram:S,initAttributes:P,enableAttribute:M,disableUnusedAttributes:L}}function $g(n,t,e){let i;function r(h){i=h}function a(h,f){n.drawArrays(i,h,f),e.update(f,i,1)}function l(h,f,p){p!==0&&(n.drawArraysInstanced(i,h,f,p),e.update(f,i,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,p);let g=0;for(let x=0;x<p;x++)g+=f[x];e.update(g,i,1)}this.setMode=r,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function jg(n,t,e,i){let r;function a(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(S){return!(S!==In&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(S){let R=S===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==en&&S!==nn&&!R&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=h(f);p!==f&&(ue("WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let _=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&_===!1;e.reversedDepthBuffer===!0&&_===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&_===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=n.getParameter(n.MAX_TEXTURE_SIZE),M=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),L=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),O=n.getParameter(n.MAX_VARYING_VECTORS),I=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:v,maxTextureSize:P,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:L,maxVaryings:O,maxFragmentUniforms:I,maxSamples:D,samples:w}}function Qg(n){let t=this,e=null,i=0,r=!1,a=!1,l=new un,u=new pe,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){let x=_.length!==0||g||i!==0||r;return r=g,i=_.length,x},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(_,g){e=p(_,g,0)},this.setState=function(_,g,x){let v=_.clippingPlanes,P=_.clipIntersection,M=_.clipShadows,y=n.get(_);if(!r||v===null||v.length===0||a&&!M)a?p(null):f();else{let L=a?0:i,O=L*4,I=y.clippingState||null;h.value=I,I=p(v,g,O,x);for(let D=0;D!==O;++D)I[D]=e[D];y.clippingState=I,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=L}};function f(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(_,g,x,v){let P=_!==null?_.length:0,M=null;if(P!==0){if(M=h.value,v!==!0||M===null){let y=x+P*4,L=g.matrixWorldInverse;u.getNormalMatrix(L),(M===null||M.length<y)&&(M=new Float32Array(y));for(let O=0,I=x;O!==P;++O,I+=4)l.copy(_[O]).applyMatrix4(L,u),l.normal.toArray(M,I),M[I+3]=l.constant}h.value=M,h.needsUpdate=!0}return t.numPlanes=P,t.numIntersection=0,M}}var Iu=256,t0=3,e0=20,Ku=256,$u=16,n0=3,i0=new V,s0=new oe,Ps=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,a={}){let{size:l=256,position:u=i0}=a,h=this._renderer;this._setSize(l);let f=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let _=h.autoClear,g=h.autoClearColor,x=h.autoClearDepth,v=h.autoClearStencil,P=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,P===null&&(t.background=h.getClearColor(s0));let M=new Ms(i,r,p);return M.position.copy(u),M.update(h,t),h.autoClear=_,h.autoClearColor=g,h.autoClearDepth=x,h.autoClearStencil=v,t.background=P,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Iu,Or(t))}_fromTexture(t,e){t.mapping===ti||t.mapping===xi?this._setSize(t.image.length===0?Iu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=tl(t,!1,!1),i=Math.log2(t)-t0;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=tl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r0(),this._integrationMaterial=o0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(e/$u);for(let l=0;l<=i;l++){let u=n.lodToRoughness(l,i);if(l>i-n0)a.roughness.value=u,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let h=u>0?Math.log2(e)+.5*Math.log2(6/(Ku*Math.pow(u,4)))+.5:0;r.roughness.value=u,r.lodBias.value=h,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=a0());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(a,0,i)}};function r0(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ku}u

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
	`)}function o0(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$u}},`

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
	`)}function a0(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e0}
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
	`)}function l0(n){let t=new WeakMap,e=new WeakMap,i=null;function r(g,x=!1){return g==null?null:x?l(g):a(g)}function a(g){if(g&&g.isTexture){let x=g.mapping;if(x===wr||x===Er)if(t.has(g)){let v=t.get(g).texture;return u(v,g.mapping)}else{let v=g.image;if(v&&v.height>0){let P=new Br(v.height);return P.fromEquirectangularTexture(n,g),t.set(g,P),g.addEventListener("dispose",f),u(P.texture,g.mapping)}else return null}}return g}function l(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let x=g.mapping,v=x===wr||x===Er,P=x===ti||x===xi;if(v||P){let M=e.get(g),y=M!==void 0?M.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return i===null&&(i=new Ps(n)),M=v?i.fromEquirectangular(g,M):i.fromCubemap(g,M),M.texture.pmremVersion=g.pmremVersion,e.set(g,M),M.texture;if(M!==void 0)return M.texture;{let L=g.image;return v&&L&&L.height>0||P&&L&&h(L)?(i===null&&(i=new Ps(n)),M=v?i.fromEquirectangular(g):i.fromCubemap(g),M.texture.pmremVersion=g.pmremVersion,e.set(g,M),g.addEventListener("dispose",p),M.texture):null}}}return g}function u(g,x){return x===wr?g.mapping=ti:x===Er&&(g.mapping=xi),g}function h(g){let x=0,v=6;for(let P=0;P<v;P++)g[P]!==void 0&&x++;return x===v}function f(g){let x=g.target;x.removeEventListener("dispose",f);let v=t.get(x);v!==void 0&&(t.delete(x),v.dispose())}function p(g){let x=g.target;x.removeEventListener("dispose",p);let v=e.get(x);v!==void 0&&(e.delete(x),v.dispose())}function _(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:_}}function c0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&vn("WebGLRenderer: "+i+" extension not supported."),r}}}function h0(n,t,e,i){let r={},a=new WeakMap,l=new FinalizationRegistry(v=>delete r[v]);function u(v){h(v.target)}function h(v){v.index!==null&&t.remove(v.index);for(let M in v.attributes)t.remove(v.attributes[M]);v.removeEventListener("dispose",u),delete r[v.id],l.unregister(v);let P=a.get(v);P&&(t.remove(P),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function f(v,P){return r[P.id]!==void 0||(P.addEventListener("dispose",u),r[P.id]=new WeakRef(P),l.register(P,P.id,P),e.memory.geometries++),P}function p(v){let P=v.attributes;for(let M in P)t.update(P[M],n.ARRAY_BUFFER)}function _(v){let P=v.index,M=v.attributes.position,y=0;if(M===void 0)return;let L=P!==null?P.count:M.count-1,O=M.count>=65535?ms:ps,I=new O(Math.ceil(L/3)*6,1),D=I.array;if(P!==null){let S=P.array;y=P.version;for(let R=0,k=0;R<L;R+=3){let F=S[R+0],H=S[R+1],X=S[R+2];D[k++]=F,D[k++]=H,D[k++]=H,D[k++]=X,D[k++]=X,D[k++]=F}}else{y=M.version;for(let S=0,R=0;S<L;S+=3){let k=S+0,F=S+1,H=S+2;D[R++]=k,D[R++]=F,D[R++]=F,D[R++]=H,D[R++]=H,D[R++]=k}}I.version=y;let w=a.get(v);w&&t.remove(w),a.set(v,I)}function g(v){let P=a.get(v);if(P){let M=v.index;M!==null&&P.version<M.version&&_(v)}else _(v);return a.get(v)}function x(){for(let v in r){let P=r[v].deref();P!==void 0&&h(P)}}return{get:f,update:p,getWireframeAttribute:g,dispose:x}}function u0(n,t,e){let i;function r(_){i=_}let a,l;function u(_){a=_.type,l=_.bytesPerElement}function h(_,g){n.drawElements(i,g,a,_*l),e.update(g,i,1)}function f(_,g,x){x!==0&&(n.drawElementsInstanced(i,g,a,_*l,x),e.update(g,i,x))}function p(_,g,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,a,_,0,x);let P=0;for(let M=0;M<x;M++)P+=g[M];e.update(P,i,1)}this.setMode=r,this.setIndex=u,this.render=h,this.renderInstances=f,this.renderMultiDraw=p}function f0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,l,u){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=u*(a/3);break;case n.LINES:e.lines+=u*(a/2);break;case n.LINE_STRIP:e.lines+=u*(a-1);break;case n.LINE_LOOP:e.lines+=u*a;break;case n.POINTS:e.points+=u*a;break;default:he("WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function d0(n,t,e){let i=new WeakMap,r=new Ce;function a(l,u,h){let f=l.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=p!==void 0?p.length:0,g=i.get(u);if(g===void 0||g.count!==_){let k=function(){S.dispose(),i.delete(u),u.removeEventListener("dispose",k)};g!==void 0&&g.texture.dispose();let x=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,P=u.morphAttributes.color!==void 0,M=u.morphAttributes.position||[],y=u.morphAttributes.normal||[],L=u.morphAttributes.color||[],O=0;x===!0&&(O=1),v===!0&&(O=2),P===!0&&(O=3);let I=u.attributes.position.count*O,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let w=new Float32Array(I*D*4*_),S=new js(w,I,D,_);S.type=nn,S.needsUpdate=!0;let R=O*4;for(let F=0;F<_;F++){let H=M[F],X=y[F],B=L[F],Y=I*D*4*F;for(let J=0;J<H.count;J++){let et=J*R;x===!0&&(r.fromBufferAttribute(H,J),w[Y+et+0]=r.x,w[Y+et+1]=r.y,w[Y+et+2]=r.z,w[Y+et+3]=0),v===!0&&(r.fromBufferAttribute(X,J),w[Y+et+4]=r.x,w[Y+et+5]=r.y,w[Y+et+6]=r.z,w[Y+et+7]=0),P===!0&&(r.fromBufferAttribute(B,J),w[Y+et+8]=r.x,w[Y+et+9]=r.y,w[Y+et+10]=r.z,w[Y+et+11]=B.itemSize===4?r.w:1)}}g={count:_,texture:S,size:new xt(I,D)},i.set(u,g),u.addEventListener("dispose",k)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let x=0;for(let P=0;P<f.length;P++)x+=f[P];let v=u.morphTargetsRelative?1:1-x;h.getUniforms().setValue(n,"morphTargetBaseInfluence",v),h.getUniforms().setValue(n,"morphTargetInfluences",f)}h.getUniforms().setValue(n,"morphTargetsTexture",g.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",g.size)}return{update:a}}function p0(n,t,e,i,r){let a=new WeakMap;function l(f){let p=r.render.frame,_=f.geometry,g=t.get(f,_);if(a.get(g)!==p&&(t.update(g),a.set(g,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),a.get(f)!==p&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),a.set(f,p))),f.isSkinnedMesh){let x=f.skeleton;a.get(x)!==p&&(x.update(),a.set(x,p))}return g}function u(){a=new WeakMap}function h(f){let p=f.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:l,dispose:u}}var m0={[cc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[fc]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[Ar]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function g0(n,t,e,i,r,a){let l=new Ze(t,e,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,h=null,f=null,p=new Fe;p.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new me([0,2,0,0,2,0],2));let _=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new Pe(p,_),x=new Ri(-1,1,1,-1,0,1),v=null,P=null,M=!1,y,L=null,O=[],I=!1,D=performance.now();this.setSize=function(w,S){l.setSize(w,S),u!==null&&u.setSize(w,S),h!==null&&h.setSize(w,S);for(let R=0;R<O.length;R++){let k=O[R];k.setSize&&k.setSize(w,S)}},this.setEffects=function(w){O=w,I=O.length>0&&O[0].isRenderPass===!0;let S=l.width,R=l.height;O.length>0&&u===null&&(u=new Ze(S,R,{type:sn,depthBuffer:!1,stencilBuffer:!1}),h=new Ze(S,R,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let k=r===!0&&O.some(F=>F.needsDepthTexture===!0);k!==(l.depthTexture!==null)&&(k===!0&&f===null&&(f=new jn(S,R),a===!0&&(f.format=Gn,f.type=Fi)),l.dispose(),l.depthTexture=k?f:null,l.resolveDepthBuffer=k,l.storeMultisampledDepthBuffer=k);for(let F=0;F<O.length;F++){let H=O[F];H.setSize&&H.setSize(S,R),k&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(f)}},this.begin=function(w,S){if(M||w.toneMapping===kn&&O.length===0)return!1;if(L=S,S!==null){let R=S.width,k=S.height;(l.width!==R||l.height!==k)&&this.setSize(R,k)}return I===!1&&w.setRenderTarget(l),y=w.toneMapping,w.toneMapping=kn,!0},this.hasRenderPass=function(){return I},this.end=function(w){w.toneMapping=y,M=!0;let S=performance.now(),R=(S-D)/1e3;D=S;let k=l,F=u;for(let H=0;H<O.length;H++){let X=O[H];X.enabled!==!1&&(X.render(w,F,k,R),X.needsSwap!==!1&&(k=F,F=F===u?h:u))}if(v!==w.outputColorSpace||P!==w.toneMapping){v=w.outputColorSpace,P=w.toneMapping,_.defines={},Te.getTransfer(v)===we&&(_.defines.SRGB_TRANSFER="");let H=m0[P];H&&(_.defines[H]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=k.texture,w.setRenderTarget(L),w.render(g,x),L=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),p.dispose(),_.dispose()}}var ju=new je,Qu=new jn(1,1),tf=new ir(1),ef=new js,nf=new Ho,sf=new nr,Ru=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Ou=new Float32Array(4);function Is(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,a=Ru[r];if(a===void 0&&(a=new Float32Array(r),Ru[r]=a),t!==0){i.toArray(a,0);for(let l=1,u=0;l!==t;++l)u+=e,n[l].toArray(a,u)}return a}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function nl(n,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function x0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),ke(e,t)}}function y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),ke(e,t)}}function v0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),ke(e,t)}}function S0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Ou.set(i),n.uniformMatrix2fv(this.addr,!1,Ou),ke(e,i)}}function M0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Nu.set(i),n.uniformMatrix3fv(this.addr,!1,Nu),ke(e,i)}}function b0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(ze(e,i))return;Du.set(i),n.uniformMatrix4fv(this.addr,!1,Du),ke(e,i)}}function T0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),ke(e,t)}}function w0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),ke(e,t)}}function E0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),ke(e,t)}}function P0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function C0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),ke(e,t)}}function I0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),ke(e,t)}}function R0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),ke(e,t)}}function il(n){return n.version===0&&(n.compareFunction=Ac,n.needsUpdate=!0),n}function L0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=il(Qu):a=ju,e.setTexture2D(t||a,r)}function D0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||nf,r)}function N0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=il(tf):a=sf,e.setTextureCube(t||a,r)}function O0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||ef,r)}function F0(n){switch(n){case 5126:return _0;case 35664:return x0;case 35665:return y0;case 35666:return v0;case 35674:return S0;case 35675:return M0;case 35676:return b0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return w0;case 35669:case 35673:return E0;case 5125:return P0;case 36294:return C0;case 36295:return I0;case 36296:return R0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return O0}}function U0(n,t){n.uniform1fv(this.addr,t)}function B0(n,t){let e=Is(t,this.size,2);n.uniform2fv(this.addr,e)}function z0(n,t){let e=Is(t,this.size,3);n.uniform3fv(this.addr,e)}function k0(n,t){let e=Is(t,this.size,4);n.uniform4fv(this.addr,e)}function G0(n,t){let e=Is(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function V0(n,t){let e=Is(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function H0(n,t){let e=Is(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function X0(n,t){n.uniform1iv(this.addr,t)}function W0(n,t){n.uniform2iv(this.addr,t)}function Y0(n,t){n.uniform3iv(this.addr,t)}function q0(n,t){n.uniform4iv(this.addr,t)}function Z0(n,t){n.uniform1uiv(this.addr,t)}function J0(n,t){n.uniform2uiv(this.addr,t)}function K0(n,t){n.uniform3uiv(this.addr,t)}function $0(n,t){n.uniform4uiv(this.addr,t)}function j0(n,t,e){let i=this.cache,r=t.length,a=nl(e,r);ze(i,a)||(n.uniform1iv(this.addr,a),ke(i,a));let l;this.type===n.SAMPLER_2D_SHADOW?l=il(Qu):l=ju;for(let u=0;u!==r;++u)e.setTexture2D(t[u]||l,a[u])}function Q0(n,t,e){let i=this.cache,r=t.length,a=nl(e,r);ze(i,a)||(n.uniform1iv(this.addr,a),ke(i,a));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||nf,a[l])}function t_(n,t,e){let i=this.cache,r=t.length,a=nl(e,r);ze(i,a)||(n.uniform1iv(this.addr,a),ke(i,a));let l;this.type===n.SAMPLER_CUBE_SHADOW?l=il(tf):l=sf;for(let u=0;u!==r;++u)e.setTextureCube(t[u]||l,a[u])}function e_(n,t,e){let i=this.cache,r=t.length,a=nl(e,r);ze(i,a)||(n.uniform1iv(this.addr,a),ke(i,a));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||ef,a[l])}function n_(n){switch(n){case 5126:return U0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return G0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return X0;case 35667:case 35671:return W0;case 35668:case 35672:return Y0;case 35669:case 35673:return q0;case 5125:return Z0;case 36294:return J0;case 36295:return K0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}var Bc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=F0(e.type)}},zc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n_(e.type)}},kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let a=0,l=r.length;a!==l;++a){let u=r[a];u.setValue(t,e[u.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Fu(n,t){n.seq.push(t),n.map[t.id]=t}function i_(n,t,e){let i=n.name,r=i.length;for(Oc.lastIndex=0;;){let a=Oc.exec(i),l=Oc.lastIndex,u=a[1],h=a[2]==="]",f=a[3];if(h&&(u=u|0),f===void 0||f==="["&&l+2===r){Fu(e,f===void 0?new Bc(u,n,t):new zc(u,n,t));break}else{let _=e.map[u];_===void 0&&(_=new kc(u),Fu(e,_)),e=_}}}var Es=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){let u=t.getActiveUniform(e,l),h=t.getUniformLocation(e,u.name);i_(u,h,this)}let r=[],a=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(l):a.push(l);r.length>0&&(this.seq=r.concat(a))}setValue(t,e,i,r){let a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,l=e.length;a!==l;++a){let u=e[a],h=i[u.id];h.needsUpdate!==!1&&u.setValue(t,h.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,a=t.length;r!==a;++r){let l=t[r];l.id in e&&i.push(l)}return i}};function Uu(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var s_=37297,r_=0;function o_(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let l=r;l<a;l++){let u=l+1;i.push(`${u===t?">":" "} ${u}: ${e[l]}`)}return i.join(`
`)}var Bu=new pe;function a_(n){Te._getMatrix(Bu,Te.workingColorSpace,n);let t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(Te.getTransfer(n)){case Ks:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zu(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),a=(n.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let l=/ERROR: 0:(\d+)/.exec(a);if(l){let u=parseInt(l[1]);return e.toUpperCase()+`

`+a+`

`+o_(n.getShaderSource(t),u)}else return a}function l_(n,t){let e=a_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var c_={[cc]:"Linear",[hc]:"Reinhard",[uc]:"Cineon",[fc]:"ACESFilmic",[pc]:"AgX",[Ar]:"Neutral",[dc]:"Custom"};function h_(n,t){let e=c_[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ja=new V;function u_(){Te.getLuminanceCoefficients(ja);let n=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function d_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function p_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(t,r),l=a.name,u=1;a.type===n.FLOAT_MAT2&&(u=2),a.type===n.FLOAT_MAT3&&(u=3),a.type===n.FLOAT_MAT4&&(u=4),e[l]={type:a.type,location:n.getAttribLocation(t,l),locationSize:u}}return e}function Ur(n){return n!==""}function ku(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gu(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(n){return n.replace(m_,g_)}function g_(n,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gc(e)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(n){return n.replace(__,x_)}function x_(n,t,e,i){let r="";for(let a=parseInt(t);a<parseInt(e);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Hu(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var y_={[Li]:"SHADOWMAP_TYPE_PCF",[Ts]:"SHADOWMAP_TYPE_VSM"};function v_(n){return y_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S_={[xi]:"ENVMAP_MODE_REFRACTION"};function M_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":S_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b_={[ua]:"ENVMAP_BLENDING_MULTIPLY",[eu]:"ENVMAP_BLENDING_MIX",[nu]:"ENVMAP_BLENDING_ADD"};function T_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b_[n.combine]||"ENVMAP_BLENDING_NONE"}function A_(n,t,e,i){let r=n.getContext(),a=e.defines,l=e.vertexShader,u=e.fragmentShader,h=v_(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=M_(e),_=T_(e),g=f_(e),x=d_(a),v=r.createProgram(),P,M,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(P=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ur).join(`
`),P.length>0&&(P+=`
`),M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ur).join(`
`),M.length>0&&(M+=`
`)):(P=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),M=[Hu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+_:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==kn?"#define TONE_MAPPING":"",e.toneMapping!==kn?Me.tonemapping_pars_fragment:"",e.toneMapping!==kn?h_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,l_("linearToOutputTexel",e.outputColorSpace),u_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),l=Gc(l),l=ku(l,e),l=Gu(l,e),u=Gc(u),u=ku(u,e),u=Gu(u,e),l=Vu(l),u=Vu(u),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,P=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,M=["#define varying in",e.glslVersion===wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let L=y+P+l,O=y+M+u,I=Uu(r,r.VERTEX_SHADER,L),D=Uu(r,r.FRAGMENT_SHADER,O);r.attachShader(v,I),r.attachShader(v,D),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(F){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(v)||"",X=r.getShaderInfoLog(I)||"",B=r.getShaderInfoLog(D)||"",Y=H.trim(),J=X.trim(),et=B.trim(),Z=!0,at=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,I,D);else{let Q=zu(r,I,"vertex"),lt=zu(r,D,"fragment");he("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Y+`
`+Q+`
`+lt)}else Y!==""?ue("WebGLProgram: Program Info Log:",Y):(J===""||et==="")&&(at=!1);at&&(F.diagnostics={runnable:Z,programLog:Y,vertexShader:{log:J,prefix:P},fragmentShader:{log:et,prefix:M}})}r.deleteShader(I),r.deleteShader(D),S=new Es(r,v),R=p_(r,v)}let S;this.getUniforms=function(){return S===void 0&&w(this),S};let R;this.getAttributes=function(){return R===void 0&&w(this),R};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=r.getProgramParameter(v,s_)),k},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r_++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=D,this}var w_=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hc(t),e.set(t,i)),i}},Hc=class{constructor(t){this.id=w_++,this.code=t,this.usedTimes=0}};function E_(n){return n===yi||n===Lr||n===Dr}function P_(n,t,e,i,r,a){let l=new Qs,u=new Vc,h=new Set,f=[],p=new Map,_=i.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function v(S,R,k,F,H,X){let B=F.fog,Y=H.geometry,J=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,et=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,Z=t.get(S.envMap||J,et),at=g[S.type],Q=i.precision;S.precision!==null&&(Q=i.getMaxPrecision(S.precision),Q!==S.precision&&ue("WebGLProgram.getParameters:",S.precision,"not supported, using",Q,"instead."));let lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Tt=lt!==void 0?lt.length:0,Pt=0;Y.morphAttributes.position!==void 0&&(Pt=1),Y.morphAttributes.normal!==void 0&&(Pt=2),Y.morphAttributes.color!==void 0&&(Pt=3);let Kt,st,Rt,zt;if(at){let qt=Hn[at];Kt=qt.vertexShader,st=qt.fragmentShader}else{Kt=S.vertexShader,st=S.fragmentShader;let qt=u.getVertexShaderStage(S),ye=u.getFragmentShaderStage(S);u.update(S,qt,ye),Rt=qt.id,zt=ye.id}let $t=n.getRenderTarget(),Lt=n.state.buffers.depth.getReversed(),Xt=H.isInstancedMesh===!0,Vt=H.isBatchedMesh===!0,At=!!S.map,Ot=!!S.matcap,Zt=!!Z,rt=Zt&&Z.isPMREMTexture===!0,ct=!!S.aoMap,yt=!!S.lightMap,Ut=!!S.bumpMap&&S.wireframe===!1,bt=!!S.normalMap,ee=!!S.displacementMap,Wt=!!S.emissiveMap,fe=!!S.metalnessMap,ge=!!S.roughnessMap,ve=S.anisotropy>0,A=S.clearcoat>0,nt=S.diffuseRoughness>0,dt=S.dispersion>0,j=S.retroreflectivity>0,K=S.iridescence>0,Bt=S.sheen>0,mt=S.transmission>0,Ft=ve&&!!S.anisotropyMap,N=A&&!!S.clearcoatMap,T=A&&!!S.clearcoatNormalMap,q=A&&!!S.clearcoatRoughnessMap,_t=nt&&!!S.diffuseRoughnessMap,ut=K&&!!S.iridescenceMap,It=K&&!!S.iridescenceThicknessMap,Ct=Bt&&!!S.sheenColorMap,ht=Bt&&!!S.sheenRoughnessMap,ft=!!S.specularMap,Nt=!!S.specularColorMap,jt=!!S.specularIntensityMap,G=mt&&!!S.transmissionMap,pt=mt&&!!S.thicknessMap,wt=!!S.gradientMap,Dt=!!S.alphaMap,Ht=S.alphaTest>0,Yt=!!S.alphaHash,ae=!!S.extensions,Et=kn;S.toneMapped&&($t===null||$t.isXRRenderTarget===!0)&&(Et=n.toneMapping);let _e=rt?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,se={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:Kt,fragmentShader:st,defines:S.defines,customVertexShaderID:Rt,customFragmentShaderID:zt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:Q,batching:Vt,batchingColor:Vt&&H._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&H.instanceColor!==null,instancingMorph:Xt&&H.morphTexture!==null,outputColorSpace:$t===null?n.outputColorSpace:$t.isXRRenderTarget===!0?$t.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:At,matcap:Ot,envMap:Zt,envMapMode:Zt&&Z.mapping,envMapPMREM:rt,envMapMaxLod:rt?_e.length-1:null,envMapSize:rt?_e[0].width:null,aoMap:ct,lightMap:yt,bumpMap:Ut,normalMap:bt,displacementMap:ee,emissiveMap:Wt,normalMapObjectSpace:bt&&S.normalMapType===ru,normalMapTangentSpace:bt&&S.normalMapType===Nr,packedNormalMap:bt&&S.normalMapType===Nr&&E_(S.normalMap.format),metalnessMap:fe,roughnessMap:ge,anisotropy:ve,anisotropyMap:Ft,clearcoat:A,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:nt,diffuseRoughnessMap:_t,dispersion:dt,retroreflection:j,iridescence:K,iridescenceMap:ut,iridescenceThicknessMap:It,sheen:Bt,sheenColorMap:Ct,sheenRoughnessMap:ht,specularMap:ft,specularColorMap:Nt,specularIntensityMap:jt,transmission:mt,transmissionMap:G,thicknessMap:pt,gradientMap:wt,opaque:S.transparent===!1&&S.blending===As&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Ht,alphaHash:Yt,combine:S.combine,mapUv:At&&x(S.map.channel),aoMapUv:ct&&x(S.aoMap.channel),lightMapUv:yt&&x(S.lightMap.channel),bumpMapUv:Ut&&x(S.bumpMap.channel),normalMapUv:bt&&x(S.normalMap.channel),displacementMapUv:ee&&x(S.displacementMap.channel),emissiveMapUv:Wt&&x(S.emissiveMap.channel),metalnessMapUv:fe&&x(S.metalnessMap.channel),roughnessMapUv:ge&&x(S.roughnessMap.channel),anisotropyMapUv:Ft&&x(S.anisotropyMap.channel),clearcoatMapUv:N&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&x(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&x(S.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:It&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ht&&x(S.sheenRoughnessMap.channel),specularMapUv:ft&&x(S.specularMap.channel),specularColorMapUv:Nt&&x(S.specularColorMap.channel),specularIntensityMapUv:jt&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:pt&&x(S.thicknessMap.channel),alphaMapUv:Dt&&x(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(bt||ve),vertexNormals:!!Y.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(At||Dt),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||Y.attributes.normal===void 0&&bt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Lt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Tt,morphTextureStride:Pt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(qt=>qt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Et,decodeVideoTexture:At&&S.map.isVideoTexture===!0&&Te.getTransfer(S.map.colorSpace)===we,decodeVideoTextureEmissive:Wt&&S.emissiveMap.isVideoTexture===!0&&Te.getTransfer(S.emissiveMap.colorSpace)===we,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xe,flipSided:S.side===Be,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ae&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&S.extensions.multiDraw===!0||Vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return se.vertexUv1s=h.has(1),se.vertexUv2s=h.has(2),se.vertexUv3s=h.has(3),h.clear(),se}function P(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let k in S.defines)R.push(k),R.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(M(R,S),y(R,S)),R.push(S.customProgramCacheKey),R.join()}function M(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapPMREM),S.push(R.envMapMaxLod),S.push(R.envMapSize),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.diffuseRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.numSunLights),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numSunLightShadows),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbeGrids),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function y(S,R){l.disableAll(),R.instancing&&l.enable(0),R.instancingColor&&l.enable(1),R.instancingMorph&&l.enable(2),R.matcap&&l.enable(3),R.envMap&&l.enable(4),R.normalMapObjectSpace&&l.enable(5),R.normalMapTangentSpace&&l.enable(6),R.clearcoat&&l.enable(7),R.iridescence&&l.enable(8),R.alphaTest&&l.enable(9),R.vertexColors&&l.enable(10),R.vertexAlphas&&l.enable(11),R.vertexUv1s&&l.enable(12),R.vertexUv2s&&l.enable(13),R.vertexUv3s&&l.enable(14),R.vertexTangents&&l.enable(15),R.anisotropy&&l.enable(16),R.alphaHash&&l.enable(17),R.batching&&l.enable(18),R.dispersion&&l.enable(19),R.retroreflection&&l.enable(24),R.diffuseRoughness&&l.enable(25),R.batchingColor&&l.enable(20),R.gradientMap&&l.enable(21),R.packedNormalMap&&l.enable(22),R.vertexNormals&&l.enable(23),S.push(l.mask),l.disableAll(),R.fog&&l.enable(0),R.useFog&&l.enable(1),R.flatShading&&l.enable(2),R.logarithmicDepthBuffer&&l.enable(3),R.reversedDepthBuffer&&l.enable(4),R.skinning&&l.enable(5),R.morphTargets&&l.enable(6),R.morphNormals&&l.enable(7),R.morphColors&&l.enable(8),R.premultipliedAlpha&&l.enable(9),R.shadowMapEnabled&&l.enable(10),R.doubleSided&&l.enable(11),R.flipSided&&l.enable(12),R.useDepthPacking&&l.enable(13),R.dithering&&l.enable(14),R.transmission&&l.enable(15),R.sheen&&l.enable(16),R.opaque&&l.enable(17),R.pointsUvs&&l.enable(18),R.decodeVideoTexture&&l.enable(19),R.decodeVideoTextureEmissive&&l.enable(20),R.alphaToCoverage&&l.enable(21),R.numLightProbeGrids>0&&l.enable(22),R.hasPositionAttribute&&l.enable(23),S.push(l.mask)}function L(S){let R=g[S.type],k;if(R){let F=Hn[R];k=Tu.clone(F.uniforms)}else k=S.uniforms;return k}function O(S,R){let k=p.get(R);return k!==void 0?++k.usedTimes:(k=new A_(n,R,S,r),f.push(k),p.set(R,k)),k}function I(S){if(--S.usedTimes===0){let R=f.indexOf(S);f[R]=f[f.length-1],f.pop(),p.delete(S.cacheKey),S.destroy()}}function D(S){u.remove(S)}function w(){u.dispose()}return{getParameters:v,getProgramCacheKey:P,getUniforms:L,acquireProgram:O,releaseProgram:I,releaseShaderCache:D,programs:f,dispose:w}}function C_(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let u=n.get(l);return u===void 0&&(u={},n.set(l,u)),u}function i(l){n.delete(l)}function r(l,u,h){n.get(l)[u]=h}function a(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:a}}function I_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Xu(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wu(){let n=[],t=0,e=[],i=[],r=[];function a(){t=0,e.length=0,i.length=0,r.length=0}function l(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function u(g,x,v,P,M,y){let L=n[t];return L===void 0?(L={id:g.id,object:g,geometry:x,material:v,materialVariant:l(g),groupOrder:P,renderOrder:g.renderOrder,z:M,group:y},n[t]=L):(L.id=g.id,L.object=g,L.geometry=x,L.material=v,L.materialVariant=l(g),L.groupOrder=P,L.renderOrder=g.renderOrder,L.z=M,L.group=y),t++,L}function h(g,x,v,P,M,y,L){L.reversedDepth===!0&&(M=-M);let O=u(g,x,v,P,M,y);v.transmission>0?i.push(O):v.transparent===!0?r.push(O):e.push(O)}function f(g,x,v,P,M,y){let L=u(g,x,v,P,M,y);v.transmission>0?i.unshift(L):v.transparent===!0?r.unshift(L):e.unshift(L)}function p(g,x){e.length>1&&e.sort(g||I_),i.length>1&&i.sort(x||Xu),r.length>1&&r.sort(x||Xu)}function _(){for(let g=t,x=n.length;g<x;g++){let v=n[g];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:r,init:a,push:h,unshift:f,finish:_,sort:p}}function R_(){let n=new WeakMap;function t(i,r){let a=n.get(i),l;return a===void 0?(l=new Wu,n.set(i,[l])):r>=a.length?(l=new Wu,a.push(l)):l=a[r],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function L_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new oe};break;case"SpotLight":e={position:new V,direction:new V,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function D_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var N_=0;function O_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function F_(n){let t=new L_,e=D_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,a=new Ee,l=new Ee;function u(f){let p=0,_=0,g=0,x=0,v=0,P=0,M=0,y=0,L=0,O=0,I=0,D=0,w=0,S=0,R=0,k=0;f.sort(O_);for(let H=0,X=f.length;H<X;H++){let B=f[H],Y=B.color,J=B.intensity,et=B.distance,Z=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===yi?Z=B.shadow.map.texture:Z=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)p+=Y.r*J,_+=Y.g*J,g+=Y.b*J;else if(B.isSunLight){let at=t.get(B);if(at.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Q=B.shadow,lt=e.get(B);lt.shadowIntensity=Q.intensity,lt.shadowBias=Q.bias,lt.shadowNormalBias=Q.normalBias,lt.shadowRadius=Q.radius,lt.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[v]=lt,i.sunShadowMap[v]=Z;let Tt=Q.getViewportCount();for(let Pt=0;Pt<Tt;Pt++)i.sunShadowMatrix[P+Pt]=Q.getMatrix(Pt),i.sunShadowCascade[P+Pt]=Q._cascadeData[Pt];P+=Tt,v++}i.sun[x]=at,x++}else if(B.isDirectionalLight){let at=t.get(B);if(at.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let Q=B.shadow,lt=e.get(B);lt.shadowIntensity=Q.intensity,lt.shadowBias=Q.bias,lt.shadowNormalBias=Q.normalBias,lt.shadowRadius=Q.radius,lt.shadowMapSize=Q.mapSize,i.directionalShadow[M]=lt,i.directionalShadowMap[M]=Z,i.directionalShadowMatrix[M]=B.shadow.matrix,D++}i.directional[M]=at,M++}else if(B.isSpotLight){let at=t.get(B);at.position.setFromMatrixPosition(B.matrixWorld),at.color.copy(Y).multiplyScalar(J),at.distance=et,at.coneCos=Math.cos(B.angle),at.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),at.decay=B.decay,i.spot[L]=at;let Q=B.shadow;if(B.map&&(i.spotLightMap[R]=B.map,R++,Q.updateMatrices(B),B.castShadow&&k++),i.spotLightMatrix[L]=Q.matrix,B.castShadow){let lt=e.get(B);lt.shadowIntensity=Q.intensity,lt.shadowBias=Q.bias,lt.shadowNormalBias=Q.normalBias,lt.shadowRadius=Q.radius,lt.shadowMapSize=Q.mapSize,i.spotShadow[L]=lt,i.spotShadowMap[L]=Z,S++}L++}else if(B.isRectAreaLight){let at=t.get(B);at.color.copy(Y).multiplyScalar(J),at.halfWidth.set(B.width*.5,0,0),at.halfHeight.set(0,B.height*.5,0),i.rectArea[O]=at,O++}else if(B.isPointLight){let at=t.get(B);if(at.color.copy(B.color).multiplyScalar(B.intensity),at.distance=B.distance,at.decay=B.decay,B.castShadow){let Q=B.shadow,lt=e.get(B);lt.shadowIntensity=Q.intensity,lt.shadowBias=Q.bias,lt.shadowNormalBias=Q.normalBias,lt.shadowRadius=Q.radius,lt.shadowMapSize=Q.mapSize,lt.shadowCameraNear=Q.camera.near,lt.shadowCameraFar=Q.camera.far,i.pointShadow[y]=lt,i.pointShadowMap[y]=Z,i.pointShadowMatrix[y]=B.shadow.matrix,w++}i.point[y]=at,y++}else if(B.isHemisphereLight){let at=t.get(B);at.skyColor.copy(B.color).multiplyScalar(J),at.groundColor.copy(B.groundColor).multiplyScalar(J),i.hemi[I]=at,I++}}O>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Jt.LTC_FLOAT_1,i.rectAreaLTC2=Jt.LTC_FLOAT_2):(i.rectAreaLTC1=Jt.LTC_HALF_1,i.rectAreaLTC2=Jt.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=_,i.ambient[2]=g;let F=i.hash;(F.sunLength!==x||F.directionalLength!==M||F.pointLength!==y||F.spotLength!==L||F.rectAreaLength!==O||F.hemiLength!==I||F.numSunShadows!==v||F.numDirectionalShadows!==D||F.numPointShadows!==w||F.numSpotShadows!==S||F.numSpotMaps!==R)&&(i.sun.length=x,i.directional.length=M,i.spot.length=L,i.rectArea.length=O,i.point.length=y,i.hemi.length=I,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=P,i.sunShadowCascade.length=P,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+R-k,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=k,F.sunLength=x,F.directionalLength=M,F.pointLength=y,F.spotLength=L,F.rectAreaLength=O,F.hemiLength=I,F.numSunShadows=v,F.numDirectionalShadows=D,F.numPointShadows=w,F.numSpotShadows=S,F.numSpotMaps=R,i.version=N_++)}function h(f,p){let _=0,g=0,x=0,v=0,P=0,M=0,y=p.matrixWorldInverse;for(let L=0,O=f.length;L<O;L++){let I=f[L];if(I.isSunLight){let D=i.sun[_];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(y),_++}else if(I.isDirectionalLight){let D=i.directional[g];D.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(y),g++}else if(I.isSpotLight){let D=i.spot[v];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(y),v++}else if(I.isRectAreaLight){let D=i.rectArea[P];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(y),l.identity(),a.copy(I.matrixWorld),a.premultiply(y),l.extractRotation(a),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(l),D.halfHeight.applyMatrix4(l),P++}else if(I.isPointLight){let D=i.point[x];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(y),x++}else if(I.isHemisphereLight){let D=i.hemi[M];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(y),M++}}}return{setup:u,setupView:h,state:i}}function Yu(n){let t=new F_(n),e=[],i=[],r=[];function a(_){p.camera=_,e.length=0,i.length=0,r.length=0}function l(_){_.isLightProbeGrid?r.push(_):e.push(_)}function u(_){i.push(_)}function h(){t.setup(e),r.sort((_,g)=>_.priority-g.priority||_.id-g.id)}function f(_){t.setupView(e,_)}let p={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:h,setupLightsView:f,pushLight:l,pushShadow:u}}function U_(n){let t=new WeakMap;function e(r,a=0){let l=t.get(r),u;return l===void 0?(u=new Yu(n),t.set(r,[u])):a>=l.length?(u=new Yu(n),l.push(u)):u=l[a],u}function i(){t=new WeakMap}return{get:e,dispose:i}}var B_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z_=`uniform sampler2D shadow_pass;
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
}`,k_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],G_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],qu=new Ee,Fr=new V,Fc=new V;function V_(n,t,e){let i=new ci,r=new xt,a=new xt,l=new Ce,u=new $o,h=new jo,f={},p=e.maxTextureSize,_={[zn]:Be,[Be]:zn,[Xe]:Xe},g=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:B_,fragmentShader:z_}),x=g.clone();x.defines.HORIZONTAL_PASS=1;let v=new Fe;v.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new Pe(v,g),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Li;let y=this.type;this.render=function(w,S,R){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||w.length===0)return;this.type===Bh&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Li);let k=n.getRenderTarget(),F=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Di),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let B=y!==this.type;B&&S.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(J=>J.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,J=w.length;Y<J;Y++){let et=w[Y],Z=et.shadow;if(Z===void 0){ue("WebGLShadowMap:",et,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let at=Z.getFrameExtents();r.multiply(at),a.copy(Z.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(a.x=Math.floor(p/at.x),r.x=a.x*at.x,Z.mapSize.x=a.x),r.y>p&&(a.y=Math.floor(p/at.y),r.y=a.y*at.y,Z.mapSize.y=a.y));let Q=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=Q,Z.map===null||B===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Ts){if(et.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Ze(r.x,r.y,{format:yi,type:sn,minFilter:Ke,magFilter:Ke,generateMipmaps:!1}),Z.map.texture.name=et.name+".shadowMap",Z.map.depthTexture=new jn(r.x,r.y,nn),Z.map.depthTexture.name=et.name+".shadowMapDepth",Z.map.depthTexture.format=On,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ne,Z.map.depthTexture.magFilter=Ne}else et.isPointLight?(Z.map=new Br(r.x),Z.map.depthTexture=new ir(r.x,Cn)):(Z.map=new Ze(r.x,r.y),Z.map.depthTexture=new jn(r.x,r.y,Cn)),Z.map.depthTexture.name=et.name+".shadowMap",Z.map.depthTexture.format=On,this.type===Li?(Z.map.depthTexture.compareFunction=Q?Tc:bc,Z.map.depthTexture.minFilter=Ke,Z.map.depthTexture.magFilter=Ke):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=Ne,Z.map.depthTexture.magFilter=Ne);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);let lt=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();et.isPointLight!==!0&&Z.updateMatrices(et,R);let Tt=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:R.layers;for(let Pt=0;Pt<lt;Pt++){let Kt=Z.getCamera(Pt);if(et.isPointLight){let st=Z.camera,Rt=Z.matrix,zt=et.distance||st.far;zt!==st.far&&(st.far=zt,st.updateProjectionMatrix()),Fr.setFromMatrixPosition(et.matrixWorld),st.position.copy(Fr),Fc.copy(st.position),Fc.add(k_[Pt]),st.up.copy(G_[Pt]),st.lookAt(Fc),st.updateMatrixWorld(),Rt.makeTranslation(-Fr.x,-Fr.y,-Fr.z),qu.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(qu,st.coordinateSystem,st.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,Pt),n.clear();else{Pt===0&&(n.setRenderTarget(Z.map),n.clear());let st=Z.getViewport(Pt);l.set(a.x*st.x,a.y*st.y,a.x*st.z,a.y*st.w),X.viewport(l)}i=Z.getFrustum(Pt),I(S,R,Kt,et,Tt,this.type)}Z.isPointLightShadow!==!0&&this.type===Ts&&L(Z,R),Z.needsUpdate=!1}y=this.type,M.needsUpdate=!1,n.setRenderTarget(k,F,H)};function L(w,S){let R=t.update(P);g.defines.VSM_SAMPLES!==w.blurSamples&&(g.defines.VSM_SAMPLES=w.blurSamples,x.defines.VSM_SAMPLES=w.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ze(r.x,r.y,{format:yi,type:sn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),g.uniforms.shadow_pass.value=w.map.depthTexture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(S,null,R,g,P,null),x.uniforms.shadow_pass.value=w.mapPass.texture,x.uniforms.resolution.value.set(w.map.width,w.map.height),x.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(S,null,R,x,P,null)}function O(w,S,R,k){let F=null,H=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(H!==void 0)F=H;else if(F=R.isPointLight===!0?h:u,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let X=F.uuid,B=S.uuid,Y=f[X];Y===void 0&&(Y={},f[X]=Y);let J=Y[B];J===void 0&&(J=F.clone(),Y[B]=J,S.addEventListener("dispose",D)),F=J}if(F.visible=S.visible,F.wireframe=S.wireframe,k===Ts?F.side=S.shadowSide!==null?S.shadowSide:S.side:F.side=S.shadowSide!==null?S.shadowSide:_[S.side],F.alphaMap=S.alphaMap,F.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,F.map=S.map,F.clipShadows=S.clipShadows,F.clippingPlanes=S.clippingPlanes,F.clipIntersection=S.clipIntersection,F.displacementMap=S.displacementMap,F.displacementScale=S.displacementScale,F.displacementBias=S.displacementBias,F.wireframeLinewidth=S.wireframeLinewidth,F.linewidth=S.linewidth,R.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let X=n.properties.get(F);X.light=R}return F}function I(w,S,R,k,F,H){if(w.visible===!1)return;if(w.layers.test(F)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&H===Ts)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let Y=t.update(w),J=w.material;if(Array.isArray(J)){let et=Y.groups;for(let Z=0,at=et.length;Z<at;Z++){let Q=et[Z],lt=J[Q.materialIndex];if(lt&&lt.visible){let Tt=O(w,lt,k,H);w.onBeforeShadow(n,w,S,R,Y,Tt,Q),n.renderBufferDirect(R,null,Y,Tt,w,Q),w.onAfterShadow(n,w,S,R,Y,Tt,Q)}}}else if(J.visible){let et=O(w,J,k,H);w.onBeforeShadow(n,w,S,R,Y,et,null),n.renderBufferDirect(R,null,Y,et,w,null),w.onAfterShadow(n,w,S,R,Y,et,null)}}let B=w.children;for(let Y=0,J=B.length;Y<J;Y++)I(B[Y],S,R,k,F,H)}function D(w){w.target.removeEventListener("dispose",D);for(let R in f){let k=f[R],F=w.target.uuid;F in k&&(k[F].dispose(),delete k[F])}}}function H_(n,t){function e(){let G=!1,pt=new Ce,wt=null,Dt=new Ce(0,0,0,0);return{setMask:function(Ht){wt!==Ht&&!G&&(n.colorMask(Ht,Ht,Ht,Ht),wt=Ht)},setLocked:function(Ht){G=Ht},setClear:function(Ht,Yt,ae,Et,_e){_e===!0&&(Ht*=Et,Yt*=Et,ae*=Et),pt.set(Ht,Yt,ae,Et),Dt.equals(pt)===!1&&(n.clearColor(Ht,Yt,ae,Et),Dt.copy(pt))},reset:function(){G=!1,wt=null,Dt.set(-1,0,0,0)}}}function i(){let G=!1,pt=!1,wt=null,Dt=null,Ht=null;return{setReversed:function(Yt){if(pt!==Yt){let ae=t.get("EXT_clip_control");Yt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),pt=Yt;let Et=Ht;Ht=null,this.setClear(Et)}},getReversed:function(){return pt},setTest:function(Yt){Yt?Lt(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(Yt){wt!==Yt&&!G&&(n.depthMask(Yt),wt=Yt)},setFunc:function(Yt){if(pt&&(Yt=gu[Yt]),Dt!==Yt){switch(Yt){case Lo:n.depthFunc(n.NEVER);break;case Do:n.depthFunc(n.ALWAYS);break;case No:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case Oo:n.depthFunc(n.EQUAL);break;case Fo:n.depthFunc(n.GEQUAL);break;case Uo:n.depthFunc(n.GREATER);break;case Bo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Dt=Yt}},setLocked:function(Yt){G=Yt},setClear:function(Yt){Ht!==Yt&&(Ht=Yt,pt&&(Yt=1-Yt),n.clearDepth(Yt))},reset:function(){G=!1,wt=null,Dt=null,Ht=null,pt=!1}}}function r(){let G=!1,pt=null,wt=null,Dt=null,Ht=null,Yt=null,ae=null,Et=null,_e=null;return{setTest:function(se){G||(se?Lt(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function(se){pt!==se&&!G&&(n.stencilMask(se),pt=se)},setFunc:function(se,qt,ye){(wt!==se||Dt!==qt||Ht!==ye)&&(n.stencilFunc(se,qt,ye),wt=se,Dt=qt,Ht=ye)},setOp:function(se,qt,ye){(Yt!==se||ae!==qt||Et!==ye)&&(n.stencilOp(se,qt,ye),Yt=se,ae=qt,Et=ye)},setLocked:function(se){G=se},setClear:function(se){_e!==se&&(n.clearStencil(se),_e=se)},reset:function(){G=!1,pt=null,wt=null,Dt=null,Ht=null,Yt=null,ae=null,Et=null,_e=null}}}let a=new e,l=new i,u=new r,h={},f=new WeakMap,p={},_={},g={},x=new WeakMap,v=[],P=null,M=!1,y=null,L=null,O=null,I=null,D=null,w=null,S=null,R=new oe(0,0,0),k=0,F=!1,H=null,X=null,B=null,Y=null,J=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,at=0,Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=at>=1):Q.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=at>=2);let lt=null,Tt={},Pt=n.getParameter(n.SCISSOR_BOX),Kt=n.getParameter(n.VIEWPORT),st=new Ce().fromArray(Pt),Rt=new Ce().fromArray(Kt);function zt(G,pt,wt,Dt){let Ht=new Uint8Array(4),Yt=n.createTexture();n.bindTexture(G,Yt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ae=0;ae<wt;ae++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,Dt,0,n.RGBA,n.UNSIGNED_BYTE,Ht):n.texImage2D(pt+ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ht);return Yt}let $t={};$t[n.TEXTURE_2D]=zt(n.TEXTURE_2D,n.TEXTURE_2D,1),$t[n.TEXTURE_CUBE_MAP]=zt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$t[n.TEXTURE_2D_ARRAY]=zt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$t[n.TEXTURE_3D]=zt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),l.setClear(1),u.setClear(0),Lt(n.DEPTH_TEST),l.setFunc(as),bt(!1),ee(ic),Lt(n.CULL_FACE),yt(Di);function Lt(G){p[G]!==!0&&(n.enable(G),p[G]=!0)}function Xt(G){p[G]!==!1&&(n.disable(G),p[G]=!1)}function Vt(G,pt){return G===n.FRAMEBUFFER?g[n.DRAW_FRAMEBUFFER]===pt&&g[n.READ_FRAMEBUFFER]===pt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,pt),g[n.DRAW_FRAMEBUFFER]=pt,g[n.READ_FRAMEBUFFER]=pt,!0):g[G]===pt?!1:(n.bindFramebuffer(G,pt),g[G]=pt,!0)}function At(G){return G===n.FRAMEBUFFER&&(G=n.DRAW_FRAMEBUFFER),g[G]||null}function Ot(G,pt){let wt=v,Dt=!1;if(G){wt=x.get(pt),wt===void 0&&(wt=[],x.set(pt,wt));let Ht=G.textures;if(wt.length!==Ht.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let Yt=0,ae=Ht.length;Yt<ae;Yt++)wt[Yt]=n.COLOR_ATTACHMENT0+Yt;wt.length=Ht.length,Dt=!0}}else wt[0]!==n.BACK&&(wt[0]=n.BACK,Dt=!0);Dt&&n.drawBuffers(wt)}function Zt(G){return P!==G?(n.useProgram(G),P=G,!0):!1}let rt={[Ni]:n.FUNC_ADD,[zh]:n.FUNC_SUBTRACT,[kh]:n.FUNC_REVERSE_SUBTRACT};rt[Gh]=n.MIN,rt[Vh]=n.MAX;let ct={[Hh]:n.ZERO,[Tr]:n.ONE,[Xh]:n.SRC_COLOR,[ac]:n.SRC_ALPHA,[Kh]:n.SRC_ALPHA_SATURATE,[Zh]:n.DST_COLOR,[Yh]:n.DST_ALPHA,[Wh]:n.ONE_MINUS_SRC_COLOR,[lc]:n.ONE_MINUS_SRC_ALPHA,[Jh]:n.ONE_MINUS_DST_COLOR,[qh]:n.ONE_MINUS_DST_ALPHA,[$h]:n.CONSTANT_COLOR,[jh]:n.ONE_MINUS_CONSTANT_COLOR,[Qh]:n.CONSTANT_ALPHA,[tu]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(G,pt,wt,Dt,Ht,Yt,ae,Et,_e,se){if(G===Di){M===!0&&(Xt(n.BLEND),M=!1);return}if(M===!1&&(Lt(n.BLEND),M=!0),G!==ha){if(G!==y||se!==F){if((L!==Ni||D!==Ni)&&(n.blendEquation(n.FUNC_ADD),L=Ni,D=Ni),se)switch(G){case As:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sc:n.blendFunc(n.ONE,n.ONE);break;case rc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case oc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:he("WebGLState: Invalid blending: ",G);break}else switch(G){case As:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rc:he("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case oc:he("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:he("WebGLState: Invalid blending: ",G);break}O=null,I=null,w=null,S=null,R.set(0,0,0),k=0,y=G,F=se}return}Ht=Ht||pt,Yt=Yt||wt,ae=ae||Dt,(pt!==L||Ht!==D)&&(n.blendEquationSeparate(rt[pt],rt[Ht]),L=pt,D=Ht),(wt!==O||Dt!==I||Yt!==w||ae!==S)&&(n.blendFuncSeparate(ct[wt],ct[Dt],ct[Yt],ct[ae]),O=wt,I=Dt,w=Yt,S=ae),(Et.equals(R)===!1||_e!==k)&&(n.blendColor(Et.r,Et.g,Et.b,_e),R.copy(Et),k=_e),y=G,F=!1}function Ut(G,pt){G.side===Xe?Xt(n.CULL_FACE):Lt(n.CULL_FACE);let wt=G.side===Be;pt&&(wt=!wt),bt(wt),G.blending===As&&G.transparent===!1?yt(Di):yt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),a.setMask(G.colorWrite);let Dt=G.stencilWrite;u.setTest(Dt),Dt&&(u.setMask(G.stencilWriteMask),u.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),u.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),fe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Lt(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(G){H!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),H=G)}function ee(G){G!==Fh?(Lt(n.CULL_FACE),G!==X&&(G===ic?n.cullFace(n.BACK):G===Uh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),X=G}function Wt(G){G!==B&&(Z&&n.lineWidth(G),B=G)}function fe(G,pt,wt){G?(Lt(n.POLYGON_OFFSET_FILL),(Y!==pt||J!==wt)&&(Y=pt,J=wt,l.getReversed()&&(pt=-pt,wt=-wt),n.polygonOffset(pt,wt))):Xt(n.POLYGON_OFFSET_FILL)}function ge(G){G?Lt(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function ve(G){G===void 0&&(G=n.TEXTURE0+et-1),lt!==G&&(n.activeTexture(G),lt=G)}function A(G,pt,wt){wt===void 0&&(lt===null?wt=n.TEXTURE0+et-1:wt=lt);let Dt=Tt[wt];Dt===void 0&&(Dt={type:void 0,texture:void 0},Tt[wt]=Dt),(Dt.type!==G||Dt.texture!==pt)&&(lt!==wt&&(n.activeTexture(wt),lt=wt),n.bindTexture(G,pt||$t[G]),Dt.type=G,Dt.texture=pt)}function nt(){let G=Tt[lt];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function dt(){try{n.compressedTexImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function K(){try{n.texSubImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function Bt(){try{n.texSubImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function N(){try{n.texStorage2D(...arguments)}catch(G){he("WebGLState:",G)}}function T(){try{n.texStorage3D(...arguments)}catch(G){he("WebGLState:",G)}}function q(){try{n.texImage2D(...arguments)}catch(G){he("WebGLState:",G)}}function _t(){try{n.texImage3D(...arguments)}catch(G){he("WebGLState:",G)}}function ut(G){return _[G]!==void 0?_[G]:n.getParameter(G)}function It(G,pt){_[G]!==pt&&(n.pixelStorei(G,pt),_[G]=pt)}function Ct(G){st.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),st.copy(G))}function ht(G){Rt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),Rt.copy(G))}function ft(G,pt){let wt=f.get(pt);wt===void 0&&(wt=new WeakMap,f.set(pt,wt));let Dt=wt.get(G);Dt===void 0&&(Dt=n.getUniformBlockIndex(pt,G.name),n.uniformBlockBinding(pt,Dt,Dt),wt.set(G,Dt))}function Nt(G,pt,wt){let Ht=f.get(pt).get(G);h[Ht]!==wt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ht,wt),h[Ht]=wt)}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},_={},lt=null,Tt={},g={},h={},x=new WeakMap,v=[],P=null,M=!1,y=null,L=null,O=null,I=null,D=null,w=null,S=null,R=new oe(0,0,0),k=0,F=!1,H=null,X=null,B=null,Y=null,J=null,st.set(0,0,n.canvas.width,n.canvas.height),Rt.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),u.reset()}return{buffers:{color:a,depth:l,stencil:u},enable:Lt,disable:Xt,bindFramebuffer:Vt,getBoundFramebuffer:At,drawBuffers:Ot,useProgram:Zt,setBlending:yt,setMaterial:Ut,setFlipSided:bt,setCullFace:ee,setLineWidth:Wt,setPolygonOffset:fe,setScissorTest:ge,activeTexture:ve,bindTexture:A,unbindTexture:nt,compressedTexImage2D:dt,compressedTexImage3D:j,texImage2D:q,texImage3D:_t,pixelStorei:It,getParameter:ut,updateUBOMapping:ft,uniformBlockBinding:Nt,texStorage2D:N,texStorage3D:T,texSubImage2D:K,texSubImage3D:Bt,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ft,scissor:Ct,viewport:ht,reset:jt}}function X_(n,t,e,i,r,a,l){let u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new xt,p=new WeakMap,_=new Set,g,x=new WeakMap,v=new Set,P=new FinalizationRegistry(N=>v.delete(N)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(N,T){return M?new OffscreenCanvas(N,T):$s("canvas")}function L(N,T,q){let _t=1,ut=Ft(N);if((ut.width>q||ut.height>q)&&(_t=q/Math.max(ut.width,ut.height)),_t<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let It=Math.floor(_t*ut.width),Ct=Math.floor(_t*ut.height);g===void 0&&(g=y(It,Ct));let ht=T?y(It,Ct):g;return ht.width=It,ht.height=Ct,ht.getContext("2d").drawImage(N,0,0,It,Ct),ue("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+It+"x"+Ct+")."),ht}else return"data"in N&&ue("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function O(N){return N.type===nn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function I(N){n.generateMipmap(N)}function D(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(N,T,q,_t,ut,It=!1){if(N!==null){if(n[N]!==void 0)return n[N];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ct;_t&&(Ct=t.get("EXT_texture_norm16"),Ct||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===n.RED&&(q===n.FLOAT&&(ht=n.R32F),q===n.HALF_FLOAT&&(ht=n.R16F),q===n.UNSIGNED_BYTE&&(ht=n.R8),q===n.UNSIGNED_SHORT&&Ct&&(ht=Ct.R16_EXT),q===n.SHORT&&Ct&&(ht=Ct.R16_SNORM_EXT)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ht=n.R8UI),q===n.UNSIGNED_SHORT&&(ht=n.R16UI),q===n.UNSIGNED_INT&&(ht=n.R32UI),q===n.BYTE&&(ht=n.R8I),q===n.SHORT&&(ht=n.R16I),q===n.INT&&(ht=n.R32I)),T===n.RG&&(q===n.FLOAT&&(ht=n.RG32F),q===n.HALF_FLOAT&&(ht=n.RG16F),q===n.UNSIGNED_BYTE&&(ht=n.RG8),q===n.UNSIGNED_SHORT&&Ct&&(ht=Ct.RG16_EXT),q===n.SHORT&&Ct&&(ht=Ct.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ht=n.RG8UI),q===n.UNSIGNED_SHORT&&(ht=n.RG16UI),q===n.UNSIGNED_INT&&(ht=n.RG32UI),q===n.BYTE&&(ht=n.RG8I),q===n.SHORT&&(ht=n.RG16I),q===n.INT&&(ht=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ht=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ht=n.RGB16UI),q===n.UNSIGNED_INT&&(ht=n.RGB32UI),q===n.BYTE&&(ht=n.RGB8I),q===n.SHORT&&(ht=n.RGB16I),q===n.INT&&(ht=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ht=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ht=n.RGBA16UI),q===n.UNSIGNED_INT&&(ht=n.RGBA32UI),q===n.BYTE&&(ht=n.RGBA8I),q===n.SHORT&&(ht=n.RGBA16I),q===n.INT&&(ht=n.RGBA32I)),T===n.RGB&&(q===n.UNSIGNED_SHORT&&Ct&&(ht=Ct.RGB16_EXT),q===n.SHORT&&Ct&&(ht=Ct.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ht=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ht=n.R11F_G11F_B10F)),T===n.RGBA){let ft=It?Ks:Te.getTransfer(ut);q===n.FLOAT&&(ht=n.RGBA32F),q===n.HALF_FLOAT&&(ht=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ht=ft===we?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&Ct&&(ht=Ct.RGBA16_EXT),q===n.SHORT&&Ct&&(ht=Ct.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ht=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ht=n.RGB5_A1)}return(ht===n.R16F||ht===n.R32F||ht===n.RG16F||ht===n.RG32F||ht===n.RGBA16F||ht===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function S(N,T){let q;return N?T===null||T===Cn||T===Fi?q=n.DEPTH24_STENCIL8:T===nn?q=n.DEPTH32F_STENCIL8:T===ws&&(q=n.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Cn||T===Fi?q=n.DEPTH_COMPONENT24:T===nn?q=n.DEPTH_COMPONENT32F:T===ws&&(q=n.DEPTH_COMPONENT16),q}function R(N,T){return O(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ne&&N.minFilter!==Ke?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function k(N){let T=new WeakRef(N);i.get(N).__ref=T,v.add(T),P.register(N,T,T)}function F(N){let T=i.get(N).__ref;T!==void 0&&(v.delete(T),P.unregister(T))}function H(N){B(N.target)}function X(N){Y(N.target)}function B(N){N.removeEventListener("dispose",H),F(N),et(N),N.isVideoTexture&&p.delete(N),N.isHTMLTexture&&_.delete(N)}function Y(N){N.removeEventListener("dispose",X),F(N),at(N)}function J(){for(let N of v){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?Y(T):B(T))}v.clear(),_.clear()}function et(N){let T=i.get(N);if(T.__webglInit===void 0)return;let q=N.source,_t=x.get(q);if(_t){let ut=_t[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&Z(N),Object.keys(_t).length===0&&x.delete(q)}i.remove(N)}function Z(N){let T=i.get(N);n.deleteTexture(T.__webglTexture);let q=N.source,_t=x.get(q);delete _t[T.__cacheKey],l.memory.textures--}function at(N){let T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=N.depthTexture;if(q&&q.renderTarget===N&&B(q),N.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let It=0;It<T.__webglFramebuffer[ut].length;It++)n.deleteFramebuffer(T.__webglFramebuffer[ut][It]);else n.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)n.deleteFramebuffer(T.__webglFramebuffer[ut]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let _t=N.textures;for(let ut=0,It=_t.length;ut<It;ut++){let Ct=i.get(_t[ut]);Ct.__webglTexture&&(n.deleteTexture(Ct.__webglTexture),l.memory.textures--),i.remove(_t[ut])}i.remove(N)}let Q=0;function lt(){Q=0}function Tt(){return Q}function Pt(N){Q=N}function Kt(){let N=Q;return N>=r.maxTextures&&ue("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),Q+=1,N}function st(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function Rt(N,T){let q=i.get(N);if(N.isVideoTexture&&Bt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let _t=N.image;if(_t===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(q,N,T);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function zt(N,T){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){yt(q,N,T);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function $t(N,T){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){yt(q,N,T);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function Lt(N,T){let q=i.get(N);if(N.version>0&&q.__version!==N.version){Ut(q,N,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}let Xt={[ls]:n.REPEAT,[Nn]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},Vt={[Ne]:n.NEAREST,[fa]:n.NEAREST_MIPMAP_NEAREST,[gc]:n.NEAREST_MIPMAP_LINEAR,[Ke]:n.LINEAR,[iu]:n.LINEAR_MIPMAP_NEAREST,[Oi]:n.LINEAR_MIPMAP_LINEAR},At={[au]:n.NEVER,[Ac]:n.ALWAYS,[lu]:n.LESS,[bc]:n.LEQUAL,[cu]:n.EQUAL,[Tc]:n.GEQUAL,[hu]:n.GREATER,[uu]:n.NOTEQUAL};function Ot(N,T){let q=T.magFilter,_t=T.minFilter;if(T.type===nn&&T.format!==On&&T.format!==Gn&&t.has("OES_texture_float_linear")===!1&&((q!==Ne||_t!==Ne&&_t!==fa)&&vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ne,_t=_t!==Ne&&_t!==Ke&&T.mipmaps.length>0?fa:Ne),n.texParameteri(N,n.TEXTURE_WRAP_S,Xt[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Xt[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Xt[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Vt[q]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Vt[_t]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,At[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ne||T.minFilter!==gc&&T.minFilter!==Oi||T.type===nn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Zt(N,T){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",H),k(T));let _t=T.source,ut=x.get(_t);ut===void 0&&(ut={},x.set(_t,ut));let It=st(T);if(It!==N.__cacheKey){ut[It]===void 0&&(ut[It]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,q=!0),ut[It].usedTimes++;let Ct=ut[N.__cacheKey];Ct!==void 0&&(ut[N.__cacheKey].usedTimes--,Ct.usedTimes===0&&Z(T)),N.__cacheKey=It,N.__webglTexture=ut[It].texture}return q}function rt(N,T,q){return Math.floor(Math.floor(N/q)/T)}function ct(N,T,q,_t){let It=N.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,q,_t,T.data);else{It.sort((jt,G)=>jt.start-G.start);let Ct=0;for(let jt=1;jt<It.length;jt++){let G=It[Ct],pt=It[jt],wt=G.start+G.count,Dt=rt(pt.start,T.width,4),Ht=rt(G.start,T.width,4);pt.start<=wt+1&&Dt===Ht&&rt(pt.start+pt.count-1,T.width,4)===Dt?G.count=Math.max(G.count,pt.start+pt.count-G.start):(++Ct,It[Ct]=pt)}It.length=Ct+1;let ht=e.getParameter(n.UNPACK_ROW_LENGTH),ft=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let jt=0,G=It.length;jt<G;jt++){let pt=It[jt],wt=Math.floor(pt.start/4),Dt=Math.ceil(pt.count/4),Ht=wt%T.width,Yt=Math.floor(wt/T.width),ae=Dt,Et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,Yt),e.texSubImage2D(n.TEXTURE_2D,0,Ht,Yt,ae,Et,q,_t,T.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ht),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function yt(N,T,q){let _t=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=n.TEXTURE_3D);let ut=Zt(N,T),It=T.source;e.bindTexture(_t,N.__webglTexture,n.TEXTURE0+q);let Ct=i.get(It);if(It.version!==Ct.__version||ut===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Et=Te.getPrimaries(Te.workingColorSpace),_e=T.colorSpace===ei?null:Te.getPrimaries(T.colorSpace),se=T.colorSpace===ei||Et===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ft=L(T.image,!1,r.maxTextureSize);ft=mt(T,ft);let Nt=a.convert(T.format,T.colorSpace),jt=a.convert(T.type),G=w(T.internalFormat,Nt,jt,T.normalized,T.colorSpace,T.isVideoTexture);Ot(_t,T);let pt,wt=T.mipmaps,Dt=T.isVideoTexture!==!0,Ht=Ct.__version===void 0||ut===!0,Yt=It.dataReady,ae=R(T,ft);if(T.isDepthTexture)G=S(T.format===Gn,T.type),Ht&&(Dt?e.texStorage2D(n.TEXTURE_2D,1,G,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,G,ft.width,ft.height,0,Nt,jt,null));else if(T.isDataTexture)if(wt.length>0){Dt&&Ht&&e.texStorage2D(n.TEXTURE_2D,ae,G,wt[0].width,wt[0].height);for(let Et=0,_e=wt.length;Et<_e;Et++)pt=wt[Et],Dt?Yt&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,pt.width,pt.height,Nt,jt,pt.data):e.texImage2D(n.TEXTURE_2D,Et,G,pt.width,pt.height,0,Nt,jt,pt.data);T.generateMipmaps=!1}else Dt?(Ht&&e.texStorage2D(n.TEXTURE_2D,ae,G,ft.width,ft.height),Yt&&ct(T,ft,Nt,jt)):e.texImage2D(n.TEXTURE_2D,0,G,ft.width,ft.height,0,Nt,jt,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Dt&&Ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,G,wt[0].width,wt[0].height,ft.depth);for(let Et=0,_e=wt.length;Et<_e;Et++)if(pt=wt[Et],T.format!==In)if(Nt!==null)if(Dt){if(Yt)if(T.layerUpdates.size>0){let se=Nc(pt.width,pt.height,T.format,T.type);for(let qt of T.layerUpdates){let ye=pt.data.subarray(qt*se/pt.data.BYTES_PER_ELEMENT,(qt+1)*se/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,qt,pt.width,pt.height,1,Nt,ye)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,pt.width,pt.height,ft.depth,Nt,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Et,G,pt.width,pt.height,ft.depth,0,pt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Yt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,pt.width,pt.height,ft.depth,Nt,jt,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Et,G,pt.width,pt.height,ft.depth,0,Nt,jt,pt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Dt&&Ht&&e.texStorage2D(n.TEXTURE_2D,ae,G,wt[0].width,wt[0].height);for(let Et=0,_e=wt.length;Et<_e;Et++)pt=wt[Et],T.format!==In?Nt!==null?Dt?Yt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Et,0,0,pt.width,pt.height,Nt,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,Et,G,pt.width,pt.height,0,pt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Yt&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,pt.width,pt.height,Nt,jt,pt.data):e.texImage2D(n.TEXTURE_2D,Et,G,pt.width,pt.height,0,Nt,jt,pt.data)}else if(T.isDataArrayTexture)if(Dt){if(Ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ae,G,ft.width,ft.height,ft.depth),Yt)if(T.layerUpdates.size>0){let Et=Nc(ft.width,ft.height,T.format,T.type);for(let _e of T.layerUpdates){let se=ft.data.subarray(_e*Et/ft.data.BYTES_PER_ELEMENT,(_e+1)*Et/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,ft.width,ft.height,1,Nt,jt,se)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Nt,jt,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,G,ft.width,ft.height,ft.depth,0,Nt,jt,ft.data);else if(T.isData3DTexture)Dt?(Ht&&e.texStorage3D(n.TEXTURE_3D,ae,G,ft.width,ft.height,ft.depth),Yt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Nt,jt,ft.data)):e.texImage3D(n.TEXTURE_3D,0,G,ft.width,ft.height,ft.depth,0,Nt,jt,ft.data);else if(T.isFramebufferTexture){if(Ht)if(Dt)e.texStorage2D(n.TEXTURE_2D,ae,G,ft.width,ft.height);else{let Et=ft.width,_e=ft.height;for(let se=0;se<ae;se++)e.texImage2D(n.TEXTURE_2D,se,G,Et,_e,0,Nt,jt,null),Et>>=1,_e>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Et=n.canvas;if(Et.getAttribute("content")!=="drawable"&&Et.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==Et){Et.appendChild(ft),_.add(T),Et.onpaint=ye=>{let Oe=ye.changedElements;for(let an of _)Oe.includes(an.image)&&(an.needsUpdate=!0)},Et.requestPaint();return}let _e;try{_e=Et.getElementImageDefaultSize(ft)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;Et.requestPaint();return}let se=Math.ceil(_e.width),qt=Math.ceil(_e.height);if(se===0||qt===0)return;(Ht||N.__width!==se||N.__height!==qt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,se,qt,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=se,N.__height=qt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ft,{width:se,height:qt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(wt.length>0){if(Dt&&Ht){let Et=Ft(wt[0]);e.texStorage2D(n.TEXTURE_2D,ae,G,Et.width,Et.height)}for(let Et=0,_e=wt.length;Et<_e;Et++)pt=wt[Et],Dt?Yt&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,Nt,jt,pt):e.texImage2D(n.TEXTURE_2D,Et,G,Nt,jt,pt);T.generateMipmaps=!1}else if(Dt){if(Ht){let Et=Ft(ft);e.texStorage2D(n.TEXTURE_2D,ae,G,Et.width,Et.height)}Yt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,jt,ft)}else e.texImage2D(n.TEXTURE_2D,0,G,Nt,jt,ft);O(T)&&T.mipmapsAutoUpdate===!0&&I(_t),Ct.__version=It.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ut(N,T,q){if(T.image.length!==6)return;let _t=Zt(N,T),ut=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+q);let It=i.get(ut);if(ut.version!==It.__version||_t===!0){e.activeTexture(n.TEXTURE0+q);let Ct=Te.getPrimaries(Te.workingColorSpace),ht=T.colorSpace===ei?null:Te.getPrimaries(T.colorSpace),ft=T.colorSpace===ei||Ct===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,jt=T.image[0]&&T.image[0].isDataTexture,G=[];for(let qt=0;qt<6;qt++)!Nt&&!jt?G[qt]=L(T.image[qt],!0,r.maxCubemapSize):G[qt]=jt?T.image[qt].image:T.image[qt],G[qt]=mt(T,G[qt]);let pt=G[0],wt=a.convert(T.format,T.colorSpace),Dt=a.convert(T.type),Ht=w(T.internalFormat,wt,Dt,T.normalized,T.colorSpace),Yt=T.isVideoTexture!==!0,ae=It.__version===void 0||_t===!0,Et=ut.dataReady,_e=R(T,pt);Ot(n.TEXTURE_CUBE_MAP,T);let se;if(T.isDepthTexture){if(Ht=S(T.format===Gn,T.type),ae)if(Yt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ht,pt.width,pt.height);else for(let qt=0;qt<6;qt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ht,pt.width,pt.height,0,wt,Dt,null)}else if(Nt){Yt&&ae&&e.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Ht,pt.width,pt.height);for(let qt=0;qt<6;qt++){se=G[qt].mipmaps;for(let ye=0;ye<se.length;ye++){let Oe=se[ye];T.format!==In?wt!==null?Yt?Et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,ye,0,0,Oe.width,Oe.height,wt,Oe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,ye,Ht,Oe.width,Oe.height,0,Oe.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,ye,0,0,Oe.width,Oe.height,wt,Dt,Oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,ye,Ht,Oe.width,Oe.height,0,wt,Dt,Oe.data)}}}else{if(se=T.mipmaps,Yt&&ae){se.length>0&&_e++;let qt=Ft(G[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,_e,Ht,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(jt){Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,G[qt].width,G[qt].height,wt,Dt,G[qt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ht,G[qt].width,G[qt].height,0,wt,Dt,G[qt].data);for(let ye=0;ye<se.length;ye++){let an=se[ye].image[qt].image;Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,ye+1,0,0,an.width,an.height,wt,Dt,an.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,ye+1,Ht,an.width,an.height,0,wt,Dt,an.data)}}else{Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,wt,Dt,G[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Ht,wt,Dt,G[qt]);for(let ye=0;ye<se.length;ye++){let Oe=se[ye];Yt?Et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,ye+1,0,0,wt,Dt,Oe.image[qt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+qt,ye+1,Ht,wt,Dt,Oe.image[qt])}}}O(T)&&T.mipmapsAutoUpdate===!0&&I(n.TEXTURE_CUBE_MAP),It.__version=ut.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function bt(N,T,q,_t,ut,It){let Ct=a.convert(q.format,q.colorSpace),ht=a.convert(q.type),ft=w(q.internalFormat,Ct,ht,q.normalized,q.colorSpace),Nt=i.get(T),jt=i.get(q);if(jt.__renderTarget=T,!Nt.__hasExternalTextures){let G=Math.max(1,T.width>>It),pt=Math.max(1,T.height>>It);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,It,ft,G,pt,T.depth,0,Ct,ht,null):e.texImage2D(ut,It,ft,G,pt,0,Ct,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),K(T)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ut,jt.__webglTexture,0,j(T)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,ut,jt.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(N,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){let _t=T.depthTexture,ut=_t&&_t.isDepthTexture?_t.type:null,It=S(T.stencilBuffer,ut),Ct=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;K(T)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(T),It,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(T),It,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,It,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,N)}else{let _t=T.textures;for(let ut=0;ut<_t.length;ut++){let It=_t[ut],Ct=a.convert(It.format,It.colorSpace),ht=a.convert(It.type),ft=w(It.internalFormat,Ct,ht,It.normalized,It.colorSpace);K(T)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(T),ft,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(T),ft,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ft,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(N,T,q){let _t=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(T.depthTexture);ut.__renderTarget=T;let It=_t?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||It.width!==T.width||It.height!==T.height)&&(It.width=T.width,It.height=T.height,T.depthTexture.needsUpdate=!0),_t?Lt(T.depthTexture,0):Rt(T.depthTexture,0);let Ct=ut.__webglTexture,ht=j(T),ft=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,Nt=T.depthTexture.format===Gn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===On)K(T)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,ft,Ct,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,ft,Ct,0);else if(T.depthTexture.format===Gn)K(T)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,ft,Ct,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,ft,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(N){let T=i.get(N),q=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let _t=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",ut)};_t.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=_t}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let _t=0;_t<6;_t++)Wt(T.__webglFramebuffer[_t],N,_t);else N.texture.mipmaps.length>0?Wt(T.__webglFramebuffer[0],N,0):Wt(T.__webglFramebuffer,N,0);else if(q){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=n.createRenderbuffer(),ee(T.__webglDepthbuffer[_t],N,!1);else{let ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,It)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ee(T.__webglDepthbuffer,N,!1);else{let ut=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(N,T,q){let _t=i.get(N);T!==void 0&&bt(_t.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&fe(N)}function ve(N){let T=N.texture,q=i.get(N),_t=i.get(T);N.addEventListener("dispose",X),k(N);let ut=N.textures,It=N.isWebGLCubeRenderTarget===!0,Ct=ut.length>1;if(Ct||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=T.version,l.memory.textures++),It){q.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0){q.__webglFramebuffer[ht]=[];for(let ft=0;ft<T.mipmaps.length;ft++)q.__webglFramebuffer[ht][ft]=n.createFramebuffer()}else q.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)q.__webglFramebuffer[ht]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let ht=0,ft=ut.length;ht<ft;ht++){let Nt=i.get(ut[ht]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),l.memory.textures++)}if(N.samples>0&&K(N)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ht=0;ht<ut.length;ht++){let ft=ut[ht];q.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ht]);let Nt=a.convert(ft.format,ft.colorSpace),jt=a.convert(ft.type),G=w(ft.internalFormat,Nt,jt,ft.normalized,ft.colorSpace,N.isXRRenderTarget===!0),pt=j(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,G,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,q.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),Ot(n.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)bt(q.__webglFramebuffer[ht][ft],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ft);else bt(q.__webglFramebuffer[ht],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);O(T)?I(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let ht=0,ft=ut.length;ht<ft;ht++){let Nt=ut[ht],jt=i.get(Nt),G=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(G=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(G,jt.__webglTexture),Ot(G,Nt),bt(q.__webglFramebuffer,N,Nt,n.COLOR_ATTACHMENT0+ht,G,0),O(Nt)&&I(G)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ht=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,_t.__webglTexture),Ot(ht,T),T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)bt(q.__webglFramebuffer[ft],N,T,n.COLOR_ATTACHMENT0,ht,ft);else bt(q.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,ht,0);O(T)?I(ht):T.mipmaps.length>0&&n.texParameteri(ht,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&fe(N)}function A(N){let T=N.textures;for(let q=0,_t=T.length;q<_t;q++){let ut=T[q];if(O(ut)&&ut.mipmapsAutoUpdate===!0){let It=D(N),Ct=i.get(ut).__webglTexture;e.bindTexture(It,Ct),I(It),e.unbindTexture()}}}let nt=[];function dt(N){if(N.samples>0){if(K(N)===!1){let T=N.textures,q=N.width,_t=N.height,ut=n.COLOR_BUFFER_BIT,It=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(N),ht=T.length>1;if(ht)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Nt]);let jt=i.get(T[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,q,_t,0,0,q,_t,ut,n.NEAREST),h===!0&&(nt.length=0,nt.push(n.COLOR_ATTACHMENT0+Nt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&nt.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[Nt]);let jt=i.get(T[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&h){let T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function j(N){return Math.min(r.maxSamples,N.samples)}function K(N){let T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(N){let T=l.render.frame;p.get(N)!==T&&(p.set(N,T),N.update())}function mt(N,T){let q=N.colorSpace,_t=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==Js&&q!==ei&&(Te.getTransfer(q)===we?(_t!==In||ut!==en)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):he("WebGLTextures: Unsupported texture color space:",q)),T}function Ft(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=Kt,this.resetTextureUnits=lt,this.getTextureUnits=Tt,this.setTextureUnits=Pt,this.setTexture2D=Rt,this.setTexture2DArray=zt,this.setTexture3D=$t,this.setTextureCube=Lt,this.rebindTextures=ge,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=K,this.dispose=J}function W_(n,t){function e(i,r=ei){let a,l=Te.getTransfer(r);if(i===en)return n.UNSIGNED_BYTE;if(i===pa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ma)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===vc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===_c)return n.BYTE;if(i===xc)return n.SHORT;if(i===ws)return n.UNSIGNED_SHORT;if(i===da)return n.INT;if(i===Cn)return n.UNSIGNED_INT;if(i===nn)return n.FLOAT;if(i===sn)return n.HALF_FLOAT;if(i===Sc)return n.ALPHA;if(i===Mc)return n.RGB;if(i===In)return n.RGBA;if(i===On)return n.DEPTH_COMPONENT;if(i===Gn)return n.DEPTH_STENCIL;if(i===ga)return n.RED;if(i===_a)return n.RED_INTEGER;if(i===yi)return n.RG;if(i===xa)return n.RG_INTEGER;if(i===ya)return n.RGBA_INTEGER;if(i===Pr||i===Cr||i===Ir||i===Rr)if(l===we)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Pr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ir)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Pr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ir)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===va||i===Sa||i===Ma||i===ba)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===va)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sa)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ma)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ba)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ta||i===Aa||i===wa||i===Ea||i===Pa||i===Lr||i===Ca)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ta||i===Aa)return l===we?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===wa)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ea)return a.COMPRESSED_R11_EAC;if(i===Pa)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Lr)return a.COMPRESSED_RG11_EAC;if(i===Ca)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ia||i===Ra||i===La||i===Da||i===Na||i===Oa||i===Fa||i===Ua||i===Ba||i===za||i===ka||i===Ga||i===Va||i===Ha)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Ia)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ra)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===La)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Da)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Na)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oa)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fa)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ua)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ba)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===za)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ka)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ga)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Va)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ha)return l===we?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===Wa||i===Ya)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Xa)return l===we?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wa)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ya)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qa||i===Za||i===Dr||i===Ja)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===qa)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Za)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Dr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ja)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new sr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gn({vertexShader:Y_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends wn{constructor(t,e){super();let i=this,r=null,a=1,l=null,u="local-floor",h=1,f=null,p=null,_=null,g=null,x=null,v=null,P=typeof XRWebGLBinding<"u",M=new Xc,y={},L=e.getContextAttributes(),O=null,I=null,D=[],w=[],S=new xt,R=null,k=null,F=new qe;F.viewport=new Ce;let H=new qe;H.viewport=new Ce;let X=[F,H],B=new ca,Y=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Rt=D[st];return Rt===void 0&&(Rt=new ds,D[st]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(st){let Rt=D[st];return Rt===void 0&&(Rt=new ds,D[st]=Rt),Rt.getGripSpace()},this.getHand=function(st){let Rt=D[st];return Rt===void 0&&(Rt=new ds,D[st]=Rt),Rt.getHandSpace()};function et(st){let Rt=w.indexOf(st.inputSource);if(Rt===-1)return;let zt=D[Rt];zt!==void 0&&(zt.update(st.inputSource,st.frame,f||l),zt.dispatchEvent({type:st.type,data:st.inputSource}))}function Z(){r.removeEventListener("select",et),r.removeEventListener("selectstart",et),r.removeEventListener("selectend",et),r.removeEventListener("squeeze",et),r.removeEventListener("squeezestart",et),r.removeEventListener("squeezeend",et),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",at);for(let st=0;st<D.length;st++){let Rt=w[st];Rt!==null&&(w[st]=null,D[st].disconnect(Rt))}Y=null,J=null,M.reset();for(let st in y)delete y[st];if(t.setRenderTarget(O),x=null,g=null,_=null,r=null,I=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(S.width,S.height,!1),k!==null){let st=k.camera;st.fov=k.fov,st.zoom=k.zoom,st.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){a=st,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){u=st,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(st){f=st},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return _===null&&P&&(_=new XRWebGLBinding(r,e)),_},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(st){if(r=st,r!==null){if(O=t.getRenderTarget(),r.addEventListener("select",et),r.addEventListener("selectstart",et),r.addEventListener("selectend",et),r.addEventListener("squeeze",et),r.addEventListener("squeezestart",et),r.addEventListener("squeezeend",et),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",at),L.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(S),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,$t=null,Lt=null;L.depth&&(Lt=L.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=L.stencil?Gn:On,$t=L.stencil?Fi:Cn);let Xt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:a};_=this.getBinding(),g=_.createProjectionLayer(Xt),r.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),I=new Ze(g.textureWidth,g.textureHeight,{format:In,type:en,depthTexture:new jn(g.textureWidth,g.textureHeight,$t,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:L.stencil,colorSpace:t.outputColorSpace,samples:L.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let zt={antialias:L.antialias,alpha:!0,depth:L.depth,stencil:L.stencil,framebufferScaleFactor:a};x=new XRWebGLLayer(r,e,zt),r.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new Ze(x.framebufferWidth,x.framebufferHeight,{format:In,type:en,colorSpace:t.outputColorSpace,stencilBuffer:L.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),f=null,l=await r.requestReferenceSpace(u),Kt.setContext(r),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function at(st){for(let Rt=0;Rt<st.removed.length;Rt++){let zt=st.removed[Rt],$t=w.indexOf(zt);$t>=0&&(w[$t]=null,D[$t].disconnect(zt))}for(let Rt=0;Rt<st.added.length;Rt++){let zt=st.added[Rt],$t=w.indexOf(zt);if($t===-1){for(let Xt=0;Xt<D.length;Xt++)if(Xt>=w.length){w.push(zt),$t=Xt;break}else if(w[Xt]===null){w[Xt]=zt,$t=Xt;break}if($t===-1)break}let Lt=D[$t];Lt&&Lt.connect(zt)}}function Q(st,Rt){Rt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Rt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(r===null)return;let Rt=st.near,zt=st.far;M.texture!==null&&(M.depthNear>0&&(Rt=M.depthNear),M.depthFar>0&&(zt=M.depthFar)),B.near=H.near=F.near=Rt,B.far=H.far=F.far=zt,(Y!==B.near||J!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),Y=B.near,J=B.far),B.layers.mask=st.layers.mask|6,F.layers.mask=B.layers.mask&-5,H.layers.mask=B.layers.mask&-3;let $t=st.parent,Lt=B.cameras;Q(B,$t);for(let Xt=0;Xt<Lt.length;Xt++)Q(Lt[Xt],$t);B.projectionMatrix.copy(F.projectionMatrix),B.projectionMatrixInverse.copy(F.projectionMatrixInverse),k===null&&st.isPerspectiveCamera&&(k={camera:st,fov:st.fov,zoom:st.zoom}),lt(st,B,$t)};function lt(st,Rt,zt){zt===null?st.matrix.copy(Rt.matrixWorld):(st.matrix.copy(zt.matrixWorld),st.matrix.invert(),st.matrix.multiply(Rt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Rt.projectionMatrix),st.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=us*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(g===null&&x===null))return h},this.setFoveation=function(st){h=st,g!==null&&(g.fixedFoveation=st),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=st)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(B)},this.getCameraTexture=function(st){return y[st]};let Tt=null;function Pt(st,Rt){if(p=Rt.getViewerPose(f||l),v=Rt,p!==null){let zt=p.views;x!==null&&(t.setRenderTargetFramebuffer(I,x.framebuffer),t.setRenderTarget(I));let $t=!1;zt.length!==B.cameras.length&&(B.cameras.length=0,$t=!0);for(let At=0;At<zt.length;At++){let Ot=zt[At],Zt=null;if(x!==null)Zt=x.getViewport(Ot);else{let ct=_.getViewSubImage(g,Ot);Zt=ct.viewport,At===0&&(t.setRenderTargetTextures(I,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(I))}let rt=X[At];rt===void 0&&(rt=new qe,rt.layers.enable(At),rt.viewport=new Ce,X[At]=rt),rt.matrix.fromArray(Ot.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Ot.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),At===0&&(B.matrix.copy(rt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),$t===!0&&B.cameras.push(rt)}let Lt=r.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&P){_=i.getBinding();let At=_.getDepthInformation(zt[0]);At&&At.isValid&&At.texture&&M.init(At,r.renderState)}if(Lt&&Lt.includes("camera-access")&&P){t.state.unbindTexture(),_=i.getBinding();for(let At=0;At<zt.length;At++){let Ot=zt[At].camera;if(Ot){let Zt=y[Ot];Zt||(Zt=new sr,y[Ot]=Zt);let rt=_.getCameraImage(Ot);Zt.sourceTexture=rt}}}}for(let zt=0;zt<D.length;zt++){let $t=w[zt],Lt=D[zt];$t!==null&&Lt!==void 0&&Lt.update($t,Rt,f||l)}Tt&&Tt(st,Rt),Rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Rt}),v=null}let Kt=new Zu;Kt.setAnimationLoop(Pt),this.setAnimationLoop=function(st){Tt=st},this.dispose=function(){}}},Z_=new Ee,rf=new pe;rf.set(-1,0,0,0,1,0,0,0,1);function J_(n,t){function e(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function i(M,y){y.color.getRGB(M.fogColor.value,Rc(n)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function r(M,y,L,O,I){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?a(M,y):y.isMeshLambertMaterial?(a(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(a(M,y),_(M,y)):y.isMeshPhongMaterial?(a(M,y),p(M,y),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(a(M,y),g(M,y),y.isMeshPhysicalMaterial&&x(M,y,I)):y.isMeshMatcapMaterial?(a(M,y),v(M,y)):y.isMeshDepthMaterial?a(M,y):y.isMeshDistanceMaterial?(a(M,y),P(M,y)):y.isMeshNormalMaterial?a(M,y):y.isLineBasicMaterial?(l(M,y),y.isLineDashedMaterial&&u(M,y)):y.isPointsMaterial?h(M,y,L,O):y.isSpriteMaterial?f(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function a(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,e(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,e(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,e(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===Be&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,e(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===Be&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,e(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,e(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);let L=t.get(y),O=L.envMap,I=L.envMapRotation;O&&(M.envMap.value=O,M.envMapRotation.value.setFromMatrix4(Z_.makeRotationFromEuler(I)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(rf),M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,M.aoMapTransform))}function l(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,e(y.map,M.mapTransform))}function u(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function h(M,y,L,O){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*L,M.scale.value=O*.5,y.map&&(M.map.value=y.map,e(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,e(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function f(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,e(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,e(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function p(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function _(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function g(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function x(M,y,L){M.ior.value=y.ior,y.diffuseRoughness>0&&(M.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Be&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.retroreflectivity>0&&(M.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,M.specularIntensityMapTransform))}function v(M,y){y.matcap&&(M.matcap.value=y.matcap)}function P(M,y){let L=t.get(y).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function K_(n,t,e,i){let r={},a={};function l(L,O){let I=O.program;i.uniformBlockBinding(L,I,r[L.id])}function u(L,O){let I=r[L.id];I===void 0&&(v(L),I=h(L),r[L.id]=I,L.addEventListener("dispose",M));let D=O.program;i.updateUBOMapping(L,D);let w=t.render.frame;a[L.id]!==w&&(f(L),a[L.id]=w)}function h(L){let O=n.createBuffer(),I=L.__size,D=L.usage;return n.bindBuffer(n.UNIFORM_BUFFER,O),n.bufferData(n.UNIFORM_BUFFER,I,D),n.bindBuffer(n.UNIFORM_BUFFER,null),O}function f(L){let O=r[L.id],I=L.uniforms,D=L.__cache;n.bindBuffer(n.UNIFORM_BUFFER,O);for(let w=0,S=I.length;w<S;w++){let R=I[w];if(Array.isArray(R))for(let k=0,F=R.length;k<F;k++)p(R[k],w,k,D);else p(R,w,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(L,O,I,D){if(g(L,O,I,D)===!0){let w=L.__offset,S=L.value;if(Array.isArray(S)){let R=0;for(let k=0;k<S.length;k++){let F=S[k],H=P(F,!0);_(F,L.__data,R),R+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else _(S,L.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,L.__data)}}function _(L,O,I){typeof L=="number"||typeof L=="boolean"?O[I]=L:L.isMatrix3?(O[I]=L.elements[0],O[I+1]=L.elements[1],O[I+2]=L.elements[2],O[I+3]=0,O[I+4]=L.elements[3],O[I+5]=L.elements[4],O[I+6]=L.elements[5],O[I+7]=0,O[I+8]=L.elements[6],O[I+9]=L.elements[7],O[I+10]=L.elements[8],O[I+11]=0):ArrayBuffer.isView(L)?O.set(L.subarray(0,O.length-I),I):L.toArray(O,I)}function g(L,O,I,D){let w=L.value,S=O+"_"+I;if(Array.isArray(w)){D[S]===void 0&&(D[S]=[]);let R=D[S],k=!1;for(let F=0;F<w.length;F++)x(w[F],R,F)===!0&&(k=!0);return k}return x(w,D,S)}function x(L,O,I){if(O[I]===void 0)return typeof L=="number"||typeof L=="boolean"?O[I]=L:ArrayBuffer.isView(L)?O[I]=L.slice():O[I]=L.clone(),!0;{let D=O[I];if(typeof L=="number"||typeof L=="boolean"){if(D!==L)return O[I]=L,!0}else{if(ArrayBuffer.isView(L))return!0;if(D.equals(L)===!1)return D.copy(L),!0}}return!1}function v(L){let O=L.uniforms,I=0,D=16;for(let S=0,R=O.length;S<R;S++){let k=Array.isArray(O[S])?O[S]:[O[S]];for(let F=0,H=k.length;F<H;F++){let X=k[F],B=Array.isArray(X.value)?X.value:[X.value],Y=Array.isArray(O[S])||Array.isArray(X.value),J=I;for(let Z=0,at=B.length;Z<at;Z++){let Q=B[Z],lt=P(Q,Y),Tt=I%D,Pt=Tt%lt.boundary,Kt=Tt+Pt;I+=Pt,Kt!==0&&D-Kt<lt.storage&&(I+=D-Kt),Z===0&&(J=I),I+=lt.storage}let et=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new et((I-J)/Float32Array.BYTES_PER_ELEMENT),X.__offset=J}}let w=I%D;return w>0&&(I+=D-w),L.__size=I,L.__cache={},this}function P(L,O){let I={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(I.boundary=4,I.storage=4):L.isVector2?(I.boundary=8,I.storage=8):L.isVector3||L.isColor?(I.boundary=16,I.storage=12):L.isVector4?(I.boundary=16,I.storage=16):L.isMatrix3?(I.boundary=16,I.storage=48):L.isMatrix4?(I.boundary=16,I.storage=64):L.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(L)?(I.boundary=16,I.storage=L.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",L),O===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function M(L){let O=L.target;O.removeEventListener("dispose",M),n.deleteBuffer(r[O.id]),delete r[O.id],delete a[O.id]}function y(){for(let L in r)n.deleteBuffer(r[L]);r={},a={}}return{bind:l,update:u,dispose:y}}var $_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function j_(){return Vn===null&&(Vn=new er($_,16,16,yi,sn),Vn.name="DFG_LUT",Vn.minFilter=Ke,Vn.magFilter=Ke,Vn.wrapS=Nn,Vn.wrapT=Nn,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}var el=class{constructor(t={}){let{canvas:e=du(),context:i=null,depth:r=!0,stencil:a=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:x=en}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=l;let P=x,M=new Set([ya,xa,_a]),y=new Set([en,Cn,ws,Fi,pa,ma]),L=new Uint32Array(4),O=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,w=null,S=[],R=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,H=!1,X=null,B=null,Y=null,J=null;this._outputColorSpace=He;let et=0,Z=0,at=null,Q=-1,lt=null,Tt=new Ce,Pt=new Ce,Kt=null,st=new oe(0),Rt=0,zt=e.width,$t=e.height,Lt=1,Xt=null,Vt=null,At=new Ce(0,0,zt,$t),Ot=new Ce(0,0,zt,$t),Zt=!1,rt=new ci,ct=new Xo,yt=!1,Ut=!1,bt=new Ee,ee=new V,Wt=new Ce,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function ve(){return at===null?Lt:1}let A=i;function nt(C,W){return e.getContext(C,W)}let dt,j,K,Bt,mt,Ft,N,T,q,_t,ut,It,Ct,ht,ft,Nt,jt,G,pt,wt,Dt,Ht,Yt;try{let C={alpha:!0,depth:r,stencil:a,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",qt,!1),A===null){let W="webgl2";if(A=nt(W,C),A===null)throw nt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ae()}catch(C){throw e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),he("WebGLRenderer: "+C.message),C}function ae(){dt=new c0(A),dt.init(),Dt=new W_(A,dt),j=new jg(A,dt,t,Dt),K=new H_(A,dt),j.reversedDepthBuffer&&g&&K.buffers.depth.setReversed(!0),B=A.createFramebuffer(),Y=A.createFramebuffer(),J=A.createFramebuffer(),Bt=new f0(A),mt=new C_,Ft=new X_(A,dt,K,mt,j,Dt,Bt),N=new l0(F),T=new up(A),Ht=new Kg(A,T),q=new h0(A,T,Bt,Ht),_t=new p0(A,q,T,Ht,Bt),G=new d0(A,j,Ft),ft=new Qg(mt),ut=new P_(F,N,dt,j,Ht,ft),It=new J_(F,mt),Ct=new R_,ht=new U_(dt),jt=new Jg(F,N,K,_t,v,h),Nt=new V_(F,_t,j),Yt=new K_(A,Bt,j,K),pt=new $g(A,dt,Bt),wt=new u0(A,dt,Bt),Bt.programs=ut.programs,F.capabilities=j,F.extensions=dt,F.properties=mt,F.renderLists=Ct,F.shadowMap=Nt,F.state=K,F.info=Bt}P!==en&&(k=new g0(P,e.width,e.height,u,r,a));let Et=new Wc(F,A);this.xr=Et,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let C=dt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=dt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Lt},this.setPixelRatio=function(C){C===void 0||C===Lt||(Lt=C,this.setSize(zt,$t,!1))},this.getSize=function(C){return C.set(zt,$t)},this.setSize=function(C,W,ot=!0){if(Et.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=C,$t=W,e.width=Math.floor(C*Lt),e.height=Math.floor(W*Lt),ot===!0&&(e.style.width=C+"px",e.style.height=W+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(zt*Lt,$t*Lt).floor()},this.setDrawingBufferSize=function(C,W,ot){zt=C,$t=W,Lt=ot,e.width=Math.floor(C*ot),e.height=Math.floor(W*ot),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(P===en){he("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Tt)},this.getViewport=function(C){return C.copy(At)},this.setViewport=function(C,W,ot,tt){C.isVector4?At.set(C.x,C.y,C.z,C.w):At.set(C,W,ot,tt),K.viewport(Tt.copy(At).multiplyScalar(ve()).round())},this.getScissor=function(C){return C.copy(Ot)},this.setScissor=function(C,W,ot,tt){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,W,ot,tt),K.scissor(Pt.copy(Ot).multiplyScalar(ve()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(C){K.setScissorTest(Zt=C)},this.setOpaqueSort=function(C){Xt=C},this.setTransparentSort=function(C){Vt=C},this.getClearColor=function(C){return C.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,ot=!0){let tt=0;if(C){let $=!1;if(at!==null){let kt=at.texture.format;$=M.has(kt)}if($){let kt=at.texture.type,te=y.has(kt),Gt=jt.getClearColor(),vt=jt.getClearAlpha(),re=Gt.r,le=Gt.g,be=Gt.b;te?(L[0]=re,L[1]=le,L[2]=be,L[3]=vt,A.clearBufferuiv(A.COLOR,0,L)):(O[0]=re,O[1]=le,O[2]=be,O[3]=vt,A.clearBufferiv(A.COLOR,0,O))}else tt|=A.COLOR_BUFFER_BIT}W&&(tt|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(tt|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&A.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),X=C},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),k!==null&&k.dispose(),jt.dispose(),Ct.dispose(),ht.dispose(),Ft.dispose(),mt.dispose(),N.dispose(),_t.dispose(),q.dispose(),Ht.dispose(),Yt.dispose(),ut.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Jr),Et.removeEventListener("sessionend",Kr),Xn.stop()};function _e(C){C.preventDefault(),Ec("WebGLRenderer: Context Lost."),H=!0}function se(){Ec("WebGLRenderer: Context Restored."),H=!1;let C=Bt.autoReset,W=Nt.enabled,ot=Nt.autoUpdate,tt=Nt.needsUpdate,$=Nt.type;ae(),Bt.autoReset=C,Nt.enabled=W,Nt.autoUpdate=ot,Nt.needsUpdate=tt,Nt.type=$}function qt(C){he("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ye(C){let W=C.target;W.removeEventListener("dispose",ye),Oe(W)}function Oe(C){an(C),mt.remove(C)}function an(C){let W=mt.get(C).programs;W!==void 0&&(W.forEach(function(ot){ut.releaseProgram(ot)}),(C.isShaderMaterial||C.isNodeMaterial)&&ut.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,ot,tt,$,kt){W===null&&(W=fe);let te=$.isMesh&&$.matrixWorld.determinantAffine()<0,Gt=xl(C,W,ot,tt,$);K.setMaterial(tt,te);let vt=ot.index,re=1;if(tt.wireframe===!0){if(vt=q.getWireframeAttribute(ot),vt===void 0)return;re=2}let le=ot.drawRange,be=ot.attributes.position,ie=le.start*re,Se=(le.start+le.count)*re;kt!==null&&(ie=Math.max(ie,kt.start*re),Se=Math.min(Se,(kt.start+kt.count)*re)),vt!==null?(ie=Math.max(ie,0),Se=Math.min(Se,vt.count)):be!=null&&(ie=Math.max(ie,0),Se=Math.min(Se,be.count));let s=Se-ie;if(s<0||s===1/0)return;Ht.setup($,tt,Gt,ot,vt);let o,c=pt;if(vt!==null&&(o=T.get(vt),c=wt,c.setIndex(o)),$.isMesh)tt.wireframe===!0?(K.setLineWidth(tt.wireframeLinewidth*ve()),c.setMode(A.LINES)):c.setMode(A.TRIANGLES);else if($.isLine){let d=tt.linewidth;d===void 0&&(d=1),K.setLineWidth(d*ve()),$.isLineSegments?c.setMode(A.LINES):$.isLineLoop?c.setMode(A.LINE_LOOP):c.setMode(A.LINE_STRIP)}else $.isPoints?c.setMode(A.POINTS):$.isSprite&&c.setMode(A.TRIANGLES);if($.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))c.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let d=$._multiDrawStarts,m=$._multiDrawCounts,b=$._multiDrawCount,E=vt?T.get(vt).bytesPerElement:1,z=mt.get(tt).currentProgram.getUniforms();for(let U=0;U<b;U++)z.setValue(A,"_gl_DrawID",U),c.render(d[U]/E,m[U])}else if($.isInstancedMesh)c.renderInstances(ie,s,$.count);else if(ot.isInstancedBufferGeometry){let d=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,m=Math.min(ot.instanceCount,d);c.renderInstances(ie,s,m)}else c.render(ie,s)};function Zr(C,W,ot,tt){X!==null&&C.isNodeMaterial&&X.setObject(tt,C),yt===!0&&ft.setState(C,ot,!1),C.transparent===!0&&C.side===Xe&&C.forceSinglePass===!1?(C.side=Be,C.needsUpdate=!0,vi(C,W,tt),C.side=zn,C.needsUpdate=!0,vi(C,W,tt),C.side=Xe):vi(C,W,tt)}this.compile=function(C,W,ot=null){ot===null&&(ot=C),X!==null&&X.renderStart(C,W,ot),w=ht.get(ot),w.init(W),R.push(w),ot.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),C!==ot&&C.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),X!==null&&X.updateLights(w.state.lightsArray),Ut=this.localClippingEnabled,yt=ft.init(this.clippingPlanes,Ut),yt===!0&&ft.setGlobalState(this.clippingPlanes,W),X!==null&&Nt.render(w.state.shadowsArray,ot,W);let tt=new Set;return C.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let kt=$.material;if(kt)if(Array.isArray(kt))for(let te=0;te<kt.length;te++){let Gt=kt[te];Zr(Gt,ot,W,$),tt.add(Gt)}else Zr(kt,ot,W,$),tt.add(kt)}),w=R.pop(),X!==null&&X.renderEnd(),tt},this.compileAsync=function(C,W,ot=null){let tt=this.compile(C,W,ot);return new Promise($=>{function kt(){if(tt.forEach(function(te){let vt=mt.get(te).currentProgram;(vt===void 0||vt.isReady())&&tt.delete(te)}),tt.size===0){$(C);return}setTimeout(kt,10)}dt.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let Ns=null;function gl(C){Ns&&Ns(C)}function Jr(){Xn.stop()}function Kr(){Xn.start()}let Xn=new Zu;Xn.setAnimationLoop(gl),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(C){Ns=C,Et.setAnimationLoop(C),C===null?Xn.stop():Xn.start()},Et.addEventListener("sessionstart",Jr),Et.addEventListener("sessionend",Kr),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){he("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(C,W);let ot=Et.enabled===!0&&Et.isPresenting===!0,tt=k!==null&&(at===null||ot)&&k.begin(F,at);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(W),W=Et.getCamera()),C.isScene===!0&&C.onBeforeRender(F,C,W,at),w=ht.get(C,R.length),w.init(W),w.state.textureUnits=Ft.getTextureUnits(),R.push(w),bt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ct.setFromArrayCamera(W):rt.setFromProjectionMatrix(bt,yn,W.reversedDepth),Ut=this.localClippingEnabled,yt=ft.init(this.clippingPlanes,Ut),D=Ct.get(C,S.length),D.init(),S.push(D),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let te=F.xr.getDepthSensingMesh();te!==null&&Os(te,W,-1/0,F.sortObjects)}Os(C,W,0,F.sortObjects),D.finish(),X!==null&&X.updateLights(w.state.lightsArray),F.sortObjects===!0&&D.sort(Xt,Vt),ge=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,ge&&jt.addToRenderList(D,C),this.info.autoReset===!0&&this.info.reset(),yt===!0&&ft.beginShadows();let $=w.state.shadowsArray;if(Nt.render($,C,W),yt===!0&&ft.endShadows(),(tt&&k.hasRenderPass())===!1){let te=D.opaque,Gt=D.transmissive;if(w.setupLights(),W.isArrayCamera){let vt=W.cameras;if(Gt.length>0)for(let re=0,le=vt.length;re<le;re++){let be=vt[re];Fs(te,Gt,C,be)}ge&&jt.render(C);for(let re=0,le=vt.length;re<le;re++){let be=vt[re];ni(D,C,be,be.viewport)}}else Gt.length>0&&Fs(te,Gt,C,W),ge&&jt.render(C),ni(D,C,W)}at!==null&&Z===0&&(Ft.updateMultisampleRenderTarget(at),Ft.updateRenderTargetMipmap(at)),tt&&k.end(F),C.isScene===!0&&C.onAfterRender(F,C,W),Ht.resetDefaultState(),Q=-1,lt=null,R.pop(),R.length>0?(w=R[R.length-1],Ft.setTextureUnits(w.state.textureUnits),yt===!0&&ft.setGlobalState(F.clippingPlanes,w.state.camera)):w=null,S.pop(),S.length>0?D=S[S.length-1]:D=null,X!==null&&X.renderEnd()};function Os(C,W,ot,tt){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)w.pushLight(C),C.castShadow&&w.pushShadow(C);else if(C.isSprite){let te=W.isArrayCamera?ct:rt;if(!C.frustumCulled||C.intersectsFrustum(te)){tt&&Wt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);let Gt=_t.update(C),vt=C.material;vt.visible&&D.push(C,Gt,vt,ot,Wt.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){let te=W.isArrayCamera?ct:rt;if(!C.frustumCulled||C.intersectsFrustum(te)){let Gt=_t.update(C),vt=C.material;if(tt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Wt.copy(C.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Wt.copy(Gt.boundingSphere.center)),Wt.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(vt)){let re=Gt.groups;for(let le=0,be=re.length;le<be;le++){let ie=re[le],Se=vt[ie.materialIndex];Se&&Se.visible&&D.push(C,Gt,Se,ot,Wt.z,ie,W)}}else vt.visible&&D.push(C,Gt,vt,ot,Wt.z,null,W)}}}let kt=C.children;for(let te=0,Gt=kt.length;te<Gt;te++)Os(kt[te],W,ot,tt)}function ni(C,W,ot,tt){let{opaque:$,transmissive:kt,transparent:te}=C;w.setupLightsView(ot),yt===!0&&ft.setGlobalState(F.clippingPlanes,ot),tt&&K.viewport(Tt.copy(tt)),$.length>0&&Hi($,W,ot),kt.length>0&&Hi(kt,W,ot),te.length>0&&Hi(te,W,ot),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Fs(C,W,ot,tt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[tt.id]===void 0){let ie=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[tt.id]=new Ze(1,1,{generateMipmaps:!0,type:ie?sn:en,minFilter:Oi,samples:Math.max(4,j.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}let kt=w.state.transmissionRenderTarget[tt.id],te=tt.viewport||Tt;kt.setSize(te.z*F.transmissionResolutionScale,te.w*F.transmissionResolutionScale);let Gt=F.getRenderTarget(),vt=F.getActiveCubeFace(),re=F.getActiveMipmapLevel();F.setRenderTarget(kt),F.getClearColor(st),Rt=F.getClearAlpha(),Rt<1&&F.setClearColor(16777215,.5),F.clear(),ge&&jt.render(ot);let le=F.toneMapping;F.toneMapping=kn;let be=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),w.setupLightsView(tt),yt===!0&&ft.setGlobalState(F.clippingPlanes,tt),Hi(C,ot,tt),Ft.updateMultisampleRenderTarget(kt),Ft.updateRenderTargetMipmap(kt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Se=0,s=W.length;Se<s;Se++){let o=W[Se],{object:c,geometry:d,material:m,group:b}=o;if(m.side===Xe&&c.layers.test(tt.layers)){let E=m.side;m.side=Be,m.needsUpdate=!0,$r(c,ot,tt,d,m,b),m.side=E,m.needsUpdate=!0,ie=!0}}ie===!0&&(Ft.updateMultisampleRenderTarget(kt),Ft.updateRenderTargetMipmap(kt))}F.setRenderTarget(Gt,vt,re),F.setClearColor(st,Rt),be!==void 0&&(tt.viewport=be),F.toneMapping=le}function Hi(C,W,ot){let tt=W.isScene===!0?W.overrideMaterial:null;for(let $=0,kt=C.length;$<kt;$++){let te=C[$],{object:Gt,geometry:vt,group:re}=te,le=te.material;le.allowOverride===!0&&tt!==null&&(le=tt),Gt.layers.test(ot.layers)&&$r(Gt,W,ot,vt,le,re)}}function $r(C,W,ot,tt,$,kt){X!==null&&$.isNodeMaterial&&X.setObject(C,$),C.onBeforeRender(F,W,ot,tt,$,kt),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),$.onBeforeRender(F,W,ot,tt,C,kt),$.transparent===!0&&$.side===Xe&&$.forceSinglePass===!1?($.side=Be,$.needsUpdate=!0,F.renderBufferDirect(ot,W,tt,$,C,kt),$.side=zn,$.needsUpdate=!0,F.renderBufferDirect(ot,W,tt,$,C,kt),$.side=Xe):F.renderBufferDirect(ot,W,tt,$,C,kt),C.onAfterRender(F,W,ot,tt,$,kt)}function jr(C){let W=0;for(let ot of C)ot.texture!==null&&W++;return W}function vi(C,W,ot){W.isScene!==!0&&(W=fe);let tt=mt.get(C),$=w.state.lights,kt=w.state.shadowsArray,te=$.state.version,Gt=ut.getParameters(C,$.state,kt,W,ot,w.state.lightProbeGridArray),vt=ut.getProgramCacheKey(Gt),re=tt.programs;tt.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,tt.fog=W.fog;let le=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;tt.envMap=N.get(C.envMap||tt.environment,le),tt.envMapRotation=tt.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,re===void 0&&(C.addEventListener("dispose",ye),re=new Map,tt.programs=re,tt.programVariants=new Map);let be=re.get(vt);if(be!==void 0){if(tt.currentProgram===be&&tt.lightsStateVersion===te)return Qr(C,Gt),be}else Gt.uniforms=ut.getUniforms(C),X!==null&&C.isNodeMaterial&&X.build(C,ot,Gt),C.onBeforeCompile(Gt,F),be=ut.acquireProgram(Gt,vt),re.set(vt,be),tt.uniforms=Gt.uniforms;let ie=tt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ie.clippingPlanes=ft.uniform),Qr(C,Gt),tt.needsLights=vl(C),tt.lightsStateVersion=te,tt.needsLights&&(ie.ambientLightColor.value=$.state.ambient,ie.sunLights.value=$.state.sun,ie.sunLightShadows.value=$.state.sunShadow,ie.directionalLights.value=$.state.directional,ie.directionalLightShadows.value=$.state.directionalShadow,ie.spotLights.value=$.state.spot,ie.spotLightShadows.value=$.state.spotShadow,ie.rectAreaLights.value=$.state.rectArea,ie.ltc_1.value=$.state.rectAreaLTC1,ie.ltc_2.value=$.state.rectAreaLTC2,ie.pointLights.value=$.state.point,ie.pointLightShadows.value=$.state.pointShadow,ie.hemisphereLights.value=$.state.hemi,ie.sunShadowMatrix.value=$.state.sunShadowMatrix,ie.sunShadowCascade.value=$.state.sunShadowCascade,ie.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ie.spotLightMatrix.value=$.state.spotLightMatrix,ie.spotLightMap.value=$.state.spotLightMap,ie.pointShadowMatrix.value=$.state.pointShadowMatrix),tt.numLightProbeGrids=jr(w.state.lightProbeGridArray),tt.currentProgram=be,tt.uniformsList=null,be}function _l(C,W,ot,tt,$){let kt=mt.get(C),te=kt.currentProgram.id+","+tt+","+$,Gt=kt.programVariants.get(te);return Gt===void 0?(Gt=vi(C,W,ot),kt.programVariants.set(te,Gt)):(kt.currentProgram=Gt,kt.uniformsList=null,kt.outputColorSpace=tt,kt.toneMapping=$),Gt}function Wn(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Es.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Qr(C,W){let ot=mt.get(C);ot.outputColorSpace=W.outputColorSpace,ot.batching=W.batching,ot.batchingColor=W.batchingColor,ot.instancing=W.instancing,ot.instancingColor=W.instancingColor,ot.instancingMorph=W.instancingMorph,ot.skinning=W.skinning,ot.morphTargets=W.morphTargets,ot.morphNormals=W.morphNormals,ot.morphColors=W.morphColors,ot.morphTargetsCount=W.morphTargetsCount,ot.numClippingPlanes=W.numClippingPlanes,ot.numIntersection=W.numClipIntersection,ot.vertexAlphas=W.vertexAlphas,ot.vertexTangents=W.vertexTangents,ot.toneMapping=W.toneMapping}function xl(C,W,ot,tt,$){W.isScene!==!0&&(W=fe),Ft.resetTextureUnits();let kt=W.fog,te=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?W.environment:null,Gt=at===null?F.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Te.workingColorSpace,vt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,re=N.get(tt.envMap||te,vt),le=tt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,be=!!ot.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),ie=!!ot.morphAttributes.position,Se=!!ot.morphAttributes.normal,s=!!ot.morphAttributes.color,o=kn;tt.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(o=F.toneMapping);let c=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,d=c!==void 0?c.length:0,m=mt.get(tt),b=w.state.lights;if(yt===!0&&(Ut===!0||C!==lt)){let ne=C===lt&&tt.id===Q;ft.setState(tt,C,ne)}let E=!1,z=!1;tt.version===m.__version?m.needsLights&&m.lightsStateVersion!==b.state.version||$.isBatchedMesh&&m.batching===!1||!$.isBatchedMesh&&m.batching===!0||$.isBatchedMesh&&m.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&m.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&m.instancing===!1||!$.isInstancedMesh&&m.instancing===!0||$.isSkinnedMesh&&m.skinning===!1||!$.isSkinnedMesh&&m.skinning===!0||$.isInstancedMesh&&m.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&m.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&m.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&m.instancingMorph===!1&&$.morphTexture!==null||m.envMap!==re||tt.fog===!0&&m.fog!==kt||m.numClippingPlanes!==void 0&&(m.numClippingPlanes!==ft.numPlanes||m.numIntersection!==ft.numIntersection)||m.vertexAlphas!==le||m.vertexTangents!==be||m.morphTargets!==ie||m.morphNormals!==Se||m.morphColors!==s||m.morphTargetsCount!==d||m.numLightProbeGrids!==jr(w.state.lightProbeGridArray)?E=!0:(m.outputColorSpace!==Gt||m.toneMapping!==o)&&(z=!0):(E=!0,m.__version=tt.version);let U=m.currentProgram;(E===!0||z===!0)&&(U=z===!0?_l(tt,W,$,Gt,o):vi(tt,W,$),X&&tt.isNodeMaterial&&X.onUpdateProgram(tt,U,m));let it=!1,Mt=!1,gt=!1,St=U.getUniforms(),Qt=m.uniforms;if(K.useProgram(U.program)&&(it=!0,Mt=!0,gt=!0),tt.id!==Q&&(Q=tt.id,Mt=!0),it||lt!==C){K.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),St.setValue(A,"projectionMatrix",C.projectionMatrix),St.setValue(A,"viewMatrix",C.matrixWorldInverse);let de=St.map.cameraPosition;de!==void 0&&de.setValue(A,ee.setFromMatrixPosition(C.matrixWorld)),j.logarithmicDepthBuffer&&St.setValue(A,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&St.setValue(A,"isOrthographic",C.isOrthographicCamera===!0),lt!==C&&(lt=C,Mt=!0,gt=!0)}if(m.needsLights&&(b.state.sunShadowMap.length>0&&St.setValue(A,"sunShadowMap",b.state.sunShadowMap,Ft),b.state.directionalShadowMap.length>0&&St.setValue(A,"directionalShadowMap",b.state.directionalShadowMap,Ft),b.state.spotShadowMap.length>0&&St.setValue(A,"spotShadowMap",b.state.spotShadowMap,Ft),b.state.pointShadowMap.length>0&&St.setValue(A,"pointShadowMap",b.state.pointShadowMap,Ft)),$.isSkinnedMesh){St.setOptional(A,$,"bindMatrix"),St.setOptional(A,$,"bindMatrixInverse");let ne=$.skeleton;ne&&(ne.boneTexture===null&&ne.computeBoneTexture(),St.setValue(A,"boneTexture",ne.boneTexture,Ft))}$.isBatchedMesh&&(St.setOptional(A,$,"batchingTexture"),St.setValue(A,"batchingTexture",$._matricesTexture,Ft),St.setOptional(A,$,"batchingIdTexture"),St.setValue(A,"batchingIdTexture",$._indirectTexture,Ft),St.setOptional(A,$,"batchingColorTexture"),$._colorsTexture!==null&&St.setValue(A,"batchingColorTexture",$._colorsTexture,Ft));let ce=ot.morphAttributes;if((ce.position!==void 0||ce.normal!==void 0||ce.color!==void 0)&&G.update($,ot,U),(Mt||m.receiveShadow!==$.receiveShadow)&&(m.receiveShadow=$.receiveShadow,St.setValue(A,"receiveShadow",$.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&W.environment!==null&&(Qt.envMapIntensity.value=W.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=j_()),Mt){if(St.setValue(A,"toneMappingExposure",F.toneMappingExposure),m.needsLights&&yl(Qt,gt),kt&&tt.fog===!0&&It.refreshFogUniforms(Qt,kt),It.refreshMaterialUniforms(Qt,tt,Lt,$t,w.state.transmissionRenderTarget[C.id]),m.needsLights&&m.numLightProbeGrids>0){let ne=I,de=0;for(let Ie of w.state.lightProbeGridArray)Ie.texture!==null&&(ne.textures[de]=Ie.texture,ne.min[de]=Ie.boundingBox.min,ne.max[de]=Ie.boundingBox.max,ne.resolution[de]=Ie.resolution,ne.intensity[de]=Ie.intensity,de++);for(let Ie in ne)ne[Ie].length=de;Qt.probesSH.value=ne.textures,Qt.probesMin.value=ne.min,Qt.probesMax.value=ne.max,Qt.probesResolution.value=ne.resolution,Qt.probesIntensity.value=ne.intensity}Es.upload(A,Wn(m),Qt,Ft)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Es.upload(A,Wn(m),Qt,Ft),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&St.setValue(A,"center",$.center),St.setValue(A,"modelViewMatrix",$.modelViewMatrix),St.setValue(A,"normalMatrix",$.normalMatrix),St.setValue(A,"modelMatrix",$.matrixWorld),tt.uniformsGroups!==void 0){let ne=tt.uniformsGroups;for(let de=0,Ie=ne.length;de<Ie;de++){let ln=ne[de];Yt.update(ln,U),Yt.bind(ln,U)}}return U}function yl(C,W){C.ambientLightColor.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function vl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(C,W,ot){let tt=mt.get(C);tt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),mt.get(C.texture).__webglTexture=W,mt.get(C.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ot,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let ot=mt.get(C);ot.__webglFramebuffer=W,ot.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,ot=0){at=C,et=W,Z=ot;let tt=null,$=!1,kt=!1;if(C){let Gt=mt.get(C);if(Gt.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(A.FRAMEBUFFER,Gt.__webglFramebuffer),Tt.copy(C.viewport),Pt.copy(C.scissor),Kt=C.scissorTest,K.viewport(Tt),K.scissor(Pt),K.setScissorTest(Kt),Q=-1;return}else if(Gt.__webglFramebuffer===void 0)Ft.setupRenderTarget(C);else if(Gt.__hasExternalTextures)Ft.rebindTextures(C,mt.get(C.texture).__webglTexture,mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let le=C.depthTexture;if(Gt.__boundDepthTexture!==le){if(le!==null&&mt.has(le)&&(C.width!==le.image.width||C.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(C)}}let vt=C.texture;(vt.isData3DTexture||vt.isDataArrayTexture||vt.isCompressedArrayTexture)&&(kt=!0);let re=mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(re[W])?tt=re[W][ot]:tt=re[W],$=!0):C.samples>0&&Ft.useMultisampledRTT(C)===!1?tt=mt.get(C).__webglMultisampledFramebuffer:Array.isArray(re)?tt=re[ot]:tt=re,Tt.copy(C.viewport),Pt.copy(C.scissor),Kt=C.scissorTest}else Tt.copy(At).multiplyScalar(Lt).round(),Pt.copy(Ot).multiplyScalar(Lt).round(),Kt=Zt;if(ot!==0&&(tt=B),K.bindFramebuffer(A.FRAMEBUFFER,tt)&&K.drawBuffers(C,tt),K.viewport(Tt),K.scissor(Pt),K.setScissorTest(Kt),$){let Gt=mt.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+W,Gt.__webglTexture,ot)}else if(kt){let Gt=W;for(let vt=0;vt<C.textures.length;vt++){let re=mt.get(C.textures[vt]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+vt,re.__webglTexture,ot,Gt)}}else if(C!==null&&ot!==0){let Gt=mt.get(C.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Gt.__webglTexture,ot)}Q=-1};function to(C){let W=mt.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=j.textureFormatReadable(C.format),W.__typeReadable=j.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,ot,tt,$,kt,te,Gt=0){if(!(C&&C.isWebGLRenderTarget)){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&te!==void 0&&(vt=vt[te]),Array.isArray(vt)&&(vt=vt[0]),vt){let re=K.getBoundFramebuffer(A.READ_FRAMEBUFFER);K.bindFramebuffer(A.READ_FRAMEBUFFER,vt);try{let le=C.textures[Gt],be=le.format,ie=le.type;C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Gt);let Se=to(le);if(Se.__formatReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){he("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-tt&&ot>=0&&ot<=C.height-$&&A.readPixels(W,ot,tt,$,Dt.convert(be),Dt.convert(ie),kt)}finally{K.bindFramebuffer(A.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(C,W,ot,tt,$,kt,te,Gt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&te!==void 0&&(vt=vt[te]),Array.isArray(vt)&&(vt=vt[0]),vt)if(W>=0&&W<=C.width-tt&&ot>=0&&ot<=C.height-$){let re=K.getBoundFramebuffer(A.READ_FRAMEBUFFER);K.bindFramebuffer(A.READ_FRAMEBUFFER,vt);let le=C.textures[Gt],be=le.format,ie=le.type;C.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+Gt);let Se=to(le);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let s=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,s),A.bufferData(A.PIXEL_PACK_BUFFER,kt.byteLength,A.STREAM_READ),A.readPixels(W,ot,tt,$,Dt.convert(be),Dt.convert(ie),0),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(A.READ_FRAMEBUFFER,re);let o=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await mu(A,o,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,s),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,kt),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),A.deleteBuffer(s),A.deleteSync(o),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,ot=0){let tt=Math.pow(2,-ot),$=Math.floor(C.image.width*tt),kt=Math.floor(C.image.height*tt),te=W!==null?W.x:0,Gt=W!==null?W.y:0;Ft.setTexture2D(C,0),K.activeTexture(A.TEXTURE0),A.copyTexSubImage2D(A.TEXTURE_2D,ot,0,0,te,Gt,$,kt),K.unbindTexture()},this.copyTextureToTexture=function(C,W,ot=null,tt=null,$=0,kt=0){let te,Gt,vt,re,le,be,ie,Se,s,o=C.isCompressedTexture?C.mipmaps[kt]:C.image;if(ot!==null)te=ot.max.x-ot.min.x,Gt=ot.max.y-ot.min.y,vt=ot.isBox3?ot.max.z-ot.min.z:1,re=ot.min.x,le=ot.min.y,be=ot.isBox3?ot.min.z:0;else{let St=Math.pow(2,-$);te=Math.floor(C.width*St),Gt=Math.floor(C.height*St),C.isDataArrayTexture?vt=o.depth:C.isData3DTexture?vt=Math.floor(o.depth*St):vt=1,re=0,le=0,be=0}tt!==null?(ie=tt.x,Se=tt.y,s=tt.z):(ie=0,Se=0,s=0);let c=Dt.convert(W.format),d=Dt.convert(W.type),m;W.isData3DTexture?(Ft.setTexture3D(W,0),m=A.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ft.setTexture2DArray(W,0),m=A.TEXTURE_2D_ARRAY):(Ft.setTexture2D(W,0),m=A.TEXTURE_2D),K.activeTexture(A.TEXTURE0),K.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,W.flipY),K.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),K.pixelStorei(A.UNPACK_ALIGNMENT,W.unpackAlignment);let b=K.getParameter(A.UNPACK_ROW_LENGTH),E=K.getParameter(A.UNPACK_IMAGE_HEIGHT),z=K.getParameter(A.UNPACK_SKIP_PIXELS),U=K.getParameter(A.UNPACK_SKIP_ROWS),it=K.getParameter(A.UNPACK_SKIP_IMAGES);K.pixelStorei(A.UNPACK_ROW_LENGTH,o.width),K.pixelStorei(A.UNPACK_IMAGE_HEIGHT,o.height),K.pixelStorei(A.UNPACK_SKIP_PIXELS,re),K.pixelStorei(A.UNPACK_SKIP_ROWS,le),K.pixelStorei(A.UNPACK_SKIP_IMAGES,be);let Mt=C.isDataArrayTexture||C.isData3DTexture,gt=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let St=mt.get(C),Qt=mt.get(W),ce=mt.get(St.__renderTarget),ne=mt.get(Qt.__renderTarget);K.bindFramebuffer(A.READ_FRAMEBUFFER,ce.__webglFramebuffer),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let de=0;de<vt;de++)Mt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,mt.get(C).__webglTexture,$,be+de),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,mt.get(W).__webglTexture,kt,s+de)),A.blitFramebuffer(re,le,re+te,le+Gt,ie,Se,ie+te,Se+Gt,A.DEPTH_BUFFER_BIT,A.NEAREST);K.bindFramebuffer(A.READ_FRAMEBUFFER,null),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if($!==0||C.isRenderTargetTexture||mt.has(C)){let St=mt.get(C),Qt=mt.get(W);K.bindFramebuffer(A.READ_FRAMEBUFFER,Y),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,J);for(let ce=0;ce<vt;ce++)Mt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,St.__webglTexture,$,be+ce):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,St.__webglTexture,$),gt?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Qt.__webglTexture,kt,s+ce):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Qt.__webglTexture,kt),$!==0?A.blitFramebuffer(re,le,re+te,le+Gt,ie,Se,ie+te,Se+Gt,A.COLOR_BUFFER_BIT,A.NEAREST):gt?A.copyTexSubImage3D(m,kt,ie,Se,s+ce,re,le,te,Gt):A.copyTexSubImage2D(m,kt,ie,Se,re,le,te,Gt);K.bindFramebuffer(A.READ_FRAMEBUFFER,null),K.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else gt?C.isDataTexture||C.isData3DTexture?A.texSubImage3D(m,kt,ie,Se,s,te,Gt,vt,c,d,o.data):W.isCompressedArrayTexture?A.compressedTexSubImage3D(m,kt,ie,Se,s,o.width,o.height,vt,c,o.data):A.texSubImage3D(m,kt,ie,Se,s,te,Gt,vt,c,d,o):C.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,kt,ie,Se,te,Gt,c,d,o.data):C.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,kt,ie,Se,o.width,o.height,c,o.data):A.texSubImage2D(A.TEXTURE_2D,kt,ie,Se,te,Gt,c,d,o);K.pixelStorei(A.UNPACK_ROW_LENGTH,b),K.pixelStorei(A.UNPACK_IMAGE_HEIGHT,E),K.pixelStorei(A.UNPACK_SKIP_PIXELS,z),K.pixelStorei(A.UNPACK_SKIP_ROWS,U),K.pixelStorei(A.UNPACK_SKIP_IMAGES,it),kt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&A.generateMipmap(m),K.unbindTexture()},this.initRenderTarget=function(C){mt.get(C).__webglFramebuffer===void 0&&Ft.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ft.setTextureCube(C,0):C.isData3DTexture?Ft.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ft.setTexture2DArray(C,0):Ft.setTexture2D(C,0),K.unbindTexture()},this.resetState=function(){et=0,Z=0,at=null,K.reset(),Ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(t),e.unpackColorSpace=Te._getUnpackColorSpace()}};var of={type:"change"},Zc={type:"start"},lf={type:"end"},sl=new gs,af=new un,Q_=Math.cos(70*Ka.DEG2RAD),Ge=new V,rn=2*Math.PI,Ae={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},qc=1e-6,rl=class extends br{constructor(t,e=null){super(t,e),this.state=Ae.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gi.ROTATE,MIDDLE:gi.DOLLY,RIGHT:gi.PAN},this.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new $e,this._lastTargetPosition=new V,this._quat=new $e().setFromUnitVectors(t.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new bs,this._sphericalDelta=new bs,this._scale=1,this._panOffset=new V,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new V,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ex.bind(this),this._onPointerDown=tx.bind(this),this._onPointerUp=nx.bind(this),this._onContextMenu=cx.bind(this),this._onMouseWheel=rx.bind(this),this._onKeyDown=ox.bind(this),this._onTouchStart=ax.bind(this),this._onTouchMove=lx.bind(this),this._onMouseDown=ix.bind(this),this._onMouseMove=sx.bind(this),this._interceptControlDown=hx.bind(this),this._interceptControlUp=ux.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ae.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(of),this.update(),this.state=Ae.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ge.copy(e).sub(this.target),Ge.applyQuaternion(this._quat),this._spherical.setFromVector3(Ge),this.autoRotate&&this.state===Ae.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=rn:i>Math.PI&&(i-=rn),r<-Math.PI?r+=rn:r>Math.PI&&(r-=rn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=l!=this._spherical.radius}if(Ge.setFromSpherical(this._spherical),Ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let u=Ge.length();l=this._clampDistance(u*this._scale);let h=u-l;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),a=!!h}else if(this.object.isOrthographicCamera){let u=new V(this._mouse.x,this._mouse.y,0);u.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=h!==this.object.zoom;let f=new V(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),l=Ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(sl.origin.copy(this.object.position),sl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sl.direction))<Q_?this.object.lookAt(this.target):(af.setFromNormalAndCoplanarPoint(this.object.up,this.target),sl.intersectPlane(af,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>qc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>qc||this._lastTargetPosition.distanceToSquared(this.target)>qc?(this.dispatchEvent(of),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?rn/60*this.autoRotateSpeed*t:rn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ge.setFromMatrixColumn(e,0),Ge.multiplyScalar(-t),this._panOffset.add(Ge)}_panUp(t,e){this.screenSpacePanning===!0?Ge.setFromMatrixColumn(e,1):(Ge.setFromMatrixColumn(e,0),Ge.crossVectors(this.object.up,Ge)),Ge.multiplyScalar(t),this._panOffset.add(Ge)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Ge.copy(r).sub(this.target);let a=Ge.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=t-i.left,a=e-i.top,l=i.width,u=i.height;this._mouse.x=r/l*2-1,this._mouse.y=-(a/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(rn*this._rotateDelta.x/e.clientHeight),this._rotateUp(rn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(t.pageX+e.x)*.5,u=(t.pageY+e.y)*.5;this._updateZoomParameters(l,u)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function tx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ex(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function nx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lf),this.state=Ae.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ix(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ae.DOLLY;break;case gi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}break;case gi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ae.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ae.PAN}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(Zc)}function sx(n){switch(this.state){case Ae.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ae.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ae.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function rx(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ae.NONE||(n.preventDefault(),this.dispatchEvent(Zc),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(lf))}function ox(n){this.enabled!==!1&&this._handleKeyDown(n)}function ax(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case _i.ROTATE:if(this.enableRotate===!1){this.state=Ae.NONE;break}this._handleTouchStartRotate(n),this.state=Ae.TOUCH_ROTATE;break;case _i.PAN:if(this.enablePan===!1){this.state=Ae.NONE;break}this._handleTouchStartPan(n),this.state=Ae.TOUCH_PAN;break;default:this.state=Ae.NONE}break;case 2:switch(this.touches.TWO){case _i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ae.TOUCH_DOLLY_PAN;break;case _i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ae.TOUCH_DOLLY_ROTATE;break;default:this.state=Ae.NONE}break;default:this.state=Ae.NONE}this.state!==Ae.NONE&&this.dispatchEvent(Zc)}function lx(n){switch(this._trackPointer(n),this.state){case Ae.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ae.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ae.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ae.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ae.NONE}}function cx(n){this.enabled!==!1&&n.preventDefault()}function hx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ux(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ol=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,r=new V,a=new V,l=new V,u=new V,h=[r,a,l,u],f=new V,p=new V,_=new V,g=new V,x=[f,p,_,g],v=new oe,P=new oe,M=new oe,y=new oe,L=[v,P,M,y],O=new xt,I=new xt,D=new xt,w=new xt,S=[O,I,D,w],R=new xt,k=new xt,F=new xt,H=new xt,X=[R,k,F,H],B=t.attributes,Y=B.normal!==void 0,J=B.color!==void 0,et=B.uv!==void 0,Z=B.uv1!==void 0,at=B.position.array,Q=Y?B.normal.array:null,lt=J?B.color.array:null,Tt=et?B.uv.array:null,Pt=Z?B.uv1.array:null,Kt=at,st=Q,Rt=lt,zt=Tt,$t=Pt,Lt=0,Xt=!0;function Vt(Ot,Zt,rt){let ct=h[Ot],yt=h[Zt],Ut=h[rt];if(Kt.push(ct.x,ct.y,ct.z),Kt.push(yt.x,yt.y,yt.z),Kt.push(Ut.x,Ut.y,Ut.z),Y){let bt=x[Ot],ee=x[Zt],Wt=x[rt];st.push(bt.x,bt.y,bt.z),st.push(ee.x,ee.y,ee.z),st.push(Wt.x,Wt.y,Wt.z)}if(J){let bt=L[Ot],ee=L[Zt],Wt=L[rt];Rt.push(bt.r,bt.g,bt.b),Rt.push(ee.r,ee.g,ee.b),Rt.push(Wt.r,Wt.g,Wt.b)}if(et){let bt=S[Ot],ee=S[Zt],Wt=S[rt];zt.push(bt.x,bt.y),zt.push(ee.x,ee.y),zt.push(Wt.x,Wt.y)}if(Z){let bt=X[Ot],ee=X[Zt],Wt=X[rt];$t.push(bt.x,bt.y),$t.push(ee.x,ee.y),$t.push(Wt.x,Wt.y)}}for(;Xt&&Lt<e;){Lt++,Xt=!1,at=Kt,Kt=[],Y&&(Q=st,st=[]),J&&(lt=Rt,Rt=[]),et&&(Tt=zt,zt=[]),Z&&(Pt=$t,$t=[]);for(let Ot=0,Zt=0,rt=at.length;Ot<rt;Ot+=9,Zt+=6){r.fromArray(at,Ot+0),a.fromArray(at,Ot+3),l.fromArray(at,Ot+6),Y&&(f.fromArray(Q,Ot+0),p.fromArray(Q,Ot+3),_.fromArray(Q,Ot+6)),J&&(v.fromArray(lt,Ot+0),P.fromArray(lt,Ot+3),M.fromArray(lt,Ot+6)),et&&(O.fromArray(Tt,Zt+0),I.fromArray(Tt,Zt+2),D.fromArray(Tt,Zt+4)),Z&&(R.fromArray(Pt,Zt+0),k.fromArray(Pt,Zt+2),F.fromArray(Pt,Zt+4));let ct=r.distanceToSquared(a),yt=a.distanceToSquared(l),Ut=r.distanceToSquared(l);ct>i||yt>i||Ut>i?(Xt=!0,ct>=yt&&ct>=Ut?(u.lerpVectors(r,a,.5),Y&&g.lerpVectors(f,p,.5),J&&y.lerpColors(v,P,.5),et&&w.lerpVectors(O,I,.5),Z&&H.lerpVectors(R,k,.5),Vt(0,3,2),Vt(3,1,2)):yt>=ct&&yt>=Ut?(u.lerpVectors(a,l,.5),Y&&g.lerpVectors(p,_,.5),J&&y.lerpColors(P,M,.5),et&&w.lerpVectors(I,D,.5),Z&&H.lerpVectors(k,F,.5),Vt(0,1,3),Vt(3,2,0)):(u.lerpVectors(r,l,.5),Y&&g.lerpVectors(f,_,.5),J&&y.lerpColors(v,M,.5),et&&w.lerpVectors(O,D,.5),Z&&H.lerpVectors(R,F,.5),Vt(0,1,3),Vt(3,1,2))):Vt(0,1,2)}}let At=new Fe;return At.setAttribute("position",new me(Kt,3)),Y&&At.setAttribute("normal",new me(st,3)),J&&At.setAttribute("color",new me(Rt,3)),et&&At.setAttribute("uv",new me(zt,2)),Z&&At.setAttribute("uv1",new me($t,2)),At}};var fx=new Float64Array(1),LS=new Int32Array(fx.buffer);function cf(n,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let i=n.index?n.toNonIndexed():n,r=i.attributes.position,a=r.count,l;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)l=r.array;else{l=new Float64Array(a*3);for(let D=0;D<a;D++)l[3*D+0]=r.getX(D),l[3*D+1]=r.getY(D),l[3*D+2]=r.getZ(D)}let u=Math.cos(t),h=(1+1e-10)/e,f=a/3,p=new Float64Array(f*3);for(let D=0;D<f;D++){let w=9*D,S=l[w+0],R=l[w+1],k=l[w+2],F=l[w+3],H=l[w+4],X=l[w+5],B=l[w+6],Y=l[w+7],J=l[w+8],et=B-F,Z=Y-H,at=J-X,Q=S-F,lt=R-H,Tt=k-X,Pt=Z*Tt-at*lt,Kt=at*Q-et*Tt,st=et*lt-Z*Q,Rt=1/(Math.sqrt(Pt*Pt+Kt*Kt+st*st)||1);p[3*D+0]=Pt*Rt,p[3*D+1]=Kt*Rt,p[3*D+2]=st*Rt}let _=new Int32Array(a),g=new Float64Array(a*3),x=1;for(;x<a*2;)x<<=1;let v=x-1,P=new Int32Array(x),M=0;for(let D=0;D<a;D++){let w=3*D,S=Math.trunc(l[w+0]*h),R=Math.trunc(l[w+1]*h),k=Math.trunc(l[w+2]*h),F=(Math.imul(S,73856093)^Math.imul(R,19349663)^Math.imul(k,83492791))&v;for(;;){let H=P[F];if(H===0){let B=3*M;g[B+0]=S,g[B+1]=R,g[B+2]=k,P[F]=M+1,_[D]=M++;break}let X=3*(H-1);if(g[X+0]===S&&g[X+1]===R&&g[X+2]===k){_[D]=H-1;break}F=F+1&v}}let y=new Int32Array(M+1);for(let D=0;D<a;D++)y[_[D]+1]++;for(let D=0;D<M;D++)y[D+1]+=y[D];let L=new Int32Array(a),O=y.slice(0,M);for(let D=0;D<f;D++){let w=3*D;L[O[_[w+0]]++]=D,L[O[_[w+1]]++]=D,L[O[_[w+2]]++]=D}let I=new Float32Array(a*3);for(let D=0;D<f;D++){let w=3*D,S=p[w+0],R=p[w+1],k=p[w+2];for(let F=0;F<3;F++){let H=w+F,X=_[H],B=0,Y=0,J=0;for(let Z=y[X],at=y[X+1];Z<at;Z++){let Q=3*L[Z],lt=p[Q+0],Tt=p[Q+1],Pt=p[Q+2];S*lt+R*Tt+k*Pt>u&&(B+=lt,Y+=Tt,J+=Pt)}let et=1/(Math.sqrt(B*B+Y*Y+J*J)||1);I[3*H+0]=B*et,I[3*H+1]=Y*et,I[3*H+2]=J*et}}return i.setAttribute("normal",new fn(I,3,!1)),i}var Ve=Nf(hf());function cl(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var kr=(n=2048,t=656)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e};function Ls(n,t,e,i,r,a=.35,l=8,u=1,h=1){let f=r()*6.28,p=Array.from({length:l},(g,x)=>{let v=f+x/l*Math.PI*2,P=i*(1-a+r()*a*2);return[t+Math.cos(v)*P*u,e+Math.sin(v)*P*h]});n.beginPath();let _=(g,x)=>[(g[0]+x[0])/2,(g[1]+x[1])/2];n.moveTo(..._(p[l-1],p[0]));for(let g=0;g<l;g++)n.quadraticCurveTo(...p[g],..._(p[g],p[(g+1)%l]));n.closePath()}function zr(n,t,e,i,r,a,l,u=1){n.fillStyle=i,n.fillRect(0,0,t,e);for(let p=0;p<9;p++){let _=n.createLinearGradient(0,l()*e,0,l()*e);_.addColorStop(0,"transparent"),_.addColorStop(.5,p%2?a:r),_.addColorStop(1,"transparent"),n.globalAlpha=.16,n.fillStyle=_,n.fillRect(0,0,t,e)}let h=t*(.2+l()*.6),f=e*(.2+l()*.6);for(let p=-20;p<e+20;p+=(3+l()*6)/u){n.globalAlpha=.05+l()*.22,n.strokeStyle=l()>.3?r:a,n.lineWidth=.6+l()*1.8,n.beginPath();let _=.002+l()*.001,g=l()*.5;for(let x=0;x<=t;x+=32){let v=(p-f)/90,P=Math.exp(-((x-h)**2)/9e4)*Math.exp(-v*v)*Math.sign(v||1)*26,M=p+Math.sin(x*_+p*.012+g)*9+P;x?n.lineTo(x,M):n.moveTo(x,M)}n.stroke()}n.globalAlpha=.22,n.fillStyle=r;for(let p=0;p<t*e/5200;p++)n.fillRect(l()*t,l()*e,7+l()*22,1);n.globalAlpha=1}function zi(n,t,e,i=.035){n.fillStyle=t,n.fillRect(0,0,2048,656);for(let r=0;r<900;r++)n.globalAlpha=e()*i,n.fillStyle=e()>.5?"#fff":"#6b5a4a",n.fillRect(e()*2048-100,e()*656,80+e()*420,1+e()*2);n.globalAlpha=1}function Rs(n,t,e,i=2600){let r=[];for(let a=0;a<i;a++){let l=n()*2128-40,u=n()*736-40,h=t*(.82+n()*.36);r.every(f=>Math.hypot(f[0]-l,f[1]-u)>(f[2]+h)/2)&&r.push([l,u,h])}r.forEach((a,l)=>e(...a,l))}function uf(n,t,e,i){Rs(n,t,(r,a,l)=>{let u=l*.37,h=n()*6.28,f=2+(n()*2|0);i&&i(r,a,u);for(let p=0;p<f;p++){let _=h+p*6.28/f,g=6.28/f*(.55+n()*.22),x=[];for(let v=0;v<=7;v++){let P=_+g*v/7,M=u*(.93+n()*.16);x.push([r+Math.cos(P)*M*1.12,a+Math.sin(P)*M,u*(.34+.24*Math.sin(Math.PI*v/7)+n()*.08)])}e(x)}})}var ll=n=>t=>t.forEach((e,i)=>{if(!i)return;let r=t[i-1];n.lineWidth=(e[2]+r[2])/2,n.beginPath(),n.moveTo(r[0],r[1]),n.lineTo(e[0],e[1]),n.stroke()});function mf(n,t,e,i,r,a,l,u="rgba(60,85,66,.35)"){n.save(),n.translate(t,e),n.rotate(i);let h=n.createLinearGradient(0,-a,0,a);h.addColorStop(0,l[0]),h.addColorStop(.5,l[1]),h.addColorStop(.52,l[2]),h.addColorStop(1,l[1]),n.fillStyle=h,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(r*.2,-a*1.25,r*.85,-a*1.1,r,0),n.bezierCurveTo(r*.85,a*1.1,r*.2,a*1.25,0,0),n.fill(),n.strokeStyle=u,n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.lineTo(r*.93,0),n.stroke(),n.lineWidth=1;for(let f=1;f<5;f++)for(let p of[-1,1])n.beginPath(),n.moveTo(r*f*.18,0),n.lineTo(r*(f*.18+.16),p*a*.62),n.stroke();n.restore()}function dx(n,t,e,i,r,a,l=1){let u=[["#A9C0AE","#8FAC97","#7C9A86"],["#C2D2C4","#A8BEAE","#93AC9B"],["#8CA795","#738F7E","#64806F"]],h=t,f=e,p=i;n.lineCap="round";let _=[];for(let g=0;g<r;g++){let x=h+Math.cos(p)*46*l,v=f+Math.sin(p)*46*l;n.strokeStyle="#7E8B6E",n.lineWidth=(5-3*g/r)*l,n.beginPath(),n.moveTo(h,f),n.lineTo(x,v),n.stroke();for(let P of[-1,1])_.push([x,v,p+P*(.85+a()*.35),(76-g*3)*l*(.85+a()*.3),(30-g)*l,u[a()*3|0]]);h=x,f=v,p+=(a()-.5)*.28}_.push([h,f,p,66*l,25*l,u[1]]),_.forEach(g=>mf(n,...g))}function ff(n,t,e,i,r,a,l,u,h="rgba(120,60,60,.25)"){let f=u()*6;for(let p=0;p<2;p++)for(let _=0;_<r;_++){n.save(),n.translate(t,e),n.rotate(f+(_+p*.5)*6.283/r);let g=i*(p?.78:1),x=n.createLinearGradient(0,0,g,0);x.addColorStop(0,a[1]),x.addColorStop(1,a[0]),n.fillStyle=x,n.strokeStyle=h,n.lineWidth=1.6,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(g*.3,-g*.42,g*1.05,-g*.34,g,0),n.bezierCurveTo(g*1.05,g*.34,g*.3,g*.42,0,0),n.fill(),n.stroke(),n.restore()}n.fillStyle=l,n.beginPath(),n.arc(t,e,i*.23,0,7),n.fill(),n.fillStyle="rgba(80,45,10,.45)";for(let p=0;p<16;p++){let _=u()*7,g=u()*i*.19;n.beginPath(),n.arc(t+Math.cos(_)*g,e+Math.sin(_)*g,i*.022+.6,0,7),n.fill()}}function px(n,t,e,i,r){for(let l=0;l<3;l++)for(let h=0;h<17;h++){n.save(),n.translate(t,e),n.rotate((h+l*.37)*6.283/17+(r()-.5)*.1);let f=i*(1-l*.13)*(.92+r()*.13),p=i*.15,_=n.createLinearGradient(i*.25,0,f,0);_.addColorStop(0,["#C77C10","#DB9214","#E5A11B"][l]),_.addColorStop(1,["#F0B326","#F9C534","#FFD24A"][l]),n.fillStyle=_,n.strokeStyle="#6B3D0B",n.lineWidth=2,n.beginPath(),n.moveTo(i*.2,0),n.quadraticCurveTo(f*.6,-p*1.5,f,0),n.quadraticCurveTo(f*.6,p*1.5,i*.2,0),n.fill(),n.stroke(),n.lineWidth=1,n.beginPath(),n.moveTo(i*.3,0),n.lineTo(f*.82,0),n.stroke(),n.restore()}let a=n.createRadialGradient(t,e,0,t,e,i*.36);a.addColorStop(0,"#2C1A10"),a.addColorStop(.6,"#4B2C16"),a.addColorStop(1,"#6E431D"),n.fillStyle=a,n.beginPath(),n.arc(t,e,i*.35,0,7),n.fill();for(let l=0;l<170;l++){let u=l*2.39996,h=Math.sqrt(l/170)*i*.33;n.fillStyle=l%3?"#8A5A28":"#2A180E",n.beginPath(),n.arc(t+Math.cos(u)*h,e+Math.sin(u)*h,i*.013,0,7),n.fill()}}function df(n,t,e){n.fillStyle=e;let i=[];Rs(t,175,(r,a,l)=>i.push([r,a,l]),900),i.forEach(([r,a,l])=>{Ls(n,r,a,l*.44,t,.34,9,1.18,.82),n.fill(),t()>.55&&(Ls(n,r+l*.56,a+l*.3,l*.1,t,.3,6),n.fill())})}var pf={leopard(n,t,e){zi(n,"#F6EEE2",e),t.strokeStyle="#5a5a5a",t.lineCap=n.lineCap="round",uf(e,118,i=>{n.strokeStyle="#4C3020",ll(n)(i),ll(t)(i)},(i,r,a)=>{n.fillStyle="#D3AE86",Ls(n,i,r,a*.78,e,.2,8),n.fill()}),Rs(e,150,(i,r)=>{e()>.62&&(n.fillStyle="#4C3020",Ls(n,i,r,7,e,.3,6),n.fill())},500)},cow(n,t,e){zi(n,"#FCFAF6",e,.03),df(n,e,"#1D1A19")},eucalyptus(n,t,e){zi(n,"#FBFAF6",e,.03),[[-40,600,-.5,7],[640,720,-1.2,6],[1010,-60,.7,6],[2100,60,2.6,7],[1480,720,-.75,6],[330,-60,.95,5],[1650,-50,1.3,4]].forEach(i=>dx(n,...i,e,1.95))},wildflower(n,t,e){zi(n,"#F8DED8",e,.03);for(let r=0;r<46;r++)mf(n,e()*2048,e()*656,e()*6.3,62+e()*26,17,[["#A9BFAB","#8FAA93","#7D9A83"],["#BFCDB5","#A5B89B","#93A88A"]][r%2]);let i=[[["#FFFFFF","#F3E4DE"],"#E3B04B"],[["#E58E9B","#C96477"],"#F1C75B"],[["#C3A7D3","#9A7BB3"],"#F1C75B"],[["#F6C25B","#E29B2E"],"#7A4A20"],[["#8FB9C4","#6596A5"],"#F4E3B0"]];Rs(e,170,(r,a,l,u)=>{let[h,f]=i[u%5];ff(n,r,a,l*.5,6+u%3,h,f,e)}),Rs(e,120,(r,a,l)=>{e()>.72&&ff(n,r,a,21,5,["#fff","#F7D9D3"],"#E3B04B",e)},700)},sunflower(n,t,e){zr(n,2048,656,"#E3C79A","#A67C48","#F6E6C8",e),n.globalAlpha=.93,df(n,e,"#4A3230"),n.globalAlpha=1,[[120,520,225],[610,110,200],[1010,560,215],[1420,90,210],[1900,500,235],[1690,700,130],[330,-20,130]].forEach(i=>px(n,...i,e))},camo(n,t,e){zr(n,2048,656,"#B98A4C","#7A5427","#DDB67C",e),t.globalAlpha=.55,["#8B622F","#5E3F1D","#A5773B"].forEach((i,r)=>{n.globalAlpha=.82,n.fillStyle=i,Rs(e,330-r*30,(a,l,u)=>{let h=e;Ls(n,a,l,u*.4,h,.5,10,1.5,.62),n.fill()},260)}),n.globalAlpha=1},engraved(n,t,e){zr(n,2048,656,"#C28D4B","#7C4F20","#E3B777",e),t.strokeStyle="#222",t.lineCap=n.lineCap="round",uf(e,108,i=>{n.strokeStyle="rgba(74,43,17,.82)",ll(n)(i),ll(t)(i)})},gingham(n,t,e){n.fillStyle="#FCFAF6",n.fillRect(0,0,2048,656);let i=82;n.fillStyle="rgba(126,155,136,.5)";for(let r=0;r<2048;r+=i*2)n.fillRect(r,0,i,656);for(let r=0;r<656;r+=i*2)n.fillRect(0,r,2048,i);n.globalAlpha=.09,n.strokeStyle="#4d6455",n.lineWidth=1;for(let r=-656;r<2048;r+=7)n.beginPath(),n.moveTo(r,0),n.lineTo(r+656,656),n.stroke();n.globalAlpha=1},white(n,t,e){zi(n,"#FCF9F5",e,.05)},blush(n,t,e){zi(n,"#F2C3BB",e,.05)},sage(n,t,e){zi(n,"#ACBEB2",e,.05)},wood(n,t,e){zr(n,2048,656,"#DDB47A","#A8783F","#F3D9AE",e)}};function gf(n){let t=kr(),e=kr(2048/2,656/2),i=t.getContext("2d"),r=e.getContext("2d");return r.fillStyle="#fff",r.fillRect(0,0,2048,656),r.scale(.5,.5),(pf[n]||pf.white)(i,r,cl(n.length*97+n.charCodeAt(0)*7)),{color:t,height:e,cut:n==="leopard"||n==="engraved"}}function _f(n){let t={light:["#E0B77D","#A8783F","#F5DDB4"],walnut:["#6A452B","#3B2314","#8D6240"]}[n],e=kr(1024,512);return zr(e.getContext("2d"),1024,512,...t,cl(n.length*31),1.1),e}function xf(){let n=kr(1024,512),t=n.getContext("2d"),e=cl(5);t.fillStyle="#B4681F",t.fillRect(0,0,1024,512);for(let i=0;i<90;i++)t.globalAlpha=.28+e()*.3,t.fillStyle=["#3A1B0A","#5B2B0E","#D98A33"][i%3],Ls(t,e()*1024,e()*512,26+e()*60,e,.45,8,1.3,.8),t.fill();return n}function Jc(){let n=kr(512,512),t=n.getContext("2d"),e=cl(23);t.fillStyle="#FAFAFA",t.fillRect(0,0,512,512);for(let i=0;i<1500;i++){t.globalAlpha=.05+e()*.1,t.strokeStyle=i%2?"#fff":"#C9C4C0",t.lineWidth=.6+e()*1.6;let r=e()*512,a=e()*512,l=40+e()*120;t.beginPath(),t.moveTo(r,a),t.quadraticCurveTo(r+l/2,a+e()*8-4,r+l,a+e()*6-3),t.stroke()}return n}var hl=class extends ai{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new hi;t.deleteAttribute("uv");let e=new tn({side:Be}),i=new tn,r=new Mr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let a=new Pe(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Ei(t,i,6),u=new Qe;u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),u.updateMatrix(),l.setMatrixAt(0,u.matrix),u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),u.updateMatrix(),l.setMatrixAt(1,u.matrix),u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),u.updateMatrix(),l.setMatrixAt(2,u.matrix),u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),u.updateMatrix(),l.setMatrixAt(3,u.matrix),u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),u.updateMatrix(),l.setMatrixAt(4,u.matrix),u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),u.updateMatrix(),l.setMatrixAt(5,u.matrix),this.add(l);let h=new Pe(t,Ds(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let f=new Pe(t,Ds(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new Pe(t,Ds(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let _=new Pe(t,Ds(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new Pe(t,Ds(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let x=new Pe(t,Ds(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ds(n){return new _r({color:0,emissive:16777215,emissiveIntensity:n})}var Gr=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Kc=1.55,yf=1.2;function ul(n,{bg:t="#F3EDE6",fov:e=24,floor:i=0,reach:r=8,key:a=[-5,9,6],samples:l=48,tick:u,place:h}){let f=new el({antialias:!0,alpha:!1,powerPreference:"low-power"});f.setPixelRatio(Math.min(devicePixelRatio||1,2)),f.toneMapping=Ar,f.shadowMap.enabled=!0,f.shadowMap.type=Li;let p=f.domElement;p.setAttribute("aria-hidden","true"),n.replaceChildren(p);let _=new ai,g=new qe(e,1,.5,120),x=new Ps(f);_.environment=x.fromScene(new hl,.04).texture,_.environmentIntensity=.46;let v=new Ss("#FFF7EE",Kc),P=new Ss("#FFFFFF",yf),M=new V(...a).setLength(20);v.castShadow=!0,v.shadow.mapSize.set(2048,2048),v.shadow.normalBias=.014,v.shadow.bias=-3e-4,Object.assign(v.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:42}),P.position.set(1,12,5),_.add(v,P);let y=new Pe(new mn(60,24,16),new _s({color:t,side:Be}));_.add(y);let L=new Pe(new Bn(120,120),new gr({color:"#5A3B2E",opacity:.5}));L.rotation.x=-Math.PI/2,L.position.y=i-.004,L.receiveShadow=!0,_.add(L);let O=new Ri(-1,1,1,-1,0,1),I=new Pe(new Bn(2,2)),D=new ai;D.add(I),I.frustumCulled=!1;let w="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",S=new gn({uniforms:{t:{value:null}},vertexShader:w,fragmentShader:"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=vec4(min(texture2D(t,vUv).rgb,vec3(4.)),1.);}",blending:ha,blendSrc:Tr,blendDst:Tr,depthTest:!1,depthWrite:!1,toneMapped:!1}),R=new gn({uniforms:{t:{value:null},s:{value:1}},vertexShader:w,fragmentShader:`uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(t,vUv).rgb*s,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,depthTest:!1,depthWrite:!1}),k=[new Ze(1,1,{type:sn}),new Ze(1,1,{type:sn,depthBuffer:!1})],F=new Set,H=new xt,X=0,B=(Vt,At)=>{let Ot=1,Zt=0;for(;Vt>0;)Ot/=At,Zt+=Ot*(Vt%At),Vt=Math.floor(Vt/At);return Zt},Y=()=>{v.position.copy(M),v.intensity=Kc,P.visible=!0,L.material.opacity=.26,F.forEach(Vt=>{Vt.castShadow=!1})};function J(){f.getDrawingBufferSize(H);let Vt=H.x,At=H.y,Ot=X+1,Zt=B(Ot,2),rt=B(Ot,3);if((k[0].width!==Vt||k[0].height!==At)&&k.forEach(ct=>ct.setSize(Vt,At)),P.visible=!1,L.material.opacity=.5,X%2){let ct=2*Math.PI*B(Ot,5),yt=.28+.68*Zt,Ut=Math.sqrt(1-yt*yt);v.position.set(Math.cos(ct)*Ut*20,yt*20,Math.sin(ct)*Ut*20+3),v.intensity=yf*2}else v.position.copy(M),v.position.x+=(Zt-.5)*7,v.position.y+=(rt-.5)*5,v.position.z+=(B(Ot,5)-.5)*7,v.intensity=Kc*2;F.forEach(ct=>{ct.castShadow=X%4===1||X%6===2}),g.setViewOffset(Vt,At,Zt-.5,rt-.5,Vt,At),f.setRenderTarget(k[0]),f.render(_,g),g.clearViewOffset(),I.material=S,S.uniforms.t.value=k[0].texture,f.setRenderTarget(k[1]),X||(f.setClearColor(0,0),f.clear()),f.autoClear=!1,f.render(D,O),f.autoClear=!0,f.setRenderTarget(null),X++}function et(){I.material=R,R.uniforms.t.value=k[1].texture,R.uniforms.s.value=1/X,f.render(D,O)}let Z=()=>{Y(),f.render(_,g)},at=0,Q=0,lt=!0;function Tt(Vt){if(at=0,!lt)return;Rt(Vt-Q);let At=Math.min(.045,(Vt-Q)/1e3||.016);if(Q=Vt,u?.(At))X=0,Z();else if(X<st)X||Z(),J(),X>=10?et():Z();else return;Pt>1&&X?setTimeout(()=>{!at&&lt&&(at=requestAnimationFrame(Tt))},60):at=requestAnimationFrame(Tt)}let Pt=0,Kt=0,st=l;function Rt(Vt){if(Vt<45){Kt=Math.max(0,Kt-1);return}++Kt<5||Pt>2||(Kt=0,Pt++,st=[l,24,14,10][Pt],f.setPixelRatio(Math.min(devicePixelRatio||1,[2,1.2,.85,.6][Pt])),Pt===2&&(v.shadow.mapSize.set(1024,1024),v.shadow.map?.dispose(),v.shadow.map=null),Lt())}let zt=()=>{X=0,!at&&lt&&(Q=performance.now(),at=requestAnimationFrame(Tt))},$t=(Vt,At)=>{g.aspect=Vt/At,g.updateProjectionMatrix(),h?.(g)};function Lt(){let Vt=n.clientWidth,At=n.clientHeight;!Vt||!At||(f.setSize(Vt,At),$t(Vt,At),Z(),zt())}let Xt=new ResizeObserver(Lt);return Xt.observe(n),{scene:_,cam:g,renderer:f,cv:p,soft:F,wake:zt,size:Lt,back:y,photo(Vt,At,Ot=20){let Zt=f.getPixelRatio();f.setPixelRatio(1),f.setSize(Vt,At,!1),$t(Vt,At),X=0;for(let ct=0;ct<Ot;ct++)J();et();let rt=document.createElement("canvas");return rt.width=Vt,rt.height=At,rt.getContext("2d").drawImage(p,0,0),f.setPixelRatio(Zt),rt},dispose(){lt=!1,cancelAnimationFrame(at),Xt.disconnect(),_.traverse(Vt=>{Vt.geometry?.dispose(),Vt.material&&[].concat(Vt.material).forEach(At=>At.dispose())}),k.forEach(Vt=>Vt.dispose()),x.dispose(),f.dispose(),f.forceContextLoss()}}}var Vr=(n,t,e,i=170,r=16)=>(n.v+=((t-n.x)*i-n.v*r)*e,n.x+=n.v*e,Math.abs(t-n.x)+Math.abs(n.v)*.05>.0015);var Rn=17,Gi=6.2,Xr=9.7,Wr=3.1,on=new V,ki=new V;function $c(n){let t=n.y/Gi,e=(Gi+n.z)*Math.sin(t),i=(Gi+n.z)*Math.cos(t)-Gi,r=n.x/Rn;return n.set((Rn+i)*Math.sin(r),e,(Rn+i)*Math.cos(r)-Rn)}function fl(n){let t=n.attributes.position,e=n.attributes.normal;for(let i=0;i<t.count;i++){on.fromBufferAttribute(t,i),ki.fromBufferAttribute(e,i);let r=on.y/Gi,a=on.x/Rn,l=ki.y*Math.cos(r)+ki.z*Math.sin(r),u=-ki.y*Math.sin(r)+ki.z*Math.cos(r);e.setXYZ(i,ki.x*Math.cos(a)+u*Math.sin(a),l,-ki.x*Math.sin(a)+u*Math.cos(a)),$c(on),t.setXYZ(i,on.x,on.y,on.z)}return n.computeBoundingSphere(),n}var mx=new ol(.6,18);function Hr(n,t,e=.03,i=0,r=2,a=10){let l=new En(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:r,curveSegments:a});return[0,1].map(u=>{let h={position:[],normal:[],uv:[]};l.groups.filter(p=>p.materialIndex===u).forEach(p=>{for(let _ in h){let g=l.attributes[_];for(let x=p.start*g.itemSize,v=(p.start+p.count)*g.itemSize;x<v;x++)h[_].push(g.array[x])}});let f=new Fe;for(let p in h)f.setAttribute(p,new me(h[p],p==="uv"?2:3));return f=mx.modify(f),f.translate(0,0,i),l.dispose(),f})}function dl(n,t,e){let i=n.attributes.position,r=[];for(let a=0;a<i.count;a++)r.push(i.getX(a)/t+.5,i.getY(a)/e+.5);return n.setAttribute("uv",new me(r,2)),n}function pl(n,t,e){let i=new pn,r=-n/2,a=-t/2;return i.moveTo(r+e,a),i.lineTo(r+n-e,a),i.absarc(r+n-e,a+e,e,-Math.PI/2,0),i.lineTo(r+n,a+t-e),i.absarc(r+n-e,a+t-e,e,0,Math.PI/2),i.lineTo(r+e,a+t),i.absarc(r+e,a+t-e,e,Math.PI/2,Math.PI),i.lineTo(r,a+e),i.absarc(r+e,a+e,e,Math.PI,Math.PI*1.5),i}var Vi=1e3;function gx(n,t){let e=[],i=0;for(let r of t){let a=n[r];if(!a)continue;let l=null,u=0,h=0,f=a.p.split(" ");for(let p=0;p<f.length;){let _=f[p++],g=()=>+f[p++];if(_==="M")l&&e.push(l),u=g(),h=g(),l=[[i+u,h]];else if(_==="L")u=g(),h=g(),l.push([i+u,h]);else if(_==="Q"||_==="C"){let x=g(),v=g(),P=g(),M=g(),y=_==="C",L=y?g():0,O=y?g():0;for(let I=1;I<=7;I++){let D=I/7,w=1-D;l.push(y?[i+w**3*u+3*w*w*D*x+3*w*D*D*P+D**3*L,w**3*h+3*w*w*D*v+3*w*D*D*M+D**3*O]:[i+w*w*u+2*w*D*x+D*D*P,w*w*h+2*w*D*v+D*D*M])}[u,h]=y?[L,O]:[P,M]}else p++}l&&e.push(l),i+=a.a}return e}function _x(n){let t=new Ve.default.Clipper,e=new Ve.default.Paths;return t.AddPaths(n,Ve.default.PolyType.ptSubject,!0),t.Execute(Ve.default.ClipType.ctUnion,e,Ve.default.PolyFillType.pftNonZero,Ve.default.PolyFillType.pftNonZero),Ve.default.Clipper.CleanPolygons(e,2)}function vf(n,t){let e=new Ve.default.ClipperOffset(2,4),i=new Ve.default.Paths;return e.AddPaths(n,Ve.default.JoinType.jtRound,Ve.default.EndType.etClosedPolygon),e.Execute(i,t*Vi),i}function jc(n,t){let e=new Ve.default.Clipper,i=new Ve.default.PolyTree,r=[];e.AddPaths(n,Ve.default.PolyType.ptSubject,!0),e.Execute(Ve.default.ClipType.ctUnion,i,Ve.default.PolyFillType.pftNonZero,Ve.default.PolyFillType.pftNonZero);let a=u=>u.map(h=>new xt(h.X/Vi,h.Y/Vi)),l=u=>u.Childs().forEach(h=>{if(h.Contour().length<3)return;let f=new pn(a(h.Contour()));h.Childs().forEach(p=>{p.Contour().length>2&&(!t||Math.abs(Ve.default.Clipper.Area(p.Contour()))/Vi/Vi>t)&&f.holes.push(new Qn(a(p.Contour()))),l(p)}),r.push(f)});return l(i),r}function Sf(n,t){let e=t.extra!=="none",i=e?6.5:8.9,r=(e?1.08:0)+(t.x||0),a=gx(n,t.name.trim()),l=a.flatMap(O=>O.map(I=>I[0])),u=a.flatMap(O=>O.map(I=>I[1]));if(!l.length)return null;let h=Math.min(...l),f=Math.max(...l),p=Math.min(...u),_=Math.max(...u),g=(h+f)/2,x=(p+_)/2,v=Math.min(Math.min((i-.3)/(f-h),2.32/(_-p),.0031)*(t.size||1),(i+.3)/(f-h),2.8/(_-p)),P=(f-h)*v/2,M=(_-p)*v/2,y=Math.max(-4.72+P,Math.min(4.72-P,r)),L=Math.max(-1.46+M,Math.min(1.46-M,t.y||0));return _x(a.map(O=>O.map(I=>({X:Math.round(((I[0]-g)*v+y)*Vi),Y:Math.round(((I[1]-x)*v+L)*Vi)}))))}var Mf=n=>{let t=new pn;return t.moveTo(0,-.62*n),t.bezierCurveTo(-1.15*n,.05*n,-.62*n,.92*n,0,.36*n),t.bezierCurveTo(.62*n,.92*n,1.15*n,.05*n,0,-.62*n),t};function xx(n,t,e=100){let i=e/Xr,r=6,a=Wr*i,l=t[n.font]||t.brush,u=n.name.trim()?Sf(l,n):null,h=[["Front",[pl(Xr,Wr,.36)]]];u&&n.back!=="none"&&h.push(["Edge",jc(vf(u,.125),.03)]),u&&h.push(["Letters",jc(u)]),n.extra==="heart"&&h.push(["Heart",[Mf(1.02)]]);let f=x=>+x.toFixed(3),p=x=>"M"+x.map(v=>`${f((v.x+Xr/2)*i)} ${f((Wr/2-v.y)*i)}`).join("L")+"Z",_=h.length*(a+r)+r,g=e+r*2;return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${f(g)}mm" height="${f(_)}mm" viewBox="0 0 ${f(g)} ${f(_)}">
${h.map(([x,v],P)=>`<g id="${x}" transform="translate(${r} ${f(r+P*(a+r))})" fill="none" stroke="#FF0000" stroke-width="0.1"><title>${x}</title>${v.map(M=>`<path d="${p(M.getPoints(24))}${M.holes.map(y=>p(y.getPoints(24))).join("")}"/>`).join("")}</g>`).join(`
`)}
</svg>
`}function yx(n,{fonts:t,options:e,design:i,onReady:r,spin:a=!1,interactive:l=!0}){let u=()=>!1,h=()=>{},f=ul(n,{bg:e.stage||"#F3EDE6",floor:-2.86,reach:9,key:[-7,11,10],tick:A=>u(A),place:()=>h()}),{scene:p,cam:_,renderer:g,cv:x}=f,v=new Le;v.position.y=.25,p.add(v);let P={},M=g.capabilities.getMaxAnisotropy(),y=(A,nt=!0,dt)=>{let j=new Pi(A);return nt&&(j.colorSpace=He),j.anisotropy=M,dt&&(j.wrapS=j.wrapT=ls),j},L=(A,nt)=>P[A]||=nt(),O=A=>new tn({roughness:.62,metalness:0,envMapIntensity:.8,...A}),I=A=>O({map:L("w"+A,()=>y(_f(A),!0,!0)),roughness:.72}),D=(A,nt)=>A==="wood"?I("light"):A==="walnut"?I("walnut"):O({color:nt[A]?.[1]||"#fff",map:L("pg",()=>y(Jc(),!0,!0)),bumpMap:L("pb",()=>y(Jc(),!1,!0)),bumpScale:.5,roughness:.52}),w=O({color:"#4A2C18",roughness:.85}),S=new tn({color:"#D9B25C",metalness:1,roughness:.28}),R=A=>O({color:A,roughness:.78});function k(A){let nt={clear:["#DCE6E8",.4,.05],sage:["#8A9E8F",1,.42],blush:["#DFA7A2",1,.4],lavender:["#B79DBB",1,.36],cream:["#EFE4C9",1,.3],tortoise:["#ffffff",1,.1],black:["#171514",1,.16]}[A]||["#fff",1,.3];return A==="clear"?new Pn({color:"#F4F8F8",transmission:1,thickness:.35,ior:1.42,roughness:.06,attenuationColor:"#E4EEEE",attenuationDistance:6,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.7,specularIntensity:1}):new Pn({color:nt[0],transparent:nt[1]<1,opacity:nt[1],roughness:nt[2],clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:A==="clear"?2.1:1,map:A==="tortoise"?L("tort",()=>y(xf(),!0,!0)):null,side:A==="clear"?Xe:zn,depthWrite:A!=="clear"})}let F=(A,nt,dt=v,j={})=>{let K=new Pe(A,nt);return K.castShadow=j.cast!==!1,K.receiveShadow=!0,dt.add(K),K},H=new Le,X=[];v.add(H);let B=A=>{let nt=F(A,null,H);return X.push(nt),nt};function Y(A,nt){Hr(pl(10.35,3.62,.5),.2,.09,-.34,4).forEach(K=>{fl(K),dl(K,7,3.5),A.add(B(K))});let dt=new pn;dt.moveTo(.12,0),dt.bezierCurveTo(.16,-.62,-.18,-1.2,-1.42,-1.36),dt.quadraticCurveTo(-1.62,-1.36,-1.52,-1.2),dt.bezierCurveTo(-.62,-1.02,-.34,-.55,-.3,0),dt.closePath();for(let K=0;K<8;K++){let Bt=(K-3.5)*1.22+nt;if(Math.abs(Bt)>4.8)continue;let mt=new En(dt,{depth:.42,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:3,curveSegments:14});if(mt.translate(0,0,-.21),mt.rotateY(-Math.PI/2),mt.scale(-1,1,1),!mt.index){let q=mt.attributes.position.array,_t=mt.attributes.normal.array;for(let ut=0;ut<q.length;ut+=9)for(let It of[q,_t])for(let Ct=0;Ct<3;Ct++){let ht=It[ut+3+Ct];It[ut+3+Ct]=It[ut+6+Ct],It[ut+6+Ct]=ht}}let N=cf(mt,.7),T=B(N);$c(on.set(Bt,-1.62,-.24)),T.position.copy(on),T.rotation.y=Bt/Rn,A.add(T)}let j=new Le;Hr(pl(3,1.75,.42),.16,.07,0,3).forEach(K=>{dl(K,7,3.5),j.add(B(K))}),j.position.set(0,2.32,-.72),j.rotation.x=.2,A.add(j);for(let K of[-.95,.95]){let Bt=new rr(.15,.5,6,12);Bt.rotateX(Math.PI/2);let mt=B(Bt);mt.position.set(K,1.62,-.98),A.add(mt)}}let J=new Le,et=new Le,Z=new Le;Z.position.set(0,1.62,-1.375),H.add(J,Z),Z.add(et),Y(J,0),Y(et,.61),et.rotation.y=Math.PI,et.position.set(0,-1.62,-1.375);{let A=[];for(let dt=0;dt<=220;dt++){let j=dt/220;A.push(new V(-.6+1.2*j,1.62+.2*Math.sin(j*56),-1.375+.2*Math.cos(j*56)))}F(new Ii(new fi(A),330,.035,6),S);let nt=F(new ui(.05,.05,2.3,12),S);nt.rotation.z=Math.PI/2,nt.position.set(0,1.62,-1.375)}let[at,Q]=Hr(pl(Xr,Wr,.36),.1,.025,-.01).map(fl);dl(at,1,1);{let A=at.attributes.position,nt=[];for(let dt=0;dt<A.count;dt++){let j=Math.atan2(A.getX(dt),Rn+A.getZ(dt)),K=Math.hypot(A.getX(dt),Rn+A.getZ(dt))-Rn,Bt=Math.atan2(A.getY(dt),Gi+K);nt.push(j*Rn/Xr+.5,Bt*Gi/Wr+.5)}at.setAttribute("uv",new me(nt,2))}let lt=F(at,O({})),Tt=F(Q,w);Tt.castShadow=!1;let Pt=new Le;v.add(Pt);let Kt=[];function st(A,nt){let dt=new Le;if(A==="none")return dt;let j=(K,Bt,mt)=>new En(K,{depth:Bt,bevelEnabled:!0,bevelThickness:mt,bevelSize:mt,bevelOffset:-mt*.5,bevelSegments:7,curveSegments:20});if(A==="bow"){let K=R("#E09A93");Kt.push(K);for(let mt of[-1,1]){let Ft=new pn;Ft.moveTo(0,0),Ft.bezierCurveTo(.25*mt,.5,.95*mt,.78,1.12*mt,.5),Ft.quadraticCurveTo(1.22*mt,0,1.12*mt,-.5),Ft.bezierCurveTo(.95*mt,-.78,.25*mt,-.5,0,0);let N=F(j(Ft,.06,.15),K,dt);N.position.z=.14;let T=new pn;T.moveTo(0,0),T.bezierCurveTo(.1*mt,-.5,.32*mt,-.9,.5*mt,-1.22),T.lineTo(.66*mt,-.98),T.lineTo(.92*mt,-1.02),T.bezierCurveTo(.66*mt,-.6,.4*mt,-.25,.1*mt,.05);let q=F(j(T,.03,.08),K,dt);q.position.z=.06}let Bt=F(new mn(.24,28,20),K,dt);Bt.scale.set(1,1.15,.85),Bt.position.z=.32,dt.scale.setScalar(.92),dt.position.y=.2}else if(A==="flowers"){let K=(mt,Ft,N,T,q,_t)=>{let ut=R(T),It=R(q);Kt.push(ut,It);for(let ht=0;ht<2;ht++)for(let ft=0;ft<_t;ft++){let Nt=(ft+ht*.5)*6.283/_t,jt=F(new mn(N*.36,18,12),ut,dt),G=N*(ht?.38:.62);jt.scale.set(1.25,.8,.34),jt.rotation.z=Nt,jt.position.set(mt+Math.cos(Nt)*G,Ft+Math.sin(Nt)*G,.08+ht*.09)}let Ct=F(new mn(N*.24,18,12),It,dt);Ct.position.set(mt,Ft,.22),Ct.scale.z=.6},Bt=R("#7E9A7C");Kt.push(Bt);for(let[mt,Ft,N]of[[-.78,-.62,3.9],[.82,-.5,-.5],[.1,.98,1.5],[-.88,.5,2.6]]){let T=F(new mn(.3,16,12),Bt,dt);T.scale.set(1.35,.55,.22),T.rotation.z=N,T.position.set(mt,Ft,.05)}K(-.36,.3,.62,"#D9707F","#F0C04E",7),K(.48,.22,.48,"#FFF9F0","#E9B23C",8),K(.05,-.6,.5,"#B49CCB","#F6E3A6",7)}else{let[K,Bt]=Hr(Mf(1.02),.12,.03,.1),mt=O({color:nt,roughness:.4});Kt.push(mt),F(K,mt,dt),F(Bt,w,dt)}return dt}let Rt="",zt=null;function $t(A){let nt=JSON.stringify(A);if(nt===Rt)return;let dt=zt||{};if(Rt=nt,zt={...A},A.claw!==dt.claw){H.userData.m?.dispose();let mt=H.userData.m=k(A.claw);X.forEach(Ft=>{Ft.material=mt;let N=A.claw==="clear";Ft.castShadow=!N,f.soft[N?"add":"delete"](Ft)})}if(A.front!==dt.front||A.own!==dt.own){let mt=L("f"+A.front+(A.front==="own"?A.own:""),()=>{let Ft=A.front==="own"?{color:e.own()}:gf(A.front);return{map:y(Ft.color),bump:Ft.cut?y(Ft.height,!1):null}});lt.material.dispose(),lt.material=O({map:mt.map,bumpMap:mt.bump,bumpScale:mt.bump?2.4:0,roughness:.66})}Pt.traverse(mt=>mt.geometry?.dispose()),Pt.clear(),Kt.forEach(mt=>mt.dispose()),Kt=[];let j=A.extra!=="none",K=A.name.trim(),Bt=t[A.font]||t.brush;if(K){let mt=Sf(Bt,A);if(mt){let Ft=A.back==="none"?.11:.21,N=(T,q,_t,ut,It)=>{let[Ct,ht]=Hr(jc(T,It),q,.022,_t);dl(Ct,6,3),fl(Ct),fl(ht),Kt.push(ut),F(Ct,ut,Pt),F(ht,w,Pt)};A.back!=="none"&&N(vf(mt,.125),.085,.11,D(A.back,e.backs),.03),N(mt,.11,Ft,D(A.color,e.colors))}}if(j){let mt=st(A.extra,e.colors[A.color==="wood"?"red":A.color][1]);$c(on.set(K?-3.6:0,0,.1)),mt.position.x+=on.x,mt.position.y+=on.y,mt.position.z+=on.z,mt.rotation.y=on.x/Rn,Pt.add(mt)}zt&&dt.name!==void 0&&!Gr()&&(yt.x=1,yt.v=0),bt()}let Lt=new V(0,.1,-.7),Xt=new rl(_,x);Xt.target.copy(Lt),Xt.enablePan=!1,Xt.enableZoom=!1,Xt.enableDamping=!0,Xt.dampingFactor=.08,Xt.minPolarAngle=.75,Xt.maxPolarAngle=1.75,Xt.rotateSpeed=.75,Xt.enabled=l,x.style.touchAction="pan-y";let Vt=1,At=-.34,Ot=1.4,Zt=null,rt=a,ct=0,yt={x:0,v:0},Ut={x:0,v:0},bt=()=>f.wake(),ee=Gr(),Wt=()=>{let A=Math.tan(_.fov*Math.PI/360);return Math.max(12.7/(2*A*_.aspect),7.6/(2*A))/Vt+1.2};h=()=>{_.position.set(Lt.x+Wt()*Math.sin(Ot)*Math.sin(At),Lt.y+Wt()*Math.cos(Ot),Lt.z+Wt()*Math.sin(Ot)*Math.cos(At)),_.lookAt(Lt)};let fe={front:[0,1.5],angle:[-.34,1.4],side:[-1.12,1.36],back:[Math.PI-.25,1.32],top:[-.1,.85]};u=A=>{let nt=!1;if(Zt){let j=Zt[0]-At;j=Math.atan2(Math.sin(j),Math.cos(j));let K=1-Math.exp(-A*7),Bt=Zt[2]-Vt;At+=j*K,Ot+=(Zt[1]-Ot)*K,Vt+=Bt*K,Math.abs(j)+Math.abs(Zt[1]-Ot)+Math.abs(Bt)<.002?Zt=null:nt=!0,h()}else rt&&(At+=A*.5,h(),nt=!0);let dt=_.position.clone();return Xt.update(),Zt||(At=Xt.getAzimuthalAngle(),Ot=Xt.getPolarAngle()),dt.distanceToSquared(_.position)>1e-6&&(nt=!0),Vr(yt,0,A,260,19)&&(nt=!0),Pt.position.z=Math.max(-.02,yt.x*.9),ct>0&&(ct-=A,nt=!0),Vr(Ut,ct>0?.52:0,A,150,13)&&(nt=!0),Z.rotation.x=Math.max(-.02,Ut.x),nt},Xt.addEventListener("start",()=>{Zt=null,rt=!1,n.dispatchEvent(new CustomEvent("gx-drag")),bt()}),Xt.addEventListener("change",bt);let ge=A=>{rt=!1,Zt=A,ee&&([At,Ot,Vt]=A,Zt=null,h()),bt()},ve={set:$t,view:A=>ge([...fe[A],Vt]),zoom:A=>ge([At,Ot,Math.min(1.9,Math.max(.8,Vt*A))]),turn:(A,nt)=>ge([At+A,Math.min(1.7,Math.max(.8,Ot+nt)),Vt]),spin:A=>{rt=A,bt()},get spinning(){return rt},squeeze:()=>{ct=.32,bt()},snapshot(A,nt,dt="angle",j=20){let K=[At,Ot,Vt],Bt=Zt;Zt=null,yt.x=0,Pt.position.z=0,[At,Ot]=fe[dt],Vt=1;let mt=f.photo(A,nt,j);return[At,Ot,Vt]=K,Zt=Bt,f.size(),mt},dispose(){Xt.dispose(),Object.values(P).forEach(A=>A.map?(A.map.dispose(),A.bump?.dispose()):A.dispose()),f.dispose()}};return $t(i),f.size(),r?.(ve),ve}var bf=1.72,ml=1.06,Qc=.9,Yr=n=>new V((n%3-1)*bf,0,((n/3|0)-.5)*bf),qr=(n,t,e,i=pn)=>{let r=new i,a=-n/2,l=-t/2;return r.moveTo(a+e,l),r.lineTo(a+n-e,l),r.absarc(a+n-e,l+e,e,-Math.PI/2,0),r.lineTo(a+n,l+t-e),r.absarc(a+n-e,l+t-e,e,0,Math.PI/2),r.lineTo(a+e,l+t),r.absarc(a+e,l+t-e,e,Math.PI/2,Math.PI),r.lineTo(a,l+e),r.absarc(a+e,l+e,e,Math.PI,Math.PI*1.5),r};function vx(n,t,e,i=.9,r=.1){let a=new En(qr(n,n,e),{depth:t-r*2,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:7,curveSegments:12});a.rotateX(-Math.PI/2),a.translate(0,r,0);let l=a.attributes.position;for(let u=0;u<l.count;u++){let h=i+(1-i)*l.getY(u)/t;l.setX(u,l.getX(u)*h),l.setZ(u,l.getZ(u)*h)}return a}function Sx(n,t,e,i=.9){let r=(p,_,g=n)=>qr(g*p,g*p,e*p).getPoints(10).map(x=>[x.x,_,x.y]),a=[r(1,t),r(.97,t*.7),r(i+.02,.12),r(i-.03,.03),r(i-.12,0),r(1,0).map(()=>[0,0,0])],l=[],u=[],h=a[0].length;a.forEach(p=>p.forEach(_=>l.push(..._)));for(let p=0;p<a.length-1;p++)for(let _=0;_<h-1;_++){let g=p*h+_;u.push(g,g+h,g+1,g+1,g+h,g+h+1)}let f=new Fe;return f.setAttribute("position",new me(l,3)),f.setIndex(u),f.computeVertexNormals(),f}var Mx=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.);}`;function bx(){let n={uA:{value:new oe("#fff")},uB:{value:new oe("#fff")},uMix:{value:0},uTwist:{value:0},uHeat:{value:0},uRip:{value:0},uTime:{value:0},uSeed:{value:0}},t=new Pn({roughness:.55,clearcoat:.15,clearcoatRoughness:.45,sheen:.25,sheenRoughness:.6,sheenColor:new oe("#fff")});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vO=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;uniform vec3 uA,uB;uniform float uMix,uTwist,uHeat,uRip,uTime,uSeed;`+Mx).replace("#include <color_fragment>",`
        vec2 c=vW.xz;float rr=length(c),an=uTwist*(2.6-rr*1.9);c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;
        vec3 q=vec3(c.x*1.5,vW.y*.55,c.y*1.5)+uSeed;float w=fbm(q+1.6*vec3(fbm(q+4.),0.,fbm(q*1.2+9.)));
        float lim=mix(.86,.5,uMix*2.);float k=uMix<=0.?0.:smoothstep(lim-.045,lim+.045,w+.12*(w-.5));
        vec3 wax=mix(uA,uB,k);wax*=1.+.05*(fbm(vW*7.+uSeed)-.5)*(1.-uHeat);wax=mix(wax,wax*wax*1.04,uHeat*.45);diffuseColor.rgb=wax;`).replace("#include <normal_fragment_maps>",`
        if(vO.y>.6){float d=length(vW.xz);float a=uRip*.32*sin(d*19.-uTime*17.)*exp(-d*1.6);vec2 g=d>.001?vW.xz/d*a:vec2(0.);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
        else normal=normalize(normal+.05*(1.-uHeat)*(vec3(n3(vW*9.),n3(vW*9.+5.),n3(vW*9.+9.))-.5));`)},t.userData.u=n,t}var Tf=()=>new Pn({color:"#FFFBF6",roughness:.28,clearcoat:1,clearcoatRoughness:.08,side:Xe});function Tx(n,{stage:t="#E9EEE8",label:e,onReady:i,sound:r=()=>{}}){let a=Gr(),l=a?6:1,u=()=>!1,h=()=>{},f=ul(n,{bg:t,fov:26,reach:7.5,key:[-6,11,4],tick:A=>u(A),place:()=>h()}),{scene:p,cam:_}=f,g=new Pn({color:"#F2F7F6",transparent:!0,opacity:.13,roughness:.05,clearcoat:1,envMapIntensity:2.4,side:Xe,depthWrite:!1}),x=g.clone();x.opacity=.24;let v=(A,nt,dt,j)=>{let K=new Pe(A,nt);return K.receiveShadow=!j,j?f.soft.add(K):K.castShadow=!0,dt.add(K),K},P=new Le;p.add(P);let M=Sx(1.5,ml,.26),y=A=>{let nt=qr(5.56,3.84,.34);if(A)for(let j=0;j<6;j++){let K=Yr(j),Bt=new Qn;qr(1.5,1.5,.26).getPoints(8).reverse().forEach((Ft,N)=>N?Bt.lineTo(Ft.x+K.x,Ft.y-K.z):Bt.moveTo(Ft.x+K.x,Ft.y-K.z)),nt.holes.push(Bt)}let dt=new En(nt,{depth:.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3,curveSegments:16});return dt.rotateX(-Math.PI/2),dt};for(let A=0;A<6;A++)v(M,g,P,!0).position.copy(Yr(A));v(y(!0),x,P,!0).position.y=ml-.01;let L=new Le;L.position.set(0,ml+.05,-1.92),P.add(L);{let A=new Le;A.position.z=1.92,L.add(A),v(y(!1),x,A,!0);let nt=new En(qr(5.1,3.4,.3),{depth:.02,bevelEnabled:!0,bevelThickness:.13,bevelSize:.13,bevelSegments:6,curveSegments:14});nt.rotateX(-Math.PI/2),v(nt,g,A,!0).position.y=.14}let O=document.createElement("canvas");O.width=1240,O.height=760;let I=new Pi(O);I.colorSpace=He,I.anisotropy=8;let D=new Pe(new Bn(3.1,1.9),new tn({map:I,roughness:.8,side:Xe}));D.rotation.x=-Math.PI/2,D.position.set(0,.31,1.92),f.soft.add(D),D.receiveShadow=!0,L.add(D);let w=-1.95,S={x:w,v:0},R=!1,k=!1;L.rotation.x=w,L.visible=!1;let F=vx(1.4,Qc,.22),H=[...Array(6)].map((A,nt)=>{let dt=new Le,j=bx(),K=v(F,j,dt);j.userData.u.uSeed.value=nt*3.7,dt.position.copy(Yr(nt)),dt.position.y=.06,dt.visible=!1,P.add(dt);let Bt=new Le;return dt.add(Bt),{g:dt,c:K,m:j,u:j.userData.u,tops:Bt,level:0,mix:0,heat:0,rip:0,grow:0,mixTo:0,lift:{x:0,v:0},fly:-1,bits:[]}}),X=new Le,B=new Le;X.add(B),p.add(X);{let A=new mr([[0,0],[.62,0],[.7,.06],[.72,.2],[.68,1.25],[.66,1.62],[.7,1.68]].map(j=>new xt(...j)),72),nt=A.attributes.position;for(let j=0;j<nt.count;j++){let K=nt.getX(j),Bt=nt.getY(j),mt=nt.getZ(j),Ft=Math.atan2(mt,-K),N=Math.exp(-Ft*Ft*9)*Math.max(0,(Bt-1.05)/.63)**1.6;nt.setX(j,K-N*.42),nt.setZ(j,mt*(1-N*.35)),nt.setY(j,Bt+N*.1)}A.computeVertexNormals(),v(A,Tf(),B);let dt=new fi([[.66,1.45,0],[1.05,1.5,0],[1.25,1.1,0],[1.1,.6,0],[.7,.42,0]].map(j=>new V(...j)));v(new Ii(dt,40,.075,10),Tf(),B)}let Y=new Pn({color:"#fff",roughness:.1,clearcoat:1}),J=v(new or(.655,48),Y,B);J.rotation.x=-Math.PI/2,J.position.y=1.36,J.castShadow=!1;let et=v(new ui(1,.72,1,18,1),Y,p);et.visible=!1;let Z=new V(-1.1,1.72,0),at=new V(5.6,0,1.4),Q=at.clone(),lt=new V,Tt=0,Pt=(()=>{let A=new mn(.12,10,8);A.scale(1,.16,.55);let nt=A.attributes.position;for(let dt=0;dt<nt.count;dt++)nt.setY(dt,nt.getY(dt)+nt.getX(dt)**2*2.2);return A.computeVertexNormals(),A})(),Kt=new mn(.045,10,8);Kt.scale(1.5,.8,.8);let st=new ui(.032,.032,.006,6),Rt={petals:[Pt,()=>new tn({roughness:.85,side:Xe}),15,["#D98C93","#E7B2AE","#C2707C","#F0D3C8"],1],lavender:[Kt,()=>new tn({roughness:.9}),34,["#8C76A8","#A48FC0","#6F5C8D","#9AA37C"],1],shimmer:[st,()=>new tn({metalness:1,roughness:.22}),90,["#E5BE6A","#F2DCA0","#D9A548"],.8]},zt=new Ee,$t=new $e,Lt=new V,Xt=new V,Vt=new Sn;function At(A,nt,dt){if(Ot(A),!Rt[nt])return;let[j,K,Bt,mt,Ft]=Rt[nt],N=new Ei(j,K(),Bt);N.castShadow=N.receiveShadow=!0,N.frustumCulled=!1,A.tops.add(N),A.bits=[];for(let T=0;T<Bt;T++){let q=Math.sqrt(Math.random())*.54,_t=Math.random()*6.283;A.bits.push({x:Math.cos(_t)*q,z:Math.sin(_t)*q,y:dt?0:1.7+Math.random()*1.1+T/Bt*1.3,v:0,rx:(Math.random()-.5)*.5,ry:Math.random()*6.3,rz:(Math.random()-.5)*.5,s:Ft*(.75+Math.random()*.5),b:0}),N.setColorAt(T,new oe(mt[T%mt.length]))}A.inst=N,Zt(A,0)}function Ot(A){A.inst?.material.dispose(),A.inst?.dispose(),A.tops.clear(),A.inst=null,A.bits=[]}function Zt(A,nt){if(!A.inst)return!1;let dt=!1,j=Qc+.012;return A.bits.forEach((K,Bt)=>{(K.y>0||K.v>0)&&(dt=!0,K.v-=15*nt,K.y+=K.v*nt,K.ry+=nt*5,K.y<=0&&(K.y=0,K.b++<2&&K.v<-1?K.v*=-.28:K.v=0));let mt=Math.min(1,K.y);zt.compose(Lt.set(K.x,j+K.y,K.z),$t.setFromEuler(Vt.set(K.rx*(1+mt*5),K.ry,K.rz*(1+mt*5))),Xt.setScalar(K.s)),A.inst.setMatrixAt(Bt,zt)}),A.inst.instanceMatrix.needsUpdate=!0,dt}let rt=[],ct=null,yt=0,Ut=-1,bt=new oe;function ee(A){let nt=H[A.i];ct={...A,t:0,phase:"go",c:nt,second:nt.level>.5},bt.set(A.color),ct.second?(nt.mix>.02&&nt.u.uA.value.lerp(nt.u.uB.value,.5),nt.u.uB.value.copy(bt),nt.mix=0,nt.u.uTwist.value=0,Ot(nt)):(nt.u.uA.value.copy(bt),nt.u.uMix.value=0,nt.mix=0,nt.u.uTwist.value=0),Y.color.copy(bt).multiply(bt).lerp(bt,.55)}function Wt(A){let nt=(1+Math.min(rt.length,5)*.3)*l;A*=nt,!ct&&rt.length&&ee(rt.shift());let dt=new V,j=ct?.c,K=0;if(ct){yt=0;let N=Yr(ct.i);dt.set(N.x+1.72,1.55,N.z),K=ct.phase==="pour"?1.02:ct.phase==="go"?.55:.3}else yt+=A,dt.copy(yt>.35?at:Q);let Bt=1-Math.exp(-A*(ct?9:4.5));Q.lerp(dt,Bt);let mt=ct?0:Math.max(0,Math.sin(Math.min(1,yt)*Math.PI)*.02);X.position.copy(Q),X.position.y+=mt,Tt+=(K-Tt)*(1-Math.exp(-A*11)),B.rotation.z=Tt,J.rotation.y=0;let Ft=Q.distanceTo(dt)>.012||Math.abs(K-Tt)>.004;if(ct){Ft=!0,ct.t+=A,X.updateMatrixWorld(!0),lt.copy(Z),B.localToWorld(lt);let N=.06+Math.max(.03,j.level*Qc),T=ct.second?.7:1.05;if(ct.phase==="go"&&Math.hypot(Q.x-dt.x,Q.z-dt.z)<.07)ct.phase="pour",ct.t=0;else if(ct.phase==="pour"){let q=ct.t-.1;if(q>0){ct.rang||(ct.rang=!0,r("pour",T/nt));let _t=Math.min(1,q/.13),ut=Math.max(0,(q-T)/.13),It=lt.y-(lt.y-N)*ut,Ct=lt.y-(lt.y-N)*_t,ht=.075+.008*Math.sin(ct.t*38);if(et.visible=ut<1,et.position.set(lt.x,(It+Ct)/2,lt.z),et.scale.set(ht,Math.max(.01,It-Ct),ht),_t>=1&&ut<1){j.g.visible=!0,j.heat=1,j.rip=1;let ft=Math.min(1,(q-.13)/T);ct.second?(j.mix=.5*ft,j.u.uTwist.value=ft*1.5):j.level=Math.max(j.level,ft)}ut>=1&&(j.level=1,ct.second&&(j.mix=.5),et.visible=!1,ct.phase="done",ct.t=0,r("plop"),n.dispatchEvent(new CustomEvent("wax-poured",{detail:ct.i})))}}else ct.phase==="done"&&(rt.length||ct.t>.12)&&(ct=null)}return Ft||rt.length>0}u=A=>{let nt=Wt(A);H.forEach((j,K)=>{if(j.fly>=0){j.fly+=A*l;let Bt=j.fly/.55;j.g.position.y=.06+Math.sin(Math.min(1,Bt)*1.9)*2.3,j.g.rotation.set(Bt*2.2,Bt*1.6,Bt*.8),j.g.scale.setScalar(Math.max(.001,1-Math.max(0,Bt-.45)/.55)),nt=!0,Bt>=1&&(j.fly=-1,j.g.visible=!1,j.level=0,j.mix=0,j.lift.x=j.lift.v=0,j.g.rotation.set(0,0,0),j.g.scale.setScalar(1),j.g.position.y=.06,Ot(j));return}if(j.level>0){j.c.scale.y=Math.max(.03,j.level),j.heat>0&&ct?.c!==j&&(j.heat=Math.max(0,j.heat-A*.5*l),nt=!0),j.rip>0&&(ct?.c!==j&&(j.rip=Math.max(0,j.rip-A*1.1*l)),j.u.uTime.value+=A,j.mix>0&&j.heat>.2&&(j.u.uTwist.value+=A*j.heat*.35),nt=!0);let Bt=j.heat*j.heat*(3-2*j.heat);j.u.uHeat.value=Bt,j.u.uRip.value=j.rip,j.u.uMix.value=j.mix,j.m.roughness=.56-.46*Bt,j.m.clearcoat=.15+.85*Bt,j.m.clearcoatRoughness=.45-.4*Bt}Vr(j.lift,K===Ut&&j.level===1&&!R?.1:0,A,240,17)&&(nt=!0),j.g.position.y=.06+j.lift.x,Zt(j,A*l)&&(nt=!0)});let dt=R?0:w;return(Math.abs(S.x-dt)>.001||Math.abs(S.v)>.01)&&(nt=!0,S.v+=(R?1:-1)*15*(R?.6+(S.x-w):1)*A*l,S.x+=S.v*A,(R?S.x>=0:S.x<=w)&&(S.x=dt,Math.abs(S.v)>.9?(S.v*=-.16,R&&!k&&(k=!0,r("snap"))):S.v=0),L.rotation.x=S.x,L.visible=R||S.x>w+.02),nt};let fe=0;h=()=>{let A=_.aspect,nt=Math.tan(_.fov*Math.PI/360),dt=Math.max((A<1.1?6.3:8.2)/(2*nt*A),5.7/(2*nt)),j=fe===2?1.25:.9;_.position.set(0,.7+dt*Math.sin(j),dt*Math.cos(j)),_.lookAt(0,.55,-.05)};function ge(A,nt){let dt=O.getContext("2d");e(dt,O.width,O.height,A,nt),I.needsUpdate=!0,f.wake()}let ve={pour:(A,nt)=>{rt.push({i:A,color:nt}),f.wake()},busy:()=>!!ct||rt.length>0,top:(A,nt)=>{At(H[A],nt),r("sprinkle"),f.wake()},pop:A=>{let nt=H[A];nt.level&&nt.fly<0&&(nt.fly=0,r("pop"),f.wake())},hover:A=>{A!==Ut&&(Ut=A,f.wake())},lid:A=>{R=A,A&&(L.visible=!0),k=!1,f.wake()},write:ge,load(A){rt.length=0,ct=null,et.visible=!1,H.forEach((nt,dt)=>{let j=A[dt];nt.fly=-1,nt.g.rotation.set(0,0,0),nt.g.scale.setScalar(1),Ot(nt),nt.heat=0,nt.rip=0,nt.g.visible=!!j,nt.level=j?1:0,nt.c.scale.y=1,nt.mix=0,j&&(nt.u.uA.value.set(j.colors[0]),j.colors[1]&&(nt.u.uB.value.set(j.colors[1]),nt.mix=.5,nt.u.uTwist.value=1.9),j.top&&At(nt,j.top,!0)),nt.u.uMix.value=nt.mix,nt.u.uHeat.value=0,nt.u.uRip.value=0,nt.m.roughness=.56,nt.m.clearcoat=.15,nt.m.clearcoatRoughness=.45}),f.wake()},spots:()=>H.map((A,nt)=>{let dt=Yr(nt),j=[],K=[];for(let[Ft,N]of[[-.72,-.72],[.72,-.72],[.72,.72],[-.72,.72]])for(let T of[.3,ml]){let q=new V(dt.x+Ft,T,dt.z+N).project(_);j.push(q.x/2+.5),K.push(.5-q.y/2)}let Bt=Math.min(...j),mt=Math.min(...K);return{x:Bt,y:mt,w:Math.max(...j)-Bt,h:Math.max(...K)-mt}}),snapshot(A,nt,dt=20,j=1){let K=X.visible;X.visible=!1,fe=j;let Bt=f.photo(A,nt,dt);return fe=0,X.visible=K,f.size(),Bt},size:f.size,dispose:f.dispose};return f.size(),i?.(ve),ve}export{yx as createStudio,Tx as createWaxBar,xx as cutFile};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
