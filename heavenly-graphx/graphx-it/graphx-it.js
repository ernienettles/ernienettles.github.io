var Xf=Object.create;var ph=Object.defineProperty;var Wf=Object.getOwnPropertyDescriptor;var Yf=Object.getOwnPropertyNames;var qf=Object.getPrototypeOf,Zf=Object.prototype.hasOwnProperty;var Jf=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var $f=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Yf(t))!Zf.call(n,r)&&r!==e&&ph(n,r,{get:()=>t[r],enumerable:!(i=Wf(t,r))||i.enumerable});return n};var mh=(n,t,e)=>(e=n!=null?Xf(qf(n)):{},$f(t||!n||!n.__esModule?ph(e,"default",{value:n,enumerable:!0}):e,n));var hh=Jf((iS,Sl)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof Sl<"u"&&Sl.exports?(Sl.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var r={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?r.chrome=1:r.chrome=0,i.indexOf("chromium")!=-1?r.chromium=1:r.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?r.safari=1:r.safari=0,i.indexOf("firefox")!=-1?r.firefox=1:r.firefox=0,i.indexOf("firefox/17")!=-1?r.firefox17=1:r.firefox17=0,i.indexOf("firefox/15")!=-1?r.firefox15=1:r.firefox15=0,i.indexOf("firefox/3")!=-1?r.firefox3=1:r.firefox3=0,i.indexOf("opera")!=-1?r.opera=1:r.opera=0,i.indexOf("msie 10")!=-1?r.msie10=1:r.msie10=0,i.indexOf("msie 9")!=-1?r.msie9=1:r.msie9=0,i.indexOf("msie 8")!=-1?r.msie8=1:r.msie8=0,i.indexOf("msie 7")!=-1?r.msie7=1:r.msie7=0,i.indexOf("msie ")!=-1?r.msie=1:r.msie=0,n.biginteger_used=null;var o,l=0xdeadbeefcafe,u=(l&16777215)==15715070;function h(s,a,c){n.biginteger_used=1,s!=null&&(typeof s=="number"&&typeof a>"u"?this.fromInt(s):typeof s=="number"?this.fromNumber(s,a,c):a==null&&typeof s!="string"?this.fromString(s,256):this.fromString(s,a))}function f(){return new h(null,void 0,void 0)}function p(s,a,c,d,m,b){for(;--b>=0;){var C=a*this[s++]+c[d]+m;m=Math.floor(C/67108864),c[d++]=C&67108863}return m}function g(s,a,c,d,m,b){for(var C=a&32767,k=a>>15;--b>=0;){var B=this[s]&32767,ut=this[s++]>>15,Nt=k*B+ut*C;B=C*B+((Nt&32767)<<15)+c[d]+(m&1073741823),m=(B>>>30)+(Nt>>>15)+k*ut+(m>>>30),c[d++]=B&1073741823}return m}function _(s,a,c,d,m,b){for(var C=a&16383,k=a>>14;--b>=0;){var B=this[s]&16383,ut=this[s++]>>14,Nt=k*B+ut*C;B=C*B+((Nt&16383)<<14)+c[d]+m,m=(B>>28)+(Nt>>14)+k*ut,c[d++]=B&268435455}return m}u&&e=="Microsoft Internet Explorer"?(h.prototype.am=g,o=30):u&&e!="Netscape"?(h.prototype.am=p,o=26):(h.prototype.am=_,o=28),h.prototype.DB=o,h.prototype.DM=(1<<o)-1,h.prototype.DV=1<<o;var x=52;h.prototype.FV=Math.pow(2,x),h.prototype.F1=x-o,h.prototype.F2=2*o-x;var M="0123456789abcdefghijklmnopqrstuvwxyz",A=new Array,y,v;for(y=48,v=0;v<=9;++v)A[y++]=v;for(y=97,v=10;v<36;++v)A[y++]=v;for(y=65,v=10;v<36;++v)A[y++]=v;function P(s){return M.charAt(s)}function O(s,a){var c=A[s.charCodeAt(a)];return c??-1}function I(s){for(var a=this.t-1;a>=0;--a)s[a]=this[a];s.t=this.t,s.s=this.s}function D(s){this.t=1,this.s=s<0?-1:0,s>0?this[0]=s:s<-1?this[0]=s+this.DV:this.t=0}function E(s){var a=f();return a.fromInt(s),a}function S(s,a){var c;if(a==16)c=4;else if(a==8)c=3;else if(a==256)c=8;else if(a==2)c=1;else if(a==32)c=5;else if(a==4)c=2;else{this.fromRadix(s,a);return}this.t=0,this.s=0;for(var d=s.length,m=!1,b=0;--d>=0;){var C=c==8?s[d]&255:O(s,d);if(C<0){s.charAt(d)=="-"&&(m=!0);continue}m=!1,b==0?this[this.t++]=C:b+c>this.DB?(this[this.t-1]|=(C&(1<<this.DB-b)-1)<<b,this[this.t++]=C>>this.DB-b):this[this.t-1]|=C<<b,b+=c,b>=this.DB&&(b-=this.DB)}c==8&&(s[0]&128)!=0&&(this.s=-1,b>0&&(this[this.t-1]|=(1<<this.DB-b)-1<<b)),this.clamp(),m&&h.ZERO.subTo(this,this)}function R(){for(var s=this.s&this.DM;this.t>0&&this[this.t-1]==s;)--this.t}function z(s){if(this.s<0)return"-"+this.negate().toString(s);var a;if(s==16)a=4;else if(s==8)a=3;else if(s==2)a=1;else if(s==32)a=5;else if(s==4)a=2;else return this.toRadix(s);var c=(1<<a)-1,d,m=!1,b="",C=this.t,k=this.DB-C*this.DB%a;if(C-- >0)for(k<this.DB&&(d=this[C]>>k)>0&&(m=!0,b=P(d));C>=0;)k<a?(d=(this[C]&(1<<k)-1)<<a-k,d|=this[--C]>>(k+=this.DB-a)):(d=this[C]>>(k-=a)&c,k<=0&&(k+=this.DB,--C)),d>0&&(m=!0),m&&(b+=P(d));return m?b:"0"}function F(){var s=f();return h.ZERO.subTo(this,s),s}function W(){return this.s<0?this.negate():this}function Y(s){var a=this.s-s.s;if(a!=0)return a;var c=this.t;if(a=c-s.t,a!=0)return this.s<0?-a:a;for(;--c>=0;)if((a=this[c]-s[c])!=0)return a;return 0}function U(s){var a=1,c;return(c=s>>>16)!=0&&(s=c,a+=16),(c=s>>8)!=0&&(s=c,a+=8),(c=s>>4)!=0&&(s=c,a+=4),(c=s>>2)!=0&&(s=c,a+=2),(c=s>>1)!=0&&(s=c,a+=1),a}function Z(){return this.t<=0?0:this.DB*(this.t-1)+U(this[this.t-1]^this.s&this.DM)}function Q(s,a){var c;for(c=this.t-1;c>=0;--c)a[c+s]=this[c];for(c=s-1;c>=0;--c)a[c]=0;a.t=this.t+s,a.s=this.s}function st(s,a){for(var c=s;c<this.t;++c)a[c-s]=this[c];a.t=Math.max(this.t-s,0),a.s=this.s}function $(s,a){var c=s%this.DB,d=this.DB-c,m=(1<<d)-1,b=Math.floor(s/this.DB),C=this.s<<c&this.DM,k;for(k=this.t-1;k>=0;--k)a[k+b+1]=this[k]>>d|C,C=(this[k]&m)<<c;for(k=b-1;k>=0;--k)a[k]=0;a[b]=C,a.t=this.t+b+1,a.s=this.s,a.clamp()}function ot(s,a){a.s=this.s;var c=Math.floor(s/this.DB);if(c>=this.t){a.t=0;return}var d=s%this.DB,m=this.DB-d,b=(1<<d)-1;a[0]=this[c]>>d;for(var C=c+1;C<this.t;++C)a[C-c-1]|=(this[C]&b)<<m,a[C-c]=this[C]>>d;d>0&&(a[this.t-c-1]|=(this.s&b)<<m),a.t=this.t-c,a.clamp()}function it(s,a){for(var c=0,d=0,m=Math.min(s.t,this.t);c<m;)d+=this[c]-s[c],a[c++]=d&this.DM,d>>=this.DB;if(s.t<this.t){for(d-=s.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<s.t;)d-=s[c],a[c++]=d&this.DM,d>>=this.DB;d-=s.s}a.s=d<0?-1:0,d<-1?a[c++]=this.DV+d:d>0&&(a[c++]=d),a.t=c,a.clamp()}function ft(s,a){var c=this.abs(),d=s.abs(),m=c.t;for(a.t=m+d.t;--m>=0;)a[m]=0;for(m=0;m<d.t;++m)a[m+c.t]=c.am(0,d[m],a,m,0,c.t);a.s=0,a.clamp(),this.s!=s.s&&h.ZERO.subTo(a,a)}function Ct(s){for(var a=this.abs(),c=s.t=2*a.t;--c>=0;)s[c]=0;for(c=0;c<a.t-1;++c){var d=a.am(c,a[c],s,2*c,0,1);(s[c+a.t]+=a.am(c+1,2*a[c],s,2*c+1,d,a.t-c-1))>=a.DV&&(s[c+a.t]-=a.DV,s[c+a.t+1]=1)}s.t>0&&(s[s.t-1]+=a.am(c,a[c],s,2*c,0,1)),s.s=0,s.clamp()}function Ot(s,a,c){var d=s.abs();if(!(d.t<=0)){var m=this.abs();if(m.t<d.t){a?.fromInt(0),c!=null&&this.copyTo(c);return}c==null&&(c=f());var b=f(),C=this.s,k=s.s,B=this.DB-U(d[d.t-1]);B>0?(d.lShiftTo(B,b),m.lShiftTo(B,c)):(d.copyTo(b),m.copyTo(c));var ut=b.t,Nt=b[ut-1];if(Nt!=0){var Tt=Nt*(1<<this.F1)+(ut>1?b[ut-2]>>this.F2:0),Lt=this.FV/Tt,re=(1<<this.F1)/Tt,pe=1<<this.F2,ae=c.t,ye=ae-ut,Fe=a??f();for(b.dlShiftTo(ye,Fe),c.compareTo(Fe)>=0&&(c[c.t++]=1,c.subTo(Fe,c)),h.ONE.dlShiftTo(ut,Fe),Fe.subTo(b,b);b.t<ut;)b[b.t++]=0;for(;--ye>=0;){var xn=c[--ae]==Nt?this.DM:Math.floor(c[ae]*Lt+(c[ae-1]+pe)*re);if((c[ae]+=b.am(0,xn,c,ye,0,ut))<xn)for(b.dlShiftTo(ye,Fe),c.subTo(Fe,c);c[ae]<--xn;)c.subTo(Fe,c)}a!=null&&(c.drShiftTo(ut,a),C!=k&&h.ZERO.subTo(a,a)),c.t=ut,c.clamp(),B>0&&c.rShiftTo(B,c),C<0&&h.ZERO.subTo(c,c)}}}function et(s){var a=f();return this.abs().divRemTo(s,null,a),this.s<0&&a.compareTo(h.ZERO)>0&&s.subTo(a,a),a}function q(s){this.m=s}function St(s){return s.s<0||s.compareTo(this.m)>=0?s.mod(this.m):s}function It(s){return s}function Ht(s){s.divRemTo(this.m,null,s)}function Et(s,a,c){s.multiplyTo(a,c),this.reduce(c)}function Vt(s,a){s.squareTo(a),this.reduce(a)}q.prototype.convert=St,q.prototype.revert=It,q.prototype.reduce=Ht,q.prototype.mulTo=Et,q.prototype.sqrTo=Vt;function se(){if(this.t<1)return 0;var s=this[0];if((s&1)==0)return 0;var a=s&3;return a=a*(2-(s&15)*a)&15,a=a*(2-(s&255)*a)&255,a=a*(2-((s&65535)*a&65535))&65535,a=a*(2-s*a%this.DV)%this.DV,a>0?this.DV-a:-a}function Dt(s){this.m=s,this.mp=s.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<s.DB-15)-1,this.mt2=2*s.t}function zt(s){var a=f();return s.abs().dlShiftTo(this.m.t,a),a.divRemTo(this.m,null,a),s.s<0&&a.compareTo(h.ZERO)>0&&this.m.subTo(a,a),a}function Jt(s){var a=f();return s.copyTo(a),this.reduce(a),a}function ht(s){for(;s.t<=this.mt2;)s[s.t++]=0;for(var a=0;a<this.m.t;++a){var c=s[a]&32767,d=c*this.mpl+((c*this.mph+(s[a]>>15)*this.mpl&this.um)<<15)&s.DM;for(c=a+this.m.t,s[c]+=this.m.am(0,d,s,a,0,this.m.t);s[c]>=s.DV;)s[c]-=s.DV,s[++c]++}s.clamp(),s.drShiftTo(this.m.t,s),s.compareTo(this.m)>=0&&s.subTo(this.m,s)}function mt(s,a){s.squareTo(a),this.reduce(a)}function bt(s,a,c){s.multiplyTo(a,c),this.reduce(c)}Dt.prototype.convert=zt,Dt.prototype.revert=Jt,Dt.prototype.reduce=ht,Dt.prototype.mulTo=bt,Dt.prototype.sqrTo=mt;function qt(){return(this.t>0?this[0]&1:this.s)==0}function At(s,a){if(s>4294967295||s<1)return h.ONE;var c=f(),d=f(),m=a.convert(this),b=U(s)-1;for(m.copyTo(c);--b>=0;)if(a.sqrTo(c,d),(s&1<<b)>0)a.mulTo(d,m,c);else{var C=c;c=d,d=C}return a.revert(c)}function ie(s,a){var c;return s<256||a.isEven()?c=new q(a):c=new Dt(a),this.exp(s,c)}h.prototype.copyTo=I,h.prototype.fromInt=D,h.prototype.fromString=S,h.prototype.clamp=R,h.prototype.dlShiftTo=Q,h.prototype.drShiftTo=st,h.prototype.lShiftTo=$,h.prototype.rShiftTo=ot,h.prototype.subTo=it,h.prototype.multiplyTo=ft,h.prototype.squareTo=Ct,h.prototype.divRemTo=Ot,h.prototype.invDigit=se,h.prototype.isEven=qt,h.prototype.exp=At,h.prototype.toString=z,h.prototype.negate=F,h.prototype.abs=W,h.prototype.compareTo=Y,h.prototype.bitLength=Z,h.prototype.mod=et,h.prototype.modPowInt=ie,h.ZERO=E(0),h.ONE=E(1);function Zt(){var s=f();return this.copyTo(s),s}function he(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function ue(){return this.t==0?this.s:this[0]<<24>>24}function ge(){return this.t==0?this.s:this[0]<<16>>16}function w(s){return Math.floor(Math.LN2*this.DB/Math.log(s))}function ct(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function nt(s){if(s==null&&(s=10),this.signum()==0||s<2||s>36)return"0";var a=this.chunkSize(s),c=Math.pow(s,a),d=E(c),m=f(),b=f(),C="";for(this.divRemTo(d,m,b);m.signum()>0;)C=(c+b.intValue()).toString(s).substr(1)+C,m.divRemTo(d,m,b);return b.intValue().toString(s)+C}function j(s,a){this.fromInt(0),a==null&&(a=10);for(var c=this.chunkSize(a),d=Math.pow(a,c),m=!1,b=0,C=0,k=0;k<s.length;++k){var B=O(s,k);if(B<0){s.charAt(k)=="-"&&this.signum()==0&&(m=!0);continue}C=a*C+B,++b>=c&&(this.dMultiply(d),this.dAddOffset(C,0),b=0,C=0)}b>0&&(this.dMultiply(Math.pow(a,b)),this.dAddOffset(C,0)),m&&h.ZERO.subTo(this,this)}function K(s,a,c){if(typeof a=="number")if(s<2)this.fromInt(1);else for(this.fromNumber(s,c),this.testBit(s-1)||this.bitwiseTo(h.ONE.shiftLeft(s-1),xt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(a);)this.dAddOffset(2,0),this.bitLength()>s&&this.subTo(h.ONE.shiftLeft(s-1),this);else{var d=new Array,m=s&7;d.length=(s>>3)+1,a.nextBytes(d),m>0?d[0]&=(1<<m)-1:d[0]=0,this.fromString(d,256)}}function Ut(){var s=this.t,a=new Array;a[0]=this.s;var c=this.DB-s*this.DB%8,d,m=0;if(s-- >0)for(c<this.DB&&(d=this[s]>>c)!=(this.s&this.DM)>>c&&(a[m++]=d|this.s<<this.DB-c);s>=0;)c<8?(d=(this[s]&(1<<c)-1)<<8-c,d|=this[--s]>>(c+=this.DB-8)):(d=this[s]>>(c-=8)&255,c<=0&&(c+=this.DB,--s)),(d&128)!=0&&(d|=-256),m==0&&(this.s&128)!=(d&128)&&++m,(m>0||d!=this.s)&&(a[m++]=d);return a}function pt(s){return this.compareTo(s)==0}function kt(s){return this.compareTo(s)<0?this:s}function N(s){return this.compareTo(s)>0?this:s}function T(s,a,c){var d,m,b=Math.min(s.t,this.t);for(d=0;d<b;++d)c[d]=a(this[d],s[d]);if(s.t<this.t){for(m=s.s&this.DM,d=b;d<this.t;++d)c[d]=a(this[d],m);c.t=this.t}else{for(m=this.s&this.DM,d=b;d<s.t;++d)c[d]=a(m,s[d]);c.t=s.t}c.s=a(this.s,s.s),c.clamp()}function tt(s,a){return s&a}function wt(s){var a=f();return this.bitwiseTo(s,tt,a),a}function xt(s,a){return s|a}function Gt(s){var a=f();return this.bitwiseTo(s,xt,a),a}function Bt(s,a){return s^a}function _t(s){var a=f();return this.bitwiseTo(s,Bt,a),a}function yt(s,a){return s&~a}function Yt(s){var a=f();return this.bitwiseTo(s,yt,a),a}function ee(){for(var s=f(),a=0;a<this.t;++a)s[a]=this.DM&~this[a];return s.t=this.t,s.s=~this.s,s}function G(s){var a=f();return s<0?this.rShiftTo(-s,a):this.lShiftTo(s,a),a}function vt(s){var a=f();return s<0?this.lShiftTo(-s,a):this.rShiftTo(s,a),a}function Ft(s){if(s==0)return-1;var a=0;return(s&65535)==0&&(s>>=16,a+=16),(s&255)==0&&(s>>=8,a+=8),(s&15)==0&&(s>>=4,a+=4),(s&3)==0&&(s>>=2,a+=2),(s&1)==0&&++a,a}function Wt(){for(var s=0;s<this.t;++s)if(this[s]!=0)return s*this.DB+Ft(this[s]);return this.s<0?this.t*this.DB:-1}function $t(s){for(var a=0;s!=0;)s&=s-1,++a;return a}function Qt(){for(var s=0,a=this.s&this.DM,c=0;c<this.t;++c)s+=$t(this[c]^a);return s}function H(s){var a=Math.floor(s/this.DB);return a>=this.t?this.s!=0:(this[a]&1<<s%this.DB)!=0}function V(s,a){var c=h.ONE.shiftLeft(s);return this.bitwiseTo(c,a,c),c}function Mt(s){return this.changeBit(s,xt)}function dt(s){return this.changeBit(s,yt)}function lt(s){return this.changeBit(s,Bt)}function Xt(s,a){for(var c=0,d=0,m=Math.min(s.t,this.t);c<m;)d+=this[c]+s[c],a[c++]=d&this.DM,d>>=this.DB;if(s.t<this.t){for(d+=s.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<s.t;)d+=s[c],a[c++]=d&this.DM,d>>=this.DB;d+=s.s}a.s=d<0?-1:0,d>0?a[c++]=d:d<-1&&(a[c++]=this.DV+d),a.t=c,a.clamp()}function te(s){var a=f();return this.addTo(s,a),a}function Me(s){var a=f();return this.subTo(s,a),a}function De(s){var a=f();return this.multiplyTo(s,a),a}function Ve(){var s=f();return this.squareTo(s),s}function Ge(s){var a=f();return this.divRemTo(s,a,null),a}function Qe(s){var a=f();return this.divRemTo(s,null,a),a}function is(s){var a=f(),c=f();return this.divRemTo(s,a,c),new Array(a,c)}function Rn(s){this[this.t]=this.am(0,s-1,this,0,0,this.t),++this.t,this.clamp()}function Oi(s,a){if(s!=0){for(;this.t<=a;)this[this.t++]=0;for(this[a]+=s;this[a]>=this.DV;)this[a]-=this.DV,++a>=this.t&&(this[this.t++]=0),++this[a]}}function rn(){}function En(s){return s}function ss(s,a,c){s.multiplyTo(a,c)}function ho(s,a){s.squareTo(a)}rn.prototype.convert=En,rn.prototype.revert=En,rn.prototype.mulTo=ss,rn.prototype.sqrTo=ho;function uo(s){return this.exp(s,new rn)}function Fi(s,a,c){var d=Math.min(this.t+s.t,a);for(c.s=0,c.t=d;d>0;)c[--d]=0;var m;for(m=c.t-this.t;d<m;++d)c[d+this.t]=this.am(0,s[d],c,d,0,this.t);for(m=Math.min(s.t,a);d<m;++d)this.am(0,s[d],c,d,0,a-d);c.clamp()}function Ll(s,a,c){--a;var d=c.t=this.t+s.t-a;for(c.s=0;--d>=0;)c[d]=0;for(d=Math.max(a-this.t,0);d<s.t;++d)c[this.t+d-a]=this.am(a-d,s[d],c,0,0,this.t+d-a);c.clamp(),c.drShiftTo(1,c)}function ti(s){this.r2=f(),this.q3=f(),h.ONE.dlShiftTo(2*s.t,this.r2),this.mu=this.r2.divide(s),this.m=s}function fo(s){if(s.s<0||s.t>2*this.m.t)return s.mod(this.m);if(s.compareTo(this.m)<0)return s;var a=f();return s.copyTo(a),this.reduce(a),a}function Dl(s){return s}function Nl(s){for(s.drShiftTo(this.m.t-1,this.r2),s.t>this.m.t+1&&(s.t=this.m.t+1,s.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);s.compareTo(this.r2)<0;)s.dAddOffset(1,this.m.t+1);for(s.subTo(this.r2,s);s.compareTo(this.m)>=0;)s.subTo(this.m,s)}function Ol(s,a){s.squareTo(a),this.reduce(a)}function po(s,a,c){s.multiplyTo(a,c),this.reduce(c)}ti.prototype.convert=fo,ti.prototype.revert=Dl,ti.prototype.reduce=Nl,ti.prototype.mulTo=po,ti.prototype.sqrTo=Ol;function L(s,a){var c=s.bitLength(),d,m=E(1),b;if(c<=0)return m;c<18?d=1:c<48?d=3:c<144?d=4:c<768?d=5:d=6,c<8?b=new q(a):a.isEven()?b=new ti(a):b=new Dt(a);var C=new Array,k=3,B=d-1,ut=(1<<d)-1;if(C[1]=b.convert(this),d>1){var Nt=f();for(b.sqrTo(C[1],Nt);k<=ut;)C[k]=f(),b.mulTo(Nt,C[k-2],C[k]),k+=2}var Tt=s.t-1,Lt,re=!0,pe=f(),ae;for(c=U(s[Tt])-1;Tt>=0;){for(c>=B?Lt=s[Tt]>>c-B&ut:(Lt=(s[Tt]&(1<<c+1)-1)<<B-c,Tt>0&&(Lt|=s[Tt-1]>>this.DB+c-B)),k=d;(Lt&1)==0;)Lt>>=1,--k;if((c-=k)<0&&(c+=this.DB,--Tt),re)C[Lt].copyTo(m),re=!1;else{for(;k>1;)b.sqrTo(m,pe),b.sqrTo(pe,m),k-=2;k>0?b.sqrTo(m,pe):(ae=m,m=pe,pe=ae),b.mulTo(pe,C[Lt],m)}for(;Tt>=0&&(s[Tt]&1<<c)==0;)b.sqrTo(m,pe),ae=m,m=pe,pe=ae,--c<0&&(c=this.DB-1,--Tt)}return b.revert(m)}function J(s){var a=this.s<0?this.negate():this.clone(),c=s.s<0?s.negate():s.clone();if(a.compareTo(c)<0){var d=a;a=c,c=d}var m=a.getLowestSetBit(),b=c.getLowestSetBit();if(b<0)return a;for(m<b&&(b=m),b>0&&(a.rShiftTo(b,a),c.rShiftTo(b,c));a.signum()>0;)(m=a.getLowestSetBit())>0&&a.rShiftTo(m,a),(m=c.getLowestSetBit())>0&&c.rShiftTo(m,c),a.compareTo(c)>=0?(a.subTo(c,a),a.rShiftTo(1,a)):(c.subTo(a,c),c.rShiftTo(1,c));return b>0&&c.lShiftTo(b,c),c}function gt(s){if(s<=0)return 0;var a=this.DV%s,c=this.s<0?s-1:0;if(this.t>0)if(a==0)c=this[0]%s;else for(var d=this.t-1;d>=0;--d)c=(a*c+this[d])%s;return c}function at(s){var a=s.isEven();if(this.isEven()&&a||s.signum()==0)return h.ZERO;for(var c=s.clone(),d=this.clone(),m=E(1),b=E(0),C=E(0),k=E(1);c.signum()!=0;){for(;c.isEven();)c.rShiftTo(1,c),a?((!m.isEven()||!b.isEven())&&(m.addTo(this,m),b.subTo(s,b)),m.rShiftTo(1,m)):b.isEven()||b.subTo(s,b),b.rShiftTo(1,b);for(;d.isEven();)d.rShiftTo(1,d),a?((!C.isEven()||!k.isEven())&&(C.addTo(this,C),k.subTo(s,k)),C.rShiftTo(1,C)):k.isEven()||k.subTo(s,k),k.rShiftTo(1,k);c.compareTo(d)>=0?(c.subTo(d,c),a&&m.subTo(C,m),b.subTo(k,b)):(d.subTo(c,d),a&&C.subTo(m,C),k.subTo(b,k))}if(d.compareTo(h.ONE)!=0)return h.ZERO;if(k.compareTo(s)>=0)return k.subtract(s);if(k.signum()<0)k.addTo(s,k);else return k;return k.signum()<0?k.add(s):k}var rt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],Kt=(1<<26)/rt[rt.length-1];function oe(s){var a,c=this.abs();if(c.t==1&&c[0]<=rt[rt.length-1]){for(a=0;a<rt.length;++a)if(c[0]==rt[a])return!0;return!1}if(c.isEven())return!1;for(a=1;a<rt.length;){for(var d=rt[a],m=a+1;m<rt.length&&d<Kt;)d*=rt[m++];for(d=c.modInt(d);a<m;)if(d%rt[a++]==0)return!1}return c.millerRabin(s)}function jt(s){var a=this.subtract(h.ONE),c=a.getLowestSetBit();if(c<=0)return!1;var d=a.shiftRight(c);s=s+1>>1,s>rt.length&&(s=rt.length);for(var m=f(),b=0;b<s;++b){m.fromInt(rt[Math.floor(Math.random()*rt.length)]);var C=m.modPow(d,this);if(C.compareTo(h.ONE)!=0&&C.compareTo(a)!=0){for(var k=1;k++<c&&C.compareTo(a)!=0;)if(C=C.modPowInt(2,this),C.compareTo(h.ONE)==0)return!1;if(C.compareTo(a)!=0)return!1}}return!0}h.prototype.chunkSize=w,h.prototype.toRadix=nt,h.prototype.fromRadix=j,h.prototype.fromNumber=K,h.prototype.bitwiseTo=T,h.prototype.changeBit=V,h.prototype.addTo=Xt,h.prototype.dMultiply=Rn,h.prototype.dAddOffset=Oi,h.prototype.multiplyLowerTo=Fi,h.prototype.multiplyUpperTo=Ll,h.prototype.modInt=gt,h.prototype.millerRabin=jt,h.prototype.clone=Zt,h.prototype.intValue=he,h.prototype.byteValue=ue,h.prototype.shortValue=ge,h.prototype.signum=ct,h.prototype.toByteArray=Ut,h.prototype.equals=pt,h.prototype.min=kt,h.prototype.max=N,h.prototype.and=wt,h.prototype.or=Gt,h.prototype.xor=_t,h.prototype.andNot=Yt,h.prototype.not=ee,h.prototype.shiftLeft=G,h.prototype.shiftRight=vt,h.prototype.getLowestSetBit=Wt,h.prototype.bitCount=Qt,h.prototype.testBit=H,h.prototype.setBit=Mt,h.prototype.clearBit=dt,h.prototype.flipBit=lt,h.prototype.add=te,h.prototype.subtract=Me,h.prototype.multiply=De,h.prototype.divide=Ge,h.prototype.remainder=Qe,h.prototype.divideAndRemainder=is,h.prototype.modPow=L,h.prototype.modInverse=at,h.prototype.pow=uo,h.prototype.gcd=J,h.prototype.isProbablePrime=oe,h.prototype.square=Ve;var Rt=h;Rt.prototype.IsNegative=function(){return this.compareTo(Rt.ZERO)==-1},Rt.op_Equality=function(s,a){return s.compareTo(a)==0},Rt.op_Inequality=function(s,a){return s.compareTo(a)!=0},Rt.op_GreaterThan=function(s,a){return s.compareTo(a)>0},Rt.op_LessThan=function(s,a){return s.compareTo(a)<0},Rt.op_Addition=function(s,a){return new Rt(s,void 0,void 0).add(new Rt(a,void 0,void 0))},Rt.op_Subtraction=function(s,a){return new Rt(s,void 0,void 0).subtract(new Rt(a,void 0,void 0))},Rt.Int128Mul=function(s,a){return new Rt(s,void 0,void 0).multiply(new Rt(a,void 0,void 0))},Rt.op_Division=function(s,a){return s.divide(a)},Rt.prototype.ToDouble=function(){return parseFloat(this.toString())};var ce=function(s,a){var c;if(typeof Object.getOwnPropertyNames>"u"){for(c in a.prototype)(typeof s.prototype[c]>"u"||s.prototype[c]===Object.prototype[c])&&(s.prototype[c]=a.prototype[c]);for(c in a)typeof s[c]>"u"&&(s[c]=a[c]);s.$baseCtor=a}else{for(var d=Object.getOwnPropertyNames(a.prototype),m=0;m<d.length;m++)typeof Object.getOwnPropertyDescriptor(s.prototype,d[m])>"u"&&Object.defineProperty(s.prototype,d[m],Object.getOwnPropertyDescriptor(a.prototype,d[m]));for(c in a)typeof s[c]>"u"&&(s[c]=a[c]);s.$baseCtor=a}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var s=arguments;this.X=0,this.Y=0,s.length===1?(this.X=s[0].X,this.Y=s[0].Y):s.length===2&&(this.X=s[0],this.Y=s[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(s){this.X=s.X,this.Y=s.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(s,a){this.X=s,this.Y=a},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var s=!0,a=this.m_Parent;a!==null;)s=!s,a=a.m_Parent;return s},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(s){var a=this.m_Childs.length;this.m_Childs.push(s),s.m_Parent=this,s.m_Index=a},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var s=0,a=this.m_AllPolys.length;s<a;s++)this.m_AllPolys[s]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var s=this.m_AllPolys.length;return s>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&s--,s},ce(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(s){return Math.abs(s)},n.Math_Max_Int32_Int32=function(s,a){return Math.max(s,a)},r.msie||r.opera||r.safari?n.Cast_Int32=function(s){return s|0}:n.Cast_Int32=function(s){return~~s},typeof Number.toInteger>"u"&&(Number.toInteger=null),r.chrome?n.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):~~s}:r.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(s){return Number.toInteger(s)}:r.msie7||r.msie8?n.Cast_Int64=function(s){return parseInt(s,10)}:r.msie?n.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):s|0}:n.Cast_Int64=function(s){return s<0?Math.ceil(s):Math.floor(s)},n.Clear=function(s){s.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var s=arguments,a=s.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,a===3)this.X=s[0],this.Y=s[1],this.Z=s[2];else if(a===2)this.X=s[0],this.Y=s[1],this.Z=0;else if(a===1)if(s[0]instanceof n.DoublePoint){var c=s[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y),this.Z=0}else{var d=s[0];typeof d.Z>"u"&&(d.Z=0),this.X=d.X,this.Y=d.Y,this.Z=d.Z}else this.X=0,this.Y=0,this.Z=0;else if(a===2)this.X=s[0],this.Y=s[1];else if(a===1)if(s[0]instanceof n.DoublePoint){var c=s[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y)}else{var d=s[0];this.X=d.X,this.Y=d.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(s,a){return s.X===a.X&&s.Y===a.Y},n.IntPoint.op_Inequality=function(s,a){return s.X!==a.X||s.Y!==a.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(s){this.X=s.X,this.Y=s.Y,n.use_xyz&&(typeof s.Z>"u"?this.Z=0:this.Z=s.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(s){this.X=n.Clipper.Round(s.X),this.Y=n.Clipper.Round(s.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(s,a,c){this.X=s,this.Y=a,n.use_xyz&&(typeof c>"u"?this.Z=0:this.Z=c)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var s=arguments,a=s.length;if(a===4)this.left=s[0],this.top=s[1],this.right=s[2],this.bottom=s[3];else if(a===1){var c=s[0];this.left=c.left,this.top=c.top,this.right=c.right,this.bottom=c.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(s){this.left=s.left,this.top=s.top,this.right=s.right,this.bottom=s.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(s,a,c,d){this.left=s,this.top=a,this.right=c,this.bottom=d},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(s,a){var c=a.Pt.Y-s.Pt.Y;return c>0?1:c<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(s){return s>-n.ClipperBase.tolerance&&s<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(s){return s.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(s,a){var c=a;do{if(n.IntPoint.op_Equality(c.Pt,s))return!0;c=c.Next}while(c!==a);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(s,a,c,d){return d?s.X===a.X&&s.Y===a.Y||s.X===c.X&&s.Y===c.Y||s.X>a.X==s.X<c.X&&s.Y>a.Y==s.Y<c.Y&&Rt.op_Equality(Rt.Int128Mul(s.X-a.X,c.Y-a.Y),Rt.Int128Mul(c.X-a.X,s.Y-a.Y)):s.X===a.X&&s.Y===a.Y||s.X===c.X&&s.Y===c.Y||s.X>a.X==s.X<c.X&&s.Y>a.Y==s.Y<c.Y&&(s.X-a.X)*(c.Y-a.Y)===(c.X-a.X)*(s.Y-a.Y)},n.ClipperBase.prototype.PointOnPolygon=function(s,a,c){for(var d=a;;){if(this.PointOnLineSegment(s,d.Pt,d.Next.Pt,c))return!0;if(d=d.Next,d===a)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var s=arguments,a=s.length,c,d,m,b,C,k,B;return a===3?(c=s[0],d=s[1],B=s[2],B?Rt.op_Equality(Rt.Int128Mul(c.Delta.Y,d.Delta.X),Rt.Int128Mul(c.Delta.X,d.Delta.Y)):n.Cast_Int64(c.Delta.Y*d.Delta.X)===n.Cast_Int64(c.Delta.X*d.Delta.Y)):a===4?(m=s[0],b=s[1],C=s[2],B=s[3],B?Rt.op_Equality(Rt.Int128Mul(m.Y-b.Y,b.X-C.X),Rt.Int128Mul(m.X-b.X,b.Y-C.Y)):n.Cast_Int64((m.Y-b.Y)*(b.X-C.X))-n.Cast_Int64((m.X-b.X)*(b.Y-C.Y))===0):(m=s[0],b=s[1],C=s[2],k=s[3],B=s[4],B?Rt.op_Equality(Rt.Int128Mul(m.Y-b.Y,C.X-k.X),Rt.Int128Mul(m.X-b.X,C.Y-k.Y)):n.Cast_Int64((m.Y-b.Y)*(C.X-k.X))-n.Cast_Int64((m.X-b.X)*(C.Y-k.Y))===0)},n.ClipperBase.SlopesEqual3=function(s,a,c){return c?Rt.op_Equality(Rt.Int128Mul(s.Delta.Y,a.Delta.X),Rt.Int128Mul(s.Delta.X,a.Delta.Y)):n.Cast_Int64(s.Delta.Y*a.Delta.X)===n.Cast_Int64(s.Delta.X*a.Delta.Y)},n.ClipperBase.SlopesEqual4=function(s,a,c,d){return d?Rt.op_Equality(Rt.Int128Mul(s.Y-a.Y,a.X-c.X),Rt.Int128Mul(s.X-a.X,a.Y-c.Y)):n.Cast_Int64((s.Y-a.Y)*(a.X-c.X))-n.Cast_Int64((s.X-a.X)*(a.Y-c.Y))===0},n.ClipperBase.SlopesEqual5=function(s,a,c,d,m){return m?Rt.op_Equality(Rt.Int128Mul(s.Y-a.Y,c.X-d.X),Rt.Int128Mul(s.X-a.X,c.Y-d.Y)):n.Cast_Int64((s.Y-a.Y)*(c.X-d.X))-n.Cast_Int64((s.X-a.X)*(c.Y-d.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var s=0,a=this.m_edges.length;s<a;++s){for(var c=0,d=this.m_edges[s].length;c<d;++c)this.m_edges[s][c]=null;n.Clear(this.m_edges[s])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var s=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=s}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(s,a){a.Value?(s.X>n.ClipperBase.hiRange||s.Y>n.ClipperBase.hiRange||-s.X>n.ClipperBase.hiRange||-s.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(s.X>n.ClipperBase.loRange||s.Y>n.ClipperBase.loRange||-s.X>n.ClipperBase.loRange||-s.Y>n.ClipperBase.loRange)&&(a.Value=!0,this.RangeTest(s,a))},n.ClipperBase.prototype.InitEdge=function(s,a,c,d){s.Next=a,s.Prev=c,s.Curr.X=d.X,s.Curr.Y=d.Y,n.use_xyz&&(s.Curr.Z=d.Z),s.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(s,a){s.Curr.Y>=s.Next.Curr.Y?(s.Bot.X=s.Curr.X,s.Bot.Y=s.Curr.Y,n.use_xyz&&(s.Bot.Z=s.Curr.Z),s.Top.X=s.Next.Curr.X,s.Top.Y=s.Next.Curr.Y,n.use_xyz&&(s.Top.Z=s.Next.Curr.Z)):(s.Top.X=s.Curr.X,s.Top.Y=s.Curr.Y,n.use_xyz&&(s.Top.Z=s.Curr.Z),s.Bot.X=s.Next.Curr.X,s.Bot.Y=s.Next.Curr.Y,n.use_xyz&&(s.Bot.Z=s.Next.Curr.Z)),this.SetDx(s),s.PolyTyp=a},n.ClipperBase.prototype.FindNextLocMin=function(s){for(var a;;){for(;n.IntPoint.op_Inequality(s.Bot,s.Prev.Bot)||n.IntPoint.op_Equality(s.Curr,s.Top);)s=s.Next;if(s.Dx!==n.ClipperBase.horizontal&&s.Prev.Dx!==n.ClipperBase.horizontal)break;for(;s.Prev.Dx===n.ClipperBase.horizontal;)s=s.Prev;for(a=s;s.Dx===n.ClipperBase.horizontal;)s=s.Next;if(s.Top.Y!==s.Prev.Bot.Y){a.Prev.Bot.X<s.Bot.X&&(s=a);break}}return s},n.ClipperBase.prototype.ProcessBound=function(s,a){var c,d=s,m;if(d.OutIdx===n.ClipperBase.Skip){if(s=d,a){for(;s.Top.Y===s.Next.Bot.Y;)s=s.Next;for(;s!==d&&s.Dx===n.ClipperBase.horizontal;)s=s.Prev}else{for(;s.Top.Y===s.Prev.Bot.Y;)s=s.Prev;for(;s!==d&&s.Dx===n.ClipperBase.horizontal;)s=s.Next}if(s===d)a?d=s.Next:d=s.Prev;else{a?s=d.Next:s=d.Prev;var b=new n.LocalMinima;b.Next=null,b.Y=s.Bot.Y,b.LeftBound=null,b.RightBound=s,s.WindDelta=0,d=this.ProcessBound(s,a),this.InsertLocalMinima(b)}return d}if(s.Dx===n.ClipperBase.horizontal&&(a?c=s.Prev:c=s.Next,c.Dx===n.ClipperBase.horizontal?c.Bot.X!==s.Bot.X&&c.Top.X!==s.Bot.X&&this.ReverseHorizontal(s):c.Bot.X!==s.Bot.X&&this.ReverseHorizontal(s)),c=s,a){for(;d.Top.Y===d.Next.Bot.Y&&d.Next.OutIdx!==n.ClipperBase.Skip;)d=d.Next;if(d.Dx===n.ClipperBase.horizontal&&d.Next.OutIdx!==n.ClipperBase.Skip){for(m=d;m.Prev.Dx===n.ClipperBase.horizontal;)m=m.Prev;m.Prev.Top.X>d.Next.Top.X&&(d=m.Prev)}for(;s!==d;)s.NextInLML=s.Next,s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),s=s.Next;s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),d=d.Next}else{for(;d.Top.Y===d.Prev.Bot.Y&&d.Prev.OutIdx!==n.ClipperBase.Skip;)d=d.Prev;if(d.Dx===n.ClipperBase.horizontal&&d.Prev.OutIdx!==n.ClipperBase.Skip){for(m=d;m.Next.Dx===n.ClipperBase.horizontal;)m=m.Next;(m.Next.Top.X===d.Prev.Top.X||m.Next.Top.X>d.Prev.Top.X)&&(d=m.Next)}for(;s!==d;)s.NextInLML=s.Prev,s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),s=s.Prev;s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),d=d.Prev}return d},n.ClipperBase.prototype.AddPath=function(s,a,c){n.use_lines?!c&&a===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):c||n.Error("AddPath: Open paths have been disabled.");var d=s.length-1;if(c)for(;d>0&&n.IntPoint.op_Equality(s[d],s[0]);)--d;for(;d>0&&n.IntPoint.op_Equality(s[d],s[d-1]);)--d;if(c&&d<2||!c&&d<1)return!1;for(var m=new Array,b=0;b<=d;b++)m.push(new n.TEdge);var C=!0;m[1].Curr.X=s[1].X,m[1].Curr.Y=s[1].Y,n.use_xyz&&(m[1].Curr.Z=s[1].Z);var k={Value:this.m_UseFullRange};this.RangeTest(s[0],k),this.m_UseFullRange=k.Value,k.Value=this.m_UseFullRange,this.RangeTest(s[d],k),this.m_UseFullRange=k.Value,this.InitEdge(m[0],m[1],m[d],s[0]),this.InitEdge(m[d],m[0],m[d-1],s[d]);for(var b=d-1;b>=1;--b)k.Value=this.m_UseFullRange,this.RangeTest(s[b],k),this.m_UseFullRange=k.Value,this.InitEdge(m[b],m[b+1],m[b-1],s[b]);for(var B=m[0],ut=B,Nt=B;;){if(ut.Curr===ut.Next.Curr&&(c||ut.Next!==B)){if(ut===ut.Next)break;ut===B&&(B=ut.Next),ut=this.RemoveEdge(ut),Nt=ut;continue}if(ut.Prev===ut.Next)break;if(c&&n.ClipperBase.SlopesEqual4(ut.Prev.Curr,ut.Curr,ut.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(ut.Prev.Curr,ut.Curr,ut.Next.Curr))){ut===B&&(B=ut.Next),ut=this.RemoveEdge(ut),ut=ut.Prev,Nt=ut;continue}if(ut=ut.Next,ut===Nt||!c&&ut.Next===B)break}if(!c&&ut===ut.Next||c&&ut.Prev===ut.Next)return!1;c||(this.m_HasOpenPaths=!0,B.Prev.OutIdx=n.ClipperBase.Skip),ut=B;do this.InitEdge2(ut,a),ut=ut.Next,C&&ut.Curr.Y!==B.Curr.Y&&(C=!1);while(ut!==B);if(C){if(c)return!1;ut.Prev.OutIdx=n.ClipperBase.Skip;var Tt=new n.LocalMinima;for(Tt.Next=null,Tt.Y=ut.Bot.Y,Tt.LeftBound=null,Tt.RightBound=ut,Tt.RightBound.Side=n.EdgeSide.esRight,Tt.RightBound.WindDelta=0;ut.Bot.X!==ut.Prev.Top.X&&this.ReverseHorizontal(ut),ut.Next.OutIdx!==n.ClipperBase.Skip;)ut.NextInLML=ut.Next,ut=ut.Next;return this.InsertLocalMinima(Tt),this.m_edges.push(m),!0}this.m_edges.push(m);var Lt,re=null;for(n.IntPoint.op_Equality(ut.Prev.Bot,ut.Prev.Top)&&(ut=ut.Next);ut=this.FindNextLocMin(ut),ut!==re;){re===null&&(re=ut);var Tt=new n.LocalMinima;Tt.Next=null,Tt.Y=ut.Bot.Y,ut.Dx<ut.Prev.Dx?(Tt.LeftBound=ut.Prev,Tt.RightBound=ut,Lt=!1):(Tt.LeftBound=ut,Tt.RightBound=ut.Prev,Lt=!0),Tt.LeftBound.Side=n.EdgeSide.esLeft,Tt.RightBound.Side=n.EdgeSide.esRight,c?Tt.LeftBound.Next===Tt.RightBound?Tt.LeftBound.WindDelta=-1:Tt.LeftBound.WindDelta=1:Tt.LeftBound.WindDelta=0,Tt.RightBound.WindDelta=-Tt.LeftBound.WindDelta,ut=this.ProcessBound(Tt.LeftBound,Lt),ut.OutIdx===n.ClipperBase.Skip&&(ut=this.ProcessBound(ut,Lt));var pe=this.ProcessBound(Tt.RightBound,!Lt);pe.OutIdx===n.ClipperBase.Skip&&(pe=this.ProcessBound(pe,!Lt)),Tt.LeftBound.OutIdx===n.ClipperBase.Skip?Tt.LeftBound=null:Tt.RightBound.OutIdx===n.ClipperBase.Skip&&(Tt.RightBound=null),this.InsertLocalMinima(Tt),Lt||(ut=pe)}return!0},n.ClipperBase.prototype.AddPaths=function(s,a,c){for(var d=!1,m=0,b=s.length;m<b;++m)this.AddPath(s[m],a,c)&&(d=!0);return d},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(s,a,c){return n.IntPoint.op_Equality(s,c)||n.IntPoint.op_Equality(s,a)||n.IntPoint.op_Equality(c,a)?!1:s.X!==c.X?a.X>s.X==a.X<c.X:a.Y>s.Y==a.Y<c.Y},n.ClipperBase.prototype.RemoveEdge=function(s){s.Prev.Next=s.Next,s.Next.Prev=s.Prev;var a=s.Next;return s.Prev=null,a},n.ClipperBase.prototype.SetDx=function(s){s.Delta.X=s.Top.X-s.Bot.X,s.Delta.Y=s.Top.Y-s.Bot.Y,s.Delta.Y===0?s.Dx=n.ClipperBase.horizontal:s.Dx=s.Delta.X/s.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(s){if(this.m_MinimaList===null)this.m_MinimaList=s;else if(s.Y>=this.m_MinimaList.Y)s.Next=this.m_MinimaList,this.m_MinimaList=s;else{for(var a=this.m_MinimaList;a.Next!==null&&s.Y<a.Next.Y;)a=a.Next;s.Next=a.Next,a.Next=s}},n.ClipperBase.prototype.PopLocalMinima=function(s,a){return a.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===s?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(s){var a=s.Top.X;s.Top.X=s.Bot.X,s.Bot.X=a,n.use_xyz&&(a=s.Top.Z,s.Top.Z=s.Bot.Z,s.Bot.Z=a)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var s=this.m_MinimaList;s!==null;){this.InsertScanbeam(s.Y);var a=s.LeftBound;a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),a=s.RightBound,a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),s=s.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(s){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=s;else if(s>this.m_Scanbeam.Y){var a=new n.Scanbeam;a.Y=s,a.Next=this.m_Scanbeam,this.m_Scanbeam=a}else{for(var c=this.m_Scanbeam;c.Next!==null&&s<=c.Next.Y;)c=c.Next;if(s===c.Y)return;var d=new n.Scanbeam;d.Y=s,d.Next=c.Next,c.Next=d}},n.ClipperBase.prototype.PopScanbeam=function(s){return this.m_Scanbeam===null?(s.v=0,!1):(s.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var s=new n.OutRec;return s.Idx=n.ClipperBase.Unassigned,s.IsHole=!1,s.IsOpen=!1,s.FirstLeft=null,s.Pts=null,s.BottomPt=null,s.PolyNode=null,this.m_PolyOuts.push(s),s.Idx=this.m_PolyOuts.length-1,s},n.ClipperBase.prototype.DisposeOutRec=function(s){var a=this.m_PolyOuts[s];a.Pts=null,a=null,this.m_PolyOuts[s]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(s){s.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var a=s.PrevInAEL,c=s.NextInAEL;return s.NextInLML.OutIdx=s.OutIdx,a!==null?a.NextInAEL=s.NextInLML:this.m_ActiveEdges=s.NextInLML,c!==null&&(c.PrevInAEL=s.NextInLML),s.NextInLML.Side=s.Side,s.NextInLML.WindDelta=s.WindDelta,s.NextInLML.WindCnt=s.WindCnt,s.NextInLML.WindCnt2=s.WindCnt2,s=s.NextInLML,s.Curr.X=s.Bot.X,s.Curr.Y=s.Bot.Y,s.PrevInAEL=a,s.NextInAEL=c,n.ClipperBase.IsHorizontal(s)||this.InsertScanbeam(s.Top.Y),s},n.ClipperBase.prototype.SwapPositionsInAEL=function(s,a){if(!(s.NextInAEL===s.PrevInAEL||a.NextInAEL===a.PrevInAEL)){if(s.NextInAEL===a){var c=a.NextInAEL;c!==null&&(c.PrevInAEL=s);var d=s.PrevInAEL;d!==null&&(d.NextInAEL=a),a.PrevInAEL=d,a.NextInAEL=s,s.PrevInAEL=a,s.NextInAEL=c}else if(a.NextInAEL===s){var m=s.NextInAEL;m!==null&&(m.PrevInAEL=a);var b=a.PrevInAEL;b!==null&&(b.NextInAEL=s),s.PrevInAEL=b,s.NextInAEL=a,a.PrevInAEL=s,a.NextInAEL=m}else{var C=s.NextInAEL,k=s.PrevInAEL;s.NextInAEL=a.NextInAEL,s.NextInAEL!==null&&(s.NextInAEL.PrevInAEL=s),s.PrevInAEL=a.PrevInAEL,s.PrevInAEL!==null&&(s.PrevInAEL.NextInAEL=s),a.NextInAEL=C,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=a),a.PrevInAEL=k,a.PrevInAEL!==null&&(a.PrevInAEL.NextInAEL=a)}s.PrevInAEL===null?this.m_ActiveEdges=s:a.PrevInAEL===null&&(this.m_ActiveEdges=a)}},n.ClipperBase.prototype.DeleteFromAEL=function(s){var a=s.PrevInAEL,c=s.NextInAEL;a===null&&c===null&&s!==this.m_ActiveEdges||(a!==null?a.NextInAEL=c:this.m_ActiveEdges=c,c!==null&&(c.PrevInAEL=a),s.NextInAEL=null,s.PrevInAEL=null)},n.Clipper=function(s){typeof s>"u"&&(s=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&s)!==0,this.StrictlySimple=(2&s)!==0,this.PreserveCollinear=(4&s)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(s){var a=new n.Maxima;if(a.X=s,this.m_Maxima===null)this.m_Maxima=a,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(s<this.m_Maxima.X)a.Next=this.m_Maxima,a.Prev=null,this.m_Maxima=a;else{for(var c=this.m_Maxima;c.Next!==null&&s>=c.Next.X;)c=c.Next;if(s===c.X)return;a.Next=c.Next,a.Prev=c,c.Next!==null&&(c.Next.Prev=a),c.Next=a}},n.Clipper.prototype.Execute=function(){var s=arguments,a=s.length,c=s[1]instanceof n.PolyTree;if(a===4&&!c){var d=s[0],m=s[1],b=s[2],C=s[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(m),this.m_SubjFillType=b,this.m_ClipFillType=C,this.m_ClipType=d,this.m_UsingPolyTree=!1;try{var k=this.ExecuteInternal();k&&this.BuildResult(m)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return k}else if(a===4&&c){var d=s[0],B=s[1],b=s[2],C=s[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=b,this.m_ClipFillType=C,this.m_ClipType=d,this.m_UsingPolyTree=!0;try{var k=this.ExecuteInternal();k&&this.BuildResult2(B)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return k}else if(a===2&&!c){var d=s[0],m=s[1];return this.Execute(d,m,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(a===2&&c){var d=s[0],B=s[1];return this.Execute(d,B,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(s){if(!(s.FirstLeft===null||s.IsHole!==s.FirstLeft.IsHole&&s.FirstLeft.Pts!==null)){for(var a=s.FirstLeft;a!==null&&(a.IsHole===s.IsHole||a.Pts===null);)a=a.FirstLeft;s.FirstLeft=a}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var s={},a={};if(!this.PopScanbeam(s))return!1;for(this.InsertLocalMinimaIntoAEL(s.v);this.PopScanbeam(a)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(a.v))return!1;this.ProcessEdgesAtTopOfScanbeam(a.v),s.v=a.v,this.InsertLocalMinimaIntoAEL(s.v)}var c,d,m;for(d=0,m=this.m_PolyOuts.length;d<m;d++)c=this.m_PolyOuts[d],!(c.Pts===null||c.IsOpen)&&(c.IsHole^this.ReverseSolution)==this.Area$1(c)>0&&this.ReversePolyPtLinks(c.Pts);for(this.JoinCommonEdges(),d=0,m=this.m_PolyOuts.length;d<m;d++)c=this.m_PolyOuts[d],c.Pts!==null&&(c.IsOpen?this.FixupOutPolyline(c):this.FixupOutPolygon(c));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var s=0,a=this.m_PolyOuts.length;s<a;++s)this.DisposeOutRec(s);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(s,a,c){var d=new n.Join;d.OutPt1=s,d.OutPt2=a,d.OffPt.X=c.X,d.OffPt.Y=c.Y,n.use_xyz&&(d.OffPt.Z=c.Z),this.m_Joins.push(d)},n.Clipper.prototype.AddGhostJoin=function(s,a){var c=new n.Join;c.OutPt1=s,c.OffPt.X=a.X,c.OffPt.Y=a.Y,n.use_xyz&&(c.OffPt.Z=a.Z),this.m_GhostJoins.push(c)},n.Clipper.prototype.SetZ=function(s,a,c){if(this.ZFillFunction!==null){if(s.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(s,a.Bot)?s.Z=a.Bot.Z:n.IntPoint.op_Equality(s,a.Top)?s.Z=a.Top.Z:n.IntPoint.op_Equality(s,c.Bot)?s.Z=c.Bot.Z:n.IntPoint.op_Equality(s,c.Top)?s.Z=c.Top.Z:this.ZFillFunction(a.Bot,a.Top,c.Bot,c.Top,s)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(s){for(var a={},c,d;this.PopLocalMinima(s,a);){c=a.v.LeftBound,d=a.v.RightBound;var m=null;if(c===null?(this.InsertEdgeIntoAEL(d,null),this.SetWindingCount(d),this.IsContributing(d)&&(m=this.AddOutPt(d,d.Bot))):d===null?(this.InsertEdgeIntoAEL(c,null),this.SetWindingCount(c),this.IsContributing(c)&&(m=this.AddOutPt(c,c.Bot)),this.InsertScanbeam(c.Top.Y)):(this.InsertEdgeIntoAEL(c,null),this.InsertEdgeIntoAEL(d,c),this.SetWindingCount(c),d.WindCnt=c.WindCnt,d.WindCnt2=c.WindCnt2,this.IsContributing(c)&&(m=this.AddLocalMinPoly(c,d,c.Bot)),this.InsertScanbeam(c.Top.Y)),d!==null&&(n.ClipperBase.IsHorizontal(d)?(d.NextInLML!==null&&this.InsertScanbeam(d.NextInLML.Top.Y),this.AddEdgeToSEL(d)):this.InsertScanbeam(d.Top.Y)),!(c===null||d===null)){if(m!==null&&n.ClipperBase.IsHorizontal(d)&&this.m_GhostJoins.length>0&&d.WindDelta!==0)for(var b=0,C=this.m_GhostJoins.length;b<C;b++){var k=this.m_GhostJoins[b];this.HorzSegmentsOverlap(k.OutPt1.Pt.X,k.OffPt.X,d.Bot.X,d.Top.X)&&this.AddJoin(k.OutPt1,m,k.OffPt)}if(c.OutIdx>=0&&c.PrevInAEL!==null&&c.PrevInAEL.Curr.X===c.Bot.X&&c.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(c.PrevInAEL.Curr,c.PrevInAEL.Top,c.Curr,c.Top,this.m_UseFullRange)&&c.WindDelta!==0&&c.PrevInAEL.WindDelta!==0){var B=this.AddOutPt(c.PrevInAEL,c.Bot);this.AddJoin(m,B,c.Top)}if(c.NextInAEL!==d){if(d.OutIdx>=0&&d.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(d.PrevInAEL.Curr,d.PrevInAEL.Top,d.Curr,d.Top,this.m_UseFullRange)&&d.WindDelta!==0&&d.PrevInAEL.WindDelta!==0){var B=this.AddOutPt(d.PrevInAEL,d.Bot);this.AddJoin(m,B,d.Top)}var ut=c.NextInAEL;if(ut!==null)for(;ut!==d;)this.IntersectEdges(d,ut,c.Curr),ut=ut.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(s,a){if(this.m_ActiveEdges===null)s.PrevInAEL=null,s.NextInAEL=null,this.m_ActiveEdges=s;else if(a===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,s))s.PrevInAEL=null,s.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=s,this.m_ActiveEdges=s;else{for(a===null&&(a=this.m_ActiveEdges);a.NextInAEL!==null&&!this.E2InsertsBeforeE1(a.NextInAEL,s);)a=a.NextInAEL;s.NextInAEL=a.NextInAEL,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=s),s.PrevInAEL=a,a.NextInAEL=s}},n.Clipper.prototype.E2InsertsBeforeE1=function(s,a){return a.Curr.X===s.Curr.X?a.Top.Y>s.Top.Y?a.Top.X<n.Clipper.TopX(s,a.Top.Y):s.Top.X>n.Clipper.TopX(a,s.Top.Y):a.Curr.X<s.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(s){return s.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(s){return s.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(s){var a,c;switch(s.PolyTyp===n.PolyType.ptSubject?(a=this.m_SubjFillType,c=this.m_ClipFillType):(a=this.m_ClipFillType,c=this.m_SubjFillType),a){case n.PolyFillType.pftEvenOdd:if(s.WindDelta===0&&s.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(s.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(s.WindCnt!==1)return!1;break;default:if(s.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2!==0;case n.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case n.ClipType.ctUnion:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}case n.ClipType.ctDifference:if(s.PolyTyp===n.PolyType.ptSubject)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2!==0;case n.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case n.ClipType.ctXor:if(s.WindDelta===0)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(s){for(var a=s.PrevInAEL;a!==null&&(a.PolyTyp!==s.PolyTyp||a.WindDelta===0);)a=a.PrevInAEL;if(a===null){var c=s.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;s.WindDelta===0?s.WindCnt=c===n.PolyFillType.pftNegative?-1:1:s.WindCnt=s.WindDelta,s.WindCnt2=0,a=this.m_ActiveEdges}else if(s.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)s.WindCnt=1,s.WindCnt2=a.WindCnt2,a=a.NextInAEL;else if(this.IsEvenOddFillType(s)){if(s.WindDelta===0){for(var d=!0,m=a.PrevInAEL;m!==null;)m.PolyTyp===a.PolyTyp&&m.WindDelta!==0&&(d=!d),m=m.PrevInAEL;s.WindCnt=d?0:1}else s.WindCnt=s.WindDelta;s.WindCnt2=a.WindCnt2,a=a.NextInAEL}else a.WindCnt*a.WindDelta<0?Math.abs(a.WindCnt)>1?a.WindDelta*s.WindDelta<0?s.WindCnt=a.WindCnt:s.WindCnt=a.WindCnt+s.WindDelta:s.WindCnt=s.WindDelta===0?1:s.WindDelta:s.WindDelta===0?s.WindCnt=a.WindCnt<0?a.WindCnt-1:a.WindCnt+1:a.WindDelta*s.WindDelta<0?s.WindCnt=a.WindCnt:s.WindCnt=a.WindCnt+s.WindDelta,s.WindCnt2=a.WindCnt2,a=a.NextInAEL;if(this.IsEvenOddAltFillType(s))for(;a!==s;)a.WindDelta!==0&&(s.WindCnt2=s.WindCnt2===0?1:0),a=a.NextInAEL;else for(;a!==s;)s.WindCnt2+=a.WindDelta,a=a.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(s){this.m_SortedEdges===null?(this.m_SortedEdges=s,s.PrevInSEL=null,s.NextInSEL=null):(s.NextInSEL=this.m_SortedEdges,s.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=s,this.m_SortedEdges=s)},n.Clipper.prototype.PopEdgeFromSEL=function(s){if(s.v=this.m_SortedEdges,s.v===null)return!1;var a=s.v;return this.m_SortedEdges=s.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),a.NextInSEL=null,a.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var s=this.m_ActiveEdges;for(this.m_SortedEdges=s;s!==null;)s.PrevInSEL=s.PrevInAEL,s.NextInSEL=s.NextInAEL,s=s.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(s,a){if(!(s.NextInSEL===null&&s.PrevInSEL===null)&&!(a.NextInSEL===null&&a.PrevInSEL===null)){if(s.NextInSEL===a){var c=a.NextInSEL;c!==null&&(c.PrevInSEL=s);var d=s.PrevInSEL;d!==null&&(d.NextInSEL=a),a.PrevInSEL=d,a.NextInSEL=s,s.PrevInSEL=a,s.NextInSEL=c}else if(a.NextInSEL===s){var c=s.NextInSEL;c!==null&&(c.PrevInSEL=a);var d=a.PrevInSEL;d!==null&&(d.NextInSEL=s),s.PrevInSEL=d,s.NextInSEL=a,a.PrevInSEL=s,a.NextInSEL=c}else{var c=s.NextInSEL,d=s.PrevInSEL;s.NextInSEL=a.NextInSEL,s.NextInSEL!==null&&(s.NextInSEL.PrevInSEL=s),s.PrevInSEL=a.PrevInSEL,s.PrevInSEL!==null&&(s.PrevInSEL.NextInSEL=s),a.NextInSEL=c,a.NextInSEL!==null&&(a.NextInSEL.PrevInSEL=a),a.PrevInSEL=d,a.PrevInSEL!==null&&(a.PrevInSEL.NextInSEL=a)}s.PrevInSEL===null?this.m_SortedEdges=s:a.PrevInSEL===null&&(this.m_SortedEdges=a)}},n.Clipper.prototype.AddLocalMaxPoly=function(s,a,c){this.AddOutPt(s,c),a.WindDelta===0&&this.AddOutPt(a,c),s.OutIdx===a.OutIdx?(s.OutIdx=-1,a.OutIdx=-1):s.OutIdx<a.OutIdx?this.AppendPolygon(s,a):this.AppendPolygon(a,s)},n.Clipper.prototype.AddLocalMinPoly=function(s,a,c){var d,m,b;if(n.ClipperBase.IsHorizontal(a)||s.Dx>a.Dx?(d=this.AddOutPt(s,c),a.OutIdx=s.OutIdx,s.Side=n.EdgeSide.esLeft,a.Side=n.EdgeSide.esRight,m=s,m.PrevInAEL===a?b=a.PrevInAEL:b=m.PrevInAEL):(d=this.AddOutPt(a,c),s.OutIdx=a.OutIdx,s.Side=n.EdgeSide.esRight,a.Side=n.EdgeSide.esLeft,m=a,m.PrevInAEL===s?b=s.PrevInAEL:b=m.PrevInAEL),b!==null&&b.OutIdx>=0&&b.Top.Y<c.Y&&m.Top.Y<c.Y){var C=n.Clipper.TopX(b,c.Y),k=n.Clipper.TopX(m,c.Y);if(C===k&&m.WindDelta!==0&&b.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(C,c.Y),b.Top,new n.IntPoint2(k,c.Y),m.Top,this.m_UseFullRange)){var B=this.AddOutPt(b,c);this.AddJoin(d,B,m.Top)}}return d},n.Clipper.prototype.AddOutPt=function(s,a){if(s.OutIdx<0){var c=this.CreateOutRec();c.IsOpen=s.WindDelta===0;var d=new n.OutPt;return c.Pts=d,d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=d,d.Prev=d,c.IsOpen||this.SetHoleState(s,c),s.OutIdx=c.Idx,d}else{var c=this.m_PolyOuts[s.OutIdx],m=c.Pts,b=s.Side===n.EdgeSide.esLeft;if(b&&n.IntPoint.op_Equality(a,m.Pt))return m;if(!b&&n.IntPoint.op_Equality(a,m.Prev.Pt))return m.Prev;var d=new n.OutPt;return d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=m,d.Prev=m.Prev,d.Prev.Next=d,m.Prev=d,b&&(c.Pts=d),d}},n.Clipper.prototype.GetLastOutPt=function(s){var a=this.m_PolyOuts[s.OutIdx];return s.Side===n.EdgeSide.esLeft?a.Pts:a.Pts.Prev},n.Clipper.prototype.SwapPoints=function(s,a){var c=new n.IntPoint1(s.Value);s.Value.X=a.Value.X,s.Value.Y=a.Value.Y,n.use_xyz&&(s.Value.Z=a.Value.Z),a.Value.X=c.X,a.Value.Y=c.Y,n.use_xyz&&(a.Value.Z=c.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(s,a,c,d){var m;return s>a&&(m=s,s=a,a=m),c>d&&(m=c,c=d,d=m),s<d&&c<a},n.Clipper.prototype.SetHoleState=function(s,a){for(var c=s.PrevInAEL,d=null;c!==null;)c.OutIdx>=0&&c.WindDelta!==0&&(d===null?d=c:d.OutIdx===c.OutIdx&&(d=null)),c=c.PrevInAEL;d===null?(a.FirstLeft=null,a.IsHole=!1):(a.FirstLeft=this.m_PolyOuts[d.OutIdx],a.IsHole=!a.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(s,a){return s.Y===a.Y?n.ClipperBase.horizontal:(a.X-s.X)/(a.Y-s.Y)},n.Clipper.prototype.FirstIsBottomPt=function(s,a){for(var c=s.Prev;n.IntPoint.op_Equality(c.Pt,s.Pt)&&c!==s;)c=c.Prev;var d=Math.abs(this.GetDx(s.Pt,c.Pt));for(c=s.Next;n.IntPoint.op_Equality(c.Pt,s.Pt)&&c!==s;)c=c.Next;var m=Math.abs(this.GetDx(s.Pt,c.Pt));for(c=a.Prev;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Prev;var b=Math.abs(this.GetDx(a.Pt,c.Pt));for(c=a.Next;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Next;var C=Math.abs(this.GetDx(a.Pt,c.Pt));return Math.max(d,m)===Math.max(b,C)&&Math.min(d,m)===Math.min(b,C)?this.Area(s)>0:d>=b&&d>=C||m>=b&&m>=C},n.Clipper.prototype.GetBottomPt=function(s){for(var a=null,c=s.Next;c!==s;)c.Pt.Y>s.Pt.Y?(s=c,a=null):c.Pt.Y===s.Pt.Y&&c.Pt.X<=s.Pt.X&&(c.Pt.X<s.Pt.X?(a=null,s=c):c.Next!==s&&c.Prev!==s&&(a=c)),c=c.Next;if(a!==null)for(;a!==c;)for(this.FirstIsBottomPt(c,a)||(s=a),a=a.Next;n.IntPoint.op_Inequality(a.Pt,s.Pt);)a=a.Next;return s},n.Clipper.prototype.GetLowermostRec=function(s,a){s.BottomPt===null&&(s.BottomPt=this.GetBottomPt(s.Pts)),a.BottomPt===null&&(a.BottomPt=this.GetBottomPt(a.Pts));var c=s.BottomPt,d=a.BottomPt;return c.Pt.Y>d.Pt.Y?s:c.Pt.Y<d.Pt.Y?a:c.Pt.X<d.Pt.X?s:c.Pt.X>d.Pt.X||c.Next===c?a:d.Next===d||this.FirstIsBottomPt(c,d)?s:a},n.Clipper.prototype.OutRec1RightOfOutRec2=function(s,a){do if(s=s.FirstLeft,s===a)return!0;while(s!==null);return!1},n.Clipper.prototype.GetOutRec=function(s){for(var a=this.m_PolyOuts[s];a!==this.m_PolyOuts[a.Idx];)a=this.m_PolyOuts[a.Idx];return a},n.Clipper.prototype.AppendPolygon=function(s,a){var c=this.m_PolyOuts[s.OutIdx],d=this.m_PolyOuts[a.OutIdx],m;this.OutRec1RightOfOutRec2(c,d)?m=d:this.OutRec1RightOfOutRec2(d,c)?m=c:m=this.GetLowermostRec(c,d);var b=c.Pts,C=b.Prev,k=d.Pts,B=k.Prev;s.Side===n.EdgeSide.esLeft?a.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(k),k.Next=b,b.Prev=k,C.Next=B,B.Prev=C,c.Pts=B):(B.Next=b,b.Prev=B,k.Prev=C,C.Next=k,c.Pts=k):a.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(k),C.Next=B,B.Prev=C,k.Next=b,b.Prev=k):(C.Next=k,k.Prev=C,b.Prev=B,B.Next=b),c.BottomPt=null,m===d&&(d.FirstLeft!==c&&(c.FirstLeft=d.FirstLeft),c.IsHole=d.IsHole),d.Pts=null,d.BottomPt=null,d.FirstLeft=c;var ut=s.OutIdx,Nt=a.OutIdx;s.OutIdx=-1,a.OutIdx=-1;for(var Tt=this.m_ActiveEdges;Tt!==null;){if(Tt.OutIdx===Nt){Tt.OutIdx=ut,Tt.Side=s.Side;break}Tt=Tt.NextInAEL}d.Idx=c.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(s){if(s!==null){var a,c;a=s;do c=a.Next,a.Next=a.Prev,a.Prev=c,a=c;while(a!==s)}},n.Clipper.SwapSides=function(s,a){var c=s.Side;s.Side=a.Side,a.Side=c},n.Clipper.SwapPolyIndexes=function(s,a){var c=s.OutIdx;s.OutIdx=a.OutIdx,a.OutIdx=c},n.Clipper.prototype.IntersectEdges=function(s,a,c){var d=s.OutIdx>=0,m=a.OutIdx>=0;if(n.use_xyz&&this.SetZ(c,s,a),n.use_lines&&(s.WindDelta===0||a.WindDelta===0)){if(s.WindDelta===0&&a.WindDelta===0)return;s.PolyTyp===a.PolyTyp&&s.WindDelta!==a.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?s.WindDelta===0?m&&(this.AddOutPt(s,c),d&&(s.OutIdx=-1)):d&&(this.AddOutPt(a,c),m&&(a.OutIdx=-1)):s.PolyTyp!==a.PolyTyp&&(s.WindDelta===0&&Math.abs(a.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||a.WindCnt2===0)?(this.AddOutPt(s,c),d&&(s.OutIdx=-1)):a.WindDelta===0&&Math.abs(s.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||s.WindCnt2===0)&&(this.AddOutPt(a,c),m&&(a.OutIdx=-1)));return}if(s.PolyTyp===a.PolyTyp)if(this.IsEvenOddFillType(s)){var b=s.WindCnt;s.WindCnt=a.WindCnt,a.WindCnt=b}else s.WindCnt+a.WindDelta===0?s.WindCnt=-s.WindCnt:s.WindCnt+=a.WindDelta,a.WindCnt-s.WindDelta===0?a.WindCnt=-a.WindCnt:a.WindCnt-=s.WindDelta;else this.IsEvenOddFillType(a)?s.WindCnt2=s.WindCnt2===0?1:0:s.WindCnt2+=a.WindDelta,this.IsEvenOddFillType(s)?a.WindCnt2=a.WindCnt2===0?1:0:a.WindCnt2-=s.WindDelta;var C,k,B,ut;s.PolyTyp===n.PolyType.ptSubject?(C=this.m_SubjFillType,B=this.m_ClipFillType):(C=this.m_ClipFillType,B=this.m_SubjFillType),a.PolyTyp===n.PolyType.ptSubject?(k=this.m_SubjFillType,ut=this.m_ClipFillType):(k=this.m_ClipFillType,ut=this.m_SubjFillType);var Nt,Tt;switch(C){case n.PolyFillType.pftPositive:Nt=s.WindCnt;break;case n.PolyFillType.pftNegative:Nt=-s.WindCnt;break;default:Nt=Math.abs(s.WindCnt);break}switch(k){case n.PolyFillType.pftPositive:Tt=a.WindCnt;break;case n.PolyFillType.pftNegative:Tt=-a.WindCnt;break;default:Tt=Math.abs(a.WindCnt);break}if(d&&m)Nt!==0&&Nt!==1||Tt!==0&&Tt!==1||s.PolyTyp!==a.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(s,a,c):(this.AddOutPt(s,c),this.AddOutPt(a,c),n.Clipper.SwapSides(s,a),n.Clipper.SwapPolyIndexes(s,a));else if(d)(Tt===0||Tt===1)&&(this.AddOutPt(s,c),n.Clipper.SwapSides(s,a),n.Clipper.SwapPolyIndexes(s,a));else if(m)(Nt===0||Nt===1)&&(this.AddOutPt(a,c),n.Clipper.SwapSides(s,a),n.Clipper.SwapPolyIndexes(s,a));else if((Nt===0||Nt===1)&&(Tt===0||Tt===1)){var Lt,re;switch(B){case n.PolyFillType.pftPositive:Lt=s.WindCnt2;break;case n.PolyFillType.pftNegative:Lt=-s.WindCnt2;break;default:Lt=Math.abs(s.WindCnt2);break}switch(ut){case n.PolyFillType.pftPositive:re=a.WindCnt2;break;case n.PolyFillType.pftNegative:re=-a.WindCnt2;break;default:re=Math.abs(a.WindCnt2);break}if(s.PolyTyp!==a.PolyTyp)this.AddLocalMinPoly(s,a,c);else if(Nt===1&&Tt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Lt>0&&re>0&&this.AddLocalMinPoly(s,a,c);break;case n.ClipType.ctUnion:Lt<=0&&re<=0&&this.AddLocalMinPoly(s,a,c);break;case n.ClipType.ctDifference:(s.PolyTyp===n.PolyType.ptClip&&Lt>0&&re>0||s.PolyTyp===n.PolyType.ptSubject&&Lt<=0&&re<=0)&&this.AddLocalMinPoly(s,a,c);break;case n.ClipType.ctXor:this.AddLocalMinPoly(s,a,c);break}else n.Clipper.SwapSides(s,a)}},n.Clipper.prototype.DeleteFromSEL=function(s){var a=s.PrevInSEL,c=s.NextInSEL;a===null&&c===null&&s!==this.m_SortedEdges||(a!==null?a.NextInSEL=c:this.m_SortedEdges=c,c!==null&&(c.PrevInSEL=a),s.NextInSEL=null,s.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var s={};this.PopEdgeFromSEL(s);)this.ProcessHorizontal(s.v)},n.Clipper.prototype.GetHorzDirection=function(s,a){s.Bot.X<s.Top.X?(a.Left=s.Bot.X,a.Right=s.Top.X,a.Dir=n.Direction.dLeftToRight):(a.Left=s.Top.X,a.Right=s.Bot.X,a.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(s){var a={Dir:null,Left:null,Right:null};this.GetHorzDirection(s,a);for(var c=a.Dir,d=a.Left,m=a.Right,b=s.WindDelta===0,C=s,k=null;C.NextInLML!==null&&n.ClipperBase.IsHorizontal(C.NextInLML);)C=C.NextInLML;C.NextInLML===null&&(k=this.GetMaximaPair(C));var B=this.m_Maxima;if(B!==null)if(c===n.Direction.dLeftToRight){for(;B!==null&&B.X<=s.Bot.X;)B=B.Next;B!==null&&B.X>=C.Top.X&&(B=null)}else{for(;B.Next!==null&&B.Next.X<s.Bot.X;)B=B.Next;B.X<=C.Top.X&&(B=null)}for(var ut=null;;){for(var Nt=s===C,Tt=this.GetNextInAEL(s,c);Tt!==null;){if(B!==null)if(c===n.Direction.dLeftToRight)for(;B!==null&&B.X<Tt.Curr.X;)s.OutIdx>=0&&!b&&this.AddOutPt(s,new n.IntPoint2(B.X,s.Bot.Y)),B=B.Next;else for(;B!==null&&B.X>Tt.Curr.X;)s.OutIdx>=0&&!b&&this.AddOutPt(s,new n.IntPoint2(B.X,s.Bot.Y)),B=B.Prev;if(c===n.Direction.dLeftToRight&&Tt.Curr.X>m||c===n.Direction.dRightToLeft&&Tt.Curr.X<d||Tt.Curr.X===s.Top.X&&s.NextInLML!==null&&Tt.Dx<s.NextInLML.Dx)break;if(s.OutIdx>=0&&!b){n.use_xyz&&(c===n.Direction.dLeftToRight?this.SetZ(Tt.Curr,s,Tt):this.SetZ(Tt.Curr,Tt,s)),ut=this.AddOutPt(s,Tt.Curr);for(var Lt=this.m_SortedEdges;Lt!==null;){if(Lt.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,Lt.Bot.X,Lt.Top.X)){var re=this.GetLastOutPt(Lt);this.AddJoin(re,ut,Lt.Top)}Lt=Lt.NextInSEL}this.AddGhostJoin(ut,s.Bot)}if(Tt===k&&Nt){s.OutIdx>=0&&this.AddLocalMaxPoly(s,k,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(k);return}if(c===n.Direction.dLeftToRight){var pe=new n.IntPoint2(Tt.Curr.X,s.Curr.Y);this.IntersectEdges(s,Tt,pe)}else{var pe=new n.IntPoint2(Tt.Curr.X,s.Curr.Y);this.IntersectEdges(Tt,s,pe)}var ae=this.GetNextInAEL(Tt,c);this.SwapPositionsInAEL(s,Tt),Tt=ae}if(s.NextInLML===null||!n.ClipperBase.IsHorizontal(s.NextInLML))break;s=this.UpdateEdgeIntoAEL(s),s.OutIdx>=0&&this.AddOutPt(s,s.Bot),a={Dir:c,Left:d,Right:m},this.GetHorzDirection(s,a),c=a.Dir,d=a.Left,m=a.Right}if(s.OutIdx>=0&&ut===null){ut=this.GetLastOutPt(s);for(var Lt=this.m_SortedEdges;Lt!==null;){if(Lt.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,Lt.Bot.X,Lt.Top.X)){var re=this.GetLastOutPt(Lt);this.AddJoin(re,ut,Lt.Top)}Lt=Lt.NextInSEL}this.AddGhostJoin(ut,s.Top)}if(s.NextInLML!==null)if(s.OutIdx>=0){if(ut=this.AddOutPt(s,s.Top),s=this.UpdateEdgeIntoAEL(s),s.WindDelta===0)return;var ye=s.PrevInAEL,ae=s.NextInAEL;if(ye!==null&&ye.Curr.X===s.Bot.X&&ye.Curr.Y===s.Bot.Y&&ye.WindDelta===0&&ye.OutIdx>=0&&ye.Curr.Y>ye.Top.Y&&n.ClipperBase.SlopesEqual3(s,ye,this.m_UseFullRange)){var re=this.AddOutPt(ye,s.Bot);this.AddJoin(ut,re,s.Top)}else if(ae!==null&&ae.Curr.X===s.Bot.X&&ae.Curr.Y===s.Bot.Y&&ae.WindDelta!==0&&ae.OutIdx>=0&&ae.Curr.Y>ae.Top.Y&&n.ClipperBase.SlopesEqual3(s,ae,this.m_UseFullRange)){var re=this.AddOutPt(ae,s.Bot);this.AddJoin(ut,re,s.Top)}}else s=this.UpdateEdgeIntoAEL(s);else s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s)},n.Clipper.prototype.GetNextInAEL=function(s,a){return a===n.Direction.dLeftToRight?s.NextInAEL:s.PrevInAEL},n.Clipper.prototype.IsMinima=function(s){return s!==null&&s.Prev.NextInLML!==s&&s.Next.NextInLML!==s},n.Clipper.prototype.IsMaxima=function(s,a){return s!==null&&s.Top.Y===a&&s.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(s,a){return s.Top.Y===a&&s.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(s){return n.IntPoint.op_Equality(s.Next.Top,s.Top)&&s.Next.NextInLML===null?s.Next:n.IntPoint.op_Equality(s.Prev.Top,s.Top)&&s.Prev.NextInLML===null?s.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(s){var a=this.GetMaximaPair(s);return a===null||a.OutIdx===n.ClipperBase.Skip||a.NextInAEL===a.PrevInAEL&&!n.ClipperBase.IsHorizontal(a)?null:a},n.Clipper.prototype.ProcessIntersections=function(s){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(s),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(s){if(this.m_ActiveEdges!==null){var a=this.m_ActiveEdges;for(this.m_SortedEdges=a;a!==null;)a.PrevInSEL=a.PrevInAEL,a.NextInSEL=a.NextInAEL,a.Curr.X=n.Clipper.TopX(a,s),a=a.NextInAEL;for(var c=!0;c&&this.m_SortedEdges!==null;){for(c=!1,a=this.m_SortedEdges;a.NextInSEL!==null;){var d=a.NextInSEL,m=new n.IntPoint0;if(a.Curr.X>d.Curr.X){this.IntersectPoint(a,d,m),m.Y<s&&(m=new n.IntPoint2(n.Clipper.TopX(a,s),s));var b=new n.IntersectNode;b.Edge1=a,b.Edge2=d,b.Pt.X=m.X,b.Pt.Y=m.Y,n.use_xyz&&(b.Pt.Z=m.Z),this.m_IntersectList.push(b),this.SwapPositionsInSEL(a,d),c=!0}else a=d}if(a.PrevInSEL!==null)a.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(s){return s.Edge1.NextInSEL===s.Edge2||s.Edge1.PrevInSEL===s.Edge2},n.Clipper.IntersectNodeSort=function(s,a){return a.Pt.Y-s.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var s=this.m_IntersectList.length,a=0;a<s;a++){if(!this.EdgesAdjacent(this.m_IntersectList[a])){for(var c=a+1;c<s&&!this.EdgesAdjacent(this.m_IntersectList[c]);)c++;if(c===s)return!1;var d=this.m_IntersectList[a];this.m_IntersectList[a]=this.m_IntersectList[c],this.m_IntersectList[c]=d}this.SwapPositionsInSEL(this.m_IntersectList[a].Edge1,this.m_IntersectList[a].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var s=0,a=this.m_IntersectList.length;s<a;s++){var c=this.m_IntersectList[s];this.IntersectEdges(c.Edge1,c.Edge2,c.Pt),this.SwapPositionsInAEL(c.Edge1,c.Edge2)}this.m_IntersectList.length=0};var de=function(s){return s<0?Math.ceil(s-.5):Math.round(s)},we=function(s){return s<0?Math.ceil(s-.5):Math.floor(s+.5)},le=function(s){return s<0?-Math.round(Math.abs(s)):Math.round(s)},be=function(s){return s<0?(s-=.5,s<-2147483648?Math.ceil(s):s|0):(s+=.5,s>2147483647?Math.floor(s):s|0)};r.msie?n.Clipper.Round=de:r.chromium?n.Clipper.Round=le:r.safari?n.Clipper.Round=be:n.Clipper.Round=we,n.Clipper.TopX=function(s,a){return a===s.Top.Y?s.Top.X:s.Bot.X+n.Clipper.Round(s.Dx*(a-s.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(s,a,c){c.X=0,c.Y=0;var d,m;if(s.Dx===a.Dx){c.Y=s.Curr.Y,c.X=n.Clipper.TopX(s,c.Y);return}if(s.Delta.X===0)c.X=s.Bot.X,n.ClipperBase.IsHorizontal(a)?c.Y=a.Bot.Y:(m=a.Bot.Y-a.Bot.X/a.Dx,c.Y=n.Clipper.Round(c.X/a.Dx+m));else if(a.Delta.X===0)c.X=a.Bot.X,n.ClipperBase.IsHorizontal(s)?c.Y=s.Bot.Y:(d=s.Bot.Y-s.Bot.X/s.Dx,c.Y=n.Clipper.Round(c.X/s.Dx+d));else{d=s.Bot.X-s.Bot.Y*s.Dx,m=a.Bot.X-a.Bot.Y*a.Dx;var b=(m-d)/(s.Dx-a.Dx);c.Y=n.Clipper.Round(b),Math.abs(s.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.Round(s.Dx*b+d):c.X=n.Clipper.Round(a.Dx*b+m)}if(c.Y<s.Top.Y||c.Y<a.Top.Y){if(s.Top.Y>a.Top.Y)return c.Y=s.Top.Y,c.X=n.Clipper.TopX(a,s.Top.Y),c.X<s.Top.X;c.Y=a.Top.Y,Math.abs(s.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.TopX(s,c.Y):c.X=n.Clipper.TopX(a,c.Y)}c.Y>s.Curr.Y&&(c.Y=s.Curr.Y,Math.abs(s.Dx)>Math.abs(a.Dx)?c.X=n.Clipper.TopX(a,c.Y):c.X=n.Clipper.TopX(s,c.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(s){for(var a=this.m_ActiveEdges;a!==null;){var c=this.IsMaxima(a,s);if(c){var d=this.GetMaximaPairEx(a);c=d===null||!n.ClipperBase.IsHorizontal(d)}if(c){this.StrictlySimple&&this.InsertMaxima(a.Top.X);var m=a.PrevInAEL;this.DoMaxima(a),m===null?a=this.m_ActiveEdges:a=m.NextInAEL}else{if(this.IsIntermediate(a,s)&&n.ClipperBase.IsHorizontal(a.NextInLML)?(a=this.UpdateEdgeIntoAEL(a),a.OutIdx>=0&&this.AddOutPt(a,a.Bot),this.AddEdgeToSEL(a)):(a.Curr.X=n.Clipper.TopX(a,s),a.Curr.Y=s),n.use_xyz&&(a.Top.Y===s?a.Curr.Z=a.Top.Z:a.Bot.Y===s?a.Curr.Z=a.Bot.Z:a.Curr.Z=0),this.StrictlySimple){var m=a.PrevInAEL;if(a.OutIdx>=0&&a.WindDelta!==0&&m!==null&&m.OutIdx>=0&&m.Curr.X===a.Curr.X&&m.WindDelta!==0){var b=new n.IntPoint1(a.Curr);n.use_xyz&&this.SetZ(b,m,a);var C=this.AddOutPt(m,b),k=this.AddOutPt(a,b);this.AddJoin(C,k,b)}}a=a.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,a=this.m_ActiveEdges;a!==null;){if(this.IsIntermediate(a,s)){var C=null;a.OutIdx>=0&&(C=this.AddOutPt(a,a.Top)),a=this.UpdateEdgeIntoAEL(a);var m=a.PrevInAEL,B=a.NextInAEL;if(m!==null&&m.Curr.X===a.Bot.X&&m.Curr.Y===a.Bot.Y&&C!==null&&m.OutIdx>=0&&m.Curr.Y===m.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,m.Curr,m.Top,this.m_UseFullRange)&&a.WindDelta!==0&&m.WindDelta!==0){var k=this.AddOutPt(ePrev2,a.Bot);this.AddJoin(C,k,a.Top)}else if(B!==null&&B.Curr.X===a.Bot.X&&B.Curr.Y===a.Bot.Y&&C!==null&&B.OutIdx>=0&&B.Curr.Y===B.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,B.Curr,B.Top,this.m_UseFullRange)&&a.WindDelta!==0&&B.WindDelta!==0){var k=this.AddOutPt(B,a.Bot);this.AddJoin(C,k,a.Top)}}a=a.NextInAEL}},n.Clipper.prototype.DoMaxima=function(s){var a=this.GetMaximaPairEx(s);if(a===null){s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s);return}for(var c=s.NextInAEL;c!==null&&c!==a;)this.IntersectEdges(s,c,s.Top),this.SwapPositionsInAEL(s,c),c=s.NextInAEL;s.OutIdx===-1&&a.OutIdx===-1?(this.DeleteFromAEL(s),this.DeleteFromAEL(a)):s.OutIdx>=0&&a.OutIdx>=0?(s.OutIdx>=0&&this.AddLocalMaxPoly(s,a,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(a)):n.use_lines&&s.WindDelta===0?(s.OutIdx>=0&&(this.AddOutPt(s,s.Top),s.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(s),a.OutIdx>=0&&(this.AddOutPt(a,s.Top),a.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(a)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(s){for(var a=0,c=s.length;a<c;a++)s[a].reverse()},n.Clipper.Orientation=function(s){return n.Clipper.Area(s)>=0},n.Clipper.prototype.PointCount=function(s){if(s===null)return 0;var a=0,c=s;do a++,c=c.Next;while(c!==s);return a},n.Clipper.prototype.BuildResult=function(s){n.Clear(s);for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];if(d.Pts!==null){var m=d.Pts.Prev,b=this.PointCount(m);if(!(b<2)){for(var C=new Array(b),k=0;k<b;k++)C[k]=m.Pt,m=m.Prev;s.push(C)}}}},n.Clipper.prototype.BuildResult2=function(s){s.Clear();for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a],m=this.PointCount(d.Pts);if(!(d.IsOpen&&m<2||!d.IsOpen&&m<3)){this.FixHoleLinkage(d);var b=new n.PolyNode;s.m_AllPolys.push(b),d.PolyNode=b,b.m_polygon.length=m;for(var C=d.Pts.Prev,k=0;k<m;k++)b.m_polygon[k]=C.Pt,C=C.Prev}}for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];d.PolyNode!==null&&(d.IsOpen?(d.PolyNode.IsOpen=!0,s.AddChild(d.PolyNode)):d.FirstLeft!==null&&d.FirstLeft.PolyNode!==null?d.FirstLeft.PolyNode.AddChild(d.PolyNode):s.AddChild(d.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(s){for(var a=s.Pts,c=a.Prev;a!==c;)if(a=a.Next,n.IntPoint.op_Equality(a.Pt,a.Prev.Pt)){a===c&&(c=a.Prev);var d=a.Prev;d.Next=a.Next,a.Next.Prev=d,a=d}a===a.Prev&&(s.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(s){var a=null;s.BottomPt=null;for(var c=s.Pts,d=this.PreserveCollinear||this.StrictlySimple;;){if(c.Prev===c||c.Prev===c.Next){s.Pts=null;return}if(n.IntPoint.op_Equality(c.Pt,c.Next.Pt)||n.IntPoint.op_Equality(c.Pt,c.Prev.Pt)||n.ClipperBase.SlopesEqual4(c.Prev.Pt,c.Pt,c.Next.Pt,this.m_UseFullRange)&&(!d||!this.Pt2IsBetweenPt1AndPt3(c.Prev.Pt,c.Pt,c.Next.Pt)))a=null,c.Prev.Next=c.Next,c.Next.Prev=c.Prev,c=c.Prev;else{if(c===a)break;a===null&&(a=c),c=c.Next}}s.Pts=c},n.Clipper.prototype.DupOutPt=function(s,a){var c=new n.OutPt;return c.Pt.X=s.Pt.X,c.Pt.Y=s.Pt.Y,n.use_xyz&&(c.Pt.Z=s.Pt.Z),c.Idx=s.Idx,a?(c.Next=s.Next,c.Prev=s,s.Next.Prev=c,s.Next=c):(c.Prev=s.Prev,c.Next=s,s.Prev.Next=c,s.Prev=c),c},n.Clipper.prototype.GetOverlap=function(s,a,c,d,m){return s<a?c<d?(m.Left=Math.max(s,c),m.Right=Math.min(a,d)):(m.Left=Math.max(s,d),m.Right=Math.min(a,c)):c<d?(m.Left=Math.max(a,c),m.Right=Math.min(s,d)):(m.Left=Math.max(a,d),m.Right=Math.min(s,c)),m.Left<m.Right},n.Clipper.prototype.JoinHorz=function(s,a,c,d,m,b){var C=s.Pt.X>a.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,k=c.Pt.X>d.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(C===k)return!1;if(C===n.Direction.dLeftToRight){for(;s.Next.Pt.X<=m.X&&s.Next.Pt.X>=s.Pt.X&&s.Next.Pt.Y===m.Y;)s=s.Next;b&&s.Pt.X!==m.X&&(s=s.Next),a=this.DupOutPt(s,!b),n.IntPoint.op_Inequality(a.Pt,m)&&(s=a,s.Pt.X=m.X,s.Pt.Y=m.Y,n.use_xyz&&(s.Pt.Z=m.Z),a=this.DupOutPt(s,!b))}else{for(;s.Next.Pt.X>=m.X&&s.Next.Pt.X<=s.Pt.X&&s.Next.Pt.Y===m.Y;)s=s.Next;!b&&s.Pt.X!==m.X&&(s=s.Next),a=this.DupOutPt(s,b),n.IntPoint.op_Inequality(a.Pt,m)&&(s=a,s.Pt.X=m.X,s.Pt.Y=m.Y,n.use_xyz&&(s.Pt.Z=m.Z),a=this.DupOutPt(s,b))}if(k===n.Direction.dLeftToRight){for(;c.Next.Pt.X<=m.X&&c.Next.Pt.X>=c.Pt.X&&c.Next.Pt.Y===m.Y;)c=c.Next;b&&c.Pt.X!==m.X&&(c=c.Next),d=this.DupOutPt(c,!b),n.IntPoint.op_Inequality(d.Pt,m)&&(c=d,c.Pt.X=m.X,c.Pt.Y=m.Y,n.use_xyz&&(c.Pt.Z=m.Z),d=this.DupOutPt(c,!b))}else{for(;c.Next.Pt.X>=m.X&&c.Next.Pt.X<=c.Pt.X&&c.Next.Pt.Y===m.Y;)c=c.Next;!b&&c.Pt.X!==m.X&&(c=c.Next),d=this.DupOutPt(c,b),n.IntPoint.op_Inequality(d.Pt,m)&&(c=d,c.Pt.X=m.X,c.Pt.Y=m.Y,n.use_xyz&&(c.Pt.Z=m.Z),d=this.DupOutPt(c,b))}return C===n.Direction.dLeftToRight===b?(s.Prev=c,c.Next=s,a.Next=d,d.Prev=a):(s.Next=c,c.Prev=s,a.Prev=d,d.Next=a),!0},n.Clipper.prototype.JoinPoints=function(s,a,c){var d=s.OutPt1,m=new n.OutPt,b=s.OutPt2,C=new n.OutPt,k=s.OutPt1.Pt.Y===s.OffPt.Y;if(k&&n.IntPoint.op_Equality(s.OffPt,s.OutPt1.Pt)&&n.IntPoint.op_Equality(s.OffPt,s.OutPt2.Pt)){if(a!==c)return!1;for(m=s.OutPt1.Next;m!==d&&n.IntPoint.op_Equality(m.Pt,s.OffPt);)m=m.Next;var B=m.Pt.Y>s.OffPt.Y;for(C=s.OutPt2.Next;C!==b&&n.IntPoint.op_Equality(C.Pt,s.OffPt);)C=C.Next;var ut=C.Pt.Y>s.OffPt.Y;return B===ut?!1:B?(m=this.DupOutPt(d,!1),C=this.DupOutPt(b,!0),d.Prev=b,b.Next=d,m.Next=C,C.Prev=m,s.OutPt1=d,s.OutPt2=m,!0):(m=this.DupOutPt(d,!0),C=this.DupOutPt(b,!1),d.Next=b,b.Prev=d,m.Prev=C,C.Next=m,s.OutPt1=d,s.OutPt2=m,!0)}else if(k){for(m=d;d.Prev.Pt.Y===d.Pt.Y&&d.Prev!==m&&d.Prev!==b;)d=d.Prev;for(;m.Next.Pt.Y===m.Pt.Y&&m.Next!==d&&m.Next!==b;)m=m.Next;if(m.Next===d||m.Next===b)return!1;for(C=b;b.Prev.Pt.Y===b.Pt.Y&&b.Prev!==C&&b.Prev!==m;)b=b.Prev;for(;C.Next.Pt.Y===C.Pt.Y&&C.Next!==b&&C.Next!==d;)C=C.Next;if(C.Next===b||C.Next===d)return!1;var Nt={Left:null,Right:null};if(!this.GetOverlap(d.Pt.X,m.Pt.X,b.Pt.X,C.Pt.X,Nt))return!1;var Tt=Nt.Left,Lt=Nt.Right,re=new n.IntPoint0,pe;return d.Pt.X>=Tt&&d.Pt.X<=Lt?(re.X=d.Pt.X,re.Y=d.Pt.Y,n.use_xyz&&(re.Z=d.Pt.Z),pe=d.Pt.X>m.Pt.X):b.Pt.X>=Tt&&b.Pt.X<=Lt?(re.X=b.Pt.X,re.Y=b.Pt.Y,n.use_xyz&&(re.Z=b.Pt.Z),pe=b.Pt.X>C.Pt.X):m.Pt.X>=Tt&&m.Pt.X<=Lt?(re.X=m.Pt.X,re.Y=m.Pt.Y,n.use_xyz&&(re.Z=m.Pt.Z),pe=m.Pt.X>d.Pt.X):(re.X=C.Pt.X,re.Y=C.Pt.Y,n.use_xyz&&(re.Z=C.Pt.Z),pe=C.Pt.X>b.Pt.X),s.OutPt1=d,s.OutPt2=b,this.JoinHorz(d,m,b,C,re,pe)}else{for(m=d.Next;n.IntPoint.op_Equality(m.Pt,d.Pt)&&m!==d;)m=m.Next;var ae=m.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,m.Pt,s.OffPt,this.m_UseFullRange);if(ae){for(m=d.Prev;n.IntPoint.op_Equality(m.Pt,d.Pt)&&m!==d;)m=m.Prev;if(m.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,m.Pt,s.OffPt,this.m_UseFullRange))return!1}for(C=b.Next;n.IntPoint.op_Equality(C.Pt,b.Pt)&&C!==b;)C=C.Next;var ye=C.Pt.Y>b.Pt.Y||!n.ClipperBase.SlopesEqual4(b.Pt,C.Pt,s.OffPt,this.m_UseFullRange);if(ye){for(C=b.Prev;n.IntPoint.op_Equality(C.Pt,b.Pt)&&C!==b;)C=C.Prev;if(C.Pt.Y>b.Pt.Y||!n.ClipperBase.SlopesEqual4(b.Pt,C.Pt,s.OffPt,this.m_UseFullRange))return!1}return m===d||C===b||m===C||a===c&&ae===ye?!1:ae?(m=this.DupOutPt(d,!1),C=this.DupOutPt(b,!0),d.Prev=b,b.Next=d,m.Next=C,C.Prev=m,s.OutPt1=d,s.OutPt2=m,!0):(m=this.DupOutPt(d,!0),C=this.DupOutPt(b,!1),d.Next=b,b.Prev=d,m.Prev=C,C.Next=m,s.OutPt1=d,s.OutPt2=m,!0)}},n.Clipper.GetBounds=function(s){for(var a=0,c=s.length;a<c&&s[a].length===0;)a++;if(a===c)return new n.IntRect(0,0,0,0);var d=new n.IntRect;for(d.left=s[a][0].X,d.right=d.left,d.top=s[a][0].Y,d.bottom=d.top;a<c;a++)for(var m=0,b=s[a].length;m<b;m++)s[a][m].X<d.left?d.left=s[a][m].X:s[a][m].X>d.right&&(d.right=s[a][m].X),s[a][m].Y<d.top?d.top=s[a][m].Y:s[a][m].Y>d.bottom&&(d.bottom=s[a][m].Y);return d},n.Clipper.prototype.GetBounds2=function(s){var a=s,c=new n.IntRect;for(c.left=s.Pt.X,c.right=s.Pt.X,c.top=s.Pt.Y,c.bottom=s.Pt.Y,s=s.Next;s!==a;)s.Pt.X<c.left&&(c.left=s.Pt.X),s.Pt.X>c.right&&(c.right=s.Pt.X),s.Pt.Y<c.top&&(c.top=s.Pt.Y),s.Pt.Y>c.bottom&&(c.bottom=s.Pt.Y),s=s.Next;return c},n.Clipper.PointInPolygon=function(s,a){var c=0,d=a.length;if(d<3)return 0;for(var m=a[0],b=1;b<=d;++b){var C=b===d?a[0]:a[b];if(C.Y===s.Y&&(C.X===s.X||m.Y===s.Y&&C.X>s.X==m.X<s.X))return-1;if(m.Y<s.Y!=C.Y<s.Y){if(m.X>=s.X)if(C.X>s.X)c=1-c;else{var k=(m.X-s.X)*(C.Y-s.Y)-(C.X-s.X)*(m.Y-s.Y);if(k===0)return-1;k>0==C.Y>m.Y&&(c=1-c)}else if(C.X>s.X){var k=(m.X-s.X)*(C.Y-s.Y)-(C.X-s.X)*(m.Y-s.Y);if(k===0)return-1;k>0==C.Y>m.Y&&(c=1-c)}}m=C}return c},n.Clipper.prototype.PointInPolygon=function(s,a){var c=0,d=a,m=s.X,b=s.Y,C=a.Pt.X,k=a.Pt.Y;do{a=a.Next;var B=a.Pt.X,ut=a.Pt.Y;if(ut===b&&(B===m||k===b&&B>m==C<m))return-1;if(k<b!=ut<b){if(C>=m)if(B>m)c=1-c;else{var Nt=(C-m)*(ut-b)-(B-m)*(k-b);if(Nt===0)return-1;Nt>0==ut>k&&(c=1-c)}else if(B>m){var Nt=(C-m)*(ut-b)-(B-m)*(k-b);if(Nt===0)return-1;Nt>0==ut>k&&(c=1-c)}}C=B,k=ut}while(d!==a);return c},n.Clipper.prototype.Poly2ContainsPoly1=function(s,a){var c=s;do{var d=this.PointInPolygon(c.Pt,a);if(d>=0)return d>0;c=c.Next}while(c!==s);return!0},n.Clipper.prototype.FixupFirstLefts1=function(s,a){for(var c,d,m=0,b=this.m_PolyOuts.length;m<b;m++)c=this.m_PolyOuts[m],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===s&&this.Poly2ContainsPoly1(c.Pts,a.Pts)&&(c.FirstLeft=a)},n.Clipper.prototype.FixupFirstLefts2=function(s,a){for(var c=a.FirstLeft,d,m,b=0,C=this.m_PolyOuts.length;b<C;b++)d=this.m_PolyOuts[b],!(d.Pts===null||d===a||d===s)&&(m=n.Clipper.ParseFirstLeft(d.FirstLeft),!(m!==c&&m!==s&&m!==a)&&(this.Poly2ContainsPoly1(d.Pts,s.Pts)?d.FirstLeft=s:this.Poly2ContainsPoly1(d.Pts,a.Pts)?d.FirstLeft=a:(d.FirstLeft===s||d.FirstLeft===a)&&(d.FirstLeft=c)))},n.Clipper.prototype.FixupFirstLefts3=function(s,a){for(var c,d,m=0,b=this.m_PolyOuts.length;m<b;m++)c=this.m_PolyOuts[m],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===s&&(c.FirstLeft=a)},n.Clipper.ParseFirstLeft=function(s){for(;s!==null&&s.Pts===null;)s=s.FirstLeft;return s},n.Clipper.prototype.JoinCommonEdges=function(){for(var s=0,a=this.m_Joins.length;s<a;s++){var c=this.m_Joins[s],d=this.GetOutRec(c.OutPt1.Idx),m=this.GetOutRec(c.OutPt2.Idx);if(!(d.Pts===null||m.Pts===null)&&!(d.IsOpen||m.IsOpen)){var b;d===m?b=d:this.OutRec1RightOfOutRec2(d,m)?b=m:this.OutRec1RightOfOutRec2(m,d)?b=d:b=this.GetLowermostRec(d,m),this.JoinPoints(c,d,m)&&(d===m?(d.Pts=c.OutPt1,d.BottomPt=null,m=this.CreateOutRec(),m.Pts=c.OutPt2,this.UpdateOutPtIdxs(m),this.Poly2ContainsPoly1(m.Pts,d.Pts)?(m.IsHole=!d.IsHole,m.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts2(m,d),(m.IsHole^this.ReverseSolution)==this.Area$1(m)>0&&this.ReversePolyPtLinks(m.Pts)):this.Poly2ContainsPoly1(d.Pts,m.Pts)?(m.IsHole=d.IsHole,d.IsHole=!m.IsHole,m.FirstLeft=d.FirstLeft,d.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts2(d,m),(d.IsHole^this.ReverseSolution)==this.Area$1(d)>0&&this.ReversePolyPtLinks(d.Pts)):(m.IsHole=d.IsHole,m.FirstLeft=d.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(d,m))):(m.Pts=null,m.BottomPt=null,m.Idx=d.Idx,d.IsHole=b.IsHole,b===m&&(d.FirstLeft=m.FirstLeft),m.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts3(m,d)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(s){var a=s.Pts;do a.Idx=s.Idx,a=a.Prev;while(a!==s.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var s=0;s<this.m_PolyOuts.length;){var a=this.m_PolyOuts[s++],c=a.Pts;if(!(c===null||a.IsOpen))do{for(var d=c.Next;d!==a.Pts;){if(n.IntPoint.op_Equality(c.Pt,d.Pt)&&d.Next!==c&&d.Prev!==c){var m=c.Prev,b=d.Prev;c.Prev=b,b.Next=c,d.Prev=m,m.Next=d,a.Pts=c;var C=this.CreateOutRec();C.Pts=d,this.UpdateOutPtIdxs(C),this.Poly2ContainsPoly1(C.Pts,a.Pts)?(C.IsHole=!a.IsHole,C.FirstLeft=a,this.m_UsingPolyTree&&this.FixupFirstLefts2(C,a)):this.Poly2ContainsPoly1(a.Pts,C.Pts)?(C.IsHole=a.IsHole,a.IsHole=!C.IsHole,C.FirstLeft=a.FirstLeft,a.FirstLeft=C,this.m_UsingPolyTree&&this.FixupFirstLefts2(a,C)):(C.IsHole=a.IsHole,C.FirstLeft=a.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(a,C)),d=c}d=d.Next}c=c.Next}while(c!==a.Pts)}},n.Clipper.Area=function(s){if(!Array.isArray(s))return 0;var a=s.length;if(a<3)return 0;for(var c=0,d=0,m=a-1;d<a;++d)c+=(s[m].X+s[d].X)*(s[m].Y-s[d].Y),m=d;return-c*.5},n.Clipper.prototype.Area=function(s){var a=s;if(s===null)return 0;var c=0;do c=c+(s.Prev.Pt.X+s.Pt.X)*(s.Prev.Pt.Y-s.Pt.Y),s=s.Next;while(s!==a);return c*.5},n.Clipper.prototype.Area$1=function(s){return this.Area(s.Pts)},n.Clipper.SimplifyPolygon=function(s,a){var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPath(s,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.SimplifyPolygons=function(s,a){typeof a>"u"&&(a=n.PolyFillType.pftEvenOdd);var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPaths(s,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.DistanceSqrd=function(s,a){var c=s.X-a.X,d=s.Y-a.Y;return c*c+d*d},n.Clipper.DistanceFromLineSqrd=function(s,a,c){var d=a.Y-c.Y,m=c.X-a.X,b=d*a.X+m*a.Y;return b=d*s.X+m*s.Y-b,b*b/(d*d+m*m)},n.Clipper.SlopesNearCollinear=function(s,a,c,d){return Math.abs(s.X-a.X)>Math.abs(s.Y-a.Y)?s.X>a.X==s.X<c.X?n.Clipper.DistanceFromLineSqrd(s,a,c)<d:a.X>s.X==a.X<c.X?n.Clipper.DistanceFromLineSqrd(a,s,c)<d:n.Clipper.DistanceFromLineSqrd(c,s,a)<d:s.Y>a.Y==s.Y<c.Y?n.Clipper.DistanceFromLineSqrd(s,a,c)<d:a.Y>s.Y==a.Y<c.Y?n.Clipper.DistanceFromLineSqrd(a,s,c)<d:n.Clipper.DistanceFromLineSqrd(c,s,a)<d},n.Clipper.PointsAreClose=function(s,a,c){var d=s.X-a.X,m=s.Y-a.Y;return d*d+m*m<=c},n.Clipper.ExcludeOp=function(s){var a=s.Prev;return a.Next=s.Next,s.Next.Prev=a,a.Idx=0,a},n.Clipper.CleanPolygon=function(s,a){typeof a>"u"&&(a=1.415);var c=s.length;if(c===0)return new Array;for(var d=new Array(c),m=0;m<c;++m)d[m]=new n.OutPt;for(var m=0;m<c;++m)d[m].Pt=s[m],d[m].Next=d[(m+1)%c],d[m].Next.Prev=d[m],d[m].Idx=0;for(var b=a*a,C=d[0];C.Idx===0&&C.Next!==C.Prev;)n.Clipper.PointsAreClose(C.Pt,C.Prev.Pt,b)?(C=n.Clipper.ExcludeOp(C),c--):n.Clipper.PointsAreClose(C.Prev.Pt,C.Next.Pt,b)?(n.Clipper.ExcludeOp(C.Next),C=n.Clipper.ExcludeOp(C),c-=2):n.Clipper.SlopesNearCollinear(C.Prev.Pt,C.Pt,C.Next.Pt,b)?(C=n.Clipper.ExcludeOp(C),c--):(C.Idx=1,C=C.Next);c<3&&(c=0);for(var k=new Array(c),m=0;m<c;++m)k[m]=new n.IntPoint1(C.Pt),C=C.Next;return d=null,k},n.Clipper.CleanPolygons=function(s,a){for(var c=new Array(s.length),d=0,m=s.length;d<m;d++)c[d]=n.Clipper.CleanPolygon(s[d],a);return c},n.Clipper.Minkowski=function(s,a,c,d){var m=d?1:0,b=s.length,C=a.length,k=new Array;if(c)for(var B=0;B<C;B++){for(var ut=new Array(b),Nt=0,Tt=s.length,Lt=s[Nt];Nt<Tt;Nt++,Lt=s[Nt])ut[Nt]=new n.IntPoint2(a[B].X+Lt.X,a[B].Y+Lt.Y);k.push(ut)}else for(var B=0;B<C;B++){for(var ut=new Array(b),Nt=0,Tt=s.length,Lt=s[Nt];Nt<Tt;Nt++,Lt=s[Nt])ut[Nt]=new n.IntPoint2(a[B].X-Lt.X,a[B].Y-Lt.Y);k.push(ut)}for(var re=new Array,B=0;B<C-1+m;B++)for(var Nt=0;Nt<b;Nt++){var pe=new Array;pe.push(k[B%C][Nt%b]),pe.push(k[(B+1)%C][Nt%b]),pe.push(k[(B+1)%C][(Nt+1)%b]),pe.push(k[B%C][(Nt+1)%b]),n.Clipper.Orientation(pe)||pe.reverse(),re.push(pe)}return re},n.Clipper.MinkowskiSum=function(s,a,c){if(a[0]instanceof Array){for(var m=a,C=new n.Paths,b=new n.Clipper,k=0;k<m.length;++k){var B=n.Clipper.Minkowski(s,m[k],!0,c);if(b.AddPaths(B,n.PolyType.ptSubject,!0),c){var d=n.Clipper.TranslatePath(m[k],s[0]);b.AddPath(d,n.PolyType.ptClip,!0)}}return b.Execute(n.ClipType.ctUnion,C,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),C}else{var d=a,m=n.Clipper.Minkowski(s,d,!0,c),b=new n.Clipper;return b.AddPaths(m,n.PolyType.ptSubject,!0),b.Execute(n.ClipType.ctUnion,m,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),m}},n.Clipper.TranslatePath=function(s,a){for(var c=new n.Path,d=0;d<s.length;d++)c.push(new n.IntPoint2(s[d].X+a.X,s[d].Y+a.Y));return c},n.Clipper.MinkowskiDiff=function(s,a){var c=n.Clipper.Minkowski(s,a,!1,!0),d=new n.Clipper;return d.AddPaths(c,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),c},n.Clipper.PolyTreeToPaths=function(s){var a=new Array;return n.Clipper.AddPolyNodeToPaths(s,n.Clipper.NodeType.ntAny,a),a},n.Clipper.AddPolyNodeToPaths=function(s,a,c){var d=!0;switch(a){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:d=!s.IsOpen;break;default:break}s.m_polygon.length>0&&d&&c.push(s.m_polygon);for(var m=0,b=s.Childs(),C=b.length,k=b[m];m<C;m++,k=b[m])n.Clipper.AddPolyNodeToPaths(k,a,c)},n.Clipper.OpenPathsFromPolyTree=function(s){for(var a=new n.Paths,c=0,d=s.ChildCount();c<d;c++)s.Childs()[c].IsOpen&&a.push(s.Childs()[c].m_polygon);return a},n.Clipper.ClosedPathsFromPolyTree=function(s){var a=new n.Paths;return n.Clipper.AddPolyNodeToPaths(s,n.Clipper.NodeType.ntClosed,a),a},ce(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(s,a){typeof s>"u"&&(s=2),typeof a>"u"&&(a=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=s,this.ArcTolerance=a,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(s,a,c){var d=s.length-1;if(!(d<0)){var m=new n.PolyNode;if(m.m_jointype=a,m.m_endtype=c,c===n.EndType.etClosedLine||c===n.EndType.etClosedPolygon)for(;d>0&&n.IntPoint.op_Equality(s[0],s[d]);)d--;m.m_polygon.push(s[0]);for(var b=0,C=0,k=1;k<=d;k++)n.IntPoint.op_Inequality(m.m_polygon[b],s[k])&&(b++,m.m_polygon.push(s[k]),(s[k].Y>m.m_polygon[C].Y||s[k].Y===m.m_polygon[C].Y&&s[k].X<m.m_polygon[C].X)&&(C=b));if(!(c===n.EndType.etClosedPolygon&&b<2)&&(this.m_polyNodes.AddChild(m),c===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,C);else{var B=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(m.m_polygon[C].Y>B.Y||m.m_polygon[C].Y===B.Y&&m.m_polygon[C].X<B.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,C))}}},n.ClipperOffset.prototype.AddPaths=function(s,a,c){for(var d=0,m=s.length;d<m;d++)this.AddPath(s[d],a,c)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var s=0;s<this.m_polyNodes.ChildCount();s++){var a=this.m_polyNodes.Childs()[s];(a.m_endtype===n.EndType.etClosedPolygon||a.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(a.m_polygon))&&a.m_polygon.reverse()}else for(var s=0;s<this.m_polyNodes.ChildCount();s++){var a=this.m_polyNodes.Childs()[s];a.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(a.m_polygon)&&a.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(s,a){var c=a.X-s.X,d=a.Y-s.Y;if(c===0&&d===0)return new n.DoublePoint2(0,0);var m=1/Math.sqrt(c*c+d*d);return c*=m,d*=m,new n.DoublePoint2(d,-c)},n.ClipperOffset.prototype.DoOffset=function(s){if(this.m_destPolys=new Array,this.m_delta=s,n.ClipperBase.near_zero(s)){for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];c.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(c.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var d;this.ArcTolerance<=0?d=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(s)*n.ClipperOffset.def_arc_tolerance?d=Math.abs(s)*n.ClipperOffset.def_arc_tolerance:d=this.ArcTolerance;var m=3.14159265358979/Math.acos(1-d/Math.abs(s));this.m_sin=Math.sin(n.ClipperOffset.two_pi/m),this.m_cos=Math.cos(n.ClipperOffset.two_pi/m),this.m_StepsPerRad=m/n.ClipperOffset.two_pi,s<0&&(this.m_sin=-this.m_sin);for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];this.m_srcPoly=c.m_polygon;var b=this.m_srcPoly.length;if(!(b===0||s<=0&&(b<3||c.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,b===1){if(c.m_jointype===n.JoinType.jtRound)for(var C=1,k=0,B=1;B<=m;B++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+C*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+k*s)));var ut=C;C=C*this.m_cos-this.m_sin*k,k=ut*this.m_sin+k*this.m_cos}else for(var C=-1,k=-1,B=0;B<4;++B)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+C*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+k*s))),C<0?C=1:k<0?k=1:C=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var B=0;B<b-1;B++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[B],this.m_srcPoly[B+1]));if(c.m_endtype===n.EndType.etClosedLine||c.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[b-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[b-2])),c.m_endtype===n.EndType.etClosedPolygon){for(var Nt=b-1,B=0;B<b;B++)Nt=this.OffsetPoint(B,Nt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(c.m_endtype===n.EndType.etClosedLine){for(var Nt=b-1,B=0;B<b;B++)Nt=this.OffsetPoint(B,Nt,c.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var Tt=this.m_normals[b-1],B=b-1;B>0;B--)this.m_normals[B]=new n.DoublePoint2(-this.m_normals[B-1].X,-this.m_normals[B-1].Y);this.m_normals[0]=new n.DoublePoint2(-Tt.X,-Tt.Y),Nt=0;for(var B=b-1;B>=0;B--)Nt=this.OffsetPoint(B,Nt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var Nt=0,B=1;B<b-1;++B)Nt=this.OffsetPoint(B,Nt,c.m_jointype);var Lt;if(c.m_endtype===n.EndType.etOpenButt){var B=b-1;Lt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[B].X+this.m_normals[B].X*s),n.ClipperOffset.Round(this.m_srcPoly[B].Y+this.m_normals[B].Y*s)),this.m_destPoly.push(Lt),Lt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[B].X-this.m_normals[B].X*s),n.ClipperOffset.Round(this.m_srcPoly[B].Y-this.m_normals[B].Y*s)),this.m_destPoly.push(Lt)}else{var B=b-1;Nt=b-2,this.m_sinA=0,this.m_normals[B]=new n.DoublePoint2(-this.m_normals[B].X,-this.m_normals[B].Y),c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(B,Nt):this.DoRound(B,Nt)}for(var B=b-1;B>0;B--)this.m_normals[B]=new n.DoublePoint2(-this.m_normals[B-1].X,-this.m_normals[B-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),Nt=b-1;for(var B=Nt-1;B>0;--B)Nt=this.OffsetPoint(B,Nt,c.m_jointype);c.m_endtype===n.EndType.etOpenButt?(Lt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*s)),this.m_destPoly.push(Lt),Lt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*s)),this.m_destPoly.push(Lt)):(Nt=1,this.m_sinA=0,c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var s=arguments,a=s[0]instanceof n.PolyTree;if(a){var c=s[0],d=s[1];c.Clear(),this.FixOrientations(),this.DoOffset(d);var m=new n.Clipper(0);if(m.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var b=n.Clipper.GetBounds(this.m_destPolys),C=new n.Path;if(C.push(new n.IntPoint2(b.left-10,b.bottom+10)),C.push(new n.IntPoint2(b.right+10,b.bottom+10)),C.push(new n.IntPoint2(b.right+10,b.top-10)),C.push(new n.IntPoint2(b.left-10,b.top-10)),m.AddPath(C,n.PolyType.ptSubject,!0),m.ReverseSolution=!0,m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.ChildCount()===1&&c.Childs()[0].ChildCount()>0){var k=c.Childs()[0];c.Childs()[0]=k.Childs()[0],c.Childs()[0].m_Parent=c;for(var B=1;B<k.ChildCount();B++)c.AddChild(k.Childs()[B])}else c.Clear()}}else{var c=s[0],d=s[1];n.Clear(c),this.FixOrientations(),this.DoOffset(d);var m=new n.Clipper(0);if(m.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var b=n.Clipper.GetBounds(this.m_destPolys),C=new n.Path;C.push(new n.IntPoint2(b.left-10,b.bottom+10)),C.push(new n.IntPoint2(b.right+10,b.bottom+10)),C.push(new n.IntPoint2(b.right+10,b.top-10)),C.push(new n.IntPoint2(b.left-10,b.top-10)),m.AddPath(C,n.PolyType.ptSubject,!0),m.ReverseSolution=!0,m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.length>0&&c.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(s,a,c){if(this.m_sinA=this.m_normals[a].X*this.m_normals[s].Y-this.m_normals[s].X*this.m_normals[a].Y,Math.abs(this.m_sinA*this.m_delta)<1){var d=this.m_normals[a].X*this.m_normals[s].X+this.m_normals[s].Y*this.m_normals[a].Y;if(d>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[a].Y*this.m_delta))),a}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[a].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[s])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)));else switch(c){case n.JoinType.jtMiter:{var m=1+(this.m_normals[s].X*this.m_normals[a].X+this.m_normals[s].Y*this.m_normals[a].Y);m>=this.m_miterLim?this.DoMiter(s,a,m):this.DoSquare(s,a);break}case n.JoinType.jtSquare:this.DoSquare(s,a);break;case n.JoinType.jtRound:this.DoRound(s,a);break}return a=s,a},n.ClipperOffset.prototype.DoSquare=function(s,a){var c=Math.tan(Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[s].X+this.m_normals[a].Y*this.m_normals[s].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[a].X-this.m_normals[a].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[a].Y+this.m_normals[a].X*c)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[s].X+this.m_normals[s].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[s].Y-this.m_normals[s].X*c))))},n.ClipperOffset.prototype.DoMiter=function(s,a,c){var d=this.m_delta/c;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+(this.m_normals[a].X+this.m_normals[s].X)*d),n.ClipperOffset.Round(this.m_srcPoly[s].Y+(this.m_normals[a].Y+this.m_normals[s].Y)*d)))},n.ClipperOffset.prototype.DoRound=function(s,a){for(var c=Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[s].X+this.m_normals[a].Y*this.m_normals[s].Y),d=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(c))),1),m=this.m_normals[a].X,b=this.m_normals[a].Y,C,k=0;k<d;++k)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+m*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+b*this.m_delta))),C=m,m=m*this.m_cos-this.m_sin*b,b=C*this.m_sin+b*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)))},n.Error=function(s){try{throw new Error(s)}catch(a){alert(a.message)}},n.JS={},n.JS.AreaOfPolygon=function(s,a){return a||(a=1),n.Clipper.Area(s)/(a*a)},n.JS.AreaOfPolygons=function(s,a){a||(a=1);for(var c=0,d=0;d<s.length;d++)c+=n.Clipper.Area(s[d]);return c/(a*a)},n.JS.BoundsOfPath=function(s,a){return n.JS.BoundsOfPaths([s],a)},n.JS.BoundsOfPaths=function(s,a){a||(a=1);var c=n.Clipper.GetBounds(s);return c.left/=a,c.bottom/=a,c.right/=a,c.top/=a,c},n.JS.Clean=function(d,a){if(!(d instanceof Array))return[];var c=d[0]instanceof Array,d=n.JS.Clone(d);if(typeof a!="number"||a===null)return n.Error("Delta is not a number in Clean()."),d;if(d.length===0||d.length===1&&d[0].length===0||a<0)return d;c||(d=[d]);for(var m=d.length,b,C,k,B,ut,Nt,Tt,Lt=[],re=0;re<m;re++)if(C=d[re],b=C.length,b!==0){if(b<3){k=C,Lt.push(k);continue}for(k=C,B=a*a,ut=C[0],Nt=1,Tt=1;Tt<b;Tt++)(C[Tt].X-ut.X)*(C[Tt].X-ut.X)+(C[Tt].Y-ut.Y)*(C[Tt].Y-ut.Y)<=B||(k[Nt]=C[Tt],ut=C[Tt],Nt++);ut=C[Nt-1],(C[0].X-ut.X)*(C[0].X-ut.X)+(C[0].Y-ut.Y)*(C[0].Y-ut.Y)<=B&&Nt--,Nt<b&&k.splice(Nt,b-Nt),k.length&&Lt.push(k)}return!c&&Lt.length?Lt=Lt[0]:!c&&Lt.length===0?Lt=[]:c&&Lt.length===0&&(Lt=[[]]),Lt},n.JS.Clone=function(s){if(!(s instanceof Array))return[];if(s.length===0)return[];if(s.length===1&&s[0].length===0)return[[]];var a=s[0]instanceof Array;a||(s=[s]);var c=s.length,d,m,b,C,k=new Array(c);for(m=0;m<c;m++){for(d=s[m].length,C=new Array(d),b=0;b<d;b++)C[b]={X:s[m][b].X,Y:s[m][b].Y};k[m]=C}return a||(k=k[0]),k},n.JS.Lighten=function(s,a){if(!(s instanceof Array))return[];if(typeof a!="number"||a===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(s);if(s.length===0||s.length===1&&s[0].length===0||a<0)return n.JS.Clone(s);var c=s[0]instanceof Array;c||(s=[s]);var d,m,b,C,k,B,ut,Nt,Tt,Lt,re,pe,ae,ye,Fe,xn,rs,Vf=s.length,Hf=a*a,os=[];for(d=0;d<Vf;d++)if(b=s[d],B=b.length,B!==0){for(C=0;C<1e6;C++){for(k=[],B=b.length,b[B-1].X!==b[0].X||b[B-1].Y!==b[0].Y?(pe=1,b.push({X:b[0].X,Y:b[0].Y}),B=b.length):pe=0,re=[],m=0;m<B-2;m++)ut=b[m],Tt=b[m+1],Nt=b[m+2],xn=ut.X,rs=ut.Y,ae=Nt.X-xn,ye=Nt.Y-rs,(ae!==0||ye!==0)&&(Fe=((Tt.X-xn)*ae+(Tt.Y-rs)*ye)/(ae*ae+ye*ye),Fe>1?(xn=Nt.X,rs=Nt.Y):Fe>0&&(xn+=ae*Fe,rs+=ye*Fe)),ae=Tt.X-xn,ye=Tt.Y-rs,Lt=ae*ae+ye*ye,Lt<=Hf&&(re[m+1]=1,m++);for(k.push({X:b[0].X,Y:b[0].Y}),m=1;m<B-1;m++)re[m]||k.push({X:b[m].X,Y:b[m].Y});if(k.push({X:b[B-1].X,Y:b[B-1].Y}),pe&&b.pop(),re.length)b=k;else break}B=k.length,k[B-1].X===k[0].X&&k[B-1].Y===k[0].Y&&k.pop(),k.length>2&&os.push(k)}return c||(os=os[0]),typeof os>"u"&&(os=[]),os},n.JS.PerimeterOfPath=function(s,a,c){if(typeof s>"u")return 0;var d=Math.sqrt,m=0,b,C,k=0,B=0,ut=0,Nt=0,Tt=s.length;if(Tt<2)return 0;for(a&&(s[Tt]=s[0],Tt++);--Tt;)b=s[Tt],k=b.X,B=b.Y,C=s[Tt-1],ut=C.X,Nt=C.Y,m+=d((k-ut)*(k-ut)+(B-Nt)*(B-Nt));return a&&s.pop(),m/c},n.JS.PerimeterOfPaths=function(s,a,c){c||(c=1);for(var d=0,m=0;m<s.length;m++)d+=n.JS.PerimeterOfPath(s[m],a,c);return d},n.JS.ScaleDownPath=function(s,a){var c,d;for(a||(a=1),c=s.length;c--;)d=s[c],d.X=d.X/a,d.Y=d.Y/a},n.JS.ScaleDownPaths=function(s,a){var c,d,m;for(a||(a=1),c=s.length;c--;)for(d=s[c].length;d--;)m=s[c][d],m.X=m.X/a,m.Y=m.Y/a},n.JS.ScaleUpPath=function(s,a){var c,d,m=Math.round;for(a||(a=1),c=s.length;c--;)d=s[c],d.X=m(d.X*a),d.Y=m(d.Y*a)},n.JS.ScaleUpPaths=function(s,a){var c,d,m,b=Math.round;for(a||(a=1),c=s.length;c--;)for(d=s[c].length;d--;)m=s[c][d],m.X=b(m.X*a),m.Y=b(m.Y*a)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(s,a){var c=new n.ExPolygon;c.outer=s.Contour();var d=s.Childs(),m=d.length;c.holes=new Array(m);var b,C,k,B,ut,Nt;for(k=0;k<m;k++)for(b=d[k],c.holes[k]=b.Contour(),B=0,ut=b.Childs(),Nt=ut.length;B<Nt;B++)C=ut[B],n.JS.AddOuterPolyNodeToExPolygons(C,a);a.push(c)},n.JS.ExPolygonsToPaths=function(s){var a,c,d,m,b=new n.Paths;for(a=0,d=s.length;a<d;a++)for(b.push(s[a].outer),c=0,m=s[a].holes.length;c<m;c++)b.push(s[a].holes[c]);return b},n.JS.PolyTreeToExPolygons=function(s){var a=new n.ExPolygons,c,d,m,b;for(d=0,m=s.Childs(),b=m.length;d<b;d++)c=m[d],n.JS.AddOuterPolyNodeToExPolygons(c,a);return a}})()});var Ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qh=0,yc=1,tu=2;var qi=1,eu=2,Us=3,Jn=0,Ke=1,je=2,ui=0,Bs=1,vc=2,Mc=3,Sc=4,Ta=5;var Zi=100,nu=101,iu=102,su=103,ru=104,ou=200,Ji=201,au=202,lu=203,bc=204,Tc=205,cu=206,hu=207,uu=208,fu=209,du=210,pu=211,mu=212,gu=213,_u=214,Wo=0,Yo=1,qo=2,Ss=3,Zo=4,Jo=5,$o=6,Ko=7,wa=0,xu=1,yu=2,$n=0,wc=1,Ac=2,Ec=3,Pc=4,Cc=5,Ic=6,Br=7;var Rc=300,fi=301,Ri=302,zr=303,kr=304,vi=1e3,Vn=1001,jo=1002,ze=1003,Aa=1004;var Lc=1005;var ln=1006,vu=1007;var $i=1008;var dn=1009,Dc=1010,Nc=1011,zs=1012,Ea=1013,Un=1014,pn=1015,An=1016,Pa=1017,Ca=1018,Ki=1020,Oc=35902,Fc=35899,Uc=1021,Bc=1022,Bn=1023,Xn=1026,Kn=1027,Ia=1028,Ra=1029,Li=1030,La=1031;var Da=1033,Gr=33776,Vr=33777,Hr=33778,Xr=33779,Na=35840,Oa=35841,Fa=35842,Ua=35843,Ba=36196,za=37492,ka=37496,Ga=37488,Va=37489,Wr=37490,Ha=37491,Xa=37808,Wa=37809,Ya=37810,qa=37811,Za=37812,Ja=37813,$a=37814,Ka=37815,ja=37816,Qa=37817,tl=37818,el=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,ll=36284,Yr=36285,cl=36286;var ar=2300,Qo=2301,Ho=2302,ac=2303,lc=2400,cc=2401,hc=2402;var Mu=3200;var qr=0,Su=1,di="",Xe="srgb",lr="srgb-linear",cr="linear",Re="srgb";var Xo=7680;var bu=519,Tu=512,wu=513,Au=514,zc=515,Eu=516,Pu=517,kc=518,Gc=519,Cu=35044;var Vc="300 es",Cn=2e3,bs=2001;function Kf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var jf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jf.Float16Array=Float16Array);function Qf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Iu(){let n=hr("canvas");return n.style.display="block",n}var gh={},Ts=null;function Hc(...n){let t="THREE."+n.shift();Ts?Ts("log",t,...n):console.log(t,...n)}function Ru(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function me(...n){n=Ru(n);let t="THREE."+n.shift();if(Ts)Ts("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=Ru(n);let t="THREE."+n.shift();if(Ts)Ts("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hn(...n){let t=n.join(" ");t in gh||(gh[t]=!0,me(...n))}function Lu(n,t,e){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}var Du={[Wo]:Wo,[qo]:$o,[Zo]:Zo,[Ss]:Jo,[Yo]:Yo,[$o]:qo,[Ko]:Ko,[Jo]:Ss},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,l=r.length;o<l;o++)r[o].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=1234567,ir=Math.PI/180,ws=180/Math.PI;function ji(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Xc(n,t){return(n%t+t)%t}function td(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function ed(n,t,e){return n!==t?(e-n)/(t-n):0}function sr(n,t,e){return(1-e)*n+e*t}function nd(n,t,e,i){return sr(n,t,1-Math.exp(-e*i))}function id(n,t=1){return t-Math.abs(Xc(n,t*2)-t)}function sd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function rd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function od(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ad(n,t){return n+Math.random()*(t-n)}function ld(n){return n*(.5-Math.random())}function cd(n){n!==void 0&&(_h=n);let t=_h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hd(n){return n*ir}function ud(n){return n*ws}function fd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function dd(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Zr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function pd(n,t,e,i,r){let o=Math.cos,l=Math.sin,u=o(e/2),h=l(e/2),f=o((t+i)/2),p=l((t+i)/2),g=o((t-i)/2),_=l((t-i)/2),x=o((i-t)/2),M=l((i-t)/2);switch(r){case"XYX":n.set(u*p,h*g,h*_,u*f);break;case"YZY":n.set(h*_,u*p,h*g,u*f);break;case"ZXZ":n.set(h*g,h*_,u*p,u*f);break;case"XZX":n.set(u*p,h*M,h*x,u*f);break;case"YXY":n.set(h*x,u*p,h*M,u*f);break;case"ZYZ":n.set(h*M,h*x,u*p,u*f);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Wc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ou(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var hl={DEG2RAD:ir,RAD2DEG:ws,generateUUID:ji,clamp:Se,euclideanModulo:Xc,mapLinear:td,inverseLerp:ed,lerp:sr,damp:nd,pingpong:id,smoothstep:sd,smootherstep:rd,randInt:od,randFloat:ad,randFloatSpread:ld,seededRandom:cd,degToRad:hd,radToDeg:ud,isPowerOfTwo:fd,ceilPowerOfTwo:dd,floorPowerOfTwo:Zr,setQuaternionFromProperEuler:pd,normalize:Ou,denormalize:Nu},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),o=this.x-t.x,l=this.y-t.y;return this.x=o*i-l*r+t.x,this.y=o*r+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,o,l,u){let h=i[r+0],f=i[r+1],p=i[r+2],g=i[r+3],_=o[l+0],x=o[l+1],M=o[l+2],A=o[l+3];if(g!==A||h!==_||f!==x||p!==M){let y=h*_+f*x+p*M+g*A;y<0&&(_=-_,x=-x,M=-M,A=-A,y=-y);let v=1-u;if(y<.9995){let P=Math.acos(y),O=Math.sin(P);v=Math.sin(v*P)/O,u=Math.sin(u*P)/O,h=h*v+_*u,f=f*v+x*u,p=p*v+M*u,g=g*v+A*u}else{h=h*v+_*u,f=f*v+x*u,p=p*v+M*u,g=g*v+A*u;let P=1/Math.sqrt(h*h+f*f+p*p+g*g);h*=P,f*=P,p*=P,g*=P}}t[e]=h,t[e+1]=f,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,r,o,l){let u=i[r],h=i[r+1],f=i[r+2],p=i[r+3],g=o[l],_=o[l+1],x=o[l+2],M=o[l+3];return t[e]=u*M+p*g+h*x-f*_,t[e+1]=h*M+p*_+f*g-u*x,t[e+2]=f*M+p*x+u*_-h*g,t[e+3]=p*M-u*g-h*_-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,o=t._z,l=t._order,u=Math.cos,h=Math.sin,f=u(i/2),p=u(r/2),g=u(o/2),_=h(i/2),x=h(r/2),M=h(o/2);switch(l){case"XYZ":this._x=_*p*g+f*x*M,this._y=f*x*g-_*p*M,this._z=f*p*M+_*x*g,this._w=f*p*g-_*x*M;break;case"YXZ":this._x=_*p*g+f*x*M,this._y=f*x*g-_*p*M,this._z=f*p*M-_*x*g,this._w=f*p*g+_*x*M;break;case"ZXY":this._x=_*p*g-f*x*M,this._y=f*x*g+_*p*M,this._z=f*p*M+_*x*g,this._w=f*p*g-_*x*M;break;case"ZYX":this._x=_*p*g-f*x*M,this._y=f*x*g+_*p*M,this._z=f*p*M-_*x*g,this._w=f*p*g+_*x*M;break;case"YZX":this._x=_*p*g+f*x*M,this._y=f*x*g+_*p*M,this._z=f*p*M-_*x*g,this._w=f*p*g-_*x*M;break;case"XZY":this._x=_*p*g-f*x*M,this._y=f*x*g-_*p*M,this._z=f*p*M+_*x*g,this._w=f*p*g+_*x*M;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],o=e[8],l=e[1],u=e[5],h=e[9],f=e[2],p=e[6],g=e[10],_=i+u+g;if(_>0){let x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(p-h)*x,this._y=(o-f)*x,this._z=(l-r)*x}else if(i>u&&i>g){let x=2*Math.sqrt(1+i-u-g);this._w=(p-h)/x,this._x=.25*x,this._y=(r+l)/x,this._z=(o+f)/x}else if(u>g){let x=2*Math.sqrt(1+u-i-g);this._w=(o-f)/x,this._x=(r+l)/x,this._y=.25*x,this._z=(h+p)/x}else{let x=2*Math.sqrt(1+g-i-u);this._w=(l-r)/x,this._x=(o+f)/x,this._y=(h+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,u=e._x,h=e._y,f=e._z,p=e._w;return this._x=i*p+l*u+r*f-o*h,this._y=r*p+l*h+o*u-i*f,this._z=o*p+l*f+i*h-r*u,this._w=l*p-i*u-r*h-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,u=this.dot(t);u<0&&(i=-i,r=-r,o=-o,l=-l,u=-u);let h=1-e;if(u<.9995){let f=Math.acos(u),p=Math.sin(f);h=Math.sin(h*f)/p,e=Math.sin(e*f)/p,this._x=this._x*h+i*e,this._y=this._y*h+r*e,this._z=this._z*h+o*e,this._w=this._w*h+l*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+r*e,this._z=this._z*h+o*e,this._w=this._w*h+l*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*r,this.y=o[1]*e+o[4]*i+o[7]*r,this.z=o[2]*e+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=t.elements,l=1/(o[3]*e+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*r+o[12])*l,this.y=(o[1]*e+o[5]*i+o[9]*r+o[13])*l,this.z=(o[2]*e+o[6]*i+o[10]*r+o[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,o=t.x,l=t.y,u=t.z,h=t.w,f=2*(l*r-u*i),p=2*(u*e-o*r),g=2*(o*i-l*e);return this.x=e+h*f+l*g-u*p,this.y=i+h*p+u*f-o*g,this.z=r+h*g+o*p-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r,this.y=o[1]*e+o[5]*i+o[9]*r,this.z=o[2]*e+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,o=t.z,l=e.x,u=e.y,h=e.z;return this.x=r*h-o*u,this.y=o*l-i*h,this.z=i*u-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new X,xh=new cn,ve=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,o,l,u,h,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,u,h,f)}set(t,e,i,r,o,l,u,h,f){let p=this.elements;return p[0]=t,p[1]=r,p[2]=u,p[3]=e,p[4]=o,p[5]=h,p[6]=i,p[7]=l,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],u=i[3],h=i[6],f=i[1],p=i[4],g=i[7],_=i[2],x=i[5],M=i[8],A=r[0],y=r[3],v=r[6],P=r[1],O=r[4],I=r[7],D=r[2],E=r[5],S=r[8];return o[0]=l*A+u*P+h*D,o[3]=l*y+u*O+h*E,o[6]=l*v+u*I+h*S,o[1]=f*A+p*P+g*D,o[4]=f*y+p*O+g*E,o[7]=f*v+p*I+g*S,o[2]=_*A+x*P+M*D,o[5]=_*y+x*O+M*E,o[8]=_*v+x*I+M*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],u=t[5],h=t[6],f=t[7],p=t[8];return e*l*p-e*u*f-i*o*p+i*u*h+r*o*f-r*l*h}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],u=t[5],h=t[6],f=t[7],p=t[8],g=p*l-u*f,_=u*h-p*o,x=f*o-l*h,M=e*g+i*_+r*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=g*A,t[1]=(r*f-p*i)*A,t[2]=(u*i-r*l)*A,t[3]=_*A,t[4]=(p*e-r*h)*A,t[5]=(r*o-u*e)*A,t[6]=x*A,t[7]=(i*h-f*e)*A,t[8]=(l*e-i*o)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,o,l,u){let h=Math.cos(o),f=Math.sin(o);return this.set(i*h,i*f,-i*(h*l+f*u)+l+t,-r*f,r*h,-r*(-f*l+h*u)+u+e,0,0,1),this}scale(t,e){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new ve,yh=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function md(){let n={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(r,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Re&&(r.r=oi(r.r),r.g=oi(r.g),r.b=oi(r.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Re&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?cr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[lr]:{primaries:t,whitePoint:i,transfer:cr,toXYZ:yh,fromXYZ:vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:yh,fromXYZ:vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var Ae=md();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var as,ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=hr("canvas")),as.width=t.width,as.height=t.height;let r=as.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let l=0;l<o.length;l++)o[l]=oi(o[l]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gd=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let l=0,u=r.length;l<u;l++)r[l].isDataTexture?o.push(Bl(r[l].image)):o.push(Bl(r[l]))}else o=Bl(r);i.url=o}return e||(t.images[this.uuid]=i),i}};function Bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var _d=0,zl=new X,hn=class n extends Fn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vn,r=Vn,o=ln,l=$i,u=Bn,h=dn,f=n.DEFAULT_ANISOTROPY,p=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ji(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=h,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Rc;hn.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*r+l[12]*o,this.y=l[1]*e+l[5]*i+l[9]*r+l[13]*o,this.z=l[2]*e+l[6]*i+l[10]*r+l[14]*o,this.w=l[3]*e+l[7]*i+l[11]*r+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,o,h=t.elements,f=h[0],p=h[4],g=h[8],_=h[1],x=h[5],M=h[9],A=h[2],y=h[6],v=h[10];if(Math.abs(p-_)<.01&&Math.abs(g-A)<.01&&Math.abs(M-y)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+A)<.1&&Math.abs(M+y)<.1&&Math.abs(f+x+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(f+1)/2,I=(x+1)/2,D=(v+1)/2,E=(p+_)/4,S=(g+A)/4,R=(M+y)/4;return O>I&&O>D?O<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(O),r=E/i,o=S/i):I>D?I<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(I),i=E/r,o=R/r):D<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(D),i=S/o,r=R/o),this.set(i,r,o,e),this}let P=Math.sqrt((y-M)*(y-M)+(g-A)*(g-A)+(_-p)*(_-p));return Math.abs(P)<.001&&(P=1),this.x=(y-M)/P,this.y=(g-A)/P,this.z=(_-p)/P,this.w=Math.acos((f+x+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends Fn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new hn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++){let u=this.textures[o],h=u.images?u.images[0]:u.image;h.width=t,h.height=e,h.depth=i,u.isData3DTexture!==!0&&(u.isArrayTexture=h.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new As(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends ea{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ur=class extends hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,o,l,u,h,f,p,g,_,x,M,A,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,u,h,f,p,g,_,x,M,A,y)}set(t,e,i,r,o,l,u,h,f,p,g,_,x,M,A,y){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=r,v[1]=o,v[5]=l,v[9]=u,v[13]=h,v[2]=f,v[6]=p,v[10]=g,v[14]=_,v[3]=x,v[7]=M,v[11]=A,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/ls.setFromMatrixColumn(t,0).length(),o=1/ls.setFromMatrixColumn(t,1).length(),l=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,o=t.z,l=Math.cos(i),u=Math.sin(i),h=Math.cos(r),f=Math.sin(r),p=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let _=l*p,x=l*g,M=u*p,A=u*g;e[0]=h*p,e[4]=-h*g,e[8]=f,e[1]=x+M*f,e[5]=_-A*f,e[9]=-u*h,e[2]=A-_*f,e[6]=M+x*f,e[10]=l*h}else if(t.order==="YXZ"){let _=h*p,x=h*g,M=f*p,A=f*g;e[0]=_+A*u,e[4]=M*u-x,e[8]=l*f,e[1]=l*g,e[5]=l*p,e[9]=-u,e[2]=x*u-M,e[6]=A+_*u,e[10]=l*h}else if(t.order==="ZXY"){let _=h*p,x=h*g,M=f*p,A=f*g;e[0]=_-A*u,e[4]=-l*g,e[8]=M+x*u,e[1]=x+M*u,e[5]=l*p,e[9]=A-_*u,e[2]=-l*f,e[6]=u,e[10]=l*h}else if(t.order==="ZYX"){let _=l*p,x=l*g,M=u*p,A=u*g;e[0]=h*p,e[4]=M*f-x,e[8]=_*f+A,e[1]=h*g,e[5]=A*f+_,e[9]=x*f-M,e[2]=-f,e[6]=u*h,e[10]=l*h}else if(t.order==="YZX"){let _=l*h,x=l*f,M=u*h,A=u*f;e[0]=h*p,e[4]=A-_*g,e[8]=M*g+x,e[1]=g,e[5]=l*p,e[9]=-u*p,e[2]=-f*p,e[6]=x*g+M,e[10]=_-A*g}else if(t.order==="XZY"){let _=l*h,x=l*f,M=u*h,A=u*f;e[0]=h*p,e[4]=-g,e[8]=f*p,e[1]=_*g+A,e[5]=l*p,e[9]=x*g-M,e[2]=M*g-x,e[6]=u*p,e[10]=A*g+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,yd)}lookAt(t,e,i){let r=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),gi.crossVectors(i,yn),gi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),gi.crossVectors(i,yn)),gi.normalize(),mo.crossVectors(yn,gi),r[0]=gi.x,r[4]=mo.x,r[8]=yn.x,r[1]=gi.y,r[5]=mo.y,r[9]=yn.y,r[2]=gi.z,r[6]=mo.z,r[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],u=i[4],h=i[8],f=i[12],p=i[1],g=i[5],_=i[9],x=i[13],M=i[2],A=i[6],y=i[10],v=i[14],P=i[3],O=i[7],I=i[11],D=i[15],E=r[0],S=r[4],R=r[8],z=r[12],F=r[1],W=r[5],Y=r[9],U=r[13],Z=r[2],Q=r[6],st=r[10],$=r[14],ot=r[3],it=r[7],ft=r[11],Ct=r[15];return o[0]=l*E+u*F+h*Z+f*ot,o[4]=l*S+u*W+h*Q+f*it,o[8]=l*R+u*Y+h*st+f*ft,o[12]=l*z+u*U+h*$+f*Ct,o[1]=p*E+g*F+_*Z+x*ot,o[5]=p*S+g*W+_*Q+x*it,o[9]=p*R+g*Y+_*st+x*ft,o[13]=p*z+g*U+_*$+x*Ct,o[2]=M*E+A*F+y*Z+v*ot,o[6]=M*S+A*W+y*Q+v*it,o[10]=M*R+A*Y+y*st+v*ft,o[14]=M*z+A*U+y*$+v*Ct,o[3]=P*E+O*F+I*Z+D*ot,o[7]=P*S+O*W+I*Q+D*it,o[11]=P*R+O*Y+I*st+D*ft,o[15]=P*z+O*U+I*$+D*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[12],l=t[1],u=t[5],h=t[9],f=t[13],p=t[2],g=t[6],_=t[10],x=t[14],M=t[3],A=t[7],y=t[11],v=t[15],P=h*x-f*_,O=u*x-f*g,I=u*_-h*g,D=l*x-f*p,E=l*_-h*p,S=l*g-u*p;return e*(A*P-y*O+v*I)-i*(M*P-y*D+v*E)+r*(M*O-A*D+v*S)-o*(M*I-A*E+y*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[1],l=t[5],u=t[9],h=t[2],f=t[6],p=t[10];return e*(l*p-u*f)-i*(o*p-u*h)+r*(o*f-l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],u=t[5],h=t[6],f=t[7],p=t[8],g=t[9],_=t[10],x=t[11],M=t[12],A=t[13],y=t[14],v=t[15],P=e*u-i*l,O=e*h-r*l,I=e*f-o*l,D=i*h-r*u,E=i*f-o*u,S=r*f-o*h,R=p*A-g*M,z=p*y-_*M,F=p*v-x*M,W=g*y-_*A,Y=g*v-x*A,U=_*v-x*y,Z=P*U-O*Y+I*W+D*F-E*z+S*R;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Q=1/Z;return t[0]=(u*U-h*Y+f*W)*Q,t[1]=(r*Y-i*U-o*W)*Q,t[2]=(A*S-y*E+v*D)*Q,t[3]=(_*E-g*S-x*D)*Q,t[4]=(h*F-l*U-f*z)*Q,t[5]=(e*U-r*F+o*z)*Q,t[6]=(y*I-M*S-v*O)*Q,t[7]=(p*S-_*I+x*O)*Q,t[8]=(l*Y-u*F+f*R)*Q,t[9]=(i*F-e*Y-o*R)*Q,t[10]=(M*E-A*I+v*P)*Q,t[11]=(g*I-p*E-x*P)*Q,t[12]=(u*z-l*W-h*R)*Q,t[13]=(e*W-i*z+r*R)*Q,t[14]=(A*O-M*D-y*P)*Q,t[15]=(p*D-g*O+_*P)*Q,this}scale(t){let e=this.elements,i=t.x,r=t.y,o=t.z;return e[0]*=i,e[4]*=r,e[8]*=o,e[1]*=i,e[5]*=r,e[9]*=o,e[2]*=i,e[6]*=r,e[10]*=o,e[3]*=i,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),o=1-i,l=t.x,u=t.y,h=t.z,f=o*l,p=o*u;return this.set(f*l+i,f*u-r*h,f*h+r*u,0,f*u+r*h,p*u+i,p*h-r*l,0,f*h-r*u,p*h+r*l,o*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,o,l){return this.set(1,i,o,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,o=e._x,l=e._y,u=e._z,h=e._w,f=o+o,p=l+l,g=u+u,_=o*f,x=o*p,M=o*g,A=l*p,y=l*g,v=u*g,P=h*f,O=h*p,I=h*g,D=i.x,E=i.y,S=i.z;return r[0]=(1-(A+v))*D,r[1]=(x+I)*D,r[2]=(M-O)*D,r[3]=0,r[4]=(x-I)*E,r[5]=(1-(_+v))*E,r[6]=(y+P)*E,r[7]=0,r[8]=(M+O)*S,r[9]=(y-P)*S,r[10]=(1-(_+A))*S,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let l=ls.set(r[0],r[1],r[2]).length(),u=ls.set(r[4],r[5],r[6]).length(),h=ls.set(r[8],r[9],r[10]).length();o<0&&(l=-l),Ln.copy(this);let f=1/l,p=1/u,g=1/h;return Ln.elements[0]*=f,Ln.elements[1]*=f,Ln.elements[2]*=f,Ln.elements[4]*=p,Ln.elements[5]*=p,Ln.elements[6]*=p,Ln.elements[8]*=g,Ln.elements[9]*=g,Ln.elements[10]*=g,e.setFromRotationMatrix(Ln),i.x=l,i.y=u,i.z=h,this}makePerspective(t,e,i,r,o,l,u=Cn,h=!1){let f=this.elements,p=2*o/(e-t),g=2*o/(i-r),_=(e+t)/(e-t),x=(i+r)/(i-r),M,A;if(h)M=o/(l-o),A=l*o/(l-o);else if(u===Cn)M=-(l+o)/(l-o),A=-2*l*o/(l-o);else if(u===bs)M=-l/(l-o),A=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=_,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=A,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,r,o,l,u=Cn,h=!1){let f=this.elements,p=2/(e-t),g=2/(i-r),_=-(e+t)/(e-t),x=-(i+r)/(i-r),M,A;if(h)M=1/(l-o),A=l/(l-o);else if(u===Cn)M=-2/(l-o),A=-(l+o)/(l-o);else if(u===bs)M=-1/(l-o),A=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=0,f[12]=_,f[1]=0,f[5]=g,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=M,f[14]=A,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ls=new X,Ln=new Pe,xd=new X(0,0,0),yd=new X(1,1,1),gi=new X,mo=new X,yn=new X,Mh=new Pe,Sh=new cn,In=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,o=r[0],l=r[4],u=r[8],h=r[1],f=r[5],p=r[9],g=r[2],_=r[6],x=r[10];switch(e){case"XYZ":this._y=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(Se(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(h,o));break;case"ZYX":this._y=Math.asin(-Se(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(h,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(u,x));break;case"XZY":this._z=Math.asin(-Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-p,x),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,bh=new X,cs=new cn,ei=new Pe,go=new X,$s=new X,Md=new X,Sd=new cn,Th=new X(1,0,0),wh=new X(0,1,0),Ah=new X(0,0,1),Eh={type:"added"},bd={type:"removed"},hs={type:"childadded",child:null},kl={type:"childremoved",child:null},Gl=!0,Vl=!0,un=class n extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new In,i=new cn,r=new X(1,1,1);function o(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ve}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Gl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return bh.copy(t).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt($s,go,this.up):ei.lookAt(go,$s,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(ei),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eh),hs.child=t,this.dispatchEvent(hs),hs.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eh),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*r,o[13]+=i-o[1]*e-o[5]*i-o[9]*r,o[14]+=r-o[2]*e-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(u=>({...u})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let h=u.shapes;if(Array.isArray(h))for(let f=0,p=h.length;f<p;f++){let g=h[f];o(t.shapes,g)}else o(t.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let h=0,f=this.material.length;h<f;h++)u.push(o(t.materials,this.material[h]));r.material=u}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let u=0;u<this.children.length;u++)r.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let u=0;u<this.animations.length;u++){let h=this.animations[u];r.animations.push(o(t.animations,h))}}if(e){let u=l(t.geometries),h=l(t.materials),f=l(t.textures),p=l(t.images),g=l(t.shapes),_=l(t.skeletons),x=l(t.animations),M=l(t.nodes);u.length>0&&(i.geometries=u),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),g.length>0&&(i.shapes=g),_.length>0&&(i.skeletons=_),x.length>0&&(i.animations=x),M.length>0&&(i.nodes=M)}return i.object=r,i;function l(u){let h=[];for(let f in u){let p=u[f];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=t}};un.DEFAULT_UP=new X(0,1,0);var Le=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,o=null,l=null,u=this._targetRay,h=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(let A of t.hand.values()){let y=e.getJointPose(A,i),v=this._getHandJoint(f,A);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let p=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],_=p.position.distanceTo(g.position),x=.02,M=.005;f.inputState.pinching&&_>x+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&_<=x-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));u!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return u!==null&&(u.visible=r!==null),h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var _e=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ae.workingColorSpace){if(t=Xc(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,l=2*i-o;this.r=Hl(l,o,t+1/3),this.g=Hl(l,o,t),this.b=Hl(l,o,t-1/3)}return Ae.colorSpaceToWorking(this,r),this}setStyle(t,e=Xe){function i(o){o!==void 0&&parseFloat(o)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=r[1],u=r[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(o,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Ae.workingToColorSpace(en.copy(this),t),Math.round(Se(en.r*255,0,255))*65536+Math.round(Se(en.g*255,0,255))*256+Math.round(Se(en.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(en.copy(this),e);let i=en.r,r=en.g,o=en.b,l=Math.max(i,r,o),u=Math.min(i,r,o),h,f,p=(u+l)/2;if(u===l)h=0,f=0;else{let g=l-u;switch(f=p<=.5?g/(l+u):g/(2-l-u),l){case i:h=(r-o)/g+(r<o?6:0);break;case r:h=(o-i)/g+2;break;case o:h=(i-r)/g+4;break}h/=6}return t.h=h,t.s=f,t.l=p,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Xe){Ae.workingToColorSpace(en.copy(this),t);let e=en.r,i=en.g,r=en.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Ui),Dn.s===0&&(Dn.h=Ui.h),Ui.s===0&&(Ui.h=Dn.h);let i=sr(Dn.h,Ui.h,e),r=sr(Dn.s,Ui.s,e),o=sr(Dn.l,Ui.l,e);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*r,this.g=o[1]*e+o[4]*i+o[7]*r,this.b=o[2]*e+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new _e;_e.NAMES=Fu;var Mi=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new X,ni=new X,Xl=new X,ii=new X,us=new X,fs=new X,Ph=new X,Wl=new X,Yl=new X,ql=new X,Zl=new Ne,Jl=new Ne,$l=new Ne,fr=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Nn.subVectors(t,e),r.cross(Nn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,i,r,o){Nn.subVectors(r,e),ni.subVectors(i,e),Xl.subVectors(t,e);let l=Nn.dot(Nn),u=Nn.dot(ni),h=Nn.dot(Xl),f=ni.dot(ni),p=ni.dot(Xl),g=l*f-u*u;if(g===0)return o.set(0,0,0),null;let _=1/g,x=(f*h-u*p)*_,M=(l*p-u*h)*_;return o.set(1-x-M,M,x)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,i,r,o,l,u,h){return this.getBarycoord(t,e,i,r,ii)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(o,ii.x),h.addScaledVector(l,ii.y),h.addScaledVector(u,ii.z),h)}static getInterpolatedAttribute(t,e,i,r,o,l){return Zl.setScalar(0),Jl.setScalar(0),$l.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,i),$l.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(Zl,o.x),l.addScaledVector(Jl,o.y),l.addScaledVector($l,o.z),l}static isFrontFacing(t,e,i,r){return Nn.subVectors(i,e),ni.subVectors(t,e),Nn.cross(ni).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Nn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,o=this.c,l,u;us.subVectors(r,i),fs.subVectors(o,i),Wl.subVectors(t,i);let h=us.dot(Wl),f=fs.dot(Wl);if(h<=0&&f<=0)return e.copy(i);Yl.subVectors(t,r);let p=us.dot(Yl),g=fs.dot(Yl);if(p>=0&&g<=p)return e.copy(r);let _=h*g-p*f;if(_<=0&&h>=0&&p<=0&&h-p>0)return l=h/(h-p),e.copy(i).addScaledVector(us,l);ql.subVectors(t,o);let x=us.dot(ql),M=fs.dot(ql);if(M>=0&&x<=M)return e.copy(o);let A=x*f-h*M;if(A<=0&&f>=0&&M<=0)return u=f/(f-M),e.copy(i).addScaledVector(fs,u);let y=p*M-x*g;if(y<=0&&g-p>=0&&x-M>=0)return Ph.subVectors(o,r),u=(g-p)/(g-p+(x-M)),e.copy(r).addScaledVector(Ph,u);let v=1/(y+A+_);return l=A*v,u=_*v,e.copy(i).addScaledVector(us,l).addScaledVector(fs,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,u=o.count;l<u;l++)t.isMesh===!0?t.getVertexPosition(l,On):On.fromBufferAttribute(o,l),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let r=t.children;for(let o=0,l=r.length;o<l;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ks),xo.subVectors(this.max,Ks),ds.subVectors(t.a,Ks),ps.subVectors(t.b,Ks),ms.subVectors(t.c,Ks),!Kl(wd,ds,ps,ms,xo)))return!1;_i.subVectors(ps,ds),xi.subVectors(ms,ps),Bi.subVectors(ds,ms);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Bi.z,Bi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Bi.z,0,-Bi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Bi.y,Bi.x,0];return Kl(e,ds,ps,ms,xo)?(yo.crossVectors(_i,xi),e=[yo.x,yo.y,yo.z],Kl(e,ds,ps,ms,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new X,new X,new X,new X,new X,new X,new X,new X],On=new X,_o=new Wn,ds=new X,ps=new X,ms=new X,_i=new X,xi=new X,Bi=new X,Ks=new X,xo=new X,yo=new X,zi=new X,wd=[1,0,0,0,1,0,0,0,1];function Kl(n,t,e,i,r){for(let o=0,l=n.length-3;o<=l;o+=3){zi.fromArray(n,o);let u=r.x*Math.abs(zi.x)+r.y*Math.abs(zi.y)+r.z*Math.abs(zi.z),h=t.dot(zi),f=e.dot(zi),p=i.dot(zi);if(Math.max(-Math.max(h,f,p),Math.min(h,f,p))>u)return!1}return!0}var He=new X,vo=new Pt,Ad=0,an=class extends Fn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cu,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?Wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.array)}};var Cs=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Is=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ed=new Wn,js=new X,jl=new X,Si=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ed.setFromPoints(t).getCenter(i);let r=0;for(let o=0,l=t.length;o<l;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(js,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(jl)),this.expandByPoint(js.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pd=0,Pn=new Pe,Ql=new un,gs=new X,vn=new Wn,Qs=new Wn,kn=new X,Mo=new X,So=new X,ke=class n extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kf(t)?Is:Cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ve().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let l=t[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let o=e[i];vn.setFromBufferAttribute(o),this.morphTargetsRelative?(Mo.addVectors(this.boundingBox.min,vn.min),So.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let o=0,l=e.length;o<l;o++){let u=e[o];Qs.setFromBufferAttribute(u),this.morphTargetsRelative?(Mo.addVectors(vn.min,Qs.min),So.addVectors(vn.max,Qs.max),vn.expandByPoint(Mo),vn.expandByPoint(So)):(vn.expandByPoint(Qs.min),vn.expandByPoint(Qs.max))}vn.getCenter(i);let r=0;for(let o=0,l=t.count;o<l;o++)kn.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(kn));if(e)for(let o=0,l=e.length;o<l;o++){let u=e[o],h=this.morphTargetsRelative;for(let f=0,p=u.count;f<p;f++)kn.fromBufferAttribute(u,f),h&&(gs.fromBufferAttribute(t,f),kn.add(gs)),r=Math.max(r,i.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,o=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));let u=[],h=[],f=new Uint8Array(i.count);for(let z=0;z<i.count;z++)u[z]=new X,h[z]=new X;let p=new X,g=new X,_=new X,x=new Pt,M=new Pt,A=new Pt,y=new X,v=new X;function P(z,F,W){f[z]=f[F]=f[W]=1,p.fromBufferAttribute(i,z),g.fromBufferAttribute(i,F),_.fromBufferAttribute(i,W),x.fromBufferAttribute(o,z),M.fromBufferAttribute(o,F),A.fromBufferAttribute(o,W),g.sub(p),_.sub(p),M.sub(x),A.sub(x);let Y=1/(M.x*A.y-A.x*M.y);isFinite(Y)&&(y.copy(g).multiplyScalar(A.y).addScaledVector(_,-M.y).multiplyScalar(Y),v.copy(_).multiplyScalar(M.x).addScaledVector(g,-A.x).multiplyScalar(Y),u[z].add(y),u[F].add(y),u[W].add(y),h[z].add(v),h[F].add(v),h[W].add(v))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let z=0,F=O.length;z<F;++z){let W=O[z],Y=W.start,U=W.count;for(let Z=Y,Q=Math.min(t.count,Y+U);Z<Q;Z+=3)P(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}let I=new X,D=new X,E=new X,S=new X;function R(z){E.fromBufferAttribute(r,z),S.copy(E);let F=u[z];I.copy(F),I.sub(E.multiplyScalar(E.dot(F))).normalize(),I.lengthSq()===0&&(Math.abs(S.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(S,I).normalize()),D.crossVectors(S,F);let Y=D.dot(h[z])<0?-1:1;l.setXYZW(z,I.x,I.y,I.z,Y)}for(let z=0,F=i.count;z<F;++z)f[z]&&R(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let _=0,x=i.count;_<x;_++)i.setXYZ(_,0,0,0);let r=new X,o=new X,l=new X,u=new X,h=new X,f=new X,p=new X,g=new X;if(t)for(let _=0,x=t.count;_<x;_+=3){let M=t.getX(_+0),A=t.getX(_+1),y=t.getX(_+2);r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,A),l.fromBufferAttribute(e,y),p.subVectors(l,o),g.subVectors(r,o),p.cross(g),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,y),u.add(p),h.add(p),f.add(p),i.setXYZ(M,u.x,u.y,u.z),i.setXYZ(A,h.x,h.y,h.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let _=0,x=e.count;_<x;_+=3)r.fromBufferAttribute(e,_+0),o.fromBufferAttribute(e,_+1),l.fromBufferAttribute(e,_+2),p.subVectors(l,o),g.subVectors(r,o),p.cross(g),i.setXYZ(_+0,p.x,p.y,p.z),i.setXYZ(_+1,p.x,p.y,p.z),i.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(u,h){let f=u.array,p=u.itemSize,g=u.normalized,_=new f.constructor(h.length*p),x=0,M=0;for(let A=0,y=h.length;A<y;A++){u.isInterleavedBufferAttribute?x=h[A]*u.data.stride+u.offset:x=h[A]*p;for(let v=0;v<p;v++)_[M++]=f[x++]}return new an(_,p,g)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let u in r){let h=r[u],f=t(h,i);e.setAttribute(u,f)}let o=this.morphAttributes;for(let u in o){let h=[],f=o[u];for(let p=0,g=f.length;p<g;p++){let _=f[p],x=t(_,i);h.push(x)}e.morphAttributes[u]=h}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let u=0,h=l.length;u<h;u++){let f=l[u];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let f in h)h[f]!==void 0&&(t[f]=h[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let f=i[h];t.data.attributes[h]=f.toJSON(t.data)}let r={},o=!1;for(let h in this.morphAttributes){let f=this.morphAttributes[h],p=[];for(let g=0,_=f.length;g<_;g++){let x=f[g];p.push(x.toJSON(t.data))}p.length>0&&(r[h]=p,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere=u.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let f in r){let p=r[f];this.setAttribute(f,p.clone(e))}let o=t.morphAttributes;for(let f in o){let p=[],g=o[f];for(let _=0,x=g.length;_<x;_++)p.push(g[_].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let f=0,p=l.length;f<p;f++){let g=l[f];this.addGroup(g.start,g.count,g.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tc=new X,Cd=new X,Id=new ve,on=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=tc.subVectors(i,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(tc),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(r,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Id.getNormalMatrix(t),r=this.coplanarPoint(tc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rd=0,Yn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Bs,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Tc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}if(e){let o=r(t.textures),l=r(t.images);o.length>0&&(i.textures=o),l.length>0&&(i.images=l)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new on().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ri=new X,ec=new X,bo=new X,To=new X,Hi=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ec.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),To.copy(this.origin).sub(ec);let o=t.distanceTo(e)*.5,l=-this.direction.dot(bo),u=To.dot(this.direction),h=-To.dot(bo),f=To.lengthSq(),p=Math.abs(1-l*l),g,_,x,M;if(p>0)if(g=l*h-u,_=l*u-h,M=o*p,g>=0)if(_>=-M)if(_<=M){let A=1/p;g*=A,_*=A,x=g*(g+l*_+2*u)+_*(l*g+_+2*h)+f}else _=o,g=Math.max(0,-(l*_+u)),x=-g*g+_*(_+2*h)+f;else _=-o,g=Math.max(0,-(l*_+u)),x=-g*g+_*(_+2*h)+f;else _<=-M?(g=Math.max(0,-(-l*o+u)),_=g>0?-o:Math.min(Math.max(-o,-h),o),x=-g*g+_*(_+2*h)+f):_<=M?(g=0,_=Math.min(Math.max(-o,-h),o),x=_*(_+2*h)+f):(g=Math.max(0,-(l*o+u)),_=g>0?o:Math.min(Math.max(-o,-h),o),x=-g*g+_*(_+2*h)+f);else _=l>0?-o:o,g=Math.max(0,-(l*_+u)),x=-g*g+_*(_+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(ec).addScaledVector(bo,_),x}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let i=ri.dot(this.direction),r=ri.dot(ri)-i*i,o=t.radius*t.radius;if(r>o)return null;let l=Math.sqrt(o-r),u=i-l,h=i+l;return h<0?null:u<0?this.at(h,e):this.at(u,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,o,l,u,h,f=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return f>=0?(i=(t.min.x-_.x)*f,r=(t.max.x-_.x)*f):(i=(t.max.x-_.x)*f,r=(t.min.x-_.x)*f),p>=0?(o=(t.min.y-_.y)*p,l=(t.max.y-_.y)*p):(o=(t.max.y-_.y)*p,l=(t.min.y-_.y)*p),i>l||o>r||((o>i||isNaN(i))&&(i=o),(l<r||isNaN(r))&&(r=l),g>=0?(u=(t.min.z-_.z)*g,h=(t.max.z-_.z)*g):(u=(t.max.z-_.z)*g,h=(t.min.z-_.z)*g),i>h||u>r)||((u>i||i!==i)&&(i=u),(h<r||r!==r)&&(r=h),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,i,r,o){let l=this.origin,u=this.direction,h=u.x,f=u.y,p=u.z,g=t.x-l.x,_=t.y-l.y,x=t.z-l.z,M=e.x-l.x,A=e.y-l.y,y=e.z-l.z,v=i.x-l.x,P=i.y-l.y,O=i.z-l.z,I=Math.abs(h),D=Math.abs(f),E=Math.abs(p),S,R,z,F,W,Y,U,Z,Q,st,$,ot;if(I>=D&&I>=E?(z=h,Y=g,Q=M,ot=v,h>=0?(S=f,R=p,F=_,W=x,U=A,Z=y,st=P,$=O):(S=p,R=f,F=x,W=_,U=y,Z=A,st=O,$=P)):D>=E?(z=f,Y=_,Q=A,ot=P,f>=0?(S=p,R=h,F=x,W=g,U=y,Z=M,st=O,$=v):(S=h,R=p,F=g,W=x,U=M,Z=y,st=v,$=O)):(z=p,Y=x,Q=y,ot=O,p>=0?(S=h,R=f,F=g,W=_,U=M,Z=A,st=v,$=P):(S=f,R=h,F=_,W=g,U=A,Z=M,st=P,$=v)),z===0)return null;let it=S/z,ft=R/z,Ct=1/z,Ot=F-it*Y,et=W-ft*Y,q=U-it*Q,St=Z-ft*Q,It=st-it*ot,Ht=$-ft*ot,Et=It*St-Ht*q,Vt=Ot*Ht-et*It,se=q*et-St*Ot;if(r){if(Et<0||Vt<0||se<0)return null}else if((Et<0||Vt<0||se<0)&&(Et>0||Vt>0||se>0))return null;let Dt=Et+Vt+se;if(Dt===0)return null;let zt=Ct*(Et*Y+Vt*Q+se*ot);return(Dt>0?zt<0:zt>0)?null:this.at(zt/Dt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ia=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ch=new Pe,ki=new Hi,wo=new Si,Ih=new X,Ao=new X,Eo=new X,Po=new X,Rh=new X,Lh=new X,Dh=new X,Co=new Pt,Io=new Pt,Ro=new Pt,nc=new Ne,Lo=new Ne,Nh=new X,Do=new X,Ce=class extends un{constructor(t=new ke,e=new ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let u=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,o=r.attributes[t],l=r.morphAttributes[t],u=r.morphTargetsRelative;i.fromBufferAttribute(o,e);let h=this.morphTargetInfluences;if(l&&h){Lo.setScalar(0);for(let f=0,p=l.length;f<p;f++){let g=h[f];g!==0&&(nc.fromBufferAttribute(l[f],e),u?Lo.addScaledVector(nc,g):Lo.addScaledVector(nc.sub(i),g))}i.add(Lo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(o),ki.copy(t.ray).recast(t.near),!(wo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(wo,Ih)===null||ki.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Ch.copy(o).invert(),ki.copy(t.ray).applyMatrix4(Ch),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let r,o=this.geometry,l=this.material,u=o.index,h=o.attributes.position,f=o.attributes.uv,p=o.attributes.uv1,g=o.attributes.normal,_=o.groups,x=o.drawRange;if(u!==null)if(Array.isArray(l))for(let M=0,A=_.length;M<A;M++){let y=_[M],v=l[y.materialIndex],P=Math.max(y.start,x.start),O=Math.min(u.count,Math.min(y.start+y.count,x.start+x.count));for(let I=P,D=O;I<D;I+=3){let E=u.getX(I),S=u.getX(I+1),R=u.getX(I+2);r=No(this,v,t,i,f,p,g,E,S,R),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let M=Math.max(0,x.start),A=Math.min(u.count,x.start+x.count);for(let y=M,v=A;y<v;y+=3){let P=u.getX(y),O=u.getX(y+1),I=u.getX(y+2);r=No(this,l,t,i,f,p,g,P,O,I),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}else if(h!==void 0)if(Array.isArray(l))for(let M=0,A=_.length;M<A;M++){let y=_[M],v=l[y.materialIndex],P=Math.max(y.start,x.start),O=Math.min(h.count,Math.min(y.start+y.count,x.start+x.count));for(let I=P,D=O;I<D;I+=3){let E=I,S=I+1,R=I+2;r=No(this,v,t,i,f,p,g,E,S,R),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let M=Math.max(0,x.start),A=Math.min(h.count,x.start+x.count);for(let y=M,v=A;y<v;y+=3){let P=y,O=y+1,I=y+2;r=No(this,l,t,i,f,p,g,P,O,I),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}}};function Ld(n,t,e,i,r,o,l,u){let h;if(t.side===Ke?h=i.intersectTriangle(l,o,r,!0,u):h=i.intersectTriangle(r,o,l,t.side===Jn,u),h===null)return null;Do.copy(u),Do.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(Do);return f<e.near||f>e.far?null:{distance:f,point:Do.clone(),object:n}}function No(n,t,e,i,r,o,l,u,h,f){n.getVertexAttribute("position",u,Ao),n.getVertexAttribute("position",h,Eo),n.getVertexAttribute("position",f,Po);let p=Ld(n,t,e,i,Ao,Eo,Po,Nh);if(p){let g=new X;fr.getBarycoord(Nh,Ao,Eo,Po,g),r&&(n.getVertexAttribute("uv",u,Co),n.getVertexAttribute("uv",h,Io),n.getVertexAttribute("uv",f,Ro),p.uv=new Pt().addScaledVector(Co,g.x).addScaledVector(Io,g.y).addScaledVector(Ro,g.z)),o&&(n.getVertexAttribute("uv1",u,Co),n.getVertexAttribute("uv1",h,Io),n.getVertexAttribute("uv1",f,Ro),p.uv1=new Pt().addScaledVector(Co,g.x).addScaledVector(Io,g.y).addScaledVector(Ro,g.z)),l&&(n.getVertexAttribute("normal",u,Rh),n.getVertexAttribute("normal",h,Lh),n.getVertexAttribute("normal",f,Dh),p.normal=new X().addScaledVector(Rh,g.x).addScaledVector(Lh,g.y).addScaledVector(Dh,g.z),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let _={a:u,b:h,c:f,normal:new X,materialIndex:0};fr.getNormal(Ao,Eo,Po,_.normal),p.face=_,p.barycoord=g}return p}var dr=class extends hn{constructor(t=null,e=1,i=1,r,o,l,u,h,f=ze,p=ze,g,_){super(null,l,u,h,f,p,r,o,g,_),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends an{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new Pe,Oh=new Pe,Oo=[],Fh=new Wn,Dd=new Pe,tr=new Ce,er=new Si,Xi=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Dd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),Fh.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Fh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),er.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,l=t*o+1;for(let u=0;u<i.length;u++)i[u]=r[l+u]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),t.ray.intersectsSphere(er)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,_s),Oh.multiplyMatrices(i,_s),tr.matrixWorld=Oh,tr.raycast(t,Oo);for(let l=0,u=Oo.length;l<u;l++){let h=Oo[l];h.instanceId=o,h.object=this,e.push(h)}Oo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(r*this.count),r,this.count,Ia,pn));let o=this.morphTexture.source.data.data,l=0;for(let f=0;f<i.length;f++)l+=i[f];let u=this.geometry.morphTargetsRelative?1:1-l,h=r*t;return o[h]=u,o.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gi=new Si,Nd=new Pt(.5,.5),Fo=new X,bi=class{constructor(t=new on,e=new on,i=new on,r=new on,o=new on,l=new on){this.planes=[t,e,i,r,o,l]}set(t,e,i,r,o,l){let u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(i),u[3].copy(r),u[4].copy(o),u[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Cn,i=!1){let r=this.planes,o=t.elements,l=o[0],u=o[1],h=o[2],f=o[3],p=o[4],g=o[5],_=o[6],x=o[7],M=o[8],A=o[9],y=o[10],v=o[11],P=o[12],O=o[13],I=o[14],D=o[15];if(r[0].setComponents(f-l,x-p,v-M,D-P).normalize(),r[1].setComponents(f+l,x+p,v+M,D+P).normalize(),r[2].setComponents(f+u,x+g,v+A,D+O).normalize(),r[3].setComponents(f-u,x-g,v-A,D-O).normalize(),i)r[4].setComponents(h,_,y,I).normalize(),r[5].setComponents(f-h,x-_,v-y,D-I).normalize();else if(r[4].setComponents(f-h,x-_,v-y,D-I).normalize(),e===Cn)r[5].setComponents(f+h,x+_,v+y,D+I).normalize();else if(e===bs)r[5].setComponents(h,_,y,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=Nd.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Fo.x=r.normal.x>0?t.max.x:t.min.x,Fo.y=r.normal.y>0?t.max.y:t.min.y,Fo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uh=new Pe,sa=class n{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];Uh.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new bi),i[r].setFromProjectionMatrix(Uh,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new bi),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var pr=class extends hn{constructor(t=[],e=fi,i,r,o,l,u,h,f,p){super(t,e,i,r,o,l,u,h,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ai=class extends hn{constructor(t,e,i,r,o,l,u,h,f){super(t,e,i,r,o,l,u,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends hn{constructor(t,e,i=Un,r,o,l,u=ze,h=ze,f,p=Xn,g=1){if(p!==Xn&&p!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let _={width:t,height:e,depth:g};super(_,r,o,l,u,h,p,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mr=class extends li{constructor(t,e=Un,i=fi,r,o,l=ze,u=ze,h,f=Xn){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,i,r,o,l,u,h,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ti=class n extends ke{constructor(t=1,e=1,i=1,r=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:o,depthSegments:l};let u=this;r=Math.floor(r),o=Math.floor(o),l=Math.floor(l);let h=[],f=[],p=[],g=[],_=0,x=0;M("z","y","x",-1,-1,i,e,t,l,o,0),M("z","y","x",1,-1,i,e,-t,l,o,1),M("x","z","y",1,1,t,i,e,r,l,2),M("x","z","y",1,-1,t,i,-e,r,l,3),M("x","y","z",1,-1,t,e,i,r,o,4),M("x","y","z",-1,-1,t,e,-i,r,o,5),this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(g,2));function M(A,y,v,P,O,I,D,E,S,R,z){let F=I/S,W=D/R,Y=I/2,U=D/2,Z=E/2,Q=S+1,st=R+1,$=0,ot=0,it=new X;for(let ft=0;ft<st;ft++){let Ct=ft*W-U;for(let Ot=0;Ot<Q;Ot++){let et=Ot*F-Y;it[A]=et*P,it[y]=Ct*O,it[v]=Z,f.push(it.x,it.y,it.z),it[A]=0,it[y]=0,it[v]=E>0?1:-1,p.push(it.x,it.y,it.z),g.push(Ot/S),g.push(1-ft/R),$+=1}}for(let ft=0;ft<R;ft++)for(let Ct=0;Ct<S;Ct++){let Ot=_+Ct+Q*ft,et=_+Ct+Q*(ft+1),q=_+(Ct+1)+Q*(ft+1),St=_+(Ct+1)+Q*ft;h.push(Ot,et,St),h.push(et,q,St),ot+=6}u.addGroup(x,ot,z),x+=ot,_+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_r=class n extends ke{constructor(t=1,e=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let l=[],u=[],h=[],f=[],p=e/2,g=Math.PI/2*t,_=e,x=2*g+_,M=i*2+o,A=r+1,y=new X,v=new X;for(let P=0;P<=M;P++){let O=0,I=0,D=0,E=0;if(P<=i){let z=P/i,F=z*Math.PI/2;I=-p-t*Math.cos(F),D=t*Math.sin(F),E=-t*Math.cos(F),O=z*g}else if(P<=i+o){let z=(P-i)/o;I=-p+z*e,D=t,E=0,O=g+z*_}else{let z=(P-i-o)/i,F=z*Math.PI/2;I=p+t*Math.sin(F),D=t*Math.cos(F),E=t*Math.sin(F),O=g+_+z*g}let S=Math.max(0,Math.min(1,O/x)),R=0;P===0?R=-.5/r:P===M&&(R=.5/r);for(let z=0;z<=r;z++){let F=z/r,W=F*Math.PI*2,Y=Math.sin(W),U=Math.cos(W);v.x=-D*U,v.y=I,v.z=D*Y,u.push(v.x,v.y,v.z),y.set(-D*U,E,D*Y),y.normalize(),h.push(y.x,y.y,y.z),f.push(F+R,S)}if(P>0){let z=(P-1)*A;for(let F=0;F<r;F++){let W=z+F,Y=z+F+1,U=P*A+F,Z=P*A+F+1;l.push(W,Y,U),l.push(Y,Z,U)}}}this.setIndex(l),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},xr=class n extends ke{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let o=[],l=[],u=[],h=[],f=new X,p=new Pt;l.push(0,0,0),u.push(0,0,1),h.push(.5,.5);for(let g=0,_=3;g<=e;g++,_+=3){let x=i+g/e*r;f.x=t*Math.cos(x),f.y=t*Math.sin(x),l.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(l[_]/t+1)/2,p.y=(l[_+1]/t+1)/2,h.push(p.x,p.y)}for(let g=1;g<=e;g++)o.push(g,g+1,0);this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wi=class n extends ke{constructor(t=1,e=1,i=1,r=32,o=1,l=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:h};let f=this;r=Math.floor(r),o=Math.floor(o);let p=[],g=[],_=[],x=[],M=0,A=[],y=i/2,v=0;P(),l===!1&&(t>0&&O(!0),e>0&&O(!1)),this.setIndex(p),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(x,2));function P(){let I=new X,D=new X,E=0,S=(e-t)/i;for(let R=0;R<=o;R++){let z=[],F=R/o,W=F*(e-t)+t;for(let Y=0;Y<=r;Y++){let U=Y/r,Z=U*h+u,Q=Math.sin(Z),st=Math.cos(Z);D.x=W*Q,D.y=-F*i+y,D.z=W*st,g.push(D.x,D.y,D.z),I.set(Q,S,st).normalize(),_.push(I.x,I.y,I.z),x.push(U,1-F),z.push(M++)}A.push(z)}for(let R=0;R<r;R++)for(let z=0;z<o;z++){let F=A[z][R],W=A[z+1][R],Y=A[z+1][R+1],U=A[z][R+1];(t>0||z!==0)&&(p.push(F,W,U),E+=3),(e>0||z!==o-1)&&(p.push(W,Y,U),E+=3)}f.addGroup(v,E,0),v+=E}function O(I){let D=M,E=new Pt,S=new X,R=0,z=I===!0?t:e,F=I===!0?1:-1;for(let Y=1;Y<=r;Y++)g.push(0,y*F,0),_.push(0,F,0),x.push(.5,.5),M++;let W=M;for(let Y=0;Y<=r;Y++){let Z=Y/r*h+u,Q=Math.cos(Z),st=Math.sin(Z);S.x=z*st,S.y=y*F,S.z=z*Q,g.push(S.x,S.y,S.z),_.push(0,F,0),E.x=Q*.5+.5,E.y=st*.5*F+.5,x.push(E.x,E.y),M++}for(let Y=0;Y<r;Y++){let U=D+Y,Z=W+Y;I===!0?p.push(Z,Z+1,U):p.push(Z+1,Z,U),R+=3}f.addGroup(v,R,I===!0?1:2),v+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),o=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),o+=i.distanceTo(r),e.push(o),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,o=i.length,l;e?l=e:l=t*i[o-1];let u=0,h=o-1,f;for(;u<=h;)if(r=Math.floor(u+(h-u)/2),f=i[r]-l,f<0)u=r+1;else if(f>0)h=r-1;else{h=r;break}if(r=h,i[r]===l)return r/(o-1);let p=i[r],_=i[r+1]-p,x=(l-p)/_;return(r+x)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let l=this.getPoint(r),u=this.getPoint(o),h=e||(l.isVector2?new Pt:new X);return h.copy(u).sub(l).normalize(),h}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,r=[],o=[],l=[],u=new X,h=new Pe;for(let x=0;x<=t;x++){let M=x/t;r[x]=this.getTangentAt(M,new X)}o[0]=new X,l[0]=new X;let f=Number.MAX_VALUE,p=Math.abs(r[0].x),g=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=f&&(f=p,i.set(1,0,0)),g<=f&&(f=g,i.set(0,1,0)),_<=f&&i.set(0,0,1),u.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],u),l[0].crossVectors(r[0],o[0]);for(let x=1;x<=t;x++){if(o[x]=o[x-1].clone(),l[x]=l[x-1].clone(),u.crossVectors(r[x-1],r[x]),u.length()>Number.EPSILON){u.normalize();let M=Math.acos(Se(r[x-1].dot(r[x]),-1,1));o[x].applyMatrix4(h.makeRotationAxis(u,M))}l[x].crossVectors(r[x],o[x])}if(e===!0){let x=Math.acos(Se(o[0].dot(o[t]),-1,1));x/=t,r[0].dot(u.crossVectors(o[0],o[t]))>0&&(x=-x);for(let M=1;M<=t;M++)o[M].applyMatrix4(h.makeRotationAxis(r[M],x*M)),l[M].crossVectors(r[M],o[M])}return{tangents:r,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ls=class extends Mn{constructor(t=0,e=0,i=1,r=1,o=0,l=Math.PI*2,u=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=u,this.aRotation=h}getPoint(t,e=new Pt){let i=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(l?o=0:o=r),this.aClockwise===!0&&!l&&(o===r?o=-r:o=o-r);let u=this.aStartAngle+t*o,h=this.aX+this.xRadius*Math.cos(u),f=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=h-this.aX,x=f-this.aY;h=_*p-x*g+this.aX,f=_*g+x*p+this.aY}return i.set(h,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends Ls{constructor(t,e,i,r,o,l){super(t,e,i,i,r,o,l),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let n=0,t=0,e=0,i=0;function r(o,l,u,h){n=o,t=u,e=-3*o+3*l-2*u-h,i=2*o-2*l+u+h}return{initCatmullRom:function(o,l,u,h,f){r(l,u,f*(u-o),f*(h-l))},initNonuniformCatmullRom:function(o,l,u,h,f,p,g){let _=(l-o)/f-(u-o)/(f+p)+(u-l)/p,x=(u-l)/p-(h-l)/(p+g)+(h-u)/g;_*=p,x*=p,r(l,u,_,x)},calc:function(o){let l=o*o,u=l*o;return n+t*o+e*l+i*u}}}var Bh=new X,zh=new X,ic=new Yc,sc=new Yc,rc=new Yc,qn=class extends Mn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new X){let i=e,r=this.points,o=r.length,l=(o-(this.closed?0:1))*t,u=Math.floor(l),h=l-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/o)+1)*o:h===0&&u===o-1&&(u=o-2,h=1);let f,p;this.closed||u>0?f=r[(u-1)%o]:(zh.subVectors(r[0],r[1]).add(r[0]),f=zh);let g=r[u%o],_=r[(u+1)%o];if(this.closed||u+2<o?p=r[(u+2)%o]:(Bh.subVectors(r[o-1],r[o-2]).add(r[o-1]),p=Bh),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,M=Math.pow(f.distanceToSquared(g),x),A=Math.pow(g.distanceToSquared(_),x),y=Math.pow(_.distanceToSquared(p),x);A<1e-4&&(A=1),M<1e-4&&(M=A),y<1e-4&&(y=A),ic.initNonuniformCatmullRom(f.x,g.x,_.x,p.x,M,A,y),sc.initNonuniformCatmullRom(f.y,g.y,_.y,p.y,M,A,y),rc.initNonuniformCatmullRom(f.z,g.z,_.z,p.z,M,A,y)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(f.x,g.x,_.x,p.x,this.tension),sc.initCatmullRom(f.y,g.y,_.y,p.y,this.tension),rc.initCatmullRom(f.z,g.z,_.z,p.z,this.tension));return i.set(ic.calc(h),sc.calc(h),rc.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new X().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kh(n,t,e,i,r){let o=(i-t)*.5,l=(r-e)*.5,u=n*n,h=n*u;return(2*e-2*i+o+l)*h+(-3*e+3*i-2*o-l)*u+o*n+e}function Od(n,t){let e=1-n;return e*e*t}function Fd(n,t){return 2*(1-n)*n*t}function Ud(n,t){return n*n*t}function rr(n,t,e,i){return Od(n,t)+Fd(n,e)+Ud(n,i)}function Bd(n,t){let e=1-n;return e*e*e*t}function zd(n,t){let e=1-n;return 3*e*e*n*t}function kd(n,t){return 3*(1-n)*n*n*t}function Gd(n,t){return n*n*n*t}function or(n,t,e,i,r){return Bd(n,t)+zd(n,e)+kd(n,i)+Gd(n,r)}var yr=class extends Mn{constructor(t=new Pt,e=new Pt,i=new Pt,r=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Pt){let i=e,r=this.v0,o=this.v1,l=this.v2,u=this.v3;return i.set(or(t,r.x,o.x,l.x,u.x),or(t,r.y,o.y,l.y,u.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends Mn{constructor(t=new X,e=new X,i=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new X){let i=e,r=this.v0,o=this.v1,l=this.v2,u=this.v3;return i.set(or(t,r.x,o.x,l.x,u.x),or(t,r.y,o.y,l.y,u.y),or(t,r.z,o.z,l.z,u.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends Mn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Mn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends Mn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(rr(t,r.x,o.x,l.x),rr(t,r.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends Mn{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(rr(t,r.x,o.x,l.x),rr(t,r.y,o.y,l.y),rr(t,r.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,r=this.points,o=(r.length-1)*t,l=Math.floor(o),u=o-l,h=r[l===0?l:l-1],f=r[l],p=r[l>r.length-2?r.length-1:l+1],g=r[l>r.length-3?r.length-1:l+2];return i.set(kh(u,h.x,f.x,p.x,g.x),kh(u,h.y,f.y,p.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Pt().fromArray(r))}return this}},la=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:qn,CubicBezierCurve:yr,CubicBezierCurve3:oa,EllipseCurve:Ls,LineCurve:vr,LineCurve3:aa,QuadraticBezierCurve:Mr,QuadraticBezierCurve3:Sr,SplineCurve:br}),ca=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let l=r[o]-i,u=this.curves[o],h=u.getLength(),f=h===0?0:1-l/h;return u.getPointAt(f,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,o=this.curves;r<o.length;r++){let l=o[r],u=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(u);for(let f=0;f<h.length;f++){let p=h[f];i&&i.equals(p)||(e.push(p),i=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new la[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ci=class extends ca{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new vr(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let o=new Mr(this.currentPoint.clone(),new Pt(t,e),new Pt(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,o,l){let u=new yr(this.currentPoint.clone(),new Pt(t,e),new Pt(i,r),new Pt(o,l));return this.curves.push(u),this.currentPoint.set(o,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new br(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+u,e+h,i,r,o,l),this}absarc(t,e,i,r,o,l){return this.absellipse(t,e,i,i,r,o,l),this}ellipse(t,e,i,r,o,l,u,h){let f=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+f,e+p,i,r,o,l,u,h),this}absellipse(t,e,i,r,o,l,u,h){let f=new Ls(t,e,i,r,o,l,u,h);if(this.curves.length>0){let g=f.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(f);let p=f.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sn=class extends ci{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new ci().fromJSON(r))}return this}};function Vd(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,o=Uu(n,0,r,e,!0),l=[];if(!o||o.next===o.prev)return l;let u,h,f;if(i&&(o=qd(n,t,o,e)),n.length>80*e){u=n[0],h=n[1];let p=u,g=h;for(let _=e;_<r;_+=e){let x=n[_],M=n[_+1];x<u&&(u=x),M<h&&(h=M),x>p&&(p=x),M>g&&(g=M)}f=Math.max(p-u,g-h),f=f!==0?32767/f:0}return Tr(o,l,e,u,h,f,0),l}function Uu(n,t,e,i,r){let o;if(r===sp(n,t,e,i)>0)for(let l=t;l<e;l+=i)o=Gh(l/i|0,n[l],n[l+1],o);else for(let l=e-i;l>=t;l-=i)o=Gh(l/i|0,n[l],n[l+1],o);return o&&Ds(o,o.next)&&(Ar(o),o=o.next),o}function Wi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ds(e,e.next)||Be(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Tr(n,t,e,i,r,o,l){if(!n)return;!l&&o&&jd(n,i,r,o);let u=n;for(;n.prev!==n.next;){let h=n.prev,f=n.next;if(o?Xd(n,i,r,o):Hd(n)){t.push(h.i,n.i,f.i),Ar(n),n=f.next,u=f.next;continue}if(n=f,n===u){l?l===1?(n=Wd(Wi(n),t),Tr(n,t,e,i,r,o,2)):l===2&&Yd(n,t,e,i,r,o):Tr(Wi(n),t,e,i,r,o,1);break}}}function Hd(n){let t=n.prev,e=n,i=n.next;if(Be(t,e,i)>=0)return!1;let r=t.x,o=e.x,l=i.x,u=t.y,h=e.y,f=i.y,p=Math.min(r,o,l),g=Math.min(u,h,f),_=Math.max(r,o,l),x=Math.max(u,h,f),M=i.next;for(;M!==t;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=x&&nr(r,u,o,h,l,f,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Xd(n,t,e,i){let r=n.prev,o=n,l=n.next;if(Be(r,o,l)>=0)return!1;let u=r.x,h=o.x,f=l.x,p=r.y,g=o.y,_=l.y,x=Math.min(u,h,f),M=Math.min(p,g,_),A=Math.max(u,h,f),y=Math.max(p,g,_),v=uc(x,M,t,e,i),P=uc(A,y,t,e,i),O=n.prevZ,I=n.nextZ;for(;O&&O.z>=v&&I&&I.z<=P;){if(O.x>=x&&O.x<=A&&O.y>=M&&O.y<=y&&O!==r&&O!==l&&nr(u,p,h,g,f,_,O.x,O.y)&&Be(O.prev,O,O.next)>=0||(O=O.prevZ,I.x>=x&&I.x<=A&&I.y>=M&&I.y<=y&&I!==r&&I!==l&&nr(u,p,h,g,f,_,I.x,I.y)&&Be(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;O&&O.z>=v;){if(O.x>=x&&O.x<=A&&O.y>=M&&O.y<=y&&O!==r&&O!==l&&nr(u,p,h,g,f,_,O.x,O.y)&&Be(O.prev,O,O.next)>=0)return!1;O=O.prevZ}for(;I&&I.z<=P;){if(I.x>=x&&I.x<=A&&I.y>=M&&I.y<=y&&I!==r&&I!==l&&nr(u,p,h,g,f,_,I.x,I.y)&&Be(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function Wd(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Ds(i,r)&&zu(i,e,e.next,r)&&wr(i,r)&&wr(r,i)&&(t.push(i.i,e.i,r.i),Ar(e),Ar(e.next),e=n=r),e=e.next}while(e!==n);return Wi(e)}function Yd(n,t,e,i,r,o){let l=n;do{let u=l.next.next;for(;u!==l.prev;){if(l.i!==u.i&&ep(l,u)){let h=ku(l,u);l=Wi(l,l.next),h=Wi(h,h.next),Tr(l,t,e,i,r,o,0),Tr(h,t,e,i,r,o,0);return}u=u.next}l=l.next}while(l!==n)}function qd(n,t,e,i){let r=[];for(let o=0,l=t.length;o<l;o++){let u=t[o]*i,h=o<l-1?t[o+1]*i:n.length,f=Uu(n,u,h,i,!1);f===f.next&&(f.steiner=!0),r.push(tp(f))}r.sort(Zd);for(let o=0;o<r.length;o++)e=Jd(r[o],e);return e}function Zd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Jd(n,t){let e=$d(n,t);if(!e)return t;let i=ku(e,n);return Wi(i,i.next),Wi(e,e.next)}function $d(n,t){let e=t,i=n.x,r=n.y,o=-1/0,l;if(Ds(n,e))return e;do{if(Ds(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,l=e.x<e.next.x?e:e.next,g===i))return l}e=e.next}while(e!==t);if(!l)return null;let u=l,h=l.x,f=l.y,p=1/0;e=l;do{if(i>=e.x&&e.x>=h&&i!==e.x&&Bu(r<f?i:o,r,h,f,r<f?o:i,r,e.x,e.y)){let g=Math.abs(r-e.y)/(i-e.x);wr(e,n)&&(g<p||g===p&&(e.x>l.x||e.x===l.x&&Kd(l,e)))&&(l=e,p=g)}e=e.next}while(e!==u);return l}function Kd(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function jd(n,t,e,i){let r=n;do r.z===0&&(r.z=uc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Qd(r)}function Qd(n){let t,e=1;do{let i=n,r;n=null;let o=null;for(t=0;i;){t++;let l=i,u=0;for(let f=0;f<e&&(u++,l=l.nextZ,!!l);f++);let h=e;for(;u>0||h>0&&l;)u!==0&&(h===0||!l||i.z<=l.z)?(r=i,i=i.nextZ,u--):(r=l,l=l.nextZ,h--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=l}o.nextZ=null,e*=2}while(t>1);return n}function uc(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bu(n,t,e,i,r,o,l,u){return(r-l)*(t-u)>=(n-l)*(o-u)&&(n-l)*(i-u)>=(e-l)*(t-u)&&(e-l)*(o-u)>=(r-l)*(i-u)}function nr(n,t,e,i,r,o,l,u){return!(n===l&&t===u)&&Bu(n,t,e,i,r,o,l,u)}function ep(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!np(n,t)&&(wr(n,t)&&wr(t,n)&&ip(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||Ds(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ds(n,t){return n.x===t.x&&n.y===t.y}function zu(n,t,e,i){let r=Bo(Be(n,t,e)),o=Bo(Be(n,t,i)),l=Bo(Be(e,i,n)),u=Bo(Be(e,i,t));return!!(r!==o&&l!==u||r===0&&Uo(n,e,t)||o===0&&Uo(n,i,t)||l===0&&Uo(e,n,i)||u===0&&Uo(e,t,i))}function Uo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Bo(n){return n>0?1:n<0?-1:0}function np(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wr(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function ip(n,t){let e=n,i=!1,r=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ku(n,t){let e=fc(n.i,n.x,n.y),i=fc(t.i,t.x,t.y),r=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Gh(n,t,e,i){let r=fc(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ar(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(n,t,e,i){let r=0;for(let o=t,l=e-i;o<e;o+=i)r+=(n[l]-n[o])*(n[o+1]+n[l+1]),l=o;return r}var dc=class{static triangulate(t,e,i=2){return Vd(t,e,i)}},Vi=class n{static area(t){let e=t.length,i=0;for(let r=e-1,o=0;o<e;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],o=[];Vh(t),Hh(i,t);let l=t.length;e.forEach(Vh);for(let h=0;h<e.length;h++)r.push(l),l+=e[h].length,Hh(i,e[h]);let u=dc.triangulate(i,r);for(let h=0;h<u.length;h+=3)o.push(u.slice(h,h+3));return o}};function Vh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var bn=class n extends ke{constructor(t=new Sn([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],o=[];for(let u=0,h=t.length;u<h;u++){let f=t[u];l(f)}this.setAttribute("position",new xe(r,3)),this.setAttribute("uv",new xe(o,2)),this.computeVertexNormals();function l(u){let h=[],f=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,_=e.bevelEnabled!==void 0?e.bevelEnabled:!0,x=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:x-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,P=e.UVGenerator!==void 0?e.UVGenerator:rp,O,I=!1,D,E,S,R;if(v){O=v.getSpacedPoints(p),I=!0,_=!1;let ht=v.isCatmullRomCurve3?v.closed:!1;D=v.computeFrenetFrames(p,ht),E=new X,S=new X,R=new X}_||(y=0,x=0,M=0,A=0);let z=u.extractPoints(f),F=z.shape,W=z.holes;!Vi.isClockWise(F)&&(F=F.reverse());for(let ht=0,mt=W.length;ht<mt;ht++){let bt=W[ht];Vi.isClockWise(bt)&&(W[ht]=bt.reverse())}function U(ht){let bt=10000000000000001e-36,qt=ht[0];for(let At=1;At<=ht.length;At++){let ie=At%ht.length,Zt=ht[ie],he=Zt.x-qt.x,ue=Zt.y-qt.y,ge=he*he+ue*ue,w=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(qt.x),Math.abs(qt.y)),ct=bt*w*w;if(ge<=ct){ht.splice(ie,1),At--;continue}qt=Zt}}U(F),W.forEach(U);let Z=W.length,Q=F;for(let ht=0;ht<Z;ht++){let mt=W[ht];F=F.concat(mt)}function st(ht,mt,bt){return mt||fe("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(mt,bt)}let $=F.length;function ot(ht,mt,bt){let qt,At,ie,Zt=ht.x-mt.x,he=ht.y-mt.y,ue=bt.x-ht.x,ge=bt.y-ht.y,w=Zt*Zt+he*he,ct=Zt*ge-he*ue;if(Math.abs(ct)>Number.EPSILON){let nt=Math.sqrt(w),j=Math.sqrt(ue*ue+ge*ge),K=mt.x-he/nt,Ut=mt.y+Zt/nt,pt=bt.x-ge/j,kt=bt.y+ue/j,N=((pt-K)*ge-(kt-Ut)*ue)/(Zt*ge-he*ue);qt=K+Zt*N-ht.x,At=Ut+he*N-ht.y;let T=qt*qt+At*At;if(T<=2)return new Pt(qt,At);ie=Math.sqrt(T/2)}else{let nt=!1;Zt>Number.EPSILON?ue>Number.EPSILON&&(nt=!0):Zt<-Number.EPSILON?ue<-Number.EPSILON&&(nt=!0):Math.sign(he)===Math.sign(ge)&&(nt=!0),nt?(qt=-he,At=Zt,ie=Math.sqrt(w)):(qt=Zt,At=he,ie=Math.sqrt(w/2))}return new Pt(qt/ie,At/ie)}let it=[];for(let ht=0,mt=Q.length,bt=mt-1,qt=ht+1;ht<mt;ht++,bt++,qt++)bt===mt&&(bt=0),qt===mt&&(qt=0),it[ht]=ot(Q[ht],Q[bt],Q[qt]);let ft=[],Ct,Ot=it.concat();for(let ht=0,mt=Z;ht<mt;ht++){let bt=W[ht];Ct=[];for(let qt=0,At=bt.length,ie=At-1,Zt=qt+1;qt<At;qt++,ie++,Zt++)ie===At&&(ie=0),Zt===At&&(Zt=0),Ct[qt]=ot(bt[qt],bt[ie],bt[Zt]);ft.push(Ct),Ot=Ot.concat(Ct)}let et;if(y===0)et=Vi.triangulateShape(Q,W);else{let ht=[],mt=[];for(let bt=0;bt<y;bt++){let qt=bt/y,At=x*Math.cos(qt*Math.PI/2),ie=M*Math.sin(qt*Math.PI/2)+A;for(let Zt=0,he=Q.length;Zt<he;Zt++){let ue=st(Q[Zt],it[Zt],ie);Vt(ue.x,ue.y,-At),qt===0&&ht.push(ue)}for(let Zt=0,he=Z;Zt<he;Zt++){let ue=W[Zt];Ct=ft[Zt];let ge=[];for(let w=0,ct=ue.length;w<ct;w++){let nt=st(ue[w],Ct[w],ie);Vt(nt.x,nt.y,-At),qt===0&&ge.push(nt)}qt===0&&mt.push(ge)}}et=Vi.triangulateShape(ht,mt)}let q=et.length,St=M+A;for(let ht=0;ht<$;ht++){let mt=_?st(F[ht],Ot[ht],St):F[ht];I?(S.copy(D.normals[0]).multiplyScalar(mt.x),E.copy(D.binormals[0]).multiplyScalar(mt.y),R.copy(O[0]).add(S).add(E),Vt(R.x,R.y,R.z)):Vt(mt.x,mt.y,0)}for(let ht=1;ht<=p;ht++)for(let mt=0;mt<$;mt++){let bt=_?st(F[mt],Ot[mt],St):F[mt];I?(S.copy(D.normals[ht]).multiplyScalar(bt.x),E.copy(D.binormals[ht]).multiplyScalar(bt.y),R.copy(O[ht]).add(S).add(E),Vt(R.x,R.y,R.z)):Vt(bt.x,bt.y,g/p*ht)}for(let ht=y-1;ht>=0;ht--){let mt=ht/y,bt=x*Math.cos(mt*Math.PI/2),qt=M*Math.sin(mt*Math.PI/2)+A;for(let At=0,ie=Q.length;At<ie;At++){let Zt=st(Q[At],it[At],qt);Vt(Zt.x,Zt.y,g+bt)}for(let At=0,ie=W.length;At<ie;At++){let Zt=W[At];Ct=ft[At];for(let he=0,ue=Zt.length;he<ue;he++){let ge=st(Zt[he],Ct[he],qt);I?Vt(ge.x,ge.y+O[p-1].y,O[p-1].x+bt):Vt(ge.x,ge.y,g+bt)}}}It(),Ht();function It(){let ht=r.length/3;if(_){let mt=0,bt=$*mt;for(let qt=0;qt<q;qt++){let At=et[qt];se(At[2]+bt,At[1]+bt,At[0]+bt)}mt=p+y*2,bt=$*mt;for(let qt=0;qt<q;qt++){let At=et[qt];se(At[0]+bt,At[1]+bt,At[2]+bt)}}else{for(let mt=0;mt<q;mt++){let bt=et[mt];se(bt[2],bt[1],bt[0])}for(let mt=0;mt<q;mt++){let bt=et[mt];se(bt[0]+$*p,bt[1]+$*p,bt[2]+$*p)}}i.addGroup(ht,r.length/3-ht,0)}function Ht(){let ht=r.length/3,mt=0;Et(Q,mt),mt+=Q.length;for(let bt=0,qt=W.length;bt<qt;bt++){let At=W[bt];Et(At,mt),mt+=At.length}i.addGroup(ht,r.length/3-ht,1)}function Et(ht,mt){let bt=ht.length;for(;--bt>=0;){let qt=bt,At=bt-1;At<0&&(At=ht.length-1);for(let ie=0,Zt=p+y*2;ie<Zt;ie++){let he=$*ie,ue=$*(ie+1),ge=mt+qt+he,w=mt+At+he,ct=mt+At+ue,nt=mt+qt+ue;Dt(ge,w,ct,nt)}}}function Vt(ht,mt,bt){h.push(ht),h.push(mt),h.push(bt)}function se(ht,mt,bt){zt(ht),zt(mt),zt(bt);let qt=r.length/3,At=P.generateTopUV(i,r,qt-3,qt-2,qt-1);Jt(At[0]),Jt(At[1]),Jt(At[2])}function Dt(ht,mt,bt,qt){zt(ht),zt(mt),zt(qt),zt(mt),zt(bt),zt(qt);let At=r.length/3,ie=P.generateSideWallUV(i,r,At-6,At-3,At-2,At-1);Jt(ie[0]),Jt(ie[1]),Jt(ie[3]),Jt(ie[1]),Jt(ie[2]),Jt(ie[3])}function zt(ht){r.push(h[ht*3+0]),r.push(h[ht*3+1]),r.push(h[ht*3+2])}function Jt(ht){o.push(ht.x),o.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return op(e,i,t)}static fromJSON(t,e){let i=[];for(let o=0,l=t.shapes.length;o<l;o++){let u=e[t.shapes[o]];i.push(u)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new la[r.type]().fromJSON(r)),new n(i,t.options)}},rp={generateTopUV:function(n,t,e,i,r){let o=t[e*3],l=t[e*3+1],u=t[i*3],h=t[i*3+1],f=t[r*3],p=t[r*3+1];return[new Pt(o,l),new Pt(u,h),new Pt(f,p)]},generateSideWallUV:function(n,t,e,i,r,o){let l=t[e*3],u=t[e*3+1],h=t[e*3+2],f=t[i*3],p=t[i*3+1],g=t[i*3+2],_=t[r*3],x=t[r*3+1],M=t[r*3+2],A=t[o*3],y=t[o*3+1],v=t[o*3+2];return Math.abs(u-p)<Math.abs(l-f)?[new Pt(l,1-h),new Pt(f,1-g),new Pt(_,1-M),new Pt(A,1-v)]:[new Pt(u,1-h),new Pt(p,1-g),new Pt(x,1-M),new Pt(y,1-v)]}};function op(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Er=class n extends ke{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Se(r,0,Math.PI*2);let o=[],l=[],u=[],h=[],f=[],p=1/e,g=new X,_=new Pt,x=new X,M=new X,A=new X,y=0,v=0;for(let P=0;P<=t.length-1;P++)switch(P){case 0:y=t[P+1].x-t[P].x,v=t[P+1].y-t[P].y,x.x=v*1,x.y=-y,x.z=v*0,A.copy(x),x.normalize(),h.push(x.x,x.y,x.z);break;case t.length-1:A.normalize(),h.push(A.x,A.y,A.z);break;default:y=t[P+1].x-t[P].x,v=t[P+1].y-t[P].y,x.x=v*1,x.y=-y,x.z=v*0,M.copy(x),x.x+=A.x,x.y+=A.y,x.z+=A.z,x.normalize(),h.push(x.x,x.y,x.z),A.copy(M)}for(let P=0;P<=e;P++){let O=i+P*p*r,I=Math.sin(O),D=Math.cos(O);for(let E=0;E<=t.length-1;E++){g.x=t[E].x*I,g.y=t[E].y,g.z=t[E].x*D,l.push(g.x,g.y,g.z),_.x=P/e,_.y=E/(t.length-1),u.push(_.x,_.y);let S=h[3*E+0]*I,R=h[3*E+1],z=h[3*E+0]*D;f.push(S,R,z)}}for(let P=0;P<e;P++)for(let O=0;O<t.length-1;O++){let I=O+P*t.length,D=I,E=I+t.length,S=I+t.length+1,R=I+1;o.push(D,E,R),o.push(S,R,E)}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("uv",new xe(u,2)),this.setAttribute("normal",new xe(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Zn=class n extends ke{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let o=t/2,l=e/2,u=Math.floor(i),h=Math.floor(r),f=u+1,p=h+1,g=t/u,_=e/h,x=[],M=[],A=[],y=[];for(let v=0;v<p;v++){let P=v*_-l;for(let O=0;O<f;O++){let I=O*g-o;M.push(I,-P,0),A.push(0,0,1),y.push(O/u),y.push(1-v/h)}}for(let v=0;v<h;v++)for(let P=0;P<u;P++){let O=P+f*v,I=P+f*(v+1),D=P+1+f*(v+1),E=P+1+f*v;x.push(O,I,E),x.push(I,D,E)}this.setIndex(x),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(A,3)),this.setAttribute("uv",new xe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var fn=class n extends ke{constructor(t=1,e=32,i=16,r=0,o=Math.PI*2,l=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:o,thetaStart:l,thetaLength:u},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(l+u,Math.PI),f=0,p=[],g=new X,_=new X,x=[],M=[],A=[],y=[];for(let v=0;v<=i;v++){let P=[],O=v/i,I=l+O*u,D=t*Math.cos(I),E=Math.sqrt(t*t-D*D),S=0;v===0&&l===0?S=.5/e:v===i&&h===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){let z=R/e,F=r+z*o;g.x=-E*Math.cos(F),g.y=D,g.z=E*Math.sin(F),M.push(g.x,g.y,g.z),_.copy(g).normalize(),A.push(_.x,_.y,_.z),y.push(z+S,1-O),P.push(f++)}p.push(P)}for(let v=0;v<i;v++)for(let P=0;P<e;P++){let O=p[v][P+1],I=p[v][P],D=p[v+1][P],E=p[v+1][P+1];(v!==0||l>0)&&x.push(O,I,E),(v!==i-1||h<Math.PI)&&x.push(I,D,E)}this.setIndex(x),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(A,3)),this.setAttribute("uv",new xe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pr=class n extends ke{constructor(t=1,e=.4,i=12,r=48,o=Math.PI*2,l=0,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:o,thetaStart:l,thetaLength:u},i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],g=[],_=new X,x=new X,M=new X;for(let A=0;A<=i;A++){let y=l+A/i*u;for(let v=0;v<=r;v++){let P=v/r*o;x.x=(t+e*Math.cos(y))*Math.cos(P),x.y=(t+e*Math.cos(y))*Math.sin(P),x.z=e*Math.sin(y),f.push(x.x,x.y,x.z),_.x=t*Math.cos(P),_.y=t*Math.sin(P),M.subVectors(x,_).normalize(),p.push(M.x,M.y,M.z),g.push(v/r),g.push(A/i)}}for(let A=1;A<=i;A++)for(let y=1;y<=r;y++){let v=(r+1)*A+y-1,P=(r+1)*(A-1)+y-1,O=(r+1)*(A-1)+y,I=(r+1)*A+y;h.push(v,P,I),h.push(P,O,I)}this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hi=class n extends ke{constructor(t=new Sr(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:o};let l=t.computeFrenetFrames(e,o);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let u=new X,h=new X,f=new Pt,p=new X,g=[],_=[],x=[],M=[];A(),this.setIndex(M),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(x,2));function A(){for(let O=0;O<e;O++)y(O);y(o===!1?e:0),P(),v()}function y(O){p=t.getPointAt(O/e,p);let I=l.normals[O],D=l.binormals[O];for(let E=0;E<=r;E++){let S=E/r*Math.PI*2,R=Math.sin(S),z=-Math.cos(S);h.x=z*I.x+R*D.x,h.y=z*I.y+R*D.y,h.z=z*I.z+R*D.z,h.normalize(),_.push(h.x,h.y,h.z),u.x=p.x+i*h.x,u.y=p.y+i*h.y,u.z=p.z+i*h.z,g.push(u.x,u.y,u.z)}}function v(){for(let O=1;O<=e;O++)for(let I=1;I<=r;I++){let D=(r+1)*(O-1)+(I-1),E=(r+1)*O+(I-1),S=(r+1)*O+I,R=(r+1)*(O-1)+I;M.push(D,E,R),M.push(E,S,R)}}function P(){for(let O=0;O<=e;O++)for(let I=0;I<=r;I++)f.x=O/e,f.y=I/r,x.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new la[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Cr=class extends Yn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new _e(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Qi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Xh(r))r.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Xh(r[0])){let o=[];for(let l=0,u=r.length;l<u;l++)o[l]=r[l].clone();t[e][i]=o}else t[e][i]=r.slice();else t[e][i]=r}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=Qi(n[e]);for(let r in i)t[r]=i[r]}return t}function Xh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ap(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Gu={clone:Qi,merge:sn},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new _e().setHex(r.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Pe().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ha=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ir=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ua=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fa=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ai=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],o=e[i-1];n:{t:{let l;e:{i:if(!(t<r)){for(let u=i+2;;){if(r===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(o=r,r=e[++i],t<r)break t}l=e.length;break e}if(!(t>=o)){let u=e[1];t<u&&(i=2,o=u);for(let h=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(r=o,o=e[--i-1],t>=o)break t}l=i,i=0;break e}break n}for(;i<l;){let u=i+l>>>1;t<e[u]?l=u:i=u+1}if(r=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let l=0;l!==r;++l)e[l]=i[o+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends Ai{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(t,e,i){let r=this.parameterPositions,o=t-2,l=t+1,u=r[o],h=r[l];if(u===void 0)switch(this.getSettings_().endingStart){case cc:o=t,u=2*e-i;break;case hc:o=r.length-2,u=e+r[o]-r[o+1];break;default:o=t,u=i}if(h===void 0)switch(this.getSettings_().endingEnd){case cc:l=t,h=2*i-e;break;case hc:l=1,h=i+r[1]-r[0];break;default:l=t-1,h=e}let f=(i-e)*.5,p=this.valueSize;this._weightPrev=f/(e-u),this._weightNext=f/(h-i),this._offsetPrev=o*p,this._offsetNext=l*p}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=t*u,f=h-u,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,x=this._weightNext,M=(i-e)/(r-e),A=M*M,y=A*M,v=-_*y+2*_*A-_*M,P=(1+_)*y+(-1.5-2*_)*A+(-.5+_)*M+1,O=(-1-x)*y+(1.5+x)*A+.5*M,I=x*y-x*A;for(let D=0;D!==u;++D)o[D]=v*l[p+D]+P*l[f+D]+O*l[h+D]+I*l[g+D];return o}},pa=class extends Ai{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=t*u,f=h-u,p=(i-e)/(r-e),g=1-p;for(let _=0;_!==u;++_)o[_]=l[f+_]*g+l[h+_]*p;return o}},ma=class extends Ai{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ga=class extends Ai{interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=t*u,f=h-u,p=this.inTangents,g=this.outTangents;if(!p||!g){let M=(i-e)/(r-e),A=1-M;for(let y=0;y!==u;++y)o[y]=l[f+y]*A+l[h+y]*M;return o}let _=u*2,x=t-1;for(let M=0;M!==u;++M){let A=l[f+M],y=l[h+M],v=x*_+M*2,P=g[v],O=g[v+1],I=t*_+M*2,D=p[I],E=p[I+1],S=up(i,e,P,D,r);o[M]=Vu(S,A,O,E,y)}return o}};function Vu(n,t,e,i,r){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*r}function hp(n,t,e,i,r){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(r-i)}function up(n,t,e,i,r){let o=(n-t)/(r-t);for(let l=0;l<8;l++){let u=Vu(o,t,e,i,r)-n;if(Math.abs(u)<1e-10)break;let h=hp(o,t,e,i,r);if(Math.abs(h)<1e-10)break;o=Math.max(0,Math.min(1,o-u/h))}return o}var wn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),zo(t.settings)&&(i.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;zo(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;zo(this.settings)&&(Yh(this.settings.inTangents,t),Yh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,o=0,l=r-1;for(;o!==r&&i[o]<t;)++o;for(;l!==-1&&i[l]>e;)--l;if(++l,o!==0||l!==r){o>=l&&(l=Math.max(l,1),o=l-1);let u=this.getValueSize();this.times=i.slice(o,l),this.values=this.values.slice(o*u,l*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let u=0;u!==o;u++){let h=i[u];if(typeof h=="number"&&isNaN(h)){fe("KeyframeTrack: Time is not a valid number.",this,u,h),t=!1;break}if(l!==null&&l>h){fe("KeyframeTrack: Out of order keys.",this,u,h,l),t=!1;break}l=h}if(r!==void 0&&Qf(r))for(let u=0,h=r.length;u!==h;++u){let f=r[u];if(isNaN(f)){fe("KeyframeTrack: Value is not a valid number.",this,u,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ho,o=t.length-1,l=1;for(let u=1;u<o;++u){let h=!1,f=t[u],p=t[u+1];if(f!==p&&(u!==1||f!==t[0]))if(r)h=!0;else{let g=u*i,_=g-i,x=g+i;for(let M=0;M!==i;++M){let A=e[g+M];if(A!==e[_+M]||A!==e[x+M]){h=!0;break}}}if(h){if(u!==l){t[l]=t[u];let g=u*i,_=l*i;for(let x=0;x!==i;++x)e[_+x]=e[g+x]}++l}}if(o>0){t[l]=t[o];for(let u=o*i,h=l*i,f=0;f!==i;++f)e[h+f]=e[u+f];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,zo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Wh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Yh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Qo;var Ei=class extends wn{constructor(t,e,i){super(t,e,i)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ar;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends wn{constructor(t,e,i,r){super(t,e,i,r)}};_a.prototype.ValueTypeName="color";var xa=class extends wn{constructor(t,e,i,r){super(t,e,i,r)}};xa.prototype.ValueTypeName="number";var ya=class extends Ai{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=(i-e)/(r-e),f=t*u;for(let p=f+u;f!==p;f+=4)cn.slerpFlat(o,0,l,f-u,l,f,h);return o}},Rr=class extends wn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends wn{constructor(t,e,i){super(t,e,i)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ar;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends wn{constructor(t,e,i,r){super(t,e,i,r)}};va.prototype.ValueTypeName="vector";var Ma=class{constructor(t,e,i){let r=this,o=!1,l=0,u=0,h,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){u++,o===!1&&r.onStart!==void 0&&r.onStart(p,l,u),o=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,u),l===u&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,g){return f.push(p,g),this},this.removeHandler=function(p){let g=f.indexOf(p);return g!==-1&&f.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=f.length;g<_;g+=2){let x=f[g],M=f[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hu=new Ma,Sa=class{constructor(t){this.manager=t!==void 0?t:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,o){i.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var oc=new Pe,qh=new X,Zh=new X,Dr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(oc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,l=r?r.z/o.x:1,u=r?r.w/o.y:1,h=r?r.x/o.x:0,f=r?r.y/o.y:0;t.coordinateSystem===bs||t.reversedDepth?e.set(.5*l,0,0,.5*l+h,0,.5*u,0,.5*u+f,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+h,0,.5*u,0,.5*u+f,0,0,.5,.5,0,0,0,1),e.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new X,Go=new cn,Gn=new X,Nr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Go,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Go,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ko,Go,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Go,Gn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yi=new X,Jh=new Pt,$h=new Pt,nn=class extends Nr{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,$h),e.subVectors($h,Jh)}setViewOffset(t,e,i,r,o,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ir*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,o=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let h=l.fullWidth,f=l.fullHeight;o+=l.offsetX*r/h,e-=l.offsetY*i/f,r*=l.width/h,i*=l.height/f}let u=this.filmOffset;u!==0&&(o+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pc=class extends Dr{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Or=class extends Lr{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yi=class extends Nr{constructor(t=-1,e=1,i=1,r=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-t,l=i+t,u=r+e,h=r-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,u-=p*this.view.offsetY,h=u-p*this.view.height}this.projectionMatrix.makeOrthographic(o,l,u,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mc=class extends Dr{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ys=-90,vs=1,Os=class extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nn(ys,vs,t,e);r.layers=this.layers,this.add(r);let o=new nn(ys,vs,t,e);o.layers=this.layers,this.add(o);let l=new nn(ys,vs,t,e);l.layers=this.layers,this.add(l);let u=new nn(ys,vs,t,e);u.layers=this.layers,this.add(u);let h=new nn(ys,vs,t,e);h.layers=this.layers,this.add(h);let f=new nn(ys,vs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,o,l,u,h]=e;for(let f of e)this.remove(f);if(t===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,l,u,h,f,p]=this.children,g=t.getRenderTarget(),_=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let A=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,2,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(i,3,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=A,t.setRenderTarget(i,5,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,_,x),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},ba=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",fp=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",dp="[^"+Zc.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),mp=/(WCOD+)?/.source.replace("WCOD",dp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),xp=new RegExp("^"+pp+mp+gp+_p+"$"),yp=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],gc=class{constructor(t,e,i){let r=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(t){let e=xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);yp.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let l=0;l<o.length;l++){let u=o[l];if(u.name===e||u.uuid===e)return u;let h=i(u.children);if(h)return h}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(i)||Vo.includes(e.objectIndex)||Vo.includes(r)||Vo.includes(o)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let l=t[r];if(l===void 0){let f=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?u=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(l[o]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=gc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);var Kh=new Pe,Fr=class{constructor(t,e,i=0,r=1/0){this.ray=new Hi(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(t,e=!0,i=[]){return _c(t,this,i,e),i.sort(jh),i}intersectObjects(t,e=!0,i=[]){for(let r=0,o=t.length;r<o;r++)_c(t[r],this,i,e);return i.sort(jh),i}};function jh(n,t){return n.distance-t.distance}function _c(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let o=n.children;for(let l=0,u=o.length;l<u;l++)_c(o[l],t,e,!0)}}var Fs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=r,this}};var Ur=class extends Fn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function $c(n,t,e,i){let r=vp(i);switch(e){case Uc:return n*t;case Ia:return n*t/r.components*r.byteLength;case Ra:return n*t/r.components*r.byteLength;case Li:return n*t*2/r.components*r.byteLength;case La:return n*t*2/r.components*r.byteLength;case Bc:return n*t*3/r.components*r.byteLength;case Bn:return n*t*4/r.components*r.byteLength;case Da:return n*t*4/r.components*r.byteLength;case Gr:case Vr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oa:case Ua:return Math.max(n,16)*Math.max(t,8)/4;case Na:case Fa:return Math.max(n,8)*Math.max(t,8)/2;case Ba:case za:case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ka:case Wr:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16;case al:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yr:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vp(n){switch(n){case dn:case Dc:return{byteLength:1,components:1};case zs:case Nc:case An:return{byteLength:2,components:1};case Pa:case Ca:return{byteLength:2,components:4};case Un:case Ea:case pn:return{byteLength:4,components:1};case Oc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ff(){let n=null,t=!1,e=null,i=null;function r(o,l){i=n.requestAnimationFrame(r),e(o,l)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Ep(n){let t=new WeakMap;function e(h,f){let p=h.array,g=h.usage,_=p.byteLength,x=n.createBuffer();n.bindBuffer(f,x),n.bufferData(f,p,g),h.onUploadCallback();let M;if(p instanceof Float32Array)M=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=n.HALF_FLOAT;else if(p instanceof Uint16Array)M=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=n.SHORT;else if(p instanceof Uint32Array)M=n.UNSIGNED_INT;else if(p instanceof Int32Array)M=n.INT;else if(p instanceof Int8Array)M=n.BYTE;else if(p instanceof Uint8Array)M=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function i(h,f,p){let g=f.array,_=f.updateRanges;if(n.bindBuffer(p,h),_.length===0)n.bufferSubData(p,0,g);else{_.sort(r);let x=0;for(let M=1;M<_.length;M++){let A=_[x],y=_[M];y.start<=A.start+A.count+1?A.count=Math.max(A.count,y.start+y.count-A.start):(++x,_[x]=y)}_.length=x+1;for(let M=0,A=_.length;M<A;M++){let y=_[M];n.bufferSubData(p,y.start*g.BYTES_PER_ELEMENT,g,y.start,y.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(h,f){return h.start-f.start}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=t.get(h);f&&(n.deleteBuffer(f.buffer),t.delete(h))}function u(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let p=t.get(h);if(p===void 0)t.set(h,e(h,f));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,h,f),p.version=h.version}}return{get:o,remove:l,update:u}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Op=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fp=`#ifdef USE_BATCHING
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
#endif`,Up=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,Vp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,im="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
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
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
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
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ym=`#ifdef USE_ANISOTROPY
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
#endif`,vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tm=`PhysicalMaterial material;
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
#endif`,wm=`uniform sampler2D dfgLUT;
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
}`,Am=`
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
#endif`,Em=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Im=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Um=`#if defined( USE_POINTS_UV )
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
#endif`,Bm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hm=`#ifdef USE_MORPHTARGETS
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
#endif`,Xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,_g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform float backgroundBlurriness;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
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
}`,Ng=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Xg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,Yg=`#define MATCAP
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
}`,qg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,jg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,t0=`#define TOON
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
}`,e0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,Te={alphahash_fragment:Pp,alphahash_pars_fragment:Cp,alphamap_fragment:Ip,alphamap_pars_fragment:Rp,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Np,aomap_pars_fragment:Op,batching_pars_vertex:Fp,batching_vertex:Up,begin_vertex:Bp,beginnormal_vertex:zp,bsdfs:kp,iridescence_fragment:Gp,bumpmap_pars_fragment:Vp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Yp,color_fragment:qp,color_pars_fragment:Zp,color_pars_vertex:Jp,color_vertex:$p,common:Kp,defaultnormal_vertex:jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:tm,emissivemap_fragment:em,emissivemap_pars_fragment:nm,colorspace_fragment:im,colorspace_pars_fragment:sm,envmap_fragment:rm,envmap_common_pars_fragment:om,envmap_pars_fragment:am,envmap_pars_vertex:lm,envmap_physical_pars_fragment:ym,envmap_vertex:cm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:fm,fog_pars_fragment:dm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:_m,lights_pars_begin:xm,lights_toon_fragment:vm,lights_toon_pars_fragment:Mm,lights_phong_fragment:Sm,lights_phong_pars_fragment:bm,lights_physical_fragment:Tm,lights_physical_pars_fragment:wm,lights_fragment_begin:Am,lights_fragment_maps:Em,lights_fragment_end:Pm,lightprobes_pars_fragment:Cm,logdepthbuf_fragment:Im,logdepthbuf_pars_fragment:Rm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Nm,map_pars_fragment:Om,map_particle_fragment:Fm,map_particle_pars_fragment:Um,metalnessmap_fragment:Bm,metalnessmap_pars_fragment:zm,morphinstance_vertex:km,morphcolor_vertex:Gm,morphnormal_vertex:Vm,morphtarget_pars_vertex:Hm,morphtarget_vertex:Xm,normal_fragment_begin:Wm,normal_fragment_maps:Ym,normal_pars_fragment:qm,normal_pars_vertex:Zm,normal_vertex:Jm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:Qm,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:og,roughnessmap_fragment:ag,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:hg,shadowmap_vertex:ug,shadowmask_pars_fragment:fg,skinbase_vertex:dg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:_g,specularmap_pars_fragment:xg,tonemapping_fragment:yg,tonemapping_pars_fragment:vg,transmission_fragment:Mg,transmission_pars_fragment:Sg,uv_pars_fragment:bg,uv_pars_vertex:Tg,uv_vertex:wg,worldpos_vertex:Ag,background_vert:Eg,background_frag:Pg,backgroundCube_vert:Cg,backgroundCube_frag:Ig,cube_vert:Rg,cube_frag:Lg,depth_vert:Dg,depth_frag:Ng,distance_vert:Og,distance_frag:Fg,equirect_vert:Ug,equirect_frag:Bg,linedashed_vert:zg,linedashed_frag:kg,meshbasic_vert:Gg,meshbasic_frag:Vg,meshlambert_vert:Hg,meshlambert_frag:Xg,meshmatcap_vert:Wg,meshmatcap_frag:Yg,meshnormal_vert:qg,meshnormal_frag:Zg,meshphong_vert:Jg,meshphong_frag:$g,meshphysical_vert:Kg,meshphysical_frag:jg,meshtoon_vert:Qg,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},Kr=class extends $e{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new pr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ti(5,5,5),o=new Tn({name:"CubemapFromEquirect",uniforms:Qi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ke,blending:ui});o.uniforms.tEquirect.value=e;let l=new Ce(r,o),u=e.minFilter;return e.minFilter===$i&&(e.minFilter=ln),new Os(1,10,this).update(t,l),e.minFilter=u,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let o=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,r);t.setRenderTarget(o)}},dl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Os(1,10,null),this._boxMesh=new Ce(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===fi||t.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pl(n,t,e){return new Kr(n,{minFilter:$i,generateMipmaps:t,type:An,colorSpace:lr,depthBuffer:e})}function Vs(n,t,e){return new Tn({name:n,uniforms:t,vertexShader:Te.cube_vert,fragmentShader:e,side:Ke,blending:ui,depthTest:!1,depthWrite:!1})}function Xu(n){return Vs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wu(n){return Vs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a0=256,Yu=256,l0=512,Qc=class{constructor(t){this._cubeMapGenerator=new dl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(Zr(6/o),16),a0),u=Math.min(2*l,Yu),h=2/u,f=2/l,p=Math.max(Math.sqrt(Math.max(o*o-f*f/3-h*h/6,0)),.25*f);i!==null&&i.width!==l&&(i.dispose(),i=null),i===null&&(i=pl(l,!1,!1),i.texture.minFilter=ln);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=c0());let _=this._blurMaterial.uniforms;return _.envMap.value=g.texture,_.falloff.value=-.5/(p*p),_.level.value=Math.log2(g.width/u),_.sourceSize.value=u,_.radius.value=l>16?Math.ceil(4*p/h):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===fi||t.mapping===Ri?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(Zr(r),Yu),l0);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pl(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function c0(){return Vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ne={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Qn={basic:{uniforms:sn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:sn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:sn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:sn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:sn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new _e(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:sn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:sn([ne.points,ne.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:sn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:sn([ne.common,ne.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:sn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:sn([ne.sprite,ne.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:sn([ne.common,ne.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:sn([ne.lights,ne.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Qn.physical={uniforms:sn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var ul={r:0,b:0,g:0},h0=new Pe,df=new ve;df.set(-1,0,0,0,1,0,0,0,1);function u0(n,t,e,i,r,o){let l=new _e(0),u=r===!0?0:1,h,f,p=null,g=0,_=null,x=new WeakMap,M=null;function A(D){let E=D.isScene===!0?D.background:null;if(E&&E.isTexture){let S=E.mapping;(S===fi||S===Ri||S===zr||S===kr)&&D.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=y(D):E=t.get(E)}return E}function y(D){let E=D.background,S=x.get(D);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},x.set(D,S));let R=D.backgroundBlurriness;if(S.texture!==E||S.version!==E.pmremVersion||S.blurriness!==R){let z=E.image;if(!(z&&(E.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;M===null&&(M=new Qc(n)),S.renderTarget=M.fromTexture(E,R,S.renderTarget),S.texture!==E&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),E.addEventListener("dispose",S.onTextureDispose),S.texture=E),S.version=E.pmremVersion,S.blurriness=R}return S.renderTarget.texture}function v(D){let E=!1,S=A(D);S===null?O(l,u):S&&S.isColor&&(O(S,1),E=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function P(D,E){let S=A(E);S&&S.isCubeTexture?(f===void 0&&(f=new Ce(new Ti(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Qi(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,z,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(df),f.material.toneMapped=Ae.getTransfer(S.colorSpace)!==Re,(p!==S||g!==S.version||_!==n.toneMapping)&&(f.material.needsUpdate=!0,p=S,g=S.version,_=n.toneMapping),f.layers.enableAll(),D.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Ce(new Zn(2,2),new Tn({name:"BackgroundMaterial",uniforms:Qi(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=Ae.getTransfer(S.colorSpace)!==Re,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||g!==S.version||_!==n.toneMapping)&&(h.material.needsUpdate=!0,p=S,g=S.version,_=n.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null))}function O(D,E){D.getRGB(ul,qc(n)),e.buffers.color.setClear(ul.r,ul.g,ul.b,E,o)}function I(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),x=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return l},setClearColor:function(D,E=1){l.set(D),u=E,O(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(D){u=D,O(l,u)},render:v,addToRenderList:P,dispose:I}}function f0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=_(null),o=r,l=!1;function u(W,Y,U,Z,Q){let st=!1,$=g(W,Z,U,Y);o!==$&&(o=$,f(o.object)),st=x(W,Z,U,Q),st&&M(W,Z,U,Q),Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(st||l)&&(l=!1,I(W,Y,U,Z),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function h(){return n.createVertexArray()}function f(W){return n.bindVertexArray(W)}function p(W){return n.deleteVertexArray(W)}function g(W,Y,U,Z){let Q=Z.wireframe===!0,st=i[Y.id];st===void 0&&(st={},i[Y.id]=st);let $=W.isInstancedMesh===!0?W.id:0,ot=st[$];ot===void 0&&(ot={},st[$]=ot);let it=ot[U.id];it===void 0&&(it={},ot[U.id]=it);let ft=it[Q];return ft===void 0&&(ft=_(h()),it[Q]=ft),ft}function _(W){let Y=[],U=[],Z=[];for(let Q=0;Q<e;Q++)Y[Q]=0,U[Q]=0,Z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:U,attributeDivisors:Z,object:W,attributes:{},index:null}}function x(W,Y,U,Z){let Q=o.attributes,st=Y.attributes,$=0,ot=U.getAttributes();for(let it in ot)if(ot[it].location>=0){let Ct=Q[it],Ot=st[it];if(Ot===void 0&&(it==="instanceMatrix"&&W.instanceMatrix&&(Ot=W.instanceMatrix),it==="instanceColor"&&W.instanceColor&&(Ot=W.instanceColor)),Ct===void 0||Ct.attribute!==Ot||Ot&&Ct.data!==Ot.data)return!0;$++}return o.attributesNum!==$||o.index!==Z}function M(W,Y,U,Z){let Q={},st=Y.attributes,$=0,ot=U.getAttributes();for(let it in ot)if(ot[it].location>=0){let Ct=st[it];Ct===void 0&&(it==="instanceMatrix"&&W.instanceMatrix&&(Ct=W.instanceMatrix),it==="instanceColor"&&W.instanceColor&&(Ct=W.instanceColor));let Ot={};Ot.attribute=Ct,Ct&&Ct.data&&(Ot.data=Ct.data),Q[it]=Ot,$++}o.attributes=Q,o.attributesNum=$,o.index=Z}function A(){let W=o.newAttributes;for(let Y=0,U=W.length;Y<U;Y++)W[Y]=0}function y(W){v(W,0)}function v(W,Y){let U=o.newAttributes,Z=o.enabledAttributes,Q=o.attributeDivisors;U[W]=1,Z[W]===0&&(n.enableVertexAttribArray(W),Z[W]=1),Q[W]!==Y&&(n.vertexAttribDivisor(W,Y),Q[W]=Y)}function P(){let W=o.newAttributes,Y=o.enabledAttributes;for(let U=0,Z=Y.length;U<Z;U++)Y[U]!==W[U]&&(n.disableVertexAttribArray(U),Y[U]=0)}function O(W,Y,U,Z,Q,st,$){$===!0?n.vertexAttribIPointer(W,Y,U,Q,st):n.vertexAttribPointer(W,Y,U,Z,Q,st)}function I(W,Y,U,Z){A();let Q=Z.attributes,st=U.getAttributes(),$=Y.defaultAttributeValues;for(let ot in st){let it=st[ot];if(it.location>=0){let ft=Q[ot];if(ft===void 0&&(ot==="instanceMatrix"&&W.instanceMatrix&&(ft=W.instanceMatrix),ot==="instanceColor"&&W.instanceColor&&(ft=W.instanceColor)),ft!==void 0){let Ct=ft.normalized,Ot=ft.itemSize,et=t.get(ft);if(et===void 0)continue;let q=et.buffer,St=et.type,It=et.bytesPerElement,Ht=St===n.INT||St===n.UNSIGNED_INT||ft.gpuType===Ea;if(ft.isInterleavedBufferAttribute){let Et=ft.data,Vt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,se=ft.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Dt=0;Dt<it.locationSize;Dt++)v(it.location+Dt,Et.meshPerAttribute);W.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Dt=0;Dt<it.locationSize;Dt++)y(it.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Dt=0;Dt<it.locationSize;Dt++)O(it.location+Dt,Ot/it.locationSize,St,Ct,Vt*It,(se+Ot/it.locationSize*Dt)*It,Ht)}else{if(ft.isInstancedBufferAttribute){for(let Et=0;Et<it.locationSize;Et++)v(it.location+Et,ft.meshPerAttribute);W.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Et=0;Et<it.locationSize;Et++)y(it.location+Et);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Et=0;Et<it.locationSize;Et++)O(it.location+Et,Ot/it.locationSize,St,Ct,Ot*It,Ot/it.locationSize*Et*It,Ht)}}else if($!==void 0){let Ct=$[ot];if(Ct!==void 0)switch(Ct.length){case 2:n.vertexAttrib2fv(it.location,Ct);break;case 3:n.vertexAttrib3fv(it.location,Ct);break;case 4:n.vertexAttrib4fv(it.location,Ct);break;default:n.vertexAttrib1fv(it.location,Ct)}}}}P()}function D(){z();for(let W in i){let Y=i[W];for(let U in Y){let Z=Y[U];for(let Q in Z){let st=Z[Q];for(let $ in st)p(st[$].object),delete st[$];delete Z[Q]}}delete i[W]}}function E(W){if(i[W.id]===void 0)return;let Y=i[W.id];for(let U in Y){let Z=Y[U];for(let Q in Z){let st=Z[Q];for(let $ in st)p(st[$].object),delete st[$];delete Z[Q]}}delete i[W.id]}function S(W){for(let Y in i){let U=i[Y];for(let Z in U){let Q=U[Z];if(Q[W.id]===void 0)continue;let st=Q[W.id];for(let $ in st)p(st[$].object),delete st[$];delete Q[W.id]}}}function R(W){for(let Y in i){let U=i[Y],Z=W.isInstancedMesh===!0?W.id:0,Q=U[Z];if(Q!==void 0){for(let st in Q){let $=Q[st];for(let ot in $)p($[ot].object),delete $[ot];delete Q[st]}delete U[Z],Object.keys(U).length===0&&delete i[Y]}}}function z(){F(),l=!0,o!==r&&(o=r,f(o.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:u,reset:z,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfObject:R,releaseStatesOfProgram:S,initAttributes:A,enableAttribute:y,disableUnusedAttributes:P}}function d0(n,t,e){let i;function r(h){i=h}function o(h,f){n.drawArrays(i,h,f),e.update(f,i,1)}function l(h,f,p){p!==0&&(n.drawArraysInstanced(i,h,f,p),e.update(f,i,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,p);let _=0;for(let x=0;x<p;x++)_+=f[x];e.update(_,i,1)}this.setMode=r,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function p0(n,t,e,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(S){return!(S!==Bn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(S){let R=S===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==dn&&S!==pn&&!R&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=h(f);p!==f&&(me("WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),P=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),O=n.getParameter(n.MAX_VARYING_VECTORS),I=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:M,maxTextureSize:A,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:P,maxVaryings:O,maxFragmentUniforms:I,maxSamples:D,samples:E}}function m0(n){let t=this,e=null,i=0,r=!1,o=!1,l=new on,u=new ve,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let x=g.length!==0||_||i!==0||r;return r=_,i=g.length,x},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,_){e=p(g,_,0)},this.setState=function(g,_,x){let M=g.clippingPlanes,A=g.clipIntersection,y=g.clipShadows,v=n.get(g);if(!r||M===null||M.length===0||o&&!y)o?p(null):f();else{let P=o?0:i,O=P*4,I=v.clippingState||null;h.value=I,I=p(M,_,O,x);for(let D=0;D!==O;++D)I[D]=e[D];v.clippingState=I,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function f(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(g,_,x,M){let A=g!==null?g.length:0,y=null;if(A!==0){if(y=h.value,M!==!0||y===null){let v=x+A*4,P=_.matrixWorldInverse;u.getNormalMatrix(P),(y===null||y.length<v)&&(y=new Float32Array(v));for(let O=0,I=x;O!==A;++O,I+=4)l.copy(g[O]).applyMatrix4(P,u),l.normal.toArray(y,I),y[I+3]=l.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,y}}var qu=256,g0=3,_0=20,pf=256,mf=16,x0=3,y0=new X,v0=new _e,Gs=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,o={}){let{size:l=256,position:u=y0}=o,h=this._renderer;this._setSize(l);let f=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=h.autoClear,_=h.autoClearColor,x=h.autoClearDepth,M=h.autoClearStencil,A=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,A===null&&(t.background=h.getClearColor(v0));let y=new Os(i,r,p);return y.position.copy(u),y.update(h,t),h.autoClear=g,h.autoClearColor=_,h.autoClearDepth=x,h.autoClearStencil=M,t.background=A,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qu,Zr(t))}_fromTexture(t,e){t.mapping===fi||t.mapping===Ri?this._setSize(t.image.length===0?qu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=pl(t,!1,!1),i=Math.log2(t)-g0;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M0(),this._integrationMaterial=S0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/mf);for(let l=0;l<=i;l++){let u=n.lodToRoughness(l,i);if(l>i-x0)o.roughness.value=u,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let h=u>0?Math.log2(e)+.5*Math.log2(6/(pf*Math.pow(u,4)))+.5:0;r.roughness.value=u,r.lodBias.value=h,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b0());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,i)}};function M0(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pf}u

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
	`)}function S0(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mf}},`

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
	`)}function b0(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_0}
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
	`)}function T0(n){let t=new WeakMap,e=new WeakMap,i=null;function r(_,x=!1){return _==null?null:x?l(_):o(_)}function o(_){if(_&&_.isTexture){let x=_.mapping;if(x===zr||x===kr)if(t.has(_)){let M=t.get(_).texture;return u(M,_.mapping)}else{let M=_.image;if(M&&M.height>0){let A=new Kr(M.height);return A.fromEquirectangularTexture(n,_),t.set(_,A),_.addEventListener("dispose",f),u(A.texture,_.mapping)}else return null}}return _}function l(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){let x=_.mapping,M=x===zr||x===kr,A=x===fi||x===Ri;if(M||A){let y=e.get(_),v=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==v)return i===null&&(i=new Gs(n)),y=M?i.fromEquirectangular(_,y):i.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,e.set(_,y),y.texture;if(y!==void 0)return y.texture;{let P=_.image;return M&&P&&P.height>0||A&&P&&h(P)?(i===null&&(i=new Gs(n)),y=M?i.fromEquirectangular(_):i.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,e.set(_,y),_.addEventListener("dispose",p),y.texture):null}}}return _}function u(_,x){return x===zr?_.mapping=fi:x===kr&&(_.mapping=Ri),_}function h(_){let x=0,M=6;for(let A=0;A<M;A++)_[A]!==void 0&&x++;return x===M}function f(_){let x=_.target;x.removeEventListener("dispose",f);let M=t.get(x);M!==void 0&&(t.delete(x),M.dispose())}function p(_){let x=_.target;x.removeEventListener("dispose",p);let M=e.get(x);M!==void 0&&(e.delete(x),M.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function w0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Hn("WebGLRenderer: "+i+" extension not supported."),r}}}function A0(n,t,e,i){let r={},o=new WeakMap,l=new FinalizationRegistry(M=>delete r[M]);function u(M){h(M.target)}function h(M){M.index!==null&&t.remove(M.index);for(let y in M.attributes)t.remove(M.attributes[y]);M.removeEventListener("dispose",u),delete r[M.id],l.unregister(M);let A=o.get(M);A&&(t.remove(A),o.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function f(M,A){return r[A.id]!==void 0||(A.addEventListener("dispose",u),r[A.id]=new WeakRef(A),l.register(A,A.id,A),e.memory.geometries++),A}function p(M){let A=M.attributes;for(let y in A)t.update(A[y],n.ARRAY_BUFFER)}function g(M){let A=M.index,y=M.attributes.position,v=0;if(y===void 0)return;let P=A!==null?A.count:y.count-1,O=y.count>=65535?Is:Cs,I=new O(Math.ceil(P/3)*6,1),D=I.array;if(A!==null){let S=A.array;v=A.version;for(let R=0,z=0;R<P;R+=3){let F=S[R+0],W=S[R+1],Y=S[R+2];D[z++]=F,D[z++]=W,D[z++]=W,D[z++]=Y,D[z++]=Y,D[z++]=F}}else{v=y.version;for(let S=0,R=0;S<P;S+=3){let z=S+0,F=S+1,W=S+2;D[R++]=z,D[R++]=F,D[R++]=F,D[R++]=W,D[R++]=W,D[R++]=z}}I.version=v;let E=o.get(M);E&&t.remove(E),o.set(M,I)}function _(M){let A=o.get(M);if(A){let y=M.index;y!==null&&A.version<y.version&&g(M)}else g(M);return o.get(M)}function x(){for(let M in r){let A=r[M].deref();A!==void 0&&h(A)}}return{get:f,update:p,getWireframeAttribute:_,dispose:x}}function E0(n,t,e){let i;function r(g){i=g}let o,l;function u(g){o=g.type,l=g.bytesPerElement}function h(g,_){n.drawElements(i,_,o,g*l),e.update(_,i,1)}function f(g,_,x){x!==0&&(n.drawElementsInstanced(i,_,o,g*l,x),e.update(_,i,x))}function p(g,_,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,o,g,0,x);let A=0;for(let y=0;y<x;y++)A+=_[y];e.update(A,i,1)}this.setMode=r,this.setIndex=u,this.render=h,this.renderInstances=f,this.renderMultiDraw=p}function P0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,l,u){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=u*(o/3);break;case n.LINES:e.lines+=u*(o/2);break;case n.LINE_STRIP:e.lines+=u*(o-1);break;case n.LINE_LOOP:e.lines+=u*o;break;case n.POINTS:e.points+=u*o;break;default:fe("WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function C0(n,t,e){let i=new WeakMap,r=new Ne;function o(l,u,h){let f=l.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0,_=i.get(u);if(_===void 0||_.count!==g){let z=function(){S.dispose(),i.delete(u),u.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();let x=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,A=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],v=u.morphAttributes.normal||[],P=u.morphAttributes.color||[],O=0;x===!0&&(O=1),M===!0&&(O=2),A===!0&&(O=3);let I=u.attributes.position.count*O,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let E=new Float32Array(I*D*4*g),S=new ur(E,I,D,g);S.type=pn,S.needsUpdate=!0;let R=O*4;for(let F=0;F<g;F++){let W=y[F],Y=v[F],U=P[F],Z=I*D*4*F;for(let Q=0;Q<W.count;Q++){let st=Q*R;x===!0&&(r.fromBufferAttribute(W,Q),E[Z+st+0]=r.x,E[Z+st+1]=r.y,E[Z+st+2]=r.z,E[Z+st+3]=0),M===!0&&(r.fromBufferAttribute(Y,Q),E[Z+st+4]=r.x,E[Z+st+5]=r.y,E[Z+st+6]=r.z,E[Z+st+7]=0),A===!0&&(r.fromBufferAttribute(U,Q),E[Z+st+8]=r.x,E[Z+st+9]=r.y,E[Z+st+10]=r.z,E[Z+st+11]=U.itemSize===4?r.w:1)}}_={count:g,texture:S,size:new Pt(I,D)},i.set(u,_),u.addEventListener("dispose",z)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let x=0;for(let A=0;A<f.length;A++)x+=f[A];let M=u.morphTargetsRelative?1:1-x;h.getUniforms().setValue(n,"morphTargetBaseInfluence",M),h.getUniforms().setValue(n,"morphTargetInfluences",f)}h.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}return{update:o}}function I0(n,t,e,i,r){let o=new WeakMap;function l(f){let p=r.render.frame,g=f.geometry,_=t.get(f,g);if(o.get(_)!==p&&(t.update(_),o.set(_,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),o.get(f)!==p&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return _}function u(){o=new WeakMap}function h(f){let p=f.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:l,dispose:u}}var R0={[wc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Pc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Br]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function L0(n,t,e,i,r,o){let l=new $e(t,e,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,h=null,f=null,p=new ke;p.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new xe([0,2,0,0,2,0],2));let g=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new Ce(p,g),x=new Yi(-1,1,1,-1,0,1),M=null,A=null,y=!1,v,P=null,O=[],I=!1,D=performance.now();this.setSize=function(E,S){l.setSize(E,S),u!==null&&u.setSize(E,S),h!==null&&h.setSize(E,S);for(let R=0;R<O.length;R++){let z=O[R];z.setSize&&z.setSize(E,S)}},this.setEffects=function(E){O=E,I=O.length>0&&O[0].isRenderPass===!0;let S=l.width,R=l.height;O.length>0&&u===null&&(u=new $e(S,R,{type:An,depthBuffer:!1,stencilBuffer:!1}),h=new $e(S,R,{type:An,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&O.some(F=>F.needsDepthTexture===!0);z!==(l.depthTexture!==null)&&(z===!0&&f===null&&(f=new li(S,R),o===!0&&(f.format=Kn,f.type=Ki)),l.dispose(),l.depthTexture=z?f:null,l.resolveDepthBuffer=z,l.storeMultisampledDepthBuffer=z);for(let F=0;F<O.length;F++){let W=O[F];W.setSize&&W.setSize(S,R),z&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(f)}},this.begin=function(E,S){if(y||E.toneMapping===$n&&O.length===0)return!1;if(P=S,S!==null){let R=S.width,z=S.height;(l.width!==R||l.height!==z)&&this.setSize(R,z)}return I===!1&&E.setRenderTarget(l),v=E.toneMapping,E.toneMapping=$n,!0},this.hasRenderPass=function(){return I},this.end=function(E){E.toneMapping=v,y=!0;let S=performance.now(),R=(S-D)/1e3;D=S;let z=l,F=u;for(let W=0;W<O.length;W++){let Y=O[W];Y.enabled!==!1&&(Y.render(E,F,z,R),Y.needsSwap!==!1&&(z=F,F=F===u?h:u))}if(M!==E.outputColorSpace||A!==E.toneMapping){M=E.outputColorSpace,A=E.toneMapping,g.defines={},Ae.getTransfer(M)===Re&&(g.defines.SRGB_TRANSFER="");let W=R0[A];W&&(g.defines[W]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=z.texture,E.setRenderTarget(P),E.render(_,x),P=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),p.dispose(),g.dispose()}}var gf=new hn,_f=new li(1,1),xf=new mr(1),yf=new ur,vf=new na,Mf=new pr,Zu=[],Ju=[],$u=new Float32Array(16),Ku=new Float32Array(9),ju=new Float32Array(4);function Hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,o=Zu[r];if(o===void 0&&(o=new Float32Array(r),Zu[r]=o),t!==0){i.toArray(o,0);for(let l=1,u=0;l!==t;++l)u+=e,n[l].toArray(o,u)}return o}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gl(n,t){let e=Ju[t];e===void 0&&(e=new Int32Array(t),Ju[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function D0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function N0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function F0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function U0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(We(e,i))return;ju.set(i),n.uniformMatrix2fv(this.addr,!1,ju),Ye(e,i)}}function B0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(We(e,i))return;Ku.set(i),n.uniformMatrix3fv(this.addr,!1,Ku),Ye(e,i)}}function z0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(We(e,i))return;$u.set(i),n.uniformMatrix4fv(this.addr,!1,$u),Ye(e,i)}}function k0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function X0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function _l(n){return n.version===0&&(n.compareFunction=Gc,n.needsUpdate=!0),n}function Z0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=_l(_f):o=gf,e.setTexture2D(t||o,r)}function J0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||vf,r)}function $0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=_l(xf):o=Mf,e.setTextureCube(t||o,r)}function K0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||yf,r)}function j0(n){switch(n){case 5126:return D0;case 35664:return N0;case 35665:return O0;case 35666:return F0;case 35674:return U0;case 35675:return B0;case 35676:return z0;case 5124:case 35670:return k0;case 35667:case 35671:return G0;case 35668:case 35672:return V0;case 35669:case 35673:return H0;case 5125:return X0;case 36294:return W0;case 36295:return Y0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return K0}}function Q0(n,t){n.uniform1fv(this.addr,t)}function t_(n,t){let e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function e_(n,t){let e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function n_(n,t){let e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function i_(n,t){let e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function s_(n,t){let e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function r_(n,t){let e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function o_(n,t){n.uniform1iv(this.addr,t)}function a_(n,t){n.uniform2iv(this.addr,t)}function l_(n,t){n.uniform3iv(this.addr,t)}function c_(n,t){n.uniform4iv(this.addr,t)}function h_(n,t){n.uniform1uiv(this.addr,t)}function u_(n,t){n.uniform2uiv(this.addr,t)}function f_(n,t){n.uniform3uiv(this.addr,t)}function d_(n,t){n.uniform4uiv(this.addr,t)}function p_(n,t,e){let i=this.cache,r=t.length,o=gl(e,r);We(i,o)||(n.uniform1iv(this.addr,o),Ye(i,o));let l;this.type===n.SAMPLER_2D_SHADOW?l=_l(_f):l=gf;for(let u=0;u!==r;++u)e.setTexture2D(t[u]||l,o[u])}function m_(n,t,e){let i=this.cache,r=t.length,o=gl(e,r);We(i,o)||(n.uniform1iv(this.addr,o),Ye(i,o));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||vf,o[l])}function g_(n,t,e){let i=this.cache,r=t.length,o=gl(e,r);We(i,o)||(n.uniform1iv(this.addr,o),Ye(i,o));let l;this.type===n.SAMPLER_CUBE_SHADOW?l=_l(xf):l=Mf;for(let u=0;u!==r;++u)e.setTextureCube(t[u]||l,o[u])}function __(n,t,e){let i=this.cache,r=t.length,o=gl(e,r);We(i,o)||(n.uniform1iv(this.addr,o),Ye(i,o));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||yf,o[l])}function x_(n){switch(n){case 5126:return Q0;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}var th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}},eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x_(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let o=0,l=r.length;o!==l;++o){let u=r[o];u.setValue(t,e[u.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Qu(n,t){n.seq.push(t),n.map[t.id]=t}function y_(n,t,e){let i=n.name,r=i.length;for(Kc.lastIndex=0;;){let o=Kc.exec(i),l=Kc.lastIndex,u=o[1],h=o[2]==="]",f=o[3];if(h&&(u=u|0),f===void 0||f==="["&&l+2===r){Qu(e,f===void 0?new th(u,n,t):new eh(u,n,t));break}else{let g=e.map[u];g===void 0&&(g=new nh(u),Qu(e,g)),e=g}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){let u=t.getActiveUniform(e,l),h=t.getUniformLocation(e,u.name);y_(u,h,this)}let r=[],o=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(l):o.push(l);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,i,r){let o=this.map[e];o!==void 0&&o.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let o=0,l=e.length;o!==l;++o){let u=e[o],h=i[u.id];h.needsUpdate!==!1&&u.setValue(t,h.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,o=t.length;r!==o;++r){let l=t[r];l.id in e&&i.push(l)}return i}};function tf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var v_=37297,M_=0;function S_(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let l=r;l<o;l++){let u=l+1;i.push(`${u===t?">":" "} ${u}: ${e[l]}`)}return i.join(`
`)}var ef=new ve;function b_(n){Ae._getMatrix(ef,Ae.workingColorSpace,n);let t=`mat3( ${ef.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case cr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let u=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+S_(n.getShaderSource(t),u)}else return o}function T_(n,t){let e=b_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[wc]:"Linear",[Ac]:"Reinhard",[Ec]:"Cineon",[Pc]:"ACESFilmic",[Ic]:"AgX",[Br]:"Neutral",[Cc]:"Custom"};function A_(n,t){let e=w_[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fl=new X;function E_(){Ae.getLuminanceCoefficients(fl);let n=fl.x.toFixed(4),t=fl.y.toFixed(4),e=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function C_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function I_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(t,r),l=o.name,u=1;o.type===n.FLOAT_MAT2&&(u=2),o.type===n.FLOAT_MAT3&&(u=3),o.type===n.FLOAT_MAT4&&(u=4),e[l]={type:o.type,location:n.getAttribLocation(t,l),locationSize:u}}return e}function $r(n){return n!==""}function sf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(n){return n.replace(R_,L_)}function L_(n,t){let e=Te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ih(e)}var D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(n){return n.replace(D_,N_)}function N_(n,t,e,i){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function af(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var O_={[qi]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function F_(n){return O_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U_={[Ri]:"ENVMAP_MODE_REFRACTION"};function B_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z_={[wa]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function k_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":z_[n.combine]||"ENVMAP_BLENDING_NONE"}function G_(n,t,e,i){let r=n.getContext(),o=e.defines,l=e.vertexShader,u=e.fragmentShader,h=F_(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=B_(e),g=k_(e),_=P_(e),x=C_(o),M=r.createProgram(),A,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($r).join(`
`),A.length>0&&(A+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($r).join(`
`),y.length>0&&(y+=`
`)):(A=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),y=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Te.tonemapping_pars_fragment:"",e.toneMapping!==$n?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,T_("linearToOutputTexel",e.outputColorSpace),E_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),l=ih(l),l=sf(l,e),l=rf(l,e),u=ih(u),u=sf(u,e),u=rf(u,e),l=of(l),u=of(u),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,A=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,y=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let P=v+A+l,O=v+y+u,I=tf(r,r.VERTEX_SHADER,P),D=tf(r,r.FRAGMENT_SHADER,O);r.attachShader(M,I),r.attachShader(M,D),e.index0AttributeName!==void 0?r.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function E(F){if(n.debug.checkShaderErrors){let W=r.getProgramInfoLog(M)||"",Y=r.getShaderInfoLog(I)||"",U=r.getShaderInfoLog(D)||"",Z=W.trim(),Q=Y.trim(),st=U.trim(),$=!0,ot=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,I,D);else{let it=nf(r,I,"vertex"),ft=nf(r,D,"fragment");fe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Z+`
`+it+`
`+ft)}else Z!==""?me("WebGLProgram: Program Info Log:",Z):(Q===""||st==="")&&(ot=!1);ot&&(F.diagnostics={runnable:$,programLog:Z,vertexShader:{log:Q,prefix:A},fragmentShader:{log:st,prefix:y}})}r.deleteShader(I),r.deleteShader(D),S=new ks(r,M),R=I_(r,M)}let S;this.getUniforms=function(){return S===void 0&&E(this),S};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(M,v_)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=I,this.fragmentShader=D,this}var V_=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rh(t),e.set(t,i)),i}},rh=class{constructor(t){this.id=V_++,this.code=t,this.usedTimes=0}};function H_(n){return n===Li||n===Wr||n===Yr}function X_(n,t,e,i,r,o){let l=new Es,u=new sh,h=new Set,f=[],p=new Map,g=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function M(S,R,z,F,W,Y){let U=F.fog,Z=W.geometry,Q=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,st=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,$=t.get(S.envMap||Q,st),ot=_[S.type],it=i.precision;S.precision!==null&&(it=i.getMaxPrecision(S.precision),it!==S.precision&&me("WebGLProgram.getParameters:",S.precision,"not supported, using",it,"instead."));let ft=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ct=ft!==void 0?ft.length:0,Ot=0;Z.morphAttributes.position!==void 0&&(Ot=1),Z.morphAttributes.normal!==void 0&&(Ot=2),Z.morphAttributes.color!==void 0&&(Ot=3);let et,q,St,It;if(ot){let lt=Qn[ot];et=lt.vertexShader,q=lt.fragmentShader}else{et=S.vertexShader,q=S.fragmentShader;let lt=u.getVertexShaderStage(S),Xt=u.getFragmentShaderStage(S);u.update(S,lt,Xt),St=lt.id,It=Xt.id}let Ht=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Vt=W.isInstancedMesh===!0,se=W.isBatchedMesh===!0,Dt=!!S.map,zt=!!S.matcap,Jt=!!$,ht=Jt&&$.isPMREMTexture===!0,mt=!!S.aoMap,bt=!!S.lightMap,qt=!!S.bumpMap&&S.wireframe===!1,At=!!S.normalMap,ie=!!S.displacementMap,Zt=!!S.emissiveMap,he=!!S.metalnessMap,ue=!!S.roughnessMap,ge=S.anisotropy>0,w=S.clearcoat>0,ct=S.diffuseRoughness>0,nt=S.dispersion>0,j=S.retroreflectivity>0,K=S.iridescence>0,Ut=S.sheen>0,pt=S.transmission>0,kt=ge&&!!S.anisotropyMap,N=w&&!!S.clearcoatMap,T=w&&!!S.clearcoatNormalMap,tt=w&&!!S.clearcoatRoughnessMap,wt=ct&&!!S.diffuseRoughnessMap,xt=K&&!!S.iridescenceMap,Gt=K&&!!S.iridescenceThicknessMap,Bt=Ut&&!!S.sheenColorMap,_t=Ut&&!!S.sheenRoughnessMap,yt=!!S.specularMap,Yt=!!S.specularColorMap,ee=!!S.specularIntensityMap,G=pt&&!!S.transmissionMap,vt=pt&&!!S.thicknessMap,Ft=!!S.gradientMap,Wt=!!S.alphaMap,$t=S.alphaTest>0,Qt=!!S.alphaHash,H=!!S.extensions,V=$n;S.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(V=n.toneMapping);let Mt=ht?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,dt={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:et,fragmentShader:q,defines:S.defines,customVertexShaderID:St,customFragmentShaderID:It,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:it,batching:se,batchingColor:se&&W._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&W.instanceColor!==null,instancingMorph:Vt&&W.morphTexture!==null,outputColorSpace:Ht===null?n.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Dt,matcap:zt,envMap:Jt,envMapMode:Jt&&$.mapping,envMapPMREM:ht,envMapMaxLod:ht?Mt.length-1:null,envMapSize:ht?Mt[0].width:null,aoMap:mt,lightMap:bt,bumpMap:qt,normalMap:At,displacementMap:ie,emissiveMap:Zt,normalMapObjectSpace:At&&S.normalMapType===Su,normalMapTangentSpace:At&&S.normalMapType===qr,packedNormalMap:At&&S.normalMapType===qr&&H_(S.normalMap.format),metalnessMap:he,roughnessMap:ue,anisotropy:ge,anisotropyMap:kt,clearcoat:w,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:ct,diffuseRoughnessMap:wt,dispersion:nt,retroreflection:j,iridescence:K,iridescenceMap:xt,iridescenceThicknessMap:Gt,sheen:Ut,sheenColorMap:Bt,sheenRoughnessMap:_t,specularMap:yt,specularColorMap:Yt,specularIntensityMap:ee,transmission:pt,transmissionMap:G,thicknessMap:vt,gradientMap:Ft,opaque:S.transparent===!1&&S.blending===Bs&&S.alphaToCoverage===!1,alphaMap:Wt,alphaTest:$t,alphaHash:Qt,combine:S.combine,mapUv:Dt&&x(S.map.channel),aoMapUv:mt&&x(S.aoMap.channel),lightMapUv:bt&&x(S.lightMap.channel),bumpMapUv:qt&&x(S.bumpMap.channel),normalMapUv:At&&x(S.normalMap.channel),displacementMapUv:ie&&x(S.displacementMap.channel),emissiveMapUv:Zt&&x(S.emissiveMap.channel),metalnessMapUv:he&&x(S.metalnessMap.channel),roughnessMapUv:ue&&x(S.roughnessMap.channel),anisotropyMapUv:kt&&x(S.anisotropyMap.channel),clearcoatMapUv:N&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&x(S.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:_t&&x(S.sheenRoughnessMap.channel),specularMapUv:yt&&x(S.specularMap.channel),specularColorMapUv:Yt&&x(S.specularColorMap.channel),specularIntensityMapUv:ee&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:vt&&x(S.thicknessMap.channel),alphaMapUv:Wt&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(At||ge),vertexNormals:!!Z.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Z.attributes.uv&&(Dt||Wt),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||Z.attributes.normal===void 0&&At===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Et,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Ot,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(lt=>lt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:V,decodeVideoTexture:Dt&&S.map.isVideoTexture===!0&&Ae.getTransfer(S.map.colorSpace)===Re,decodeVideoTextureEmissive:Zt&&S.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(S.emissiveMap.colorSpace)===Re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===je,flipSided:S.side===Ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:H&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&S.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dt.vertexUv1s=h.has(1),dt.vertexUv2s=h.has(2),dt.vertexUv3s=h.has(3),h.clear(),dt}function A(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)R.push(z),R.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(y(R,S),v(R,S)),R.push(S.customProgramCacheKey),R.join()}function y(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapPMREM),S.push(R.envMapMaxLod),S.push(R.envMapSize),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.diffuseRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.numSunLights),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numSunLightShadows),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbeGrids),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function v(S,R){l.disableAll(),R.instancing&&l.enable(0),R.instancingColor&&l.enable(1),R.instancingMorph&&l.enable(2),R.matcap&&l.enable(3),R.envMap&&l.enable(4),R.normalMapObjectSpace&&l.enable(5),R.normalMapTangentSpace&&l.enable(6),R.clearcoat&&l.enable(7),R.iridescence&&l.enable(8),R.alphaTest&&l.enable(9),R.vertexColors&&l.enable(10),R.vertexAlphas&&l.enable(11),R.vertexUv1s&&l.enable(12),R.vertexUv2s&&l.enable(13),R.vertexUv3s&&l.enable(14),R.vertexTangents&&l.enable(15),R.anisotropy&&l.enable(16),R.alphaHash&&l.enable(17),R.batching&&l.enable(18),R.dispersion&&l.enable(19),R.retroreflection&&l.enable(24),R.diffuseRoughness&&l.enable(25),R.batchingColor&&l.enable(20),R.gradientMap&&l.enable(21),R.packedNormalMap&&l.enable(22),R.vertexNormals&&l.enable(23),S.push(l.mask),l.disableAll(),R.fog&&l.enable(0),R.useFog&&l.enable(1),R.flatShading&&l.enable(2),R.logarithmicDepthBuffer&&l.enable(3),R.reversedDepthBuffer&&l.enable(4),R.skinning&&l.enable(5),R.morphTargets&&l.enable(6),R.morphNormals&&l.enable(7),R.morphColors&&l.enable(8),R.premultipliedAlpha&&l.enable(9),R.shadowMapEnabled&&l.enable(10),R.doubleSided&&l.enable(11),R.flipSided&&l.enable(12),R.useDepthPacking&&l.enable(13),R.dithering&&l.enable(14),R.transmission&&l.enable(15),R.sheen&&l.enable(16),R.opaque&&l.enable(17),R.pointsUvs&&l.enable(18),R.decodeVideoTexture&&l.enable(19),R.decodeVideoTextureEmissive&&l.enable(20),R.alphaToCoverage&&l.enable(21),R.numLightProbeGrids>0&&l.enable(22),R.hasPositionAttribute&&l.enable(23),S.push(l.mask)}function P(S){let R=_[S.type],z;if(R){let F=Qn[R];z=Gu.clone(F.uniforms)}else z=S.uniforms;return z}function O(S,R){let z=p.get(R);return z!==void 0?++z.usedTimes:(z=new G_(n,R,S,r),f.push(z),p.set(R,z)),z}function I(S){if(--S.usedTimes===0){let R=f.indexOf(S);f[R]=f[f.length-1],f.pop(),p.delete(S.cacheKey),S.destroy()}}function D(S){u.remove(S)}function E(){u.dispose()}return{getParameters:M,getProgramCacheKey:A,getUniforms:P,acquireProgram:O,releaseProgram:I,releaseShaderCache:D,programs:f,dispose:E}}function W_(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let u=n.get(l);return u===void 0&&(u={},n.set(l,u)),u}function i(l){n.delete(l)}function r(l,u,h){n.get(l)[u]=h}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:o}}function Y_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function lf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cf(){let n=[],t=0,e=[],i=[],r=[];function o(){t=0,e.length=0,i.length=0,r.length=0}function l(_){let x=0;return _.isInstancedMesh&&(x+=2),_.isSkinnedMesh&&(x+=1),x}function u(_,x,M,A,y,v){let P=n[t];return P===void 0?(P={id:_.id,object:_,geometry:x,material:M,materialVariant:l(_),groupOrder:A,renderOrder:_.renderOrder,z:y,group:v},n[t]=P):(P.id=_.id,P.object=_,P.geometry=x,P.material=M,P.materialVariant=l(_),P.groupOrder=A,P.renderOrder=_.renderOrder,P.z=y,P.group=v),t++,P}function h(_,x,M,A,y,v,P){P.reversedDepth===!0&&(y=-y);let O=u(_,x,M,A,y,v);M.transmission>0?i.push(O):M.transparent===!0?r.push(O):e.push(O)}function f(_,x,M,A,y,v){let P=u(_,x,M,A,y,v);M.transmission>0?i.unshift(P):M.transparent===!0?r.unshift(P):e.unshift(P)}function p(_,x){e.length>1&&e.sort(_||Y_),i.length>1&&i.sort(x||lf),r.length>1&&r.sort(x||lf)}function g(){for(let _=t,x=n.length;_<x;_++){let M=n[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:i,transparent:r,init:o,push:h,unshift:f,finish:g,sort:p}}function q_(){let n=new WeakMap;function t(i,r){let o=n.get(i),l;return o===void 0?(l=new cf,n.set(i,[l])):r>=o.length?(l=new cf,o.push(l)):l=o[r],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function Z_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new _e};break;case"SpotLight":e={position:new X,direction:new X,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function J_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $_=0;function K_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function j_(n){let t=new Z_,e=J_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new X,o=new Pe,l=new Pe;function u(f){let p=0,g=0,_=0,x=0,M=0,A=0,y=0,v=0,P=0,O=0,I=0,D=0,E=0,S=0,R=0,z=0;f.sort(K_);for(let W=0,Y=f.length;W<Y;W++){let U=f[W],Z=U.color,Q=U.intensity,st=U.distance,$=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Li?$=U.shadow.map.texture:$=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)p+=Z.r*Q,g+=Z.g*Q,_+=Z.b*Q;else if(U.isSunLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let it=U.shadow,ft=e.get(U);ft.shadowIntensity=it.intensity,ft.shadowBias=it.bias,ft.shadowNormalBias=it.normalBias,ft.shadowRadius=it.radius,ft.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[M]=ft,i.sunShadowMap[M]=$;let Ct=it.getViewportCount();for(let Ot=0;Ot<Ct;Ot++)i.sunShadowMatrix[A+Ot]=it.getMatrix(Ot),i.sunShadowCascade[A+Ot]=it._cascadeData[Ot];A+=Ct,M++}i.sun[x]=ot,x++}else if(U.isDirectionalLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let it=U.shadow,ft=e.get(U);ft.shadowIntensity=it.intensity,ft.shadowBias=it.bias,ft.shadowNormalBias=it.normalBias,ft.shadowRadius=it.radius,ft.shadowMapSize=it.mapSize,i.directionalShadow[y]=ft,i.directionalShadowMap[y]=$,i.directionalShadowMatrix[y]=U.shadow.matrix,D++}i.directional[y]=ot,y++}else if(U.isSpotLight){let ot=t.get(U);ot.position.setFromMatrixPosition(U.matrixWorld),ot.color.copy(Z).multiplyScalar(Q),ot.distance=st,ot.coneCos=Math.cos(U.angle),ot.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ot.decay=U.decay,i.spot[P]=ot;let it=U.shadow;if(U.map&&(i.spotLightMap[R]=U.map,R++,it.updateMatrices(U),U.castShadow&&z++),i.spotLightMatrix[P]=it.matrix,U.castShadow){let ft=e.get(U);ft.shadowIntensity=it.intensity,ft.shadowBias=it.bias,ft.shadowNormalBias=it.normalBias,ft.shadowRadius=it.radius,ft.shadowMapSize=it.mapSize,i.spotShadow[P]=ft,i.spotShadowMap[P]=$,S++}P++}else if(U.isRectAreaLight){let ot=t.get(U);ot.color.copy(Z).multiplyScalar(Q),ot.halfWidth.set(U.width*.5,0,0),ot.halfHeight.set(0,U.height*.5,0),i.rectArea[O]=ot,O++}else if(U.isPointLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),ot.distance=U.distance,ot.decay=U.decay,U.castShadow){let it=U.shadow,ft=e.get(U);ft.shadowIntensity=it.intensity,ft.shadowBias=it.bias,ft.shadowNormalBias=it.normalBias,ft.shadowRadius=it.radius,ft.shadowMapSize=it.mapSize,ft.shadowCameraNear=it.camera.near,ft.shadowCameraFar=it.camera.far,i.pointShadow[v]=ft,i.pointShadowMap[v]=$,i.pointShadowMatrix[v]=U.shadow.matrix,E++}i.point[v]=ot,v++}else if(U.isHemisphereLight){let ot=t.get(U);ot.skyColor.copy(U.color).multiplyScalar(Q),ot.groundColor.copy(U.groundColor).multiplyScalar(Q),i.hemi[I]=ot,I++}}O>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=g,i.ambient[2]=_;let F=i.hash;(F.sunLength!==x||F.directionalLength!==y||F.pointLength!==v||F.spotLength!==P||F.rectAreaLength!==O||F.hemiLength!==I||F.numSunShadows!==M||F.numDirectionalShadows!==D||F.numPointShadows!==E||F.numSpotShadows!==S||F.numSpotMaps!==R)&&(i.sun.length=x,i.directional.length=y,i.spot.length=P,i.rectArea.length=O,i.point.length=v,i.hemi.length=I,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+R-z,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=z,F.sunLength=x,F.directionalLength=y,F.pointLength=v,F.spotLength=P,F.rectAreaLength=O,F.hemiLength=I,F.numSunShadows=M,F.numDirectionalShadows=D,F.numPointShadows=E,F.numSpotShadows=S,F.numSpotMaps=R,i.version=$_++)}function h(f,p){let g=0,_=0,x=0,M=0,A=0,y=0,v=p.matrixWorldInverse;for(let P=0,O=f.length;P<O;P++){let I=f[P];if(I.isSunLight){let D=i.sun[g];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(v),g++}else if(I.isDirectionalLight){let D=i.directional[_];D.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(v),_++}else if(I.isSpotLight){let D=i.spot[M];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(v),D.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(v),M++}else if(I.isRectAreaLight){let D=i.rectArea[A];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(v),l.identity(),o.copy(I.matrixWorld),o.premultiply(v),l.extractRotation(o),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(l),D.halfHeight.applyMatrix4(l),A++}else if(I.isPointLight){let D=i.point[x];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(v),x++}else if(I.isHemisphereLight){let D=i.hemi[y];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(v),y++}}}return{setup:u,setupView:h,state:i}}function hf(n){let t=new j_(n),e=[],i=[],r=[];function o(g){p.camera=g,e.length=0,i.length=0,r.length=0}function l(g){g.isLightProbeGrid?r.push(g):e.push(g)}function u(g){i.push(g)}function h(){t.setup(e),r.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function f(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:h,setupLightsView:f,pushLight:l,pushShadow:u}}function Q_(n){let t=new WeakMap;function e(r,o=0){let l=t.get(r),u;return l===void 0?(u=new hf(n),t.set(r,[u])):o>=l.length?(u=new hf(n),l.push(u)):u=l[o],u}function i(){t=new WeakMap}return{get:e,dispose:i}}var tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`,nx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],ix=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],uf=new Pe,Jr=new X,jc=new X;function sx(n,t,e){let i=new bi,r=new Pt,o=new Pt,l=new Ne,u=new ua,h=new fa,f={},p=e.maxTextureSize,g={[Jn]:Ke,[Ke]:Jn,[je]:je},_=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),x=_.clone();x.defines.HORIZONTAL_PASS=1;let M=new ke;M.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ce(M,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qi;let v=this.type;this.render=function(E,S,R){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||E.length===0)return;this.type===eu&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qi);let z=n.getRenderTarget(),F=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(ui),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let U=v!==this.type;U&&S.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(Q=>Q.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,Q=E.length;Z<Q;Z++){let st=E[Z],$=st.shadow;if($===void 0){me("WebGLShadowMap:",st,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let ot=$.getFrameExtents();r.multiply(ot),o.copy($.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(o.x=Math.floor(p/ot.x),r.x=o.x*ot.x,$.mapSize.x=o.x),r.y>p&&(o.y=Math.floor(p/ot.y),r.y=o.y*ot.y,$.mapSize.y=o.y));let it=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=it,$.map===null||U===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Us){if(st.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new $e(r.x,r.y,{format:Li,type:An,minFilter:ln,magFilter:ln,generateMipmaps:!1}),$.map.texture.name=st.name+".shadowMap",$.map.depthTexture=new li(r.x,r.y,pn),$.map.depthTexture.name=st.name+".shadowMapDepth",$.map.depthTexture.format=Xn,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=ze,$.map.depthTexture.magFilter=ze}else st.isPointLight?($.map=new Kr(r.x),$.map.depthTexture=new mr(r.x,Un)):($.map=new $e(r.x,r.y),$.map.depthTexture=new li(r.x,r.y,Un)),$.map.depthTexture.name=st.name+".shadowMap",$.map.depthTexture.format=Xn,this.type===qi?($.map.depthTexture.compareFunction=it?kc:zc,$.map.depthTexture.minFilter=ln,$.map.depthTexture.magFilter=ln):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=ze,$.map.depthTexture.magFilter=ze);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let ft=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();st.isPointLight!==!0&&$.updateMatrices(st,R);let Ct=($.camera.layers.mask&4294967294)!==0?$.camera.layers:R.layers;for(let Ot=0;Ot<ft;Ot++){let et=$.getCamera(Ot);if(st.isPointLight){let q=$.camera,St=$.matrix,It=st.distance||q.far;It!==q.far&&(q.far=It,q.updateProjectionMatrix()),Jr.setFromMatrixPosition(st.matrixWorld),q.position.copy(Jr),jc.copy(q.position),jc.add(nx[Ot]),q.up.copy(ix[Ot]),q.lookAt(jc),q.updateMatrixWorld(),St.makeTranslation(-Jr.x,-Jr.y,-Jr.z),uf.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),$._frustum.setFromProjectionMatrix(uf,q.coordinateSystem,q.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ot),n.clear();else{Ot===0&&(n.setRenderTarget($.map),n.clear());let q=$.getViewport(Ot);l.set(o.x*q.x,o.y*q.y,o.x*q.z,o.y*q.w),Y.viewport(l)}i=$.getFrustum(Ot),I(S,R,et,st,Ct,this.type)}$.isPointLightShadow!==!0&&this.type===Us&&P($,R),$.needsUpdate=!1}v=this.type,y.needsUpdate=!1,n.setRenderTarget(z,F,W)};function P(E,S){let R=t.update(A);_.defines.VSM_SAMPLES!==E.blurSamples&&(_.defines.VSM_SAMPLES=E.blurSamples,x.defines.VSM_SAMPLES=E.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),E.mapPass===null?E.mapPass=new $e(r.x,r.y,{format:Li,type:An}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),_.uniforms.shadow_pass.value=E.map.depthTexture,_.uniforms.resolution.value.set(E.map.width,E.map.height),_.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(S,null,R,_,A,null),x.uniforms.shadow_pass.value=E.mapPass.texture,x.uniforms.resolution.value.set(E.map.width,E.map.height),x.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(S,null,R,x,A,null)}function O(E,S,R,z){let F=null,W=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(W!==void 0)F=W;else if(F=R.isPointLight===!0?h:u,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let Y=F.uuid,U=S.uuid,Z=f[Y];Z===void 0&&(Z={},f[Y]=Z);let Q=Z[U];Q===void 0&&(Q=F.clone(),Z[U]=Q,S.addEventListener("dispose",D)),F=Q}if(F.visible=S.visible,F.wireframe=S.wireframe,z===Us?F.side=S.shadowSide!==null?S.shadowSide:S.side:F.side=S.shadowSide!==null?S.shadowSide:g[S.side],F.alphaMap=S.alphaMap,F.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,F.map=S.map,F.clipShadows=S.clipShadows,F.clippingPlanes=S.clippingPlanes,F.clipIntersection=S.clipIntersection,F.displacementMap=S.displacementMap,F.displacementScale=S.displacementScale,F.displacementBias=S.displacementBias,F.wireframeLinewidth=S.wireframeLinewidth,F.linewidth=S.linewidth,R.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let Y=n.properties.get(F);Y.light=R}return F}function I(E,S,R,z,F,W){if(E.visible===!1)return;if(E.layers.test(F)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&W===Us)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let Z=t.update(E),Q=E.material;if(Array.isArray(Q)){let st=Z.groups;for(let $=0,ot=st.length;$<ot;$++){let it=st[$],ft=Q[it.materialIndex];if(ft&&ft.visible){let Ct=O(E,ft,z,W);E.onBeforeShadow(n,E,S,R,Z,Ct,it),n.renderBufferDirect(R,null,Z,Ct,E,it),E.onAfterShadow(n,E,S,R,Z,Ct,it)}}}else if(Q.visible){let st=O(E,Q,z,W);E.onBeforeShadow(n,E,S,R,Z,st,null),n.renderBufferDirect(R,null,Z,st,E,null),E.onAfterShadow(n,E,S,R,Z,st,null)}}let U=E.children;for(let Z=0,Q=U.length;Z<Q;Z++)I(U[Z],S,R,z,F,W)}function D(E){E.target.removeEventListener("dispose",D);for(let R in f){let z=f[R],F=E.target.uuid;F in z&&(z[F].dispose(),delete z[F])}}}function rx(n,t){function e(){let G=!1,vt=new Ne,Ft=null,Wt=new Ne(0,0,0,0);return{setMask:function($t){Ft!==$t&&!G&&(n.colorMask($t,$t,$t,$t),Ft=$t)},setLocked:function($t){G=$t},setClear:function($t,Qt,H,V,Mt){Mt===!0&&($t*=V,Qt*=V,H*=V),vt.set($t,Qt,H,V),Wt.equals(vt)===!1&&(n.clearColor($t,Qt,H,V),Wt.copy(vt))},reset:function(){G=!1,Ft=null,Wt.set(-1,0,0,0)}}}function i(){let G=!1,vt=!1,Ft=null,Wt=null,$t=null;return{setReversed:function(Qt){if(vt!==Qt){let H=t.get("EXT_clip_control");Qt?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),vt=Qt;let V=$t;$t=null,this.setClear(V)}},getReversed:function(){return vt},setTest:function(Qt){Qt?Et(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(Qt){Ft!==Qt&&!G&&(n.depthMask(Qt),Ft=Qt)},setFunc:function(Qt){if(vt&&(Qt=Du[Qt]),Wt!==Qt){switch(Qt){case Wo:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case $o:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Wt=Qt}},setLocked:function(Qt){G=Qt},setClear:function(Qt){$t!==Qt&&($t=Qt,vt&&(Qt=1-Qt),n.clearDepth(Qt))},reset:function(){G=!1,Ft=null,Wt=null,$t=null,vt=!1}}}function r(){let G=!1,vt=null,Ft=null,Wt=null,$t=null,Qt=null,H=null,V=null,Mt=null;return{setTest:function(dt){G||(dt?Et(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(dt){vt!==dt&&!G&&(n.stencilMask(dt),vt=dt)},setFunc:function(dt,lt,Xt){(Ft!==dt||Wt!==lt||$t!==Xt)&&(n.stencilFunc(dt,lt,Xt),Ft=dt,Wt=lt,$t=Xt)},setOp:function(dt,lt,Xt){(Qt!==dt||H!==lt||V!==Xt)&&(n.stencilOp(dt,lt,Xt),Qt=dt,H=lt,V=Xt)},setLocked:function(dt){G=dt},setClear:function(dt){Mt!==dt&&(n.clearStencil(dt),Mt=dt)},reset:function(){G=!1,vt=null,Ft=null,Wt=null,$t=null,Qt=null,H=null,V=null,Mt=null}}}let o=new e,l=new i,u=new r,h={},f=new WeakMap,p={},g={},_={},x=new WeakMap,M=[],A=null,y=!1,v=null,P=null,O=null,I=null,D=null,E=null,S=null,R=new _e(0,0,0),z=0,F=!1,W=null,Y=null,U=null,Z=null,Q=null,st=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ot=0,it=n.getParameter(n.VERSION);it.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(it)[1]),$=ot>=1):it.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),$=ot>=2);let ft=null,Ct={},Ot=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),q=new Ne().fromArray(Ot),St=new Ne().fromArray(et);function It(G,vt,Ft,Wt){let $t=new Uint8Array(4),Qt=n.createTexture();n.bindTexture(G,Qt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<Ft;H++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Wt,0,n.RGBA,n.UNSIGNED_BYTE,$t):n.texImage2D(vt+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$t);return Qt}let Ht={};Ht[n.TEXTURE_2D]=It(n.TEXTURE_2D,n.TEXTURE_2D,1),Ht[n.TEXTURE_CUBE_MAP]=It(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ht[n.TEXTURE_2D_ARRAY]=It(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ht[n.TEXTURE_3D]=It(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),Et(n.DEPTH_TEST),l.setFunc(Ss),At(!1),ie(yc),Et(n.CULL_FACE),bt(ui);function Et(G){p[G]!==!0&&(n.enable(G),p[G]=!0)}function Vt(G){p[G]!==!1&&(n.disable(G),p[G]=!1)}function se(G,vt){return G===n.FRAMEBUFFER?_[n.DRAW_FRAMEBUFFER]===vt&&_[n.READ_FRAMEBUFFER]===vt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,vt),_[n.DRAW_FRAMEBUFFER]=vt,_[n.READ_FRAMEBUFFER]=vt,!0):_[G]===vt?!1:(n.bindFramebuffer(G,vt),_[G]=vt,!0)}function Dt(G){return G===n.FRAMEBUFFER&&(G=n.DRAW_FRAMEBUFFER),_[G]||null}function zt(G,vt){let Ft=M,Wt=!1;if(G){Ft=x.get(vt),Ft===void 0&&(Ft=[],x.set(vt,Ft));let $t=G.textures;if(Ft.length!==$t.length||Ft[0]!==n.COLOR_ATTACHMENT0){for(let Qt=0,H=$t.length;Qt<H;Qt++)Ft[Qt]=n.COLOR_ATTACHMENT0+Qt;Ft.length=$t.length,Wt=!0}}else Ft[0]!==n.BACK&&(Ft[0]=n.BACK,Wt=!0);Wt&&n.drawBuffers(Ft)}function Jt(G){return A!==G?(n.useProgram(G),A=G,!0):!1}let ht={[Zi]:n.FUNC_ADD,[nu]:n.FUNC_SUBTRACT,[iu]:n.FUNC_REVERSE_SUBTRACT};ht[su]=n.MIN,ht[ru]=n.MAX;let mt={[ou]:n.ZERO,[Ji]:n.ONE,[au]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[du]:n.SRC_ALPHA_SATURATE,[uu]:n.DST_COLOR,[cu]:n.DST_ALPHA,[lu]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[fu]:n.ONE_MINUS_DST_COLOR,[hu]:n.ONE_MINUS_DST_ALPHA,[pu]:n.CONSTANT_COLOR,[mu]:n.ONE_MINUS_CONSTANT_COLOR,[gu]:n.CONSTANT_ALPHA,[_u]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(G,vt,Ft,Wt,$t,Qt,H,V,Mt,dt){if(G===ui){y===!0&&(Vt(n.BLEND),y=!1);return}if(y===!1&&(Et(n.BLEND),y=!0),G!==Ta){if(G!==v||dt!==F){if((P!==Zi||D!==Zi)&&(n.blendEquation(n.FUNC_ADD),P=Zi,D=Zi),dt)switch(G){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFunc(n.ONE,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",G);break}else switch(G){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mc:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",G);break}O=null,I=null,E=null,S=null,R.set(0,0,0),z=0,v=G,F=dt}return}$t=$t||vt,Qt=Qt||Ft,H=H||Wt,(vt!==P||$t!==D)&&(n.blendEquationSeparate(ht[vt],ht[$t]),P=vt,D=$t),(Ft!==O||Wt!==I||Qt!==E||H!==S)&&(n.blendFuncSeparate(mt[Ft],mt[Wt],mt[Qt],mt[H]),O=Ft,I=Wt,E=Qt,S=H),(V.equals(R)===!1||Mt!==z)&&(n.blendColor(V.r,V.g,V.b,Mt),R.copy(V),z=Mt),v=G,F=!1}function qt(G,vt){G.side===je?Vt(n.CULL_FACE):Et(n.CULL_FACE);let Ft=G.side===Ke;vt&&(Ft=!Ft),At(Ft),G.blending===Bs&&G.transparent===!1?bt(ui):bt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),o.setMask(G.colorWrite);let Wt=G.stencilWrite;u.setTest(Wt),Wt&&(u.setMask(G.stencilWriteMask),u.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),u.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),he(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(G){W!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),W=G)}function ie(G){G!==Qh?(Et(n.CULL_FACE),G!==Y&&(G===yc?n.cullFace(n.BACK):G===tu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),Y=G}function Zt(G){G!==U&&($&&n.lineWidth(G),U=G)}function he(G,vt,Ft){G?(Et(n.POLYGON_OFFSET_FILL),(Z!==vt||Q!==Ft)&&(Z=vt,Q=Ft,l.getReversed()&&(vt=-vt,Ft=-Ft),n.polygonOffset(vt,Ft))):Vt(n.POLYGON_OFFSET_FILL)}function ue(G){G?Et(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function ge(G){G===void 0&&(G=n.TEXTURE0+st-1),ft!==G&&(n.activeTexture(G),ft=G)}function w(G,vt,Ft){Ft===void 0&&(ft===null?Ft=n.TEXTURE0+st-1:Ft=ft);let Wt=Ct[Ft];Wt===void 0&&(Wt={type:void 0,texture:void 0},Ct[Ft]=Wt),(Wt.type!==G||Wt.texture!==vt)&&(ft!==Ft&&(n.activeTexture(Ft),ft=Ft),n.bindTexture(G,vt||Ht[G]),Wt.type=G,Wt.texture=vt)}function ct(){let G=Ct[ft];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function nt(){try{n.compressedTexImage2D(...arguments)}catch(G){fe("WebGLState:",G)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(G){fe("WebGLState:",G)}}function K(){try{n.texSubImage2D(...arguments)}catch(G){fe("WebGLState:",G)}}function Ut(){try{n.texSubImage3D(...arguments)}catch(G){fe("WebGLState:",G)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(G){fe("WebGLState:",G)}}function kt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){fe("WebGLState:",G)}}function N(){try{n.texStorage2D(...arguments)}catch(G){fe("WebGLState:",G)}}function T(){try{n.texStorage3D(...arguments)}catch(G){fe("WebGLState:",G)}}function tt(){try{n.texImage2D(...arguments)}catch(G){fe("WebGLState:",G)}}function wt(){try{n.texImage3D(...arguments)}catch(G){fe("WebGLState:",G)}}function xt(G){return g[G]!==void 0?g[G]:n.getParameter(G)}function Gt(G,vt){g[G]!==vt&&(n.pixelStorei(G,vt),g[G]=vt)}function Bt(G){q.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),q.copy(G))}function _t(G){St.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),St.copy(G))}function yt(G,vt){let Ft=f.get(vt);Ft===void 0&&(Ft=new WeakMap,f.set(vt,Ft));let Wt=Ft.get(G);Wt===void 0&&(Wt=n.getUniformBlockIndex(vt,G.name),n.uniformBlockBinding(vt,Wt,Wt),Ft.set(G,Wt))}function Yt(G,vt,Ft){let $t=f.get(vt).get(G);h[$t]!==Ft&&(n.bindBufferBase(n.UNIFORM_BUFFER,$t,Ft),h[$t]=Ft)}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},g={},ft=null,Ct={},_={},h={},x=new WeakMap,M=[],A=null,y=!1,v=null,P=null,O=null,I=null,D=null,E=null,S=null,R=new _e(0,0,0),z=0,F=!1,W=null,Y=null,U=null,Z=null,Q=null,q.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:Et,disable:Vt,bindFramebuffer:se,getBoundFramebuffer:Dt,drawBuffers:zt,useProgram:Jt,setBlending:bt,setMaterial:qt,setFlipSided:At,setCullFace:ie,setLineWidth:Zt,setPolygonOffset:he,setScissorTest:ue,activeTexture:ge,bindTexture:w,unbindTexture:ct,compressedTexImage2D:nt,compressedTexImage3D:j,texImage2D:tt,texImage3D:wt,pixelStorei:Gt,getParameter:xt,updateUBOMapping:yt,uniformBlockBinding:Yt,texStorage2D:N,texStorage3D:T,texSubImage2D:K,texSubImage3D:Ut,compressedTexSubImage2D:pt,compressedTexSubImage3D:kt,scissor:Bt,viewport:_t,reset:ee}}function ox(n,t,e,i,r,o,l){let u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Pt,p=new WeakMap,g=new Set,_,x=new WeakMap,M=new Set,A=new FinalizationRegistry(N=>M.delete(N)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,T){return y?new OffscreenCanvas(N,T):hr("canvas")}function P(N,T,tt){let wt=1,xt=kt(N);if((xt.width>tt||xt.height>tt)&&(wt=tt/Math.max(xt.width,xt.height)),wt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Gt=Math.floor(wt*xt.width),Bt=Math.floor(wt*xt.height);_===void 0&&(_=v(Gt,Bt));let _t=T?v(Gt,Bt):_;return _t.width=Gt,_t.height=Bt,_t.getContext("2d").drawImage(N,0,0,Gt,Bt),me("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Gt+"x"+Bt+")."),_t}else return"data"in N&&me("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),N;return N}function O(N){return N.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function I(N){n.generateMipmap(N)}function D(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(N,T,tt,wt,xt,Gt=!1){if(N!==null){if(n[N]!==void 0)return n[N];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Bt;wt&&(Bt=t.get("EXT_texture_norm16"),Bt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=T;if(T===n.RED&&(tt===n.FLOAT&&(_t=n.R32F),tt===n.HALF_FLOAT&&(_t=n.R16F),tt===n.UNSIGNED_BYTE&&(_t=n.R8),tt===n.UNSIGNED_SHORT&&Bt&&(_t=Bt.R16_EXT),tt===n.SHORT&&Bt&&(_t=Bt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(_t=n.R8UI),tt===n.UNSIGNED_SHORT&&(_t=n.R16UI),tt===n.UNSIGNED_INT&&(_t=n.R32UI),tt===n.BYTE&&(_t=n.R8I),tt===n.SHORT&&(_t=n.R16I),tt===n.INT&&(_t=n.R32I)),T===n.RG&&(tt===n.FLOAT&&(_t=n.RG32F),tt===n.HALF_FLOAT&&(_t=n.RG16F),tt===n.UNSIGNED_BYTE&&(_t=n.RG8),tt===n.UNSIGNED_SHORT&&Bt&&(_t=Bt.RG16_EXT),tt===n.SHORT&&Bt&&(_t=Bt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(_t=n.RG8UI),tt===n.UNSIGNED_SHORT&&(_t=n.RG16UI),tt===n.UNSIGNED_INT&&(_t=n.RG32UI),tt===n.BYTE&&(_t=n.RG8I),tt===n.SHORT&&(_t=n.RG16I),tt===n.INT&&(_t=n.RG32I)),T===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),tt===n.UNSIGNED_INT&&(_t=n.RGB32UI),tt===n.BYTE&&(_t=n.RGB8I),tt===n.SHORT&&(_t=n.RGB16I),tt===n.INT&&(_t=n.RGB32I)),T===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),tt===n.UNSIGNED_INT&&(_t=n.RGBA32UI),tt===n.BYTE&&(_t=n.RGBA8I),tt===n.SHORT&&(_t=n.RGBA16I),tt===n.INT&&(_t=n.RGBA32I)),T===n.RGB&&(tt===n.UNSIGNED_SHORT&&Bt&&(_t=Bt.RGB16_EXT),tt===n.SHORT&&Bt&&(_t=Bt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(_t=n.R11F_G11F_B10F)),T===n.RGBA){let yt=Gt?cr:Ae.getTransfer(xt);tt===n.FLOAT&&(_t=n.RGBA32F),tt===n.HALF_FLOAT&&(_t=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(_t=yt===Re?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Bt&&(_t=Bt.RGBA16_EXT),tt===n.SHORT&&Bt&&(_t=Bt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function S(N,T){let tt;return N?T===null||T===Un||T===Ki?tt=n.DEPTH24_STENCIL8:T===pn?tt=n.DEPTH32F_STENCIL8:T===zs&&(tt=n.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Un||T===Ki?tt=n.DEPTH_COMPONENT24:T===pn?tt=n.DEPTH_COMPONENT32F:T===zs&&(tt=n.DEPTH_COMPONENT16),tt}function R(N,T){return O(N)===!0||N.isFramebufferTexture&&N.minFilter!==ze&&N.minFilter!==ln?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function z(N){let T=new WeakRef(N);i.get(N).__ref=T,M.add(T),A.register(N,T,T)}function F(N){let T=i.get(N).__ref;T!==void 0&&(M.delete(T),A.unregister(T))}function W(N){U(N.target)}function Y(N){Z(N.target)}function U(N){N.removeEventListener("dispose",W),F(N),st(N),N.isVideoTexture&&p.delete(N),N.isHTMLTexture&&g.delete(N)}function Z(N){N.removeEventListener("dispose",Y),F(N),ot(N)}function Q(){for(let N of M){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?Z(T):U(T))}M.clear(),g.clear()}function st(N){let T=i.get(N);if(T.__webglInit===void 0)return;let tt=N.source,wt=x.get(tt);if(wt){let xt=wt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&$(N),Object.keys(wt).length===0&&x.delete(tt)}i.remove(N)}function $(N){let T=i.get(N);n.deleteTexture(T.__webglTexture);let tt=N.source,wt=x.get(tt);delete wt[T.__cacheKey],l.memory.textures--}function ot(N){let T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=N.depthTexture;if(tt&&tt.renderTarget===N&&U(tt),N.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Gt=0;Gt<T.__webglFramebuffer[xt].length;Gt++)n.deleteFramebuffer(T.__webglFramebuffer[xt][Gt]);else n.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)n.deleteFramebuffer(T.__webglFramebuffer[xt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let wt=N.textures;for(let xt=0,Gt=wt.length;xt<Gt;xt++){let Bt=i.get(wt[xt]);Bt.__webglTexture&&(n.deleteTexture(Bt.__webglTexture),l.memory.textures--),i.remove(wt[xt])}i.remove(N)}let it=0;function ft(){it=0}function Ct(){return it}function Ot(N){it=N}function et(){let N=it;return N>=r.maxTextures&&me("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),it+=1,N}function q(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function St(N,T){let tt=i.get(N);if(N.isVideoTexture&&Ut(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&tt.__version!==N.version){let wt=N.image;if(wt===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(tt,N,T);return}}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+T)}function It(N,T){let tt=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){bt(tt,N,T);return}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+T)}function Ht(N,T){let tt=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){bt(tt,N,T);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+T)}function Et(N,T){let tt=i.get(N);if(N.version>0&&tt.__version!==N.version){qt(tt,N,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+T)}let Vt={[vi]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},se={[ze]:n.NEAREST,[Aa]:n.NEAREST_MIPMAP_NEAREST,[Lc]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[vu]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},Dt={[Tu]:n.NEVER,[Gc]:n.ALWAYS,[wu]:n.LESS,[zc]:n.LEQUAL,[Au]:n.EQUAL,[kc]:n.GEQUAL,[Eu]:n.GREATER,[Pu]:n.NOTEQUAL};function zt(N,T){let tt=T.magFilter,wt=T.minFilter;if(T.type===pn&&T.format!==Xn&&T.format!==Kn&&t.has("OES_texture_float_linear")===!1&&((tt!==ze||wt!==ze&&wt!==Aa)&&Hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=ze,wt=wt!==ze&&wt!==ln&&T.mipmaps.length>0?Aa:ze),n.texParameteri(N,n.TEXTURE_WRAP_S,Vt[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Vt[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Vt[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,se[tt]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,se[wt]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ze||T.minFilter!==Lc&&T.minFilter!==$i||T.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Jt(N,T){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",W),z(T));let wt=T.source,xt=x.get(wt);xt===void 0&&(xt={},x.set(wt,xt));let Gt=q(T);if(Gt!==N.__cacheKey){xt[Gt]===void 0&&(xt[Gt]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,tt=!0),xt[Gt].usedTimes++;let Bt=xt[N.__cacheKey];Bt!==void 0&&(xt[N.__cacheKey].usedTimes--,Bt.usedTimes===0&&$(T)),N.__cacheKey=Gt,N.__webglTexture=xt[Gt].texture}return tt}function ht(N,T,tt){return Math.floor(Math.floor(N/tt)/T)}function mt(N,T,tt,wt){let Gt=N.updateRanges;if(Gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,tt,wt,T.data);else{Gt.sort((ee,G)=>ee.start-G.start);let Bt=0;for(let ee=1;ee<Gt.length;ee++){let G=Gt[Bt],vt=Gt[ee],Ft=G.start+G.count,Wt=ht(vt.start,T.width,4),$t=ht(G.start,T.width,4);vt.start<=Ft+1&&Wt===$t&&ht(vt.start+vt.count-1,T.width,4)===Wt?G.count=Math.max(G.count,vt.start+vt.count-G.start):(++Bt,Gt[Bt]=vt)}Gt.length=Bt+1;let _t=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ee=0,G=Gt.length;ee<G;ee++){let vt=Gt[ee],Ft=Math.floor(vt.start/4),Wt=Math.ceil(vt.count/4),$t=Ft%T.width,Qt=Math.floor(Ft/T.width),H=Wt,V=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(n.TEXTURE_2D,0,$t,Qt,H,V,tt,wt,T.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,_t),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Yt)}}function bt(N,T,tt){let wt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(wt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(wt=n.TEXTURE_3D);let xt=Jt(N,T),Gt=T.source;e.bindTexture(wt,N.__webglTexture,n.TEXTURE0+tt);let Bt=i.get(Gt);if(Gt.version!==Bt.__version||xt===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let V=Ae.getPrimaries(Ae.workingColorSpace),Mt=T.colorSpace===di?null:Ae.getPrimaries(T.colorSpace),dt=T.colorSpace===di||V===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let yt=P(T.image,!1,r.maxTextureSize);yt=pt(T,yt);let Yt=o.convert(T.format,T.colorSpace),ee=o.convert(T.type),G=E(T.internalFormat,Yt,ee,T.normalized,T.colorSpace,T.isVideoTexture);zt(wt,T);let vt,Ft=T.mipmaps,Wt=T.isVideoTexture!==!0,$t=Bt.__version===void 0||xt===!0,Qt=Gt.dataReady,H=R(T,yt);if(T.isDepthTexture)G=S(T.format===Kn,T.type),$t&&(Wt?e.texStorage2D(n.TEXTURE_2D,1,G,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,G,yt.width,yt.height,0,Yt,ee,null));else if(T.isDataTexture)if(Ft.length>0){Wt&&$t&&e.texStorage2D(n.TEXTURE_2D,H,G,Ft[0].width,Ft[0].height);for(let V=0,Mt=Ft.length;V<Mt;V++)vt=Ft[V],Wt?Qt&&e.texSubImage2D(n.TEXTURE_2D,V,0,0,vt.width,vt.height,Yt,ee,vt.data):e.texImage2D(n.TEXTURE_2D,V,G,vt.width,vt.height,0,Yt,ee,vt.data);T.generateMipmaps=!1}else Wt?($t&&e.texStorage2D(n.TEXTURE_2D,H,G,yt.width,yt.height),Qt&&mt(T,yt,Yt,ee)):e.texImage2D(n.TEXTURE_2D,0,G,yt.width,yt.height,0,Yt,ee,yt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Wt&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,H,G,Ft[0].width,Ft[0].height,yt.depth);for(let V=0,Mt=Ft.length;V<Mt;V++)if(vt=Ft[V],T.format!==Bn)if(Yt!==null)if(Wt){if(Qt)if(T.layerUpdates.size>0){let dt=$c(vt.width,vt.height,T.format,T.type);for(let lt of T.layerUpdates){let Xt=vt.data.subarray(lt*dt/vt.data.BYTES_PER_ELEMENT,(lt+1)*dt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,lt,vt.width,vt.height,1,Yt,Xt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,vt.width,vt.height,yt.depth,Yt,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,G,vt.width,vt.height,yt.depth,0,vt.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?Qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,vt.width,vt.height,yt.depth,Yt,ee,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,V,G,vt.width,vt.height,yt.depth,0,Yt,ee,vt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Wt&&$t&&e.texStorage2D(n.TEXTURE_2D,H,G,Ft[0].width,Ft[0].height);for(let V=0,Mt=Ft.length;V<Mt;V++)vt=Ft[V],T.format!==Bn?Yt!==null?Wt?Qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,vt.width,vt.height,Yt,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,V,G,vt.width,vt.height,0,vt.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?Qt&&e.texSubImage2D(n.TEXTURE_2D,V,0,0,vt.width,vt.height,Yt,ee,vt.data):e.texImage2D(n.TEXTURE_2D,V,G,vt.width,vt.height,0,Yt,ee,vt.data)}else if(T.isDataArrayTexture)if(Wt){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,H,G,yt.width,yt.height,yt.depth),Qt)if(T.layerUpdates.size>0){let V=$c(yt.width,yt.height,T.format,T.type);for(let Mt of T.layerUpdates){let dt=yt.data.subarray(Mt*V/yt.data.BYTES_PER_ELEMENT,(Mt+1)*V/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,yt.width,yt.height,1,Yt,ee,dt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Yt,ee,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,G,yt.width,yt.height,yt.depth,0,Yt,ee,yt.data);else if(T.isData3DTexture)Wt?($t&&e.texStorage3D(n.TEXTURE_3D,H,G,yt.width,yt.height,yt.depth),Qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Yt,ee,yt.data)):e.texImage3D(n.TEXTURE_3D,0,G,yt.width,yt.height,yt.depth,0,Yt,ee,yt.data);else if(T.isFramebufferTexture){if($t)if(Wt)e.texStorage2D(n.TEXTURE_2D,H,G,yt.width,yt.height);else{let V=yt.width,Mt=yt.height;for(let dt=0;dt<H;dt++)e.texImage2D(n.TEXTURE_2D,dt,G,V,Mt,0,Yt,ee,null),V>>=1,Mt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let V=n.canvas;if(V.getAttribute("content")!=="drawable"&&V.setAttribute("content","drawable"),yt.hasAttribute("drawable")||yt.setAttribute("drawable",""),yt.parentNode!==V){V.appendChild(yt),g.add(T),V.onpaint=Xt=>{let te=Xt.changedElements;for(let Me of g)te.includes(Me.image)&&(Me.needsUpdate=!0)},V.requestPaint();return}let Mt;try{Mt=V.getElementImageDefaultSize(yt)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;V.requestPaint();return}let dt=Math.ceil(Mt.width),lt=Math.ceil(Mt.height);if(dt===0||lt===0)return;($t||N.__width!==dt||N.__height!==lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,dt,lt,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=dt,N.__height=lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,yt,{width:dt,height:lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Wt&&$t){let V=kt(Ft[0]);e.texStorage2D(n.TEXTURE_2D,H,G,V.width,V.height)}for(let V=0,Mt=Ft.length;V<Mt;V++)vt=Ft[V],Wt?Qt&&e.texSubImage2D(n.TEXTURE_2D,V,0,0,Yt,ee,vt):e.texImage2D(n.TEXTURE_2D,V,G,Yt,ee,vt);T.generateMipmaps=!1}else if(Wt){if($t){let V=kt(yt);e.texStorage2D(n.TEXTURE_2D,H,G,V.width,V.height)}Qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Yt,ee,yt)}else e.texImage2D(n.TEXTURE_2D,0,G,Yt,ee,yt);O(T)&&T.mipmapsAutoUpdate===!0&&I(wt),Bt.__version=Gt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function qt(N,T,tt){if(T.image.length!==6)return;let wt=Jt(N,T),xt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+tt);let Gt=i.get(xt);if(xt.version!==Gt.__version||wt===!0){e.activeTexture(n.TEXTURE0+tt);let Bt=Ae.getPrimaries(Ae.workingColorSpace),_t=T.colorSpace===di?null:Ae.getPrimaries(T.colorSpace),yt=T.colorSpace===di||Bt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Yt=T.isCompressedTexture||T.image[0].isCompressedTexture,ee=T.image[0]&&T.image[0].isDataTexture,G=[];for(let lt=0;lt<6;lt++)!Yt&&!ee?G[lt]=P(T.image[lt],!0,r.maxCubemapSize):G[lt]=ee?T.image[lt].image:T.image[lt],G[lt]=pt(T,G[lt]);let vt=G[0],Ft=o.convert(T.format,T.colorSpace),Wt=o.convert(T.type),$t=E(T.internalFormat,Ft,Wt,T.normalized,T.colorSpace),Qt=T.isVideoTexture!==!0,H=Gt.__version===void 0||wt===!0,V=xt.dataReady,Mt=R(T,vt);zt(n.TEXTURE_CUBE_MAP,T);let dt;if(T.isDepthTexture){if($t=S(T.format===Kn,T.type),H)if(Qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,$t,vt.width,vt.height);else for(let lt=0;lt<6;lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,$t,vt.width,vt.height,0,Ft,Wt,null)}else if(Yt){Qt&&H&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,$t,vt.width,vt.height);for(let lt=0;lt<6;lt++){dt=G[lt].mipmaps;for(let Xt=0;Xt<dt.length;Xt++){let te=dt[Xt];T.format!==Bn?Ft!==null?Qt?V&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt,0,0,te.width,te.height,Ft,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt,$t,te.width,te.height,0,te.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt,0,0,te.width,te.height,Ft,Wt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt,$t,te.width,te.height,0,Ft,Wt,te.data)}}}else{if(dt=T.mipmaps,Qt&&H){dt.length>0&&Mt++;let lt=kt(G[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,$t,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ee){Qt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,G[lt].width,G[lt].height,Ft,Wt,G[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,$t,G[lt].width,G[lt].height,0,Ft,Wt,G[lt].data);for(let Xt=0;Xt<dt.length;Xt++){let Me=dt[Xt].image[lt].image;Qt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt+1,0,0,Me.width,Me.height,Ft,Wt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt+1,$t,Me.width,Me.height,0,Ft,Wt,Me.data)}}else{Qt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ft,Wt,G[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,$t,Ft,Wt,G[lt]);for(let Xt=0;Xt<dt.length;Xt++){let te=dt[Xt];Qt?V&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt+1,0,0,Ft,Wt,te.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Xt+1,$t,Ft,Wt,te.image[lt])}}}O(T)&&T.mipmapsAutoUpdate===!0&&I(n.TEXTURE_CUBE_MAP),Gt.__version=xt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function At(N,T,tt,wt,xt,Gt){let Bt=o.convert(tt.format,tt.colorSpace),_t=o.convert(tt.type),yt=E(tt.internalFormat,Bt,_t,tt.normalized,tt.colorSpace),Yt=i.get(T),ee=i.get(tt);if(ee.__renderTarget=T,!Yt.__hasExternalTextures){let G=Math.max(1,T.width>>Gt),vt=Math.max(1,T.height>>Gt);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,Gt,yt,G,vt,T.depth,0,Bt,_t,null):e.texImage2D(xt,Gt,yt,G,vt,0,Bt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),K(T)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,xt,ee.__webglTexture,0,j(T)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,wt,xt,ee.__webglTexture,Gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(N,T,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){let wt=T.depthTexture,xt=wt&&wt.isDepthTexture?wt.type:null,Gt=S(T.stencilBuffer,xt),Bt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;K(T)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(T),Gt,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(T),Gt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Gt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,N)}else{let wt=T.textures;for(let xt=0;xt<wt.length;xt++){let Gt=wt[xt],Bt=o.convert(Gt.format,Gt.colorSpace),_t=o.convert(Gt.type),yt=E(Gt.internalFormat,Bt,_t,Gt.normalized,Gt.colorSpace);K(T)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(T),yt,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(T),yt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,yt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(N,T,tt){let wt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=i.get(T.depthTexture);xt.__renderTarget=T;let Gt=wt?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Gt.width!==T.width||Gt.height!==T.height)&&(Gt.width=T.width,Gt.height=T.height,T.depthTexture.needsUpdate=!0),wt?Et(T.depthTexture,0):St(T.depthTexture,0);let Bt=xt.__webglTexture,_t=j(T),yt=wt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Yt=T.depthTexture.format===Kn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xn)K(T)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Yt,yt,Bt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,Yt,yt,Bt,0);else if(T.depthTexture.format===Kn)K(T)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Yt,yt,Bt,0,_t):n.framebufferTexture2D(n.FRAMEBUFFER,Yt,yt,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(N){let T=i.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let wt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),wt){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,wt.removeEventListener("dispose",xt)};wt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=wt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let wt=0;wt<6;wt++)Zt(T.__webglFramebuffer[wt],N,wt);else N.texture.mipmaps.length>0?Zt(T.__webglFramebuffer[0],N,0):Zt(T.__webglFramebuffer,N,0);else if(tt){T.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[wt]),T.__webglDepthbuffer[wt]===void 0)T.__webglDepthbuffer[wt]=n.createRenderbuffer(),ie(T.__webglDepthbuffer[wt],N,!1);else{let xt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Gt=T.__webglDepthbuffer[wt];n.bindRenderbuffer(n.RENDERBUFFER,Gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Gt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ie(T.__webglDepthbuffer,N,!1);else{let xt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Gt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(N,T,tt){let wt=i.get(N);T!==void 0&&At(wt.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&he(N)}function ge(N){let T=N.texture,tt=i.get(N),wt=i.get(T);N.addEventListener("dispose",Y),z(N);let xt=N.textures,Gt=N.isWebGLCubeRenderTarget===!0,Bt=xt.length>1;if(Bt||(wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture()),wt.__version=T.version,l.memory.textures++),Gt){tt.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(T.mipmaps.length>0){tt.__webglFramebuffer[_t]=[];for(let yt=0;yt<T.mipmaps.length;yt++)tt.__webglFramebuffer[_t][yt]=n.createFramebuffer()}else tt.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let _t=0;_t<T.mipmaps.length;_t++)tt.__webglFramebuffer[_t]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let _t=0,yt=xt.length;_t<yt;_t++){let Yt=i.get(xt[_t]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),l.memory.textures++)}if(N.samples>0&&K(N)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let _t=0;_t<xt.length;_t++){let yt=xt[_t];tt.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[_t]);let Yt=o.convert(yt.format,yt.colorSpace),ee=o.convert(yt.type),G=E(yt.internalFormat,Yt,ee,yt.normalized,yt.colorSpace,N.isXRRenderTarget===!0),vt=j(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,G,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,tt.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(tt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Gt){e.bindTexture(n.TEXTURE_CUBE_MAP,wt.__webglTexture),zt(n.TEXTURE_CUBE_MAP,T);for(let _t=0;_t<6;_t++)if(T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)At(tt.__webglFramebuffer[_t][yt],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,yt);else At(tt.__webglFramebuffer[_t],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);O(T)?I(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let _t=0,yt=xt.length;_t<yt;_t++){let Yt=xt[_t],ee=i.get(Yt),G=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(G=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(G,ee.__webglTexture),zt(G,Yt),At(tt.__webglFramebuffer,N,Yt,n.COLOR_ATTACHMENT0+_t,G,0),O(Yt)&&I(G)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_t=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,wt.__webglTexture),zt(_t,T),T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)At(tt.__webglFramebuffer[yt],N,T,n.COLOR_ATTACHMENT0,_t,yt);else At(tt.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,_t,0);O(T)?I(_t):T.mipmaps.length>0&&n.texParameteri(_t,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&he(N)}function w(N){let T=N.textures;for(let tt=0,wt=T.length;tt<wt;tt++){let xt=T[tt];if(O(xt)&&xt.mipmapsAutoUpdate===!0){let Gt=D(N),Bt=i.get(xt).__webglTexture;e.bindTexture(Gt,Bt),I(Gt),e.unbindTexture()}}}let ct=[];function nt(N){if(N.samples>0){if(K(N)===!1){let T=N.textures,tt=N.width,wt=N.height,xt=n.COLOR_BUFFER_BIT,Gt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(N),_t=T.length>1;if(_t)for(let Yt=0;Yt<T.length;Yt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Yt=0;Yt<T.length;Yt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Yt]);let ee=i.get(T[Yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,tt,wt,0,0,tt,wt,xt,n.NEAREST),h===!0&&(ct.length=0,ct.push(n.COLOR_ATTACHMENT0+Yt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ct.push(Gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let Yt=0;Yt<T.length;Yt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Yt]);let ee=i.get(T[Yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Yt,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&h){let T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function j(N){return Math.min(r.maxSamples,N.samples)}function K(N){let T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(N){let T=l.render.frame;p.get(N)!==T&&(p.set(N,T),N.update())}function pt(N,T){let tt=N.colorSpace,wt=N.format,xt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==lr&&tt!==di&&(Ae.getTransfer(tt)===Re?(wt!==Bn||xt!==dn)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",tt)),T}function kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=et,this.resetTextureUnits=ft,this.getTextureUnits=Ct,this.setTextureUnits=Ot,this.setTexture2D=St,this.setTexture2DArray=It,this.setTexture3D=Ht,this.setTextureCube=Et,this.rebindTextures=ue,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=w,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=At,this.useMultisampledRTT=K,this.dispose=Q}function ax(n,t){function e(i,r=di){let o,l=Ae.getTransfer(r);if(i===dn)return n.UNSIGNED_BYTE;if(i===Pa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ca)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dc)return n.BYTE;if(i===Nc)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===Ea)return n.INT;if(i===Un)return n.UNSIGNED_INT;if(i===pn)return n.FLOAT;if(i===An)return n.HALF_FLOAT;if(i===Uc)return n.ALPHA;if(i===Bc)return n.RGB;if(i===Bn)return n.RGBA;if(i===Xn)return n.DEPTH_COMPONENT;if(i===Kn)return n.DEPTH_STENCIL;if(i===Ia)return n.RED;if(i===Ra)return n.RED_INTEGER;if(i===Li)return n.RG;if(i===La)return n.RG_INTEGER;if(i===Da)return n.RGBA_INTEGER;if(i===Gr||i===Vr||i===Hr||i===Xr)if(l===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Gr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Gr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Na||i===Oa||i===Fa||i===Ua)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Na)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ua)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ba||i===za||i===ka||i===Ga||i===Va||i===Wr||i===Ha)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Ba||i===za)return l===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ka)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ga)return o.COMPRESSED_R11_EAC;if(i===Va)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return o.COMPRESSED_RG11_EAC;if(i===Ha)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xa||i===Wa||i===Ya||i===qa||i===Za||i===Ja||i===$a||i===Ka||i===ja||i===Qa||i===tl||i===el||i===nl||i===il)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Xa)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wa)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ya)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qa)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Za)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$a)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ka)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ja)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qa)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===rl||i===ol)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===sl)return l===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===al||i===ll||i===Yr||i===cl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===al)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ki?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Tn({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Fn{constructor(t,e){super();let i=this,r=null,o=1,l=null,u="local-floor",h=1,f=null,p=null,g=null,_=null,x=null,M=null,A=typeof XRWebGLBinding<"u",y=new oh,v={},P=e.getContextAttributes(),O=null,I=null,D=[],E=[],S=new Pt,R=null,z=null,F=new nn;F.viewport=new Ne;let W=new nn;W.viewport=new Ne;let Y=[F,W],U=new ba,Z=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let St=D[q];return St===void 0&&(St=new Ps,D[q]=St),St.getTargetRaySpace()},this.getControllerGrip=function(q){let St=D[q];return St===void 0&&(St=new Ps,D[q]=St),St.getGripSpace()},this.getHand=function(q){let St=D[q];return St===void 0&&(St=new Ps,D[q]=St),St.getHandSpace()};function st(q){let St=E.indexOf(q.inputSource);if(St===-1)return;let It=D[St];It!==void 0&&(It.update(q.inputSource,q.frame,f||l),It.dispatchEvent({type:q.type,data:q.inputSource}))}function $(){r.removeEventListener("select",st),r.removeEventListener("selectstart",st),r.removeEventListener("selectend",st),r.removeEventListener("squeeze",st),r.removeEventListener("squeezestart",st),r.removeEventListener("squeezeend",st),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",ot);for(let q=0;q<D.length;q++){let St=E[q];St!==null&&(E[q]=null,D[q].disconnect(St))}Z=null,Q=null,y.reset();for(let q in v)delete v[q];if(t.setRenderTarget(O),x=null,_=null,g=null,r=null,I=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(S.width,S.height,!1),z!==null){let q=z.camera;q.fov=z.fov,q.zoom=z.zoom,q.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){o=q,i.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){u=q,i.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(q){f=q},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g===null&&A&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(O=t.getRenderTarget(),r.addEventListener("select",st),r.addEventListener("selectstart",st),r.addEventListener("selectend",st),r.addEventListener("squeeze",st),r.addEventListener("squeezestart",st),r.addEventListener("squeezeend",st),r.addEventListener("end",$),r.addEventListener("inputsourceschange",ot),P.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(S),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let It=null,Ht=null,Et=null;P.depth&&(Et=P.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,It=P.stencil?Kn:Xn,Ht=P.stencil?Ki:Un);let Vt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:o};g=this.getBinding(),_=g.createProjectionLayer(Vt),r.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),I=new $e(_.textureWidth,_.textureHeight,{format:Bn,type:dn,depthTexture:new li(_.textureWidth,_.textureHeight,Ht,void 0,void 0,void 0,void 0,void 0,void 0,It),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let It={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(r,e,It),r.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new $e(x.framebufferWidth,x.framebufferHeight,{format:Bn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),f=null,l=await r.requestReferenceSpace(u),et.setContext(r),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(q){for(let St=0;St<q.removed.length;St++){let It=q.removed[St],Ht=E.indexOf(It);Ht>=0&&(E[Ht]=null,D[Ht].disconnect(It))}for(let St=0;St<q.added.length;St++){let It=q.added[St],Ht=E.indexOf(It);if(Ht===-1){for(let Vt=0;Vt<D.length;Vt++)if(Vt>=E.length){E.push(It),Ht=Vt;break}else if(E[Vt]===null){E[Vt]=It,Ht=Vt;break}if(Ht===-1)break}let Et=D[Ht];Et&&Et.connect(It)}}function it(q,St){St===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(St.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let St=q.near,It=q.far;y.texture!==null&&(y.depthNear>0&&(St=y.depthNear),y.depthFar>0&&(It=y.depthFar)),U.near=W.near=F.near=St,U.far=W.far=F.far=It,(Z!==U.near||Q!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),Z=U.near,Q=U.far),U.layers.mask=q.layers.mask|6,F.layers.mask=U.layers.mask&-5,W.layers.mask=U.layers.mask&-3;let Ht=q.parent,Et=U.cameras;it(U,Ht);for(let Vt=0;Vt<Et.length;Vt++)it(Et[Vt],Ht);U.projectionMatrix.copy(F.projectionMatrix),U.projectionMatrixInverse.copy(F.projectionMatrixInverse),z===null&&q.isPerspectiveCamera&&(z={camera:q,fov:q.fov,zoom:q.zoom}),ft(q,U,Ht)};function ft(q,St,It){It===null?q.matrix.copy(St.matrixWorld):(q.matrix.copy(It.matrixWorld),q.matrix.invert(),q.matrix.multiply(St.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(St.projectionMatrix),q.projectionMatrixInverse.copy(St.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ws*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(_===null&&x===null))return h},this.setFoveation=function(q){h=q,_!==null&&(_.fixedFoveation=q),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)},this.getCameraTexture=function(q){return v[q]};let Ct=null;function Ot(q,St){if(p=St.getViewerPose(f||l),M=St,p!==null){let It=p.views;x!==null&&(t.setRenderTargetFramebuffer(I,x.framebuffer),t.setRenderTarget(I));let Ht=!1;It.length!==U.cameras.length&&(U.cameras.length=0,Ht=!0);for(let Dt=0;Dt<It.length;Dt++){let zt=It[Dt],Jt=null;if(x!==null)Jt=x.getViewport(zt);else{let mt=g.getViewSubImage(_,zt);Jt=mt.viewport,Dt===0&&(t.setRenderTargetTextures(I,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(I))}let ht=Y[Dt];ht===void 0&&(ht=new nn,ht.layers.enable(Dt),ht.viewport=new Ne,Y[Dt]=ht),ht.matrix.fromArray(zt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(zt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Dt===0&&(U.matrix.copy(ht.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ht===!0&&U.cameras.push(ht)}let Et=r.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&A){g=i.getBinding();let Dt=g.getDepthInformation(It[0]);Dt&&Dt.isValid&&Dt.texture&&y.init(Dt,r.renderState)}if(Et&&Et.includes("camera-access")&&A){t.state.unbindTexture(),g=i.getBinding();for(let Dt=0;Dt<It.length;Dt++){let zt=It[Dt].camera;if(zt){let Jt=v[zt];Jt||(Jt=new gr,v[zt]=Jt);let ht=g.getCameraImage(zt);Jt.sourceTexture=ht}}}}for(let It=0;It<D.length;It++){let Ht=E[It],Et=D[It];Ht!==null&&Et!==void 0&&Et.update(Ht,St,f||l)}Ct&&Ct(q,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),M=null}let et=new ff;et.setAnimationLoop(Ot),this.setAnimationLoop=function(q){Ct=q},this.dispose=function(){}}},hx=new Pe,Sf=new ve;Sf.set(-1,0,0,0,1,0,0,0,1);function ux(n,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function i(y,v){v.color.getRGB(y.fogColor.value,qc(n)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function r(y,v,P,O,I){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(y,v):v.isMeshLambertMaterial?(o(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(y,v),g(y,v)):v.isMeshPhongMaterial?(o(y,v),p(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(y,v),_(y,v),v.isMeshPhysicalMaterial&&x(y,v,I)):v.isMeshMatcapMaterial?(o(y,v),M(y,v)):v.isMeshDepthMaterial?o(y,v):v.isMeshDistanceMaterial?(o(y,v),A(y,v)):v.isMeshNormalMaterial?o(y,v):v.isLineBasicMaterial?(l(y,v),v.isLineDashedMaterial&&u(y,v)):v.isPointsMaterial?h(y,v,P,O):v.isSpriteMaterial?f(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Ke&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Ke&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let P=t.get(v),O=P.envMap,I=P.envMapRotation;O&&(y.envMap.value=O,y.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(I)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Sf),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function l(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function u(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function h(y,v,P,O){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*P,y.scale.value=O*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function f(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function g(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function _(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function x(y,v,P){y.ior.value=v.ior,v.diffuseRoughness>0&&(y.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ke&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,v){v.matcap&&(y.matcap.value=v.matcap)}function A(y,v){let P=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function fx(n,t,e,i){let r={},o={};function l(P,O){let I=O.program;i.uniformBlockBinding(P,I,r[P.id])}function u(P,O){let I=r[P.id];I===void 0&&(M(P),I=h(P),r[P.id]=I,P.addEventListener("dispose",y));let D=O.program;i.updateUBOMapping(P,D);let E=t.render.frame;o[P.id]!==E&&(f(P),o[P.id]=E)}function h(P){let O=n.createBuffer(),I=P.__size,D=P.usage;return n.bindBuffer(n.UNIFORM_BUFFER,O),n.bufferData(n.UNIFORM_BUFFER,I,D),n.bindBuffer(n.UNIFORM_BUFFER,null),O}function f(P){let O=r[P.id],I=P.uniforms,D=P.__cache;n.bindBuffer(n.UNIFORM_BUFFER,O);for(let E=0,S=I.length;E<S;E++){let R=I[E];if(Array.isArray(R))for(let z=0,F=R.length;z<F;z++)p(R[z],E,z,D);else p(R,E,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(P,O,I,D){if(_(P,O,I,D)===!0){let E=P.__offset,S=P.value;if(Array.isArray(S)){let R=0;for(let z=0;z<S.length;z++){let F=S[z],W=A(F,!0);g(F,P.__data,R),R+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else g(S,P.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,P.__data)}}function g(P,O,I){typeof P=="number"||typeof P=="boolean"?O[I]=P:P.isMatrix3?(O[I]=P.elements[0],O[I+1]=P.elements[1],O[I+2]=P.elements[2],O[I+3]=0,O[I+4]=P.elements[3],O[I+5]=P.elements[4],O[I+6]=P.elements[5],O[I+7]=0,O[I+8]=P.elements[6],O[I+9]=P.elements[7],O[I+10]=P.elements[8],O[I+11]=0):ArrayBuffer.isView(P)?O.set(P.subarray(0,O.length-I),I):P.toArray(O,I)}function _(P,O,I,D){let E=P.value,S=O+"_"+I;if(Array.isArray(E)){D[S]===void 0&&(D[S]=[]);let R=D[S],z=!1;for(let F=0;F<E.length;F++)x(E[F],R,F)===!0&&(z=!0);return z}return x(E,D,S)}function x(P,O,I){if(O[I]===void 0)return typeof P=="number"||typeof P=="boolean"?O[I]=P:ArrayBuffer.isView(P)?O[I]=P.slice():O[I]=P.clone(),!0;{let D=O[I];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return O[I]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(D.equals(P)===!1)return D.copy(P),!0}}return!1}function M(P){let O=P.uniforms,I=0,D=16;for(let S=0,R=O.length;S<R;S++){let z=Array.isArray(O[S])?O[S]:[O[S]];for(let F=0,W=z.length;F<W;F++){let Y=z[F],U=Array.isArray(Y.value)?Y.value:[Y.value],Z=Array.isArray(O[S])||Array.isArray(Y.value),Q=I;for(let $=0,ot=U.length;$<ot;$++){let it=U[$],ft=A(it,Z),Ct=I%D,Ot=Ct%ft.boundary,et=Ct+Ot;I+=Ot,et!==0&&D-et<ft.storage&&(I+=D-et),$===0&&(Q=I),I+=ft.storage}let st=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new st((I-Q)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Q}}let E=I%D;return E>0&&(I+=D-E),P.__size=I,P.__cache={},this}function A(P,O){let I={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(I.boundary=4,I.storage=4):P.isVector2?(I.boundary=8,I.storage=8):P.isVector3||P.isColor?(I.boundary=16,I.storage=12):P.isVector4?(I.boundary=16,I.storage=16):P.isMatrix3?(I.boundary=16,I.storage=48):P.isMatrix4?(I.boundary=16,I.storage=64):P.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(I.boundary=16,I.storage=P.byteLength):me("WebGLRenderer: Unsupported uniform value type.",P),O===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function y(P){let O=P.target;O.removeEventListener("dispose",y),n.deleteBuffer(r[O.id]),delete r[O.id],delete o[O.id]}function v(){for(let P in r)n.deleteBuffer(r[P]);r={},o={}}return{bind:l,update:u,dispose:v}}var dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function px(){return jn===null&&(jn=new dr(dx,16,16,Li,An),jn.name="DFG_LUT",jn.minFilter=ln,jn.magFilter=ln,jn.wrapS=Vn,jn.wrapT=Vn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var ml=class{constructor(t={}){let{canvas:e=Iu(),context:i=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:x=dn}=t;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=l;let A=x,y=new Set([Da,La,Ra]),v=new Set([dn,Un,zs,Ki,Pa,Ca]),P=new Uint32Array(4),O=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,E=null,S=[],R=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,W=!1,Y=null,U=null,Z=null,Q=null;this._outputColorSpace=Xe;let st=0,$=0,ot=null,it=-1,ft=null,Ct=new Ne,Ot=new Ne,et=null,q=new _e(0),St=0,It=e.width,Ht=e.height,Et=1,Vt=null,se=null,Dt=new Ne(0,0,It,Ht),zt=new Ne(0,0,It,Ht),Jt=!1,ht=new bi,mt=new sa,bt=!1,qt=!1,At=new Pe,ie=new X,Zt=new Ne,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function ge(){return ot===null?Et:1}let w=i;function ct(L,J){return e.getContext(L,J)}let nt,j,K,Ut,pt,kt,N,T,tt,wt,xt,Gt,Bt,_t,yt,Yt,ee,G,vt,Ft,Wt,$t,Qt;try{let L={alpha:!0,depth:r,stencil:o,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),w===null){let J="webgl2";if(w=ct(J,L),w===null)throw ct(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}H()}catch(L){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),fe("WebGLRenderer: "+L.message),L}function H(){nt=new w0(w),nt.init(),Wt=new ax(w,nt),j=new p0(w,nt,t,Wt),K=new rx(w,nt),j.reversedDepthBuffer&&_&&K.buffers.depth.setReversed(!0),U=w.createFramebuffer(),Z=w.createFramebuffer(),Q=w.createFramebuffer(),Ut=new P0(w),pt=new W_,kt=new ox(w,nt,K,pt,j,Wt,Ut),N=new T0(F),T=new Ep(w),$t=new f0(w,T),tt=new A0(w,T,Ut,$t),wt=new I0(w,tt,T,$t,Ut),G=new C0(w,j,kt),yt=new m0(pt),xt=new X_(F,N,nt,j,$t,yt),Gt=new ux(F,pt),Bt=new q_,_t=new Q_(nt),ee=new u0(F,N,K,wt,M,h),Yt=new sx(F,wt,j),Qt=new fx(w,Ut,j,K),vt=new d0(w,nt,Ut),Ft=new E0(w,nt,Ut),Ut.programs=xt.programs,F.capabilities=j,F.extensions=nt,F.properties=pt,F.renderLists=Bt,F.shadowMap=Yt,F.state=K,F.info=Ut}A!==dn&&(z=new L0(A,e.width,e.height,u,r,o));let V=new ah(F,w);this.xr=V,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let L=nt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=nt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(L){L===void 0||L===Et||(Et=L,this.setSize(It,Ht,!1))},this.getSize=function(L){return L.set(It,Ht)},this.setSize=function(L,J,gt=!0){if(V.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}It=L,Ht=J,e.width=Math.floor(L*Et),e.height=Math.floor(J*Et),gt===!0&&(e.style.width=L+"px",e.style.height=J+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,L,J)},this.getDrawingBufferSize=function(L){return L.set(It*Et,Ht*Et).floor()},this.setDrawingBufferSize=function(L,J,gt){It=L,Ht=J,Et=gt,e.width=Math.floor(L*gt),e.height=Math.floor(J*gt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,L,J)},this.setEffects=function(L){if(A===dn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let J=0;J<L.length;J++)if(L[J].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Ct)},this.getViewport=function(L){return L.copy(Dt)},this.setViewport=function(L,J,gt,at){L.isVector4?Dt.set(L.x,L.y,L.z,L.w):Dt.set(L,J,gt,at),K.viewport(Ct.copy(Dt).multiplyScalar(ge()).round())},this.getScissor=function(L){return L.copy(zt)},this.setScissor=function(L,J,gt,at){L.isVector4?zt.set(L.x,L.y,L.z,L.w):zt.set(L,J,gt,at),K.scissor(Ot.copy(zt).multiplyScalar(ge()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(L){K.setScissorTest(Jt=L)},this.setOpaqueSort=function(L){Vt=L},this.setTransparentSort=function(L){se=L},this.getClearColor=function(L){return L.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(L=!0,J=!0,gt=!0){let at=0;if(L){let rt=!1;if(ot!==null){let Kt=ot.texture.format;rt=y.has(Kt)}if(rt){let Kt=ot.texture.type,oe=v.has(Kt),jt=ee.getClearColor(),Rt=ee.getClearAlpha(),ce=jt.r,de=jt.g,we=jt.b;oe?(P[0]=ce,P[1]=de,P[2]=we,P[3]=Rt,w.clearBufferuiv(w.COLOR,0,P)):(O[0]=ce,O[1]=de,O[2]=we,O[3]=Rt,w.clearBufferiv(w.COLOR,0,O))}else at|=w.COLOR_BUFFER_BIT}J&&(at|=w.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(at|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&w.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),Y=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),z!==null&&z.dispose(),ee.dispose(),Bt.dispose(),_t.dispose(),kt.dispose(),pt.dispose(),N.dispose(),wt.dispose(),tt.dispose(),$t.dispose(),Qt.dispose(),xt.dispose(),V.dispose(),V.removeEventListener("sessionstart",Qe),V.removeEventListener("sessionend",is),Rn.stop()};function Mt(L){L.preventDefault(),Hc("WebGLRenderer: Context Lost."),W=!0}function dt(){Hc("WebGLRenderer: Context Restored."),W=!1;let L=Ut.autoReset,J=Yt.enabled,gt=Yt.autoUpdate,at=Yt.needsUpdate,rt=Yt.type;H(),Ut.autoReset=L,Yt.enabled=J,Yt.autoUpdate=gt,Yt.needsUpdate=at,Yt.type=rt}function lt(L){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Xt(L){let J=L.target;J.removeEventListener("dispose",Xt),te(J)}function te(L){Me(L),pt.remove(L)}function Me(L){let J=pt.get(L).programs;J!==void 0&&(J.forEach(function(gt){xt.releaseProgram(gt)}),(L.isShaderMaterial||L.isNodeMaterial)&&xt.releaseShaderCache(L))}this.renderBufferDirect=function(L,J,gt,at,rt,Kt){J===null&&(J=he);let oe=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,jt=Dl(L,J,gt,at,rt);K.setMaterial(at,oe);let Rt=gt.index,ce=1;if(at.wireframe===!0){if(Rt=tt.getWireframeAttribute(gt),Rt===void 0)return;ce=2}let de=gt.drawRange,we=gt.attributes.position,le=de.start*ce,be=(de.start+de.count)*ce;Kt!==null&&(le=Math.max(le,Kt.start*ce),be=Math.min(be,(Kt.start+Kt.count)*ce)),Rt!==null?(le=Math.max(le,0),be=Math.min(be,Rt.count)):we!=null&&(le=Math.max(le,0),be=Math.min(be,we.count));let s=be-le;if(s<0||s===1/0)return;$t.setup(rt,at,jt,gt,Rt);let a,c=vt;if(Rt!==null&&(a=T.get(Rt),c=Ft,c.setIndex(a)),rt.isMesh)at.wireframe===!0?(K.setLineWidth(at.wireframeLinewidth*ge()),c.setMode(w.LINES)):c.setMode(w.TRIANGLES);else if(rt.isLine){let d=at.linewidth;d===void 0&&(d=1),K.setLineWidth(d*ge()),rt.isLineSegments?c.setMode(w.LINES):rt.isLineLoop?c.setMode(w.LINE_LOOP):c.setMode(w.LINE_STRIP)}else rt.isPoints?c.setMode(w.POINTS):rt.isSprite&&c.setMode(w.TRIANGLES);if(rt.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))c.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let d=rt._multiDrawStarts,m=rt._multiDrawCounts,b=rt._multiDrawCount,C=Rt?T.get(Rt).bytesPerElement:1,k=pt.get(at).currentProgram.getUniforms();for(let B=0;B<b;B++)k.setValue(w,"_gl_DrawID",B),c.render(d[B]/C,m[B])}else if(rt.isInstancedMesh)c.renderInstances(le,s,rt.count);else if(gt.isInstancedBufferGeometry){let d=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,m=Math.min(gt.instanceCount,d);c.renderInstances(le,s,m)}else c.render(le,s)};function De(L,J,gt,at){Y!==null&&L.isNodeMaterial&&Y.setObject(at,L),bt===!0&&yt.setState(L,gt,!1),L.transparent===!0&&L.side===je&&L.forceSinglePass===!1?(L.side=Ke,L.needsUpdate=!0,Fi(L,J,at),L.side=Jn,L.needsUpdate=!0,Fi(L,J,at),L.side=je):Fi(L,J,at)}this.compile=function(L,J,gt=null){gt===null&&(gt=L),Y!==null&&Y.renderStart(L,J,gt),E=_t.get(gt),E.init(J),R.push(E),gt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(E.pushLight(rt),rt.castShadow&&E.pushShadow(rt))}),L!==gt&&L.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(E.pushLight(rt),rt.castShadow&&E.pushShadow(rt))}),E.setupLights(),Y!==null&&Y.updateLights(E.state.lightsArray),qt=this.localClippingEnabled,bt=yt.init(this.clippingPlanes,qt),bt===!0&&yt.setGlobalState(this.clippingPlanes,J),Y!==null&&Yt.render(E.state.shadowsArray,gt,J);let at=new Set;return L.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Kt=rt.material;if(Kt)if(Array.isArray(Kt))for(let oe=0;oe<Kt.length;oe++){let jt=Kt[oe];De(jt,gt,J,rt),at.add(jt)}else De(Kt,gt,J,rt),at.add(Kt)}),E=R.pop(),Y!==null&&Y.renderEnd(),at},this.compileAsync=function(L,J,gt=null){let at=this.compile(L,J,gt);return new Promise(rt=>{function Kt(){if(at.forEach(function(oe){let Rt=pt.get(oe).currentProgram;(Rt===void 0||Rt.isReady())&&at.delete(oe)}),at.size===0){rt(L);return}setTimeout(Kt,10)}nt.get("KHR_parallel_shader_compile")!==null?Kt():setTimeout(Kt,10)})};let Ve=null;function Ge(L){Ve&&Ve(L)}function Qe(){Rn.stop()}function is(){Rn.start()}let Rn=new ff;Rn.setAnimationLoop(Ge),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(L){Ve=L,V.setAnimationLoop(L),L===null?Rn.stop():Rn.start()},V.addEventListener("sessionstart",Qe),V.addEventListener("sessionend",is),this.render=function(L,J){if(J!==void 0&&J.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Y!==null&&Y.renderStart(L,J);let gt=V.enabled===!0&&V.isPresenting===!0,at=z!==null&&(ot===null||gt)&&z.begin(F,ot);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(J),J=V.getCamera()),L.isScene===!0&&L.onBeforeRender(F,L,J,ot),E=_t.get(L,R.length),E.init(J),E.state.textureUnits=kt.getTextureUnits(),R.push(E),At.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?mt.setFromArrayCamera(J):ht.setFromProjectionMatrix(At,Cn,J.reversedDepth),qt=this.localClippingEnabled,bt=yt.init(this.clippingPlanes,qt),D=Bt.get(L,S.length),D.init(),S.push(D),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let oe=F.xr.getDepthSensingMesh();oe!==null&&Oi(oe,J,-1/0,F.sortObjects)}Oi(L,J,0,F.sortObjects),D.finish(),Y!==null&&Y.updateLights(E.state.lightsArray),F.sortObjects===!0&&D.sort(Vt,se),ue=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,ue&&ee.addToRenderList(D,L),this.info.autoReset===!0&&this.info.reset(),bt===!0&&yt.beginShadows();let rt=E.state.shadowsArray;if(Yt.render(rt,L,J),bt===!0&&yt.endShadows(),(at&&z.hasRenderPass())===!1){let oe=D.opaque,jt=D.transmissive;if(E.setupLights(),J.isArrayCamera){let Rt=J.cameras;if(jt.length>0)for(let ce=0,de=Rt.length;ce<de;ce++){let we=Rt[ce];En(oe,jt,L,we)}ue&&ee.render(L);for(let ce=0,de=Rt.length;ce<de;ce++){let we=Rt[ce];rn(D,L,we,we.viewport)}}else jt.length>0&&En(oe,jt,L,J),ue&&ee.render(L),rn(D,L,J)}ot!==null&&$===0&&(kt.updateMultisampleRenderTarget(ot),kt.updateRenderTargetMipmap(ot)),at&&z.end(F),L.isScene===!0&&L.onAfterRender(F,L,J),$t.resetDefaultState(),it=-1,ft=null,R.pop(),R.length>0?(E=R[R.length-1],kt.setTextureUnits(E.state.textureUnits),bt===!0&&yt.setGlobalState(F.clippingPlanes,E.state.camera)):E=null,S.pop(),S.length>0?D=S[S.length-1]:D=null,Y!==null&&Y.renderEnd()};function Oi(L,J,gt,at){if(L.visible===!1)return;if(L.layers.test(J.layers)){if(L.isGroup)gt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(J);else if(L.isLight)E.pushLight(L),L.castShadow&&E.pushShadow(L);else if(L.isSprite){let oe=J.isArrayCamera?mt:ht;if(!L.frustumCulled||L.intersectsFrustum(oe)){at&&Zt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(At);let jt=wt.update(L),Rt=L.material;Rt.visible&&D.push(L,jt,Rt,gt,Zt.z,null,J)}}else if(L.isMesh||L.isLine||L.isPoints){let oe=J.isArrayCamera?mt:ht;if(!L.frustumCulled||L.intersectsFrustum(oe)){let jt=wt.update(L),Rt=L.material;if(at&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Zt.copy(L.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),Zt.copy(jt.boundingSphere.center)),Zt.applyMatrix4(L.matrixWorld).applyMatrix4(At)),Array.isArray(Rt)){let ce=jt.groups;for(let de=0,we=ce.length;de<we;de++){let le=ce[de],be=Rt[le.materialIndex];be&&be.visible&&D.push(L,jt,be,gt,Zt.z,le,J)}}else Rt.visible&&D.push(L,jt,Rt,gt,Zt.z,null,J)}}}let Kt=L.children;for(let oe=0,jt=Kt.length;oe<jt;oe++)Oi(Kt[oe],J,gt,at)}function rn(L,J,gt,at){let{opaque:rt,transmissive:Kt,transparent:oe}=L;E.setupLightsView(gt),bt===!0&&yt.setGlobalState(F.clippingPlanes,gt),at&&K.viewport(Ct.copy(at)),rt.length>0&&ss(rt,J,gt),Kt.length>0&&ss(Kt,J,gt),oe.length>0&&ss(oe,J,gt),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function En(L,J,gt,at){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[at.id]===void 0){let le=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[at.id]=new $e(1,1,{generateMipmaps:!0,type:le?An:dn,minFilter:$i,samples:Math.max(4,j.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Kt=E.state.transmissionRenderTarget[at.id],oe=at.viewport||Ct;Kt.setSize(oe.z*F.transmissionResolutionScale,oe.w*F.transmissionResolutionScale);let jt=F.getRenderTarget(),Rt=F.getActiveCubeFace(),ce=F.getActiveMipmapLevel();F.setRenderTarget(Kt),F.getClearColor(q),St=F.getClearAlpha(),St<1&&F.setClearColor(16777215,.5),F.clear(),ue&&ee.render(gt);let de=F.toneMapping;F.toneMapping=$n;let we=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),E.setupLightsView(at),bt===!0&&yt.setGlobalState(F.clippingPlanes,at),ss(L,gt,at),kt.updateMultisampleRenderTarget(Kt),kt.updateRenderTargetMipmap(Kt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let be=0,s=J.length;be<s;be++){let a=J[be],{object:c,geometry:d,material:m,group:b}=a;if(m.side===je&&c.layers.test(at.layers)){let C=m.side;m.side=Ke,m.needsUpdate=!0,ho(c,gt,at,d,m,b),m.side=C,m.needsUpdate=!0,le=!0}}le===!0&&(kt.updateMultisampleRenderTarget(Kt),kt.updateRenderTargetMipmap(Kt))}F.setRenderTarget(jt,Rt,ce),F.setClearColor(q,St),we!==void 0&&(at.viewport=we),F.toneMapping=de}function ss(L,J,gt){let at=J.isScene===!0?J.overrideMaterial:null;for(let rt=0,Kt=L.length;rt<Kt;rt++){let oe=L[rt],{object:jt,geometry:Rt,group:ce}=oe,de=oe.material;de.allowOverride===!0&&at!==null&&(de=at),jt.layers.test(gt.layers)&&ho(jt,J,gt,Rt,de,ce)}}function ho(L,J,gt,at,rt,Kt){Y!==null&&rt.isNodeMaterial&&Y.setObject(L,rt),L.onBeforeRender(F,J,gt,at,rt,Kt),L.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),rt.onBeforeRender(F,J,gt,at,L,Kt),rt.transparent===!0&&rt.side===je&&rt.forceSinglePass===!1?(rt.side=Ke,rt.needsUpdate=!0,F.renderBufferDirect(gt,J,at,rt,L,Kt),rt.side=Jn,rt.needsUpdate=!0,F.renderBufferDirect(gt,J,at,rt,L,Kt),rt.side=je):F.renderBufferDirect(gt,J,at,rt,L,Kt),L.onAfterRender(F,J,gt,at,rt,Kt)}function uo(L){let J=0;for(let gt of L)gt.texture!==null&&J++;return J}function Fi(L,J,gt){J.isScene!==!0&&(J=he);let at=pt.get(L),rt=E.state.lights,Kt=E.state.shadowsArray,oe=rt.state.version,jt=xt.getParameters(L,rt.state,Kt,J,gt,E.state.lightProbeGridArray),Rt=xt.getProgramCacheKey(jt),ce=at.programs;at.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?J.environment:null,at.fog=J.fog;let de=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;at.envMap=N.get(L.envMap||at.environment,de),at.envMapRotation=at.environment!==null&&L.envMap===null?J.environmentRotation:L.envMapRotation,ce===void 0&&(L.addEventListener("dispose",Xt),ce=new Map,at.programs=ce,at.programVariants=new Map);let we=ce.get(Rt);if(we!==void 0){if(at.currentProgram===we&&at.lightsStateVersion===oe)return fo(L,jt),we}else jt.uniforms=xt.getUniforms(L),Y!==null&&L.isNodeMaterial&&Y.build(L,gt,jt),L.onBeforeCompile(jt,F),we=xt.acquireProgram(jt,Rt),ce.set(Rt,we),at.uniforms=jt.uniforms;let le=at.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(le.clippingPlanes=yt.uniform),fo(L,jt),at.needsLights=Ol(L),at.lightsStateVersion=oe,at.needsLights&&(le.ambientLightColor.value=rt.state.ambient,le.sunLights.value=rt.state.sun,le.sunLightShadows.value=rt.state.sunShadow,le.directionalLights.value=rt.state.directional,le.directionalLightShadows.value=rt.state.directionalShadow,le.spotLights.value=rt.state.spot,le.spotLightShadows.value=rt.state.spotShadow,le.rectAreaLights.value=rt.state.rectArea,le.ltc_1.value=rt.state.rectAreaLTC1,le.ltc_2.value=rt.state.rectAreaLTC2,le.pointLights.value=rt.state.point,le.pointLightShadows.value=rt.state.pointShadow,le.hemisphereLights.value=rt.state.hemi,le.sunShadowMatrix.value=rt.state.sunShadowMatrix,le.sunShadowCascade.value=rt.state.sunShadowCascade,le.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,le.spotLightMatrix.value=rt.state.spotLightMatrix,le.spotLightMap.value=rt.state.spotLightMap,le.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=uo(E.state.lightProbeGridArray),at.currentProgram=we,at.uniformsList=null,we}function Ll(L,J,gt,at,rt){let Kt=pt.get(L),oe=Kt.currentProgram.id+","+at+","+rt,jt=Kt.programVariants.get(oe);return jt===void 0?(jt=Fi(L,J,gt),Kt.programVariants.set(oe,jt)):(Kt.currentProgram=jt,Kt.uniformsList=null,Kt.outputColorSpace=at,Kt.toneMapping=rt),jt}function ti(L){if(L.uniformsList===null){let J=L.currentProgram.getUniforms();L.uniformsList=ks.seqWithValue(J.seq,L.uniforms)}return L.uniformsList}function fo(L,J){let gt=pt.get(L);gt.outputColorSpace=J.outputColorSpace,gt.batching=J.batching,gt.batchingColor=J.batchingColor,gt.instancing=J.instancing,gt.instancingColor=J.instancingColor,gt.instancingMorph=J.instancingMorph,gt.skinning=J.skinning,gt.morphTargets=J.morphTargets,gt.morphNormals=J.morphNormals,gt.morphColors=J.morphColors,gt.morphTargetsCount=J.morphTargetsCount,gt.numClippingPlanes=J.numClippingPlanes,gt.numIntersection=J.numClipIntersection,gt.vertexAlphas=J.vertexAlphas,gt.vertexTangents=J.vertexTangents,gt.toneMapping=J.toneMapping}function Dl(L,J,gt,at,rt){J.isScene!==!0&&(J=he),kt.resetTextureUnits();let Kt=J.fog,oe=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?J.environment:null,jt=ot===null?F.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ae.workingColorSpace,Rt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ce=N.get(at.envMap||oe,Rt),de=at.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,we=!!gt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),le=!!gt.morphAttributes.position,be=!!gt.morphAttributes.normal,s=!!gt.morphAttributes.color,a=$n;at.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(a=F.toneMapping);let c=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,d=c!==void 0?c.length:0,m=pt.get(at),b=E.state.lights;if(bt===!0&&(qt===!0||L!==ft)){let ae=L===ft&&at.id===it;yt.setState(at,L,ae)}let C=!1,k=!1;at.version===m.__version?m.needsLights&&m.lightsStateVersion!==b.state.version||rt.isBatchedMesh&&m.batching===!1||!rt.isBatchedMesh&&m.batching===!0||rt.isBatchedMesh&&m.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&m.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&m.instancing===!1||!rt.isInstancedMesh&&m.instancing===!0||rt.isSkinnedMesh&&m.skinning===!1||!rt.isSkinnedMesh&&m.skinning===!0||rt.isInstancedMesh&&m.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&m.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&m.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&m.instancingMorph===!1&&rt.morphTexture!==null||m.envMap!==ce||at.fog===!0&&m.fog!==Kt||m.numClippingPlanes!==void 0&&(m.numClippingPlanes!==yt.numPlanes||m.numIntersection!==yt.numIntersection)||m.vertexAlphas!==de||m.vertexTangents!==we||m.morphTargets!==le||m.morphNormals!==be||m.morphColors!==s||m.morphTargetsCount!==d||m.numLightProbeGrids!==uo(E.state.lightProbeGridArray)?C=!0:(m.outputColorSpace!==jt||m.toneMapping!==a)&&(k=!0):(C=!0,m.__version=at.version);let B=m.currentProgram;(C===!0||k===!0)&&(B=k===!0?Ll(at,J,rt,jt,a):Fi(at,J,rt),Y&&at.isNodeMaterial&&Y.onUpdateProgram(at,B,m));let ut=!1,Nt=!1,Tt=!1,Lt=B.getUniforms(),re=m.uniforms;if(K.useProgram(B.program)&&(ut=!0,Nt=!0,Tt=!0),at.id!==it&&(it=at.id,Nt=!0),ut||ft!==L){K.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Lt.setValue(w,"projectionMatrix",L.projectionMatrix),Lt.setValue(w,"viewMatrix",L.matrixWorldInverse);let ye=Lt.map.cameraPosition;ye!==void 0&&ye.setValue(w,ie.setFromMatrixPosition(L.matrixWorld)),j.logarithmicDepthBuffer&&Lt.setValue(w,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Lt.setValue(w,"isOrthographic",L.isOrthographicCamera===!0),ft!==L&&(ft=L,Nt=!0,Tt=!0)}if(m.needsLights&&(b.state.sunShadowMap.length>0&&Lt.setValue(w,"sunShadowMap",b.state.sunShadowMap,kt),b.state.directionalShadowMap.length>0&&Lt.setValue(w,"directionalShadowMap",b.state.directionalShadowMap,kt),b.state.spotShadowMap.length>0&&Lt.setValue(w,"spotShadowMap",b.state.spotShadowMap,kt),b.state.pointShadowMap.length>0&&Lt.setValue(w,"pointShadowMap",b.state.pointShadowMap,kt)),rt.isSkinnedMesh){Lt.setOptional(w,rt,"bindMatrix"),Lt.setOptional(w,rt,"bindMatrixInverse");let ae=rt.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Lt.setValue(w,"boneTexture",ae.boneTexture,kt))}rt.isBatchedMesh&&(Lt.setOptional(w,rt,"batchingTexture"),Lt.setValue(w,"batchingTexture",rt._matricesTexture,kt),Lt.setOptional(w,rt,"batchingIdTexture"),Lt.setValue(w,"batchingIdTexture",rt._indirectTexture,kt),Lt.setOptional(w,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Lt.setValue(w,"batchingColorTexture",rt._colorsTexture,kt));let pe=gt.morphAttributes;if((pe.position!==void 0||pe.normal!==void 0||pe.color!==void 0)&&G.update(rt,gt,B),(Nt||m.receiveShadow!==rt.receiveShadow)&&(m.receiveShadow=rt.receiveShadow,Lt.setValue(w,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&J.environment!==null&&(re.envMapIntensity.value=J.environmentIntensity),re.dfgLUT!==void 0&&(re.dfgLUT.value=px()),Nt){if(Lt.setValue(w,"toneMappingExposure",F.toneMappingExposure),m.needsLights&&Nl(re,Tt),Kt&&at.fog===!0&&Gt.refreshFogUniforms(re,Kt),Gt.refreshMaterialUniforms(re,at,Et,Ht,E.state.transmissionRenderTarget[L.id]),m.needsLights&&m.numLightProbeGrids>0){let ae=I,ye=0;for(let Fe of E.state.lightProbeGridArray)Fe.texture!==null&&(ae.textures[ye]=Fe.texture,ae.min[ye]=Fe.boundingBox.min,ae.max[ye]=Fe.boundingBox.max,ae.resolution[ye]=Fe.resolution,ae.intensity[ye]=Fe.intensity,ye++);for(let Fe in ae)ae[Fe].length=ye;re.probesSH.value=ae.textures,re.probesMin.value=ae.min,re.probesMax.value=ae.max,re.probesResolution.value=ae.resolution,re.probesIntensity.value=ae.intensity}ks.upload(w,ti(m),re,kt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(ks.upload(w,ti(m),re,kt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Lt.setValue(w,"center",rt.center),Lt.setValue(w,"modelViewMatrix",rt.modelViewMatrix),Lt.setValue(w,"normalMatrix",rt.normalMatrix),Lt.setValue(w,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){let ae=at.uniformsGroups;for(let ye=0,Fe=ae.length;ye<Fe;ye++){let xn=ae[ye];Qt.update(xn,B),Qt.bind(xn,B)}}return B}function Nl(L,J){L.ambientLightColor.needsUpdate=J,L.sunLights.needsUpdate=J,L.sunLightShadows.needsUpdate=J,L.directionalLights.needsUpdate=J,L.directionalLightShadows.needsUpdate=J,L.pointLights.needsUpdate=J,L.pointLightShadows.needsUpdate=J,L.spotLights.needsUpdate=J,L.spotLightShadows.needsUpdate=J,L.rectAreaLights.needsUpdate=J,L.hemisphereLights.needsUpdate=J}function Ol(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(L,J,gt){let at=pt.get(L);at.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),pt.get(L.texture).__webglTexture=J,pt.get(L.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:gt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,J){let gt=pt.get(L);gt.__webglFramebuffer=J,gt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(L,J=0,gt=0){ot=L,st=J,$=gt;let at=null,rt=!1,Kt=!1;if(L){let jt=pt.get(L);if(jt.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(w.FRAMEBUFFER,jt.__webglFramebuffer),Ct.copy(L.viewport),Ot.copy(L.scissor),et=L.scissorTest,K.viewport(Ct),K.scissor(Ot),K.setScissorTest(et),it=-1;return}else if(jt.__webglFramebuffer===void 0)kt.setupRenderTarget(L);else if(jt.__hasExternalTextures)kt.rebindTextures(L,pt.get(L.texture).__webglTexture,pt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let de=L.depthTexture;if(jt.__boundDepthTexture!==de){if(de!==null&&pt.has(de)&&(L.width!==de.image.width||L.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(L)}}let Rt=L.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(Kt=!0);let ce=pt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ce[J])?at=ce[J][gt]:at=ce[J],rt=!0):L.samples>0&&kt.useMultisampledRTT(L)===!1?at=pt.get(L).__webglMultisampledFramebuffer:Array.isArray(ce)?at=ce[gt]:at=ce,Ct.copy(L.viewport),Ot.copy(L.scissor),et=L.scissorTest}else Ct.copy(Dt).multiplyScalar(Et).round(),Ot.copy(zt).multiplyScalar(Et).round(),et=Jt;if(gt!==0&&(at=U),K.bindFramebuffer(w.FRAMEBUFFER,at)&&K.drawBuffers(L,at),K.viewport(Ct),K.scissor(Ot),K.setScissorTest(et),rt){let jt=pt.get(L.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+J,jt.__webglTexture,gt)}else if(Kt){let jt=J;for(let Rt=0;Rt<L.textures.length;Rt++){let ce=pt.get(L.textures[Rt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Rt,ce.__webglTexture,gt,jt)}}else if(L!==null&&gt!==0){let jt=pt.get(L.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,jt.__webglTexture,gt)}it=-1};function po(L){let J=pt.get(L);return(J.__readFormat!==L.format||J.__readType!==L.type)&&(J.__readFormat=L.format,J.__readType=L.type,J.__formatReadable=j.textureFormatReadable(L.format),J.__typeReadable=j.textureTypeReadable(L.type)),J}this.readRenderTargetPixels=function(L,J,gt,at,rt,Kt,oe,jt=0){if(!(L&&L.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=pt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&oe!==void 0&&(Rt=Rt[oe]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let ce=K.getBoundFramebuffer(w.READ_FRAMEBUFFER);K.bindFramebuffer(w.READ_FRAMEBUFFER,Rt);try{let de=L.textures[jt],we=de.format,le=de.type;L.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+jt);let be=po(de);if(be.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=L.width-at&&gt>=0&&gt<=L.height-rt&&w.readPixels(J,gt,at,rt,Wt.convert(we),Wt.convert(le),Kt)}finally{K.bindFramebuffer(w.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(L,J,gt,at,rt,Kt,oe,jt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=pt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&oe!==void 0&&(Rt=Rt[oe]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(J>=0&&J<=L.width-at&&gt>=0&&gt<=L.height-rt){let ce=K.getBoundFramebuffer(w.READ_FRAMEBUFFER);K.bindFramebuffer(w.READ_FRAMEBUFFER,Rt);let de=L.textures[jt],we=de.format,le=de.type;L.textures.length>1&&w.readBuffer(w.COLOR_ATTACHMENT0+jt);let be=po(de);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let s=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,s),w.bufferData(w.PIXEL_PACK_BUFFER,Kt.byteLength,w.STREAM_READ),w.readPixels(J,gt,at,rt,Wt.convert(we),Wt.convert(le),0),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(w.READ_FRAMEBUFFER,ce);let a=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await Lu(w,a,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,s),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Kt),w.bindBuffer(w.PIXEL_PACK_BUFFER,null),w.deleteBuffer(s),w.deleteSync(a),Kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,J=null,gt=0){let at=Math.pow(2,-gt),rt=Math.floor(L.image.width*at),Kt=Math.floor(L.image.height*at),oe=J!==null?J.x:0,jt=J!==null?J.y:0;kt.setTexture2D(L,0),K.activeTexture(w.TEXTURE0),w.copyTexSubImage2D(w.TEXTURE_2D,gt,0,0,oe,jt,rt,Kt),K.unbindTexture()},this.copyTextureToTexture=function(L,J,gt=null,at=null,rt=0,Kt=0){let oe,jt,Rt,ce,de,we,le,be,s,a=L.isCompressedTexture?L.mipmaps[Kt]:L.image;if(gt!==null)oe=gt.max.x-gt.min.x,jt=gt.max.y-gt.min.y,Rt=gt.isBox3?gt.max.z-gt.min.z:1,ce=gt.min.x,de=gt.min.y,we=gt.isBox3?gt.min.z:0;else{let Lt=Math.pow(2,-rt);oe=Math.floor(L.width*Lt),jt=Math.floor(L.height*Lt),L.isDataArrayTexture?Rt=a.depth:L.isData3DTexture?Rt=Math.floor(a.depth*Lt):Rt=1,ce=0,de=0,we=0}at!==null?(le=at.x,be=at.y,s=at.z):(le=0,be=0,s=0);let c=Wt.convert(J.format),d=Wt.convert(J.type),m;J.isData3DTexture?(kt.setTexture3D(J,0),m=w.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(kt.setTexture2DArray(J,0),m=w.TEXTURE_2D_ARRAY):(kt.setTexture2D(J,0),m=w.TEXTURE_2D),K.activeTexture(w.TEXTURE0),K.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,J.flipY),K.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),K.pixelStorei(w.UNPACK_ALIGNMENT,J.unpackAlignment);let b=K.getParameter(w.UNPACK_ROW_LENGTH),C=K.getParameter(w.UNPACK_IMAGE_HEIGHT),k=K.getParameter(w.UNPACK_SKIP_PIXELS),B=K.getParameter(w.UNPACK_SKIP_ROWS),ut=K.getParameter(w.UNPACK_SKIP_IMAGES);K.pixelStorei(w.UNPACK_ROW_LENGTH,a.width),K.pixelStorei(w.UNPACK_IMAGE_HEIGHT,a.height),K.pixelStorei(w.UNPACK_SKIP_PIXELS,ce),K.pixelStorei(w.UNPACK_SKIP_ROWS,de),K.pixelStorei(w.UNPACK_SKIP_IMAGES,we);let Nt=L.isDataArrayTexture||L.isData3DTexture,Tt=J.isDataArrayTexture||J.isData3DTexture;if(L.isDepthTexture){let Lt=pt.get(L),re=pt.get(J),pe=pt.get(Lt.__renderTarget),ae=pt.get(re.__renderTarget);K.bindFramebuffer(w.READ_FRAMEBUFFER,pe.__webglFramebuffer),K.bindFramebuffer(w.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ye=0;ye<Rt;ye++)Nt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pt.get(L).__webglTexture,rt,we+ye),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,pt.get(J).__webglTexture,Kt,s+ye)),w.blitFramebuffer(ce,de,ce+oe,de+jt,le,be,le+oe,be+jt,w.DEPTH_BUFFER_BIT,w.NEAREST);K.bindFramebuffer(w.READ_FRAMEBUFFER,null),K.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(rt!==0||L.isRenderTargetTexture||pt.has(L)){let Lt=pt.get(L),re=pt.get(J);K.bindFramebuffer(w.READ_FRAMEBUFFER,Z),K.bindFramebuffer(w.DRAW_FRAMEBUFFER,Q);for(let pe=0;pe<Rt;pe++)Nt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Lt.__webglTexture,rt,we+pe):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Lt.__webglTexture,rt),Tt?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,re.__webglTexture,Kt,s+pe):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,re.__webglTexture,Kt),rt!==0?w.blitFramebuffer(ce,de,ce+oe,de+jt,le,be,le+oe,be+jt,w.COLOR_BUFFER_BIT,w.NEAREST):Tt?w.copyTexSubImage3D(m,Kt,le,be,s+pe,ce,de,oe,jt):w.copyTexSubImage2D(m,Kt,le,be,ce,de,oe,jt);K.bindFramebuffer(w.READ_FRAMEBUFFER,null),K.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Tt?L.isDataTexture||L.isData3DTexture?w.texSubImage3D(m,Kt,le,be,s,oe,jt,Rt,c,d,a.data):J.isCompressedArrayTexture?w.compressedTexSubImage3D(m,Kt,le,be,s,a.width,a.height,Rt,c,a.data):w.texSubImage3D(m,Kt,le,be,s,oe,jt,Rt,c,d,a):L.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Kt,le,be,oe,jt,c,d,a.data):L.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Kt,le,be,a.width,a.height,c,a.data):w.texSubImage2D(w.TEXTURE_2D,Kt,le,be,oe,jt,c,d,a);K.pixelStorei(w.UNPACK_ROW_LENGTH,b),K.pixelStorei(w.UNPACK_IMAGE_HEIGHT,C),K.pixelStorei(w.UNPACK_SKIP_PIXELS,k),K.pixelStorei(w.UNPACK_SKIP_ROWS,B),K.pixelStorei(w.UNPACK_SKIP_IMAGES,ut),Kt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&w.generateMipmap(m),K.unbindTexture()},this.initRenderTarget=function(L){pt.get(L).__webglFramebuffer===void 0&&kt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?kt.setTextureCube(L,0):L.isData3DTexture?kt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?kt.setTexture2DArray(L,0):kt.setTexture2D(L,0),K.unbindTexture()},this.resetState=function(){st=0,$=0,ot=null,K.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var bf={type:"change"},ch={type:"start"},wf={type:"end"},yl=new Hi,Tf=new on,mx=Math.cos(70*hl.DEG2RAD),qe=new X,mn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lh=1e-6,vl=class extends Ur{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new cn,this._lastTargetPosition=new X,this._quat=new cn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fs,this._sphericalDelta=new Fs,this._scale=1,this._panOffset=new X,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new X,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_x.bind(this),this._onPointerDown=gx.bind(this),this._onPointerUp=xx.bind(this),this._onContextMenu=wx.bind(this),this._onMouseWheel=Mx.bind(this),this._onKeyDown=Sx.bind(this),this._onTouchStart=bx.bind(this),this._onTouchMove=Tx.bind(this),this._onMouseDown=yx.bind(this),this._onMouseMove=vx.bind(this),this._interceptControlDown=Ax.bind(this),this._interceptControlUp=Ex.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(bf),this.update(),this.state=Ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),r<-Math.PI?r+=mn:r>Math.PI&&(r-=mn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=l!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let u=qe.length();l=this._clampDistance(u*this._scale);let h=u-l;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),o=!!h}else if(this.object.isOrthographicCamera){let u=new X(this._mouse.x,this._mouse.y,0);u.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=h!==this.object.zoom;let f=new X(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),l=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(yl.origin.copy(this.object.position),yl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yl.direction))<mx?this.object.lookAt(this.target):(Tf.setFromNormalAndCoplanarPoint(this.object.up,this.target),yl.intersectPlane(Tf,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>lh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lh||this._lastTargetPosition.distanceToSquared(this.target)>lh?(this.dispatchEvent(bf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;qe.copy(r).sub(this.target);let o=qe.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=t-i.left,o=e-i.top,l=i.width,u=i.height;this._mouse.x=r/l*2-1,this._mouse.y=-(o/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,o=Math.sqrt(i*i+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,o=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(t.pageX+e.x)*.5,u=(t.pageY+e.y)*.5;this._updateZoomParameters(l,u)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function gx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function _x(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function xx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wf),this.state=Ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function yx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ie.DOLLY;break;case Ci.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}break;case Ci.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(ch)}function vx(n){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Mx(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(n.preventDefault(),this.dispatchEvent(ch),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(wf))}function Sx(n){this.enabled!==!1&&this._handleKeyDown(n)}function bx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=Ie.NONE;break}this._handleTouchStartRotate(n),this.state=Ie.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=Ie.NONE;break}this._handleTouchStartPan(n),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ie.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(ch)}function Tx(n){switch(this._trackPointer(n),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ie.NONE}}function wx(n){this.enabled!==!1&&n.preventDefault()}function Ax(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ex(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ml=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,r=new X,o=new X,l=new X,u=new X,h=[r,o,l,u],f=new X,p=new X,g=new X,_=new X,x=[f,p,g,_],M=new _e,A=new _e,y=new _e,v=new _e,P=[M,A,y,v],O=new Pt,I=new Pt,D=new Pt,E=new Pt,S=[O,I,D,E],R=new Pt,z=new Pt,F=new Pt,W=new Pt,Y=[R,z,F,W],U=t.attributes,Z=U.normal!==void 0,Q=U.color!==void 0,st=U.uv!==void 0,$=U.uv1!==void 0,ot=U.position.array,it=Z?U.normal.array:null,ft=Q?U.color.array:null,Ct=st?U.uv.array:null,Ot=$?U.uv1.array:null,et=ot,q=it,St=ft,It=Ct,Ht=Ot,Et=0,Vt=!0;function se(zt,Jt,ht){let mt=h[zt],bt=h[Jt],qt=h[ht];if(et.push(mt.x,mt.y,mt.z),et.push(bt.x,bt.y,bt.z),et.push(qt.x,qt.y,qt.z),Z){let At=x[zt],ie=x[Jt],Zt=x[ht];q.push(At.x,At.y,At.z),q.push(ie.x,ie.y,ie.z),q.push(Zt.x,Zt.y,Zt.z)}if(Q){let At=P[zt],ie=P[Jt],Zt=P[ht];St.push(At.r,At.g,At.b),St.push(ie.r,ie.g,ie.b),St.push(Zt.r,Zt.g,Zt.b)}if(st){let At=S[zt],ie=S[Jt],Zt=S[ht];It.push(At.x,At.y),It.push(ie.x,ie.y),It.push(Zt.x,Zt.y)}if($){let At=Y[zt],ie=Y[Jt],Zt=Y[ht];Ht.push(At.x,At.y),Ht.push(ie.x,ie.y),Ht.push(Zt.x,Zt.y)}}for(;Vt&&Et<e;){Et++,Vt=!1,ot=et,et=[],Z&&(it=q,q=[]),Q&&(ft=St,St=[]),st&&(Ct=It,It=[]),$&&(Ot=Ht,Ht=[]);for(let zt=0,Jt=0,ht=ot.length;zt<ht;zt+=9,Jt+=6){r.fromArray(ot,zt+0),o.fromArray(ot,zt+3),l.fromArray(ot,zt+6),Z&&(f.fromArray(it,zt+0),p.fromArray(it,zt+3),g.fromArray(it,zt+6)),Q&&(M.fromArray(ft,zt+0),A.fromArray(ft,zt+3),y.fromArray(ft,zt+6)),st&&(O.fromArray(Ct,Jt+0),I.fromArray(Ct,Jt+2),D.fromArray(Ct,Jt+4)),$&&(R.fromArray(Ot,Jt+0),z.fromArray(Ot,Jt+2),F.fromArray(Ot,Jt+4));let mt=r.distanceToSquared(o),bt=o.distanceToSquared(l),qt=r.distanceToSquared(l);mt>i||bt>i||qt>i?(Vt=!0,mt>=bt&&mt>=qt?(u.lerpVectors(r,o,.5),Z&&_.lerpVectors(f,p,.5),Q&&v.lerpColors(M,A,.5),st&&E.lerpVectors(O,I,.5),$&&W.lerpVectors(R,z,.5),se(0,3,2),se(3,1,2)):bt>=mt&&bt>=qt?(u.lerpVectors(o,l,.5),Z&&_.lerpVectors(p,g,.5),Q&&v.lerpColors(A,y,.5),st&&E.lerpVectors(I,D,.5),$&&W.lerpVectors(z,F,.5),se(0,1,3),se(3,2,0)):(u.lerpVectors(r,l,.5),Z&&_.lerpVectors(f,g,.5),Q&&v.lerpColors(M,y,.5),st&&E.lerpVectors(O,D,.5),$&&W.lerpVectors(R,F,.5),se(0,1,3),se(3,1,2))):se(0,1,2)}}let Dt=new ke;return Dt.setAttribute("position",new xe(et,3)),Z&&Dt.setAttribute("normal",new xe(q,3)),Q&&Dt.setAttribute("color",new xe(St,3)),st&&Dt.setAttribute("uv",new xe(It,2)),$&&Dt.setAttribute("uv1",new xe(Ht,2)),Dt}};var Px=new Float64Array(1),eS=new Int32Array(Px.buffer);function Af(n,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let i=n.index?n.toNonIndexed():n,r=i.attributes.position,o=r.count,l;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)l=r.array;else{l=new Float64Array(o*3);for(let D=0;D<o;D++)l[3*D+0]=r.getX(D),l[3*D+1]=r.getY(D),l[3*D+2]=r.getZ(D)}let u=Math.cos(t),h=(1+1e-10)/e,f=o/3,p=new Float64Array(f*3);for(let D=0;D<f;D++){let E=9*D,S=l[E+0],R=l[E+1],z=l[E+2],F=l[E+3],W=l[E+4],Y=l[E+5],U=l[E+6],Z=l[E+7],Q=l[E+8],st=U-F,$=Z-W,ot=Q-Y,it=S-F,ft=R-W,Ct=z-Y,Ot=$*Ct-ot*ft,et=ot*it-st*Ct,q=st*ft-$*it,St=1/(Math.sqrt(Ot*Ot+et*et+q*q)||1);p[3*D+0]=Ot*St,p[3*D+1]=et*St,p[3*D+2]=q*St}let g=new Int32Array(o),_=new Float64Array(o*3),x=1;for(;x<o*2;)x<<=1;let M=x-1,A=new Int32Array(x),y=0;for(let D=0;D<o;D++){let E=3*D,S=Math.trunc(l[E+0]*h),R=Math.trunc(l[E+1]*h),z=Math.trunc(l[E+2]*h),F=(Math.imul(S,73856093)^Math.imul(R,19349663)^Math.imul(z,83492791))&M;for(;;){let W=A[F];if(W===0){let U=3*y;_[U+0]=S,_[U+1]=R,_[U+2]=z,A[F]=y+1,g[D]=y++;break}let Y=3*(W-1);if(_[Y+0]===S&&_[Y+1]===R&&_[Y+2]===z){g[D]=W-1;break}F=F+1&M}}let v=new Int32Array(y+1);for(let D=0;D<o;D++)v[g[D]+1]++;for(let D=0;D<y;D++)v[D+1]+=v[D];let P=new Int32Array(o),O=v.slice(0,y);for(let D=0;D<f;D++){let E=3*D;P[O[g[E+0]]++]=D,P[O[g[E+1]]++]=D,P[O[g[E+2]]++]=D}let I=new Float32Array(o*3);for(let D=0;D<f;D++){let E=3*D,S=p[E+0],R=p[E+1],z=p[E+2];for(let F=0;F<3;F++){let W=E+F,Y=g[W],U=0,Z=0,Q=0;for(let $=v[Y],ot=v[Y+1];$<ot;$++){let it=3*P[$],ft=p[it+0],Ct=p[it+1],Ot=p[it+2];S*ft+R*Ct+z*Ot>u&&(U+=ft,Z+=Ct,Q+=Ot)}let st=1/(Math.sqrt(U*U+Z*Z+Q*Q)||1);I[3*W+0]=U*st,I[3*W+1]=Z*st,I[3*W+2]=Q*st}}return i.setAttribute("normal",new an(I,3,!1)),i}var Ze=mh(hh());function Tl(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Qr=(n=2048,t=656)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e};function Ws(n,t,e,i,r,o=.35,l=8,u=1,h=1){let f=r()*6.28,p=Array.from({length:l},(_,x)=>{let M=f+x/l*Math.PI*2,A=i*(1-o+r()*o*2);return[t+Math.cos(M)*A*u,e+Math.sin(M)*A*h]});n.beginPath();let g=(_,x)=>[(_[0]+x[0])/2,(_[1]+x[1])/2];n.moveTo(...g(p[l-1],p[0]));for(let _=0;_<l;_++)n.quadraticCurveTo(...p[_],...g(p[_],p[(_+1)%l]));n.closePath()}function jr(n,t,e,i,r,o,l,u=1){n.fillStyle=i,n.fillRect(0,0,t,e);for(let p=0;p<9;p++){let g=n.createLinearGradient(0,l()*e,0,l()*e);g.addColorStop(0,"transparent"),g.addColorStop(.5,p%2?o:r),g.addColorStop(1,"transparent"),n.globalAlpha=.16,n.fillStyle=g,n.fillRect(0,0,t,e)}let h=t*(.2+l()*.6),f=e*(.2+l()*.6);for(let p=-20;p<e+20;p+=(3+l()*6)/u){n.globalAlpha=.05+l()*.22,n.strokeStyle=l()>.3?r:o,n.lineWidth=.6+l()*1.8,n.beginPath();let g=.002+l()*.001,_=l()*.5;for(let x=0;x<=t;x+=32){let M=(p-f)/90,A=Math.exp(-((x-h)**2)/9e4)*Math.exp(-M*M)*Math.sign(M||1)*26,y=p+Math.sin(x*g+p*.012+_)*9+A;x?n.lineTo(x,y):n.moveTo(x,y)}n.stroke()}n.globalAlpha=.22,n.fillStyle=r;for(let p=0;p<t*e/5200;p++)n.fillRect(l()*t,l()*e,7+l()*22,1);n.globalAlpha=1}function ts(n,t,e,i=.035){n.fillStyle=t,n.fillRect(0,0,2048,656);for(let r=0;r<900;r++)n.globalAlpha=e()*i,n.fillStyle=e()>.5?"#fff":"#6b5a4a",n.fillRect(e()*2048-100,e()*656,80+e()*420,1+e()*2);n.globalAlpha=1}function Xs(n,t,e,i=2600){let r=[];for(let o=0;o<i;o++){let l=n()*2128-40,u=n()*736-40,h=t*(.82+n()*.36);r.every(f=>Math.hypot(f[0]-l,f[1]-u)>(f[2]+h)/2)&&r.push([l,u,h])}r.forEach((o,l)=>e(...o,l))}function Ef(n,t,e,i){Xs(n,t,(r,o,l)=>{let u=l*.37,h=n()*6.28,f=2+(n()*2|0);i&&i(r,o,u);for(let p=0;p<f;p++){let g=h+p*6.28/f,_=6.28/f*(.55+n()*.22),x=[];for(let M=0;M<=7;M++){let A=g+_*M/7,y=u*(.93+n()*.16);x.push([r+Math.cos(A)*y*1.12,o+Math.sin(A)*y,u*(.34+.24*Math.sin(Math.PI*M/7)+n()*.08)])}e(x)}})}var bl=n=>t=>t.forEach((e,i)=>{if(!i)return;let r=t[i-1];n.lineWidth=(e[2]+r[2])/2,n.beginPath(),n.moveTo(r[0],r[1]),n.lineTo(e[0],e[1]),n.stroke()});function Rf(n,t,e,i,r,o,l,u="rgba(60,85,66,.35)"){n.save(),n.translate(t,e),n.rotate(i);let h=n.createLinearGradient(0,-o,0,o);h.addColorStop(0,l[0]),h.addColorStop(.5,l[1]),h.addColorStop(.52,l[2]),h.addColorStop(1,l[1]),n.fillStyle=h,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(r*.2,-o*1.25,r*.85,-o*1.1,r,0),n.bezierCurveTo(r*.85,o*1.1,r*.2,o*1.25,0,0),n.fill(),n.strokeStyle=u,n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.lineTo(r*.93,0),n.stroke(),n.lineWidth=1;for(let f=1;f<5;f++)for(let p of[-1,1])n.beginPath(),n.moveTo(r*f*.18,0),n.lineTo(r*(f*.18+.16),p*o*.62),n.stroke();n.restore()}function Cx(n,t,e,i,r,o,l=1){let u=[["#A9C0AE","#8FAC97","#7C9A86"],["#C2D2C4","#A8BEAE","#93AC9B"],["#8CA795","#738F7E","#64806F"]],h=t,f=e,p=i;n.lineCap="round";let g=[];for(let _=0;_<r;_++){let x=h+Math.cos(p)*46*l,M=f+Math.sin(p)*46*l;n.strokeStyle="#7E8B6E",n.lineWidth=(5-3*_/r)*l,n.beginPath(),n.moveTo(h,f),n.lineTo(x,M),n.stroke();for(let A of[-1,1])g.push([x,M,p+A*(.85+o()*.35),(76-_*3)*l*(.85+o()*.3),(30-_)*l,u[o()*3|0]]);h=x,f=M,p+=(o()-.5)*.28}g.push([h,f,p,66*l,25*l,u[1]]),g.forEach(_=>Rf(n,..._))}function Pf(n,t,e,i,r,o,l,u,h="rgba(120,60,60,.25)"){let f=u()*6;for(let p=0;p<2;p++)for(let g=0;g<r;g++){n.save(),n.translate(t,e),n.rotate(f+(g+p*.5)*6.283/r);let _=i*(p?.78:1),x=n.createLinearGradient(0,0,_,0);x.addColorStop(0,o[1]),x.addColorStop(1,o[0]),n.fillStyle=x,n.strokeStyle=h,n.lineWidth=1.6,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(_*.3,-_*.42,_*1.05,-_*.34,_,0),n.bezierCurveTo(_*1.05,_*.34,_*.3,_*.42,0,0),n.fill(),n.stroke(),n.restore()}n.fillStyle=l,n.beginPath(),n.arc(t,e,i*.23,0,7),n.fill(),n.fillStyle="rgba(80,45,10,.45)";for(let p=0;p<16;p++){let g=u()*7,_=u()*i*.19;n.beginPath(),n.arc(t+Math.cos(g)*_,e+Math.sin(g)*_,i*.022+.6,0,7),n.fill()}}function Ix(n,t,e,i,r){for(let l=0;l<3;l++)for(let h=0;h<17;h++){n.save(),n.translate(t,e),n.rotate((h+l*.37)*6.283/17+(r()-.5)*.1);let f=i*(1-l*.13)*(.92+r()*.13),p=i*.15,g=n.createLinearGradient(i*.25,0,f,0);g.addColorStop(0,["#C77C10","#DB9214","#E5A11B"][l]),g.addColorStop(1,["#F0B326","#F9C534","#FFD24A"][l]),n.fillStyle=g,n.strokeStyle="#6B3D0B",n.lineWidth=2,n.beginPath(),n.moveTo(i*.2,0),n.quadraticCurveTo(f*.6,-p*1.5,f,0),n.quadraticCurveTo(f*.6,p*1.5,i*.2,0),n.fill(),n.stroke(),n.lineWidth=1,n.beginPath(),n.moveTo(i*.3,0),n.lineTo(f*.82,0),n.stroke(),n.restore()}let o=n.createRadialGradient(t,e,0,t,e,i*.36);o.addColorStop(0,"#2C1A10"),o.addColorStop(.6,"#4B2C16"),o.addColorStop(1,"#6E431D"),n.fillStyle=o,n.beginPath(),n.arc(t,e,i*.35,0,7),n.fill();for(let l=0;l<170;l++){let u=l*2.39996,h=Math.sqrt(l/170)*i*.33;n.fillStyle=l%3?"#8A5A28":"#2A180E",n.beginPath(),n.arc(t+Math.cos(u)*h,e+Math.sin(u)*h,i*.013,0,7),n.fill()}}function Cf(n,t,e){n.fillStyle=e;let i=[];Xs(t,175,(r,o,l)=>i.push([r,o,l]),900),i.forEach(([r,o,l])=>{Ws(n,r,o,l*.44,t,.34,9,1.18,.82),n.fill(),t()>.55&&(Ws(n,r+l*.56,o+l*.3,l*.1,t,.3,6),n.fill())})}var If={leopard(n,t,e){ts(n,"#F6EEE2",e),t.strokeStyle="#5a5a5a",t.lineCap=n.lineCap="round",Ef(e,118,i=>{n.strokeStyle="#4C3020",bl(n)(i),bl(t)(i)},(i,r,o)=>{n.fillStyle="#D3AE86",Ws(n,i,r,o*.78,e,.2,8),n.fill()}),Xs(e,150,(i,r)=>{e()>.62&&(n.fillStyle="#4C3020",Ws(n,i,r,7,e,.3,6),n.fill())},500)},cow(n,t,e){ts(n,"#FCFAF6",e,.03),Cf(n,e,"#1D1A19")},eucalyptus(n,t,e){ts(n,"#FBFAF6",e,.03),[[-40,600,-.5,7],[640,720,-1.2,6],[1010,-60,.7,6],[2100,60,2.6,7],[1480,720,-.75,6],[330,-60,.95,5],[1650,-50,1.3,4]].forEach(i=>Cx(n,...i,e,1.95))},wildflower(n,t,e){ts(n,"#F8DED8",e,.03);for(let r=0;r<46;r++)Rf(n,e()*2048,e()*656,e()*6.3,62+e()*26,17,[["#A9BFAB","#8FAA93","#7D9A83"],["#BFCDB5","#A5B89B","#93A88A"]][r%2]);let i=[[["#FFFFFF","#F3E4DE"],"#E3B04B"],[["#E58E9B","#C96477"],"#F1C75B"],[["#C3A7D3","#9A7BB3"],"#F1C75B"],[["#F6C25B","#E29B2E"],"#7A4A20"],[["#8FB9C4","#6596A5"],"#F4E3B0"]];Xs(e,170,(r,o,l,u)=>{let[h,f]=i[u%5];Pf(n,r,o,l*.5,6+u%3,h,f,e)}),Xs(e,120,(r,o,l)=>{e()>.72&&Pf(n,r,o,21,5,["#fff","#F7D9D3"],"#E3B04B",e)},700)},sunflower(n,t,e){jr(n,2048,656,"#E3C79A","#A67C48","#F6E6C8",e),n.globalAlpha=.93,Cf(n,e,"#4A3230"),n.globalAlpha=1,[[120,520,225],[610,110,200],[1010,560,215],[1420,90,210],[1900,500,235],[1690,700,130],[330,-20,130]].forEach(i=>Ix(n,...i,e))},camo(n,t,e){jr(n,2048,656,"#B98A4C","#7A5427","#DDB67C",e),t.globalAlpha=.55,["#8B622F","#5E3F1D","#A5773B"].forEach((i,r)=>{n.globalAlpha=.82,n.fillStyle=i,Xs(e,330-r*30,(o,l,u)=>{let h=e;Ws(n,o,l,u*.4,h,.5,10,1.5,.62),n.fill()},260)}),n.globalAlpha=1},engraved(n,t,e){jr(n,2048,656,"#C28D4B","#7C4F20","#E3B777",e),t.strokeStyle="#222",t.lineCap=n.lineCap="round",Ef(e,108,i=>{n.strokeStyle="rgba(74,43,17,.82)",bl(n)(i),bl(t)(i)})},gingham(n,t,e){n.fillStyle="#FCFAF6",n.fillRect(0,0,2048,656);let i=82;n.fillStyle="rgba(126,155,136,.5)";for(let r=0;r<2048;r+=i*2)n.fillRect(r,0,i,656);for(let r=0;r<656;r+=i*2)n.fillRect(0,r,2048,i);n.globalAlpha=.09,n.strokeStyle="#4d6455",n.lineWidth=1;for(let r=-656;r<2048;r+=7)n.beginPath(),n.moveTo(r,0),n.lineTo(r+656,656),n.stroke();n.globalAlpha=1},white(n,t,e){ts(n,"#FCF9F5",e,.05)},blush(n,t,e){ts(n,"#F2C3BB",e,.05)},sage(n,t,e){ts(n,"#ACBEB2",e,.05)},wood(n,t,e){jr(n,2048,656,"#DDB47A","#A8783F","#F3D9AE",e)}};function wl(n){let t=Qr(),e=Qr(2048/2,656/2),i=t.getContext("2d"),r=e.getContext("2d");return r.fillStyle="#fff",r.fillRect(0,0,2048,656),r.scale(.5,.5),(If[n]||If.white)(i,r,Tl(n.length*97+n.charCodeAt(0)*7)),{color:t,height:e,cut:n==="leopard"||n==="engraved"}}function Al(n){let t={light:["#E0B77D","#A8783F","#F5DDB4"],walnut:["#6A452B","#3B2314","#8D6240"]}[n],e=Qr(1024,512);return jr(e.getContext("2d"),1024,512,...t,Tl(n.length*31),1.1),e}function Lf(){let n=Qr(1024,512),t=n.getContext("2d"),e=Tl(5);t.fillStyle="#B4681F",t.fillRect(0,0,1024,512);for(let i=0;i<90;i++)t.globalAlpha=.28+e()*.3,t.fillStyle=["#3A1B0A","#5B2B0E","#D98A33"][i%3],Ws(t,e()*1024,e()*512,26+e()*60,e,.45,8,1.3,.8),t.fill();return n}function to(){let n=Qr(512,512),t=n.getContext("2d"),e=Tl(23);t.fillStyle="#FAFAFA",t.fillRect(0,0,512,512);for(let i=0;i<1500;i++){t.globalAlpha=.05+e()*.1,t.strokeStyle=i%2?"#fff":"#C9C4C0",t.lineWidth=.6+e()*1.6;let r=e()*512,o=e()*512,l=40+e()*120;t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+l/2,o+e()*8-4,r+l,o+e()*6-3),t.stroke()}return n}var El=class extends Mi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ti;t.deleteAttribute("uv");let e=new Oe({side:Ke}),i=new Oe,r=new Or(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let o=new Ce(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Xi(t,i,6),u=new un;u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),u.updateMatrix(),l.setMatrixAt(0,u.matrix),u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),u.updateMatrix(),l.setMatrixAt(1,u.matrix),u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),u.updateMatrix(),l.setMatrixAt(2,u.matrix),u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),u.updateMatrix(),l.setMatrixAt(3,u.matrix),u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),u.updateMatrix(),l.setMatrixAt(4,u.matrix),u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),u.updateMatrix(),l.setMatrixAt(5,u.matrix),this.add(l);let h=new Ce(t,Ys(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let f=new Ce(t,Ys(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new Ce(t,Ys(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new Ce(t,Ys(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let _=new Ce(t,Ys(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let x=new Ce(t,Ys(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ys(n){return new Ir({color:0,emissive:16777215,emissiveIntensity:n})}var eo=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Rx=1.55,Lx=1.2,Dx=105e4,Nx=16;function qs(n,{bg:t="#F3EDE6",fov:e=24,floor:i=0,reach:r=8,shade:o=.3,key:l=[-5,9,6],tick:u,place:h}){let f=new ml({antialias:!1,alpha:!0,stencil:!1,depth:!1,powerPreference:"high-performance"});f.setClearColor(0,0),f.shadowMap.enabled=!0,f.shadowMap.type=qi,f.shadowMap.autoUpdate=!1,f.toneMapping=Br;let p=f.domElement;p.setAttribute("aria-hidden","true"),n.replaceChildren(p);let g=new Mi,_=new nn(e,1,.5,120),x=new Gs(f);g.environment=x.fromScene(new El,.04,.1,100,{size:128}).texture,g.environmentIntensity=.46;let M=new Ns("#FFF7EE",Rx),A=new Ns("#FFFFFF",Lx),y=new X(...l).setLength(20);M.castShadow=!0,M.shadow.mapSize.set(1536,1536),M.shadow.normalBias=.014,M.shadow.bias=-3e-4,M.shadow.radius=5,Object.assign(M.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:42}),A.position.set(1,12,5),g.add(M,A);let v=new Ce(new Zn(120,120),new Cr({color:"#5A3B2E",opacity:o}));v.rotation.x=-Math.PI/2,v.position.y=i-.004,v.receiveShadow=!0,g.add(v);let P=new Yi(-1,1,1,-1,0,1),O=new Ce(new Zn(2,2)),I=new Mi;I.add(O),O.frustumCulled=!1;let D="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",E={depthTest:!1,depthWrite:!1,vertexShader:D},S=new Tn({...E,uniforms:{t:{value:null}},fragmentShader:"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=min(texture2D(t,vUv),vec4(4.));}",blending:Ta,blendSrc:Ji,blendDst:Ji,blendSrcAlpha:Ji,blendDstAlpha:Ji,toneMapped:!1}),R=new Tn({...E,uniforms:{t:{value:null},s:{value:1}},fragmentShader:`uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){vec4 p=texture2D(t,vUv)*s;gl_FragColor=vec4(p.a>.0001?p.rgb/p.a:vec3(0.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*p.a,p.a);}`,blending:ui,transparent:!0}),z={type:An},F=new $e(1,1,{...z,samples:4}),W=new $e(1,1,z),Y=new $e(1,1,{...z,depthBuffer:!1}),U=new Set,Z=new Pt,Q=0,st=!0,$=!1,ot=!0,it=!0,ft=nt=>{f.getDrawingBufferSize(Z),(nt.width!==Z.x||nt.height!==Z.y)&&nt.setSize(Z.x,Z.y)},Ct=(nt,j)=>{O.material=R,R.uniforms.t.value=nt,R.uniforms.s.value=j,f.setRenderTarget(null),f.render(I,P)},Ot=(nt,j)=>{let K=1,Ut=0;for(;nt>0;)K/=j,Ut+=K*(nt%j),nt=Math.floor(nt/j);return Ut},et=()=>{U.forEach(nt=>{nt.castShadow=!1}),f.shadowMap.needsUpdate=!0};function q(){$&&(Q&&(Q=0,st=!0),st&&(M.position.copy(y),et(),st=!1),ft(F),f.setRenderTarget(F),f.render(g,_),Ct(F.texture,1))}function St(){ft(W),ft(Y);let nt=Z.x,j=Z.y,K=Q+1,Ut=Ot(K,2),pt=Ot(K,3);M.position.copy(y),M.position.x+=(Ut-.5)*5,M.position.y+=(pt-.5)*3.6,M.position.z+=(Ot(K,5)-.5)*5,et(),_.setViewOffset(nt,j,Ut-.5,pt-.5,nt,j),f.setRenderTarget(W),f.render(g,_),_.clearViewOffset(),O.material=S,S.uniforms.t.value=W.texture,f.setRenderTarget(Y),Q||f.clear(),f.autoClear=!1,f.render(I,P),f.autoClear=!0,f.setRenderTarget(null),Q++,st=!0}let It=0,Ht=0,Et=0,Vt=0,se=0,Dt=()=>{!It&&ot&&it&&(It=requestAnimationFrame(zt))};function zt(nt){if(It=0,!ot)return;qt(nt-Ht);let j=Math.min(.045,(nt-Ht)/1e3||.016);Ht=nt;let K=u?.(j);K?(K!==1&&(st=!0),q(),Dt(),clearTimeout(Et),Et=0):(q(),clearTimeout(Et),Et=setTimeout(Jt,220))}function Jt(){if(!(!ot||!it||It||Vt>1||!$)){if(Q||(st=!0),St(),Q>=Nx){Ct(Y.texture,1/Q);return}Et=setTimeout(()=>requestAnimationFrame(Jt),24)}}let ht=new Uint8Array(4),mt=f.getContext(),bt=()=>{mt.readPixels(0,0,1,1,mt.RGBA,mt.UNSIGNED_BYTE,ht);let nt=performance.now();return q(),mt.readPixels(0,0,1,1,mt.RGBA,mt.UNSIGNED_BYTE,ht),performance.now()-nt};function qt(nt){if(!(nt>600||document.hidden)){if(nt<34){se=Math.max(0,se-.5);return}if(!(++se<6||Vt>2)){if(bt()<18){se=-60;return}se=0,Vt++,Vt===2&&(M.shadow.mapSize.set(768,768),M.shadow.map?.dispose(),M.shadow.map=null,st=!0),Zt()}}}let At=()=>{clearTimeout(Et),It||(Ht=performance.now(),Dt())},ie=(nt,j)=>{_.aspect=nt/j,_.updateProjectionMatrix(),h?.(_)};function Zt(){let nt=n.clientWidth,j=n.clientHeight;!nt||!j||(f.setPixelRatio(Math.min(devicePixelRatio||1,1.5,Math.sqrt(Dx/(nt*j)))*[1,.8,.62,.5][Vt]),f.setSize(nt,j),ie(nt,j),st=!0,q(),At())}let he=0,ue=0,ge=new ResizeObserver(()=>{(n.clientWidth!==he||n.clientHeight!==ue)&&(he=n.clientWidth,ue=n.clientHeight,Zt())});ge.observe(n);let w=new IntersectionObserver(([nt])=>{it=nt.isIntersecting,it?At():(cancelAnimationFrame(It),It=0,clearTimeout(Et))});return w.observe(n),{scene:g,cam:_,renderer:f,cv:p,soft:U,wake:At,size:Zt,begin:()=>{f.setRenderTarget(F);let nt=f.compileAsync(g,_);return f.setRenderTarget(null),nt.catch(()=>{}).then(()=>{ot&&($=!0,Zt())})},touch:()=>{st=!0,At()},quick:q,photo(nt,j,K=20){let Ut=f.getPixelRatio();f.setPixelRatio(1),f.setSize(nt,j,!1),ie(nt,j),Q=0;for(let N=0;N<K;N++)St();Ct(Y.texture,1/Q);let pt=document.createElement("canvas");pt.width=nt,pt.height=j;let kt=pt.getContext("2d");return kt.fillStyle=t,kt.fillRect(0,0,nt,j),kt.drawImage(p,0,0),f.setPixelRatio(Ut),pt},dispose(){ot=!1,cancelAnimationFrame(It),clearTimeout(Et),ge.disconnect(),w.disconnect(),g.traverse(nt=>{nt.geometry?.dispose(),nt.material&&[].concat(nt.material).forEach(j=>j.dispose())}),[F,W,Y].forEach(nt=>nt.dispose()),x.dispose(),f.dispose(),f.forceContextLoss()}}}var pi=(n,t,e,i=170,r=16)=>(n.v+=((t-n.x)*i-n.v*r)*e,n.x+=n.v*e,Math.abs(t-n.x)+Math.abs(n.v)*.05>.0015);var zn=17,ns=6.2,io=9.7,so=3.1,gn=new X,es=new X;function uh(n){let t=n.y/ns,e=(ns+n.z)*Math.sin(t),i=(ns+n.z)*Math.cos(t)-ns,r=n.x/zn;return n.set((zn+i)*Math.sin(r),e,(zn+i)*Math.cos(r)-zn)}function Pl(n){let t=n.attributes.position,e=n.attributes.normal;for(let i=0;i<t.count;i++){gn.fromBufferAttribute(t,i),es.fromBufferAttribute(e,i);let r=gn.y/ns,o=gn.x/zn,l=es.y*Math.cos(r)+es.z*Math.sin(r),u=-es.y*Math.sin(r)+es.z*Math.cos(r);e.setXYZ(i,es.x*Math.cos(o)+u*Math.sin(o),l,-es.x*Math.sin(o)+u*Math.cos(o)),uh(gn),t.setXYZ(i,gn.x,gn.y,gn.z)}return n.computeBoundingSphere(),n}var Ox=new Ml(.6,18);function no(n,t,e=.03,i=0,r=2,o=10){let l=new bn(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:r,curveSegments:o});return[0,1].map(u=>{let h={position:[],normal:[],uv:[]};l.groups.filter(p=>p.materialIndex===u).forEach(p=>{for(let g in h){let _=l.attributes[g];for(let x=p.start*_.itemSize,M=(p.start+p.count)*_.itemSize;x<M;x++)h[g].push(_.array[x])}});let f=new ke;for(let p in h)f.setAttribute(p,new xe(h[p],p==="uv"?2:3));return f=Ox.modify(f),f.translate(0,0,i),l.dispose(),f})}function Cl(n,t,e){let i=n.attributes.position,r=[];for(let o=0;o<i.count;o++)r.push(i.getX(o)/t+.5,i.getY(o)/e+.5);return n.setAttribute("uv",new xe(r,2)),n}function Il(n,t,e){let i=new Sn,r=-n/2,o=-t/2;return i.moveTo(r+e,o),i.lineTo(r+n-e,o),i.absarc(r+n-e,o+e,e,-Math.PI/2,0),i.lineTo(r+n,o+t-e),i.absarc(r+n-e,o+t-e,e,0,Math.PI/2),i.lineTo(r+e,o+t),i.absarc(r+e,o+t-e,e,Math.PI/2,Math.PI),i.lineTo(r,o+e),i.absarc(r+e,o+e,e,Math.PI,Math.PI*1.5),i}var Ee=1e3;function fh(n,t){let e=[],i=0;for(let r of t){let o=n[r];if(!o)continue;let l=null,u=0,h=0,f=o.p.split(" ");for(let p=0;p<f.length;){let g=f[p++],_=()=>+f[p++];if(g==="M")l&&e.push(l),u=_(),h=_(),l=[[i+u,h]];else if(g==="L")u=_(),h=_(),l.push([i+u,h]);else if(g==="Q"||g==="C"){let x=_(),M=_(),A=_(),y=_(),v=g==="C",P=v?_():0,O=v?_():0;for(let I=1;I<=7;I++){let D=I/7,E=1-D;l.push(v?[i+E**3*u+3*E*E*D*x+3*E*D*D*A+D**3*P,E**3*h+3*E*E*D*M+3*E*D*D*y+D**3*O]:[i+E*E*u+2*E*D*x+D*D*A,E*E*h+2*E*D*M+D*D*y])}[u,h]=v?[P,O]:[A,y]}else p++}l&&e.push(l),i+=o.a}return e}function oo(n){let t=new Ze.default.Clipper,e=new Ze.default.Paths;return t.AddPaths(n,Ze.default.PolyType.ptSubject,!0),t.Execute(Ze.default.ClipType.ctUnion,e,Ze.default.PolyFillType.pftNonZero,Ze.default.PolyFillType.pftNonZero),Ze.default.Clipper.CleanPolygons(e,2)}function mi(n,t){let e=new Ze.default.ClipperOffset(2,4),i=new Ze.default.Paths;return e.AddPaths(n,Ze.default.JoinType.jtRound,Ze.default.EndType.etClosedPolygon),e.Execute(i,t*Ee),i}function ro(n,t){let e=new Ze.default.Clipper,i=new Ze.default.PolyTree,r=[];e.AddPaths(n,Ze.default.PolyType.ptSubject,!0),e.Execute(Ze.default.ClipType.ctUnion,i,Ze.default.PolyFillType.pftNonZero,Ze.default.PolyFillType.pftNonZero);let o=u=>u.map(h=>new Pt(h.X/Ee,h.Y/Ee)),l=u=>u.Childs().forEach(h=>{if(h.Contour().length<3)return;let f=new Sn(o(h.Contour()));h.Childs().forEach(p=>{p.Contour().length>2&&(!t||Math.abs(Ze.default.Clipper.Area(p.Contour()))/Ee/Ee>t)&&f.holes.push(new ci(o(p.Contour()))),l(p)}),r.push(f)});return l(i),r}function Df(n,t){let e=t.extra!=="none",i=e?6.5:8.9,r=(e?1.08:0)+(t.x||0),o=fh(n,t.name.trim()),l=o.flatMap(O=>O.map(I=>I[0])),u=o.flatMap(O=>O.map(I=>I[1]));if(!l.length)return null;let h=Math.min(...l),f=Math.max(...l),p=Math.min(...u),g=Math.max(...u),_=(h+f)/2,x=(p+g)/2,M=Math.min(Math.min((i-.3)/(f-h),2.32/(g-p),.0031)*(t.size||1),(i+.3)/(f-h),2.8/(g-p)),A=(f-h)*M/2,y=(g-p)*M/2,v=Math.max(-4.72+A,Math.min(4.72-A,r)),P=Math.max(-1.46+y,Math.min(1.46-y,t.y||0));return oo(o.map(O=>O.map(I=>({X:Math.round(((I[0]-_)*M+v)*Ee),Y:Math.round(((I[1]-x)*M+P)*Ee)}))))}var Nf=n=>{let t=new Sn;return t.moveTo(0,-.62*n),t.bezierCurveTo(-1.15*n,.05*n,-.62*n,.92*n,0,.36*n),t.bezierCurveTo(.62*n,.92*n,1.15*n,.05*n,0,-.62*n),t};function Fx(n,t,e=100){let i=e/io,r=6,o=so*i,l=t[n.font]||t.brush,u=n.name.trim()?Df(l,n):null,h=[["Front",[Il(io,so,.36)]]];u&&n.back!=="none"&&h.push(["Edge",ro(mi(u,.125),.03)]),u&&h.push(["Letters",ro(u)]),n.extra==="heart"&&h.push(["Heart",[Nf(1.02)]]);let f=x=>+x.toFixed(3),p=x=>"M"+x.map(M=>`${f((M.x+io/2)*i)} ${f((so/2-M.y)*i)}`).join("L")+"Z",g=h.length*(o+r)+r,_=e+r*2;return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${f(_)}mm" height="${f(g)}mm" viewBox="0 0 ${f(_)} ${f(g)}">
${h.map(([x,M],A)=>`<g id="${x}" transform="translate(${r} ${f(r+A*(o+r))})" fill="none" stroke="#FF0000" stroke-width="0.1"><title>${x}</title>${M.map(y=>`<path d="${p(y.getPoints(24))}${y.holes.map(v=>p(v.getPoints(24))).join("")}"/>`).join("")}</g>`).join(`
`)}
</svg>
`}function Ux(n,{fonts:t,options:e,design:i,onReady:r,spin:o=!1,interactive:l=!0}){let u=()=>!1,h=()=>{},f=qs(n,{shade:e.shade??.3,bg:e.stage||"#F3EDE6",floor:-2.86,reach:9,key:[-7,11,10],tick:w=>u(w),place:()=>h()}),{scene:p,cam:g,renderer:_,cv:x}=f,M=new Le;M.position.y=.25,p.add(M);let A={},y=_.capabilities.getMaxAnisotropy(),v=(w,ct=!0,nt)=>{let j=new ai(w);return ct&&(j.colorSpace=Xe),j.anisotropy=y,nt&&(j.wrapS=j.wrapT=vi),j},P=(w,ct)=>A[w]||=ct(),O=w=>new Oe({roughness:.62,metalness:0,envMapIntensity:.8,...w}),I=w=>O({map:P("w"+w,()=>v(Al(w),!0,!0)),roughness:.72}),D=(w,ct)=>w==="wood"?I("light"):w==="walnut"?I("walnut"):O({color:ct[w]?.[1]||"#fff",map:P("pg",()=>v(to(),!0,!0)),bumpMap:P("pb",()=>v(to(),!1,!0)),bumpScale:.5,roughness:.52}),E=O({color:"#4A2C18",roughness:.85}),S=new Oe({color:"#D9B25C",metalness:1,roughness:.28}),R=w=>O({color:w,roughness:.78});function z(w){let ct={clear:["#EAF1F1",.46,.06],sage:["#8A9E8F",1,.42],blush:["#DFA7A2",1,.4],lavender:["#B79DBB",1,.36],cream:["#EFE4C9",1,.3],tortoise:["#ffffff",1,.1],black:["#171514",1,.16]}[w]||["#fff",1,.3];return new Oe({color:ct[0],transparent:ct[1]<1,opacity:ct[1],roughness:ct[2],envMapIntensity:w==="clear"?1.9:1.15,map:w==="tortoise"?P("tort",()=>v(Lf(),!0,!0)):null,side:w==="clear"?je:Jn,depthWrite:w!=="clear"})}let F=(w,ct,nt=M,j={})=>{let K=new Ce(w,ct);return K.castShadow=j.cast!==!1,K.receiveShadow=!0,nt.add(K),K},W=new Le,Y=[];M.add(W);let U=w=>{let ct=F(w,null,W);return Y.push(ct),ct};function Z(w,ct){no(Il(10.35,3.62,.5),.2,.09,-.34,4).forEach(K=>{Pl(K),Cl(K,7,3.5),w.add(U(K))});let nt=new Sn;nt.moveTo(.12,0),nt.bezierCurveTo(.16,-.62,-.18,-1.2,-1.42,-1.36),nt.quadraticCurveTo(-1.62,-1.36,-1.52,-1.2),nt.bezierCurveTo(-.62,-1.02,-.34,-.55,-.3,0),nt.closePath();for(let K=0;K<8;K++){let Ut=(K-3.5)*1.22+ct;if(Math.abs(Ut)>4.8)continue;let pt=new bn(nt,{depth:.42,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:3,curveSegments:14});if(pt.translate(0,0,-.21),pt.rotateY(-Math.PI/2),pt.scale(-1,1,1),!pt.index){let tt=pt.attributes.position.array,wt=pt.attributes.normal.array;for(let xt=0;xt<tt.length;xt+=9)for(let Gt of[tt,wt])for(let Bt=0;Bt<3;Bt++){let _t=Gt[xt+3+Bt];Gt[xt+3+Bt]=Gt[xt+6+Bt],Gt[xt+6+Bt]=_t}}let N=Af(pt,.7),T=U(N);uh(gn.set(Ut,-1.62,-.24)),T.position.copy(gn),T.rotation.y=Ut/zn,w.add(T)}let j=new Le;no(Il(3,1.75,.42),.16,.07,0,3).forEach(K=>{Cl(K,7,3.5),j.add(U(K))}),j.position.set(0,2.32,-.72),j.rotation.x=.2,w.add(j);for(let K of[-.95,.95]){let Ut=new _r(.15,.5,6,12);Ut.rotateX(Math.PI/2);let pt=U(Ut);pt.position.set(K,1.62,-.98),w.add(pt)}}let Q=new Le,st=new Le,$=new Le;$.position.set(0,1.62,-1.375),W.add(Q,$),$.add(st),Z(Q,0),Z(st,.61),st.rotation.y=Math.PI,st.position.set(0,-1.62,-1.375);{let w=[];for(let nt=0;nt<=220;nt++){let j=nt/220;w.push(new X(-.6+1.2*j,1.62+.2*Math.sin(j*56),-1.375+.2*Math.cos(j*56)))}F(new hi(new qn(w),330,.035,6),S);let ct=F(new wi(.05,.05,2.3,12),S);ct.rotation.z=Math.PI/2,ct.position.set(0,1.62,-1.375)}let[ot,it]=no(Il(io,so,.36),.1,.025,-.01).map(Pl);Cl(ot,1,1);{let w=ot.attributes.position,ct=[];for(let nt=0;nt<w.count;nt++){let j=Math.atan2(w.getX(nt),zn+w.getZ(nt)),K=Math.hypot(w.getX(nt),zn+w.getZ(nt))-zn,Ut=Math.atan2(w.getY(nt),ns+K);ct.push(j*zn/io+.5,Ut*ns/so+.5)}ot.setAttribute("uv",new xe(ct,2))}let ft=F(ot,O({})),Ct=F(it,E);Ct.castShadow=!1;let Ot=new Le;M.add(Ot);let et=[];function q(w,ct){let nt=new Le;if(w==="none")return nt;let j=(K,Ut,pt)=>new bn(K,{depth:Ut,bevelEnabled:!0,bevelThickness:pt,bevelSize:pt,bevelOffset:-pt*.5,bevelSegments:7,curveSegments:20});if(w==="bow"){let K=R("#E09A93");et.push(K);for(let pt of[-1,1]){let kt=new Sn;kt.moveTo(0,0),kt.bezierCurveTo(.25*pt,.5,.95*pt,.78,1.12*pt,.5),kt.quadraticCurveTo(1.22*pt,0,1.12*pt,-.5),kt.bezierCurveTo(.95*pt,-.78,.25*pt,-.5,0,0);let N=F(j(kt,.06,.15),K,nt);N.position.z=.14;let T=new Sn;T.moveTo(0,0),T.bezierCurveTo(.1*pt,-.5,.32*pt,-.9,.5*pt,-1.22),T.lineTo(.66*pt,-.98),T.lineTo(.92*pt,-1.02),T.bezierCurveTo(.66*pt,-.6,.4*pt,-.25,.1*pt,.05);let tt=F(j(T,.03,.08),K,nt);tt.position.z=.06}let Ut=F(new fn(.24,28,20),K,nt);Ut.scale.set(1,1.15,.85),Ut.position.z=.32,nt.scale.setScalar(.92),nt.position.y=.2}else if(w==="flowers"){let K=(pt,kt,N,T,tt,wt)=>{let xt=R(T),Gt=R(tt);et.push(xt,Gt);for(let _t=0;_t<2;_t++)for(let yt=0;yt<wt;yt++){let Yt=(yt+_t*.5)*6.283/wt,ee=F(new fn(N*.36,18,12),xt,nt),G=N*(_t?.38:.62);ee.scale.set(1.25,.8,.34),ee.rotation.z=Yt,ee.position.set(pt+Math.cos(Yt)*G,kt+Math.sin(Yt)*G,.08+_t*.09)}let Bt=F(new fn(N*.24,18,12),Gt,nt);Bt.position.set(pt,kt,.22),Bt.scale.z=.6},Ut=R("#7E9A7C");et.push(Ut);for(let[pt,kt,N]of[[-.78,-.62,3.9],[.82,-.5,-.5],[.1,.98,1.5],[-.88,.5,2.6]]){let T=F(new fn(.3,16,12),Ut,nt);T.scale.set(1.35,.55,.22),T.rotation.z=N,T.position.set(pt,kt,.05)}K(-.36,.3,.62,"#D9707F","#F0C04E",7),K(.48,.22,.48,"#FFF9F0","#E9B23C",8),K(.05,-.6,.5,"#B49CCB","#F6E3A6",7)}else{let[K,Ut]=no(Nf(1.02),.12,.03,.1),pt=O({color:ct,roughness:.4});et.push(pt),F(K,pt,nt),F(Ut,E,nt)}return nt}let St="",It=null;function Ht(w){let ct=JSON.stringify(w);if(ct===St)return;let nt=It||{};if(St=ct,It={...w},w.claw!==nt.claw){W.userData.m?.dispose();let pt=W.userData.m=z(w.claw);Y.forEach(kt=>{kt.material=pt;let N=w.claw==="clear";kt.castShadow=!N,f.soft[N?"add":"delete"](kt)})}if(w.front!==nt.front||w.own!==nt.own){let pt=P("f"+w.front+(w.front==="own"?w.own:""),()=>{let kt=w.front==="own"?{color:e.own()}:wl(w.front);return{map:v(kt.color),bump:kt.cut?v(kt.height,!1):null}});ft.material.dispose(),ft.material=O({map:pt.map,bumpMap:pt.bump,bumpScale:pt.bump?2.4:0,roughness:.66})}Ot.traverse(pt=>pt.geometry?.dispose()),Ot.clear(),et.forEach(pt=>pt.dispose()),et=[];let j=w.extra!=="none",K=w.name.trim(),Ut=t[w.font]||t.brush;if(K){let pt=Df(Ut,w);if(pt){let kt=w.back==="none"?.11:.21,N=(T,tt,wt,xt,Gt)=>{let[Bt,_t]=no(ro(T,Gt),tt,.022,wt);Cl(Bt,6,3),Pl(Bt),Pl(_t),et.push(xt),F(Bt,xt,Ot),F(_t,E,Ot)};w.back!=="none"&&N(mi(pt,.125),.085,.11,D(w.back,e.backs),.03),N(pt,.11,kt,D(w.color,e.colors))}}if(j){let pt=q(w.extra,e.colors[w.color==="wood"?"red":w.color][1]);uh(gn.set(K?-3.6:0,0,.1)),pt.position.x+=gn.x,pt.position.y+=gn.y,pt.position.z+=gn.z,pt.rotation.y=gn.x/zn,Ot.add(pt)}It&&nt.name!==void 0&&!eo()&&(bt.x=1,bt.v=0),f.touch()}let Et=new X(0,.1,-.7),Vt=new vl(g,x);Vt.target.copy(Et),Vt.enablePan=!1,Vt.enableZoom=!1,Vt.enableDamping=!0,Vt.dampingFactor=.08,Vt.minPolarAngle=.75,Vt.maxPolarAngle=1.75,Vt.rotateSpeed=.75,Vt.enabled=l,x.style.touchAction="pan-y";let se=1,Dt=-.34,zt=1.4,Jt=null,ht=o,mt=0,bt={x:0,v:0},qt={x:0,v:0},At=()=>f.wake(),ie=eo(),Zt=()=>{let w=Math.tan(g.fov*Math.PI/360);return Math.max(12.7/(2*w*g.aspect),7.6/(2*w))/se+1.2};h=()=>{g.position.set(Et.x+Zt()*Math.sin(zt)*Math.sin(Dt),Et.y+Zt()*Math.cos(zt),Et.z+Zt()*Math.sin(zt)*Math.cos(Dt)),g.lookAt(Et)};let he={front:[0,1.5],angle:[-.34,1.4],side:[-1.12,1.36],back:[Math.PI-.25,1.32],top:[-.1,.85]};u=w=>{let ct=!1;if(Jt){let K=Jt[0]-Dt;K=Math.atan2(Math.sin(K),Math.cos(K));let Ut=1-Math.exp(-w*7),pt=Jt[2]-se;Dt+=K*Ut,zt+=(Jt[1]-zt)*Ut,se+=pt*Ut,Math.abs(K)+Math.abs(Jt[1]-zt)+Math.abs(pt)<.002?Jt=null:ct=!0,h()}else ht&&(Dt+=w*.6,h(),ct=!0);let nt=g.position.clone();Vt.update(),Jt||(Dt=Vt.getAzimuthalAngle(),zt=Vt.getPolarAngle()),nt.distanceToSquared(g.position)>1e-6&&(ct=!0);let j=!1;return pi(bt,0,w,260,19)&&(j=!0),Ot.position.z=Math.max(-.02,bt.x*.9),mt>0&&(mt-=w,j=!0),pi(qt,mt>0?.52:0,w,150,13)&&(j=!0),$.rotation.x=Math.max(-.02,qt.x),j?2:ct?1:0},Vt.addEventListener("start",()=>{Jt=null,ht=!1,n.dispatchEvent(new CustomEvent("gx-drag")),At()}),Vt.addEventListener("change",At);let ue=w=>{ht=!1,Jt=w,ie&&([Dt,zt,se]=w,Jt=null,h()),At()},ge={set:Ht,view:w=>ue([...he[w],se]),zoom:w=>ue([Dt,zt,Math.min(1.9,Math.max(.8,se*w))]),turn:(w,ct)=>ue([Dt+w,Math.min(1.7,Math.max(.8,zt+ct)),se]),spin:w=>{ht=w,At()},get spinning(){return ht},squeeze:()=>{mt=.32,At()},snapshot(w,ct,nt="angle",j=20){let K=[Dt,zt,se],Ut=Jt;Jt=null,bt.x=0,Ot.position.z=0,[Dt,zt]=he[nt],se=1;let pt=f.photo(w,ct,j);return[Dt,zt,se]=K,Jt=Ut,f.size(),pt},dispose(){Vt.dispose(),Object.values(A).forEach(w=>w.map?(w.map.dispose(),w.bump?.dispose()):w.dispose()),f.dispose()}};return Ht(i),f.size(),ge.ready=f.begin(),r?.(ge),ge}var Of=1.72,Rl=1.06,dh=.9,ao=n=>new X((n%3-1)*Of,0,((n/3|0)-.5)*Of),lo=(n,t,e,i=Sn)=>{let r=new i,o=-n/2,l=-t/2;return r.moveTo(o+e,l),r.lineTo(o+n-e,l),r.absarc(o+n-e,l+e,e,-Math.PI/2,0),r.lineTo(o+n,l+t-e),r.absarc(o+n-e,l+t-e,e,0,Math.PI/2),r.lineTo(o+e,l+t),r.absarc(o+e,l+t-e,e,Math.PI/2,Math.PI),r.lineTo(o,l+e),r.absarc(o+e,l+e,e,Math.PI,Math.PI*1.5),r};function Bx(n,t,e,i=.9,r=.1){let o=new bn(lo(n,n,e),{depth:t-r*2,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:7,curveSegments:12});o.rotateX(-Math.PI/2),o.translate(0,r,0);let l=o.attributes.position;for(let u=0;u<l.count;u++){let h=i+(1-i)*l.getY(u)/t;l.setX(u,l.getX(u)*h),l.setZ(u,l.getZ(u)*h)}return o}function zx(n,t,e,i=.9){let r=(p,g,_=n)=>lo(_*p,_*p,e*p).getPoints(10).map(x=>[x.x,g,x.y]),o=[r(1,t),r(.97,t*.7),r(i+.02,.12),r(i-.03,.03),r(i-.12,0),r(1,0).map(()=>[0,0,0])],l=[],u=[],h=o[0].length;o.forEach(p=>p.forEach(g=>l.push(...g)));for(let p=0;p<o.length-1;p++)for(let g=0;g<h-1;g++){let _=p*h+g;u.push(_,_+h,_+1,_+1,_+h,_+h+1)}let f=new ke;return f.setAttribute("position",new xe(l,3)),f.setIndex(u),f.computeVertexNormals(),f}var kx=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.);}`;function Gx(){let n={uA:{value:new _e("#fff")},uB:{value:new _e("#fff")},uMix:{value:0},uTwist:{value:0},uHeat:{value:0},uRip:{value:0},uTime:{value:0},uSeed:{value:0}},t=new Oe({roughness:.5});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vO=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;uniform vec3 uA,uB;uniform float uMix,uTwist,uHeat,uRip,uTime,uSeed;`+kx).replace("#include <color_fragment>",`
        vec2 c=vW.xz;float rr=length(c),an=uTwist*(2.6-rr*1.9);c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;
        vec3 q=vec3(c.x*1.5,vW.y*.55,c.y*1.5)+uSeed;float w=fbm(q+1.6*vec3(fbm(q+4.),0.,fbm(q*1.2+9.)));
        float lim=mix(.86,.5,uMix*2.);float k=uMix<=0.?0.:smoothstep(lim-.045,lim+.045,w+.12*(w-.5));
        vec3 wax=mix(uA,uB,k);wax*=1.+.05*(fbm(vW*7.+uSeed)-.5)*(1.-uHeat);wax=mix(wax,wax*wax*1.04,uHeat*.45);diffuseColor.rgb=wax;`).replace("#include <normal_fragment_maps>",`
        if(vO.y>.6){float d=length(vW.xz);float a=uRip*.32*sin(d*19.-uTime*17.)*exp(-d*1.6);vec2 g=d>.001?vW.xz/d*a:vec2(0.);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
        else normal=normalize(normal+.05*(1.-uHeat)*(vec3(n3(vW*9.),n3(vW*9.+5.),n3(vW*9.+9.))-.5));`)},t.userData.u=n,t}var Ff=()=>new Oe({color:"#FFFBF6",roughness:.16,side:je});function Vx(n,{stage:t="#E9EEE8",label:e,onReady:i,sound:r=()=>{}}){let o=eo(),l=o?6:1,u=()=>!1,h=()=>{},f=qs(n,{bg:t,fov:26,reach:7.5,key:[-6,11,4],tick:w=>u(w),place:()=>h()}),{scene:p,cam:g}=f,_=new Oe({color:"#F2F7F6",transparent:!0,opacity:.13,roughness:.05,envMapIntensity:2.4,side:je,depthWrite:!1}),x=_.clone();x.opacity=.24;let M=(w,ct,nt,j)=>{let K=new Ce(w,ct);return K.receiveShadow=!j,j?f.soft.add(K):K.castShadow=!0,nt.add(K),K},A=new Le;p.add(A);let y=zx(1.5,Rl,.26),v=w=>{let ct=lo(5.56,3.84,.34);if(w)for(let j=0;j<6;j++){let K=ao(j),Ut=new ci;lo(1.5,1.5,.26).getPoints(8).reverse().forEach((kt,N)=>N?Ut.lineTo(kt.x+K.x,kt.y-K.z):Ut.moveTo(kt.x+K.x,kt.y-K.z)),ct.holes.push(Ut)}let nt=new bn(ct,{depth:.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3,curveSegments:16});return nt.rotateX(-Math.PI/2),nt};for(let w=0;w<6;w++)M(y,_,A,!0).position.copy(ao(w));M(v(!0),x,A,!0).position.y=Rl-.01;let P=new Le;P.position.set(0,Rl+.05,-1.92),A.add(P);{let w=new Le;w.position.z=1.92,P.add(w),M(v(!1),x,w,!0);let ct=new bn(lo(5.1,3.4,.3),{depth:.02,bevelEnabled:!0,bevelThickness:.13,bevelSize:.13,bevelSegments:6,curveSegments:14});ct.rotateX(-Math.PI/2),M(ct,_,w,!0).position.y=.14}let O=document.createElement("canvas");O.width=1240,O.height=760;let I=new ai(O);I.colorSpace=Xe,I.anisotropy=8;let D=new Ce(new Zn(3.1,1.9),new Oe({map:I,roughness:.8,side:je}));D.rotation.x=-Math.PI/2,D.position.set(0,.31,1.92),f.soft.add(D),D.receiveShadow=!0,P.add(D);let E=-1.95,S={x:E,v:0},R=!1,z=!1;P.rotation.x=E,P.visible=!1;let F=Bx(1.4,dh,.22),W=[...Array(6)].map((w,ct)=>{let nt=new Le,j=Gx(),K=M(F,j,nt);j.userData.u.uSeed.value=ct*3.7,nt.position.copy(ao(ct)),nt.position.y=.06,nt.visible=!1,A.add(nt);let Ut=new Le;return nt.add(Ut),{g:nt,c:K,m:j,u:j.userData.u,tops:Ut,level:0,mix:0,heat:0,rip:0,grow:0,mixTo:0,lift:{x:0,v:0},fly:-1,bits:[]}}),Y=new Le,U=new Le;Y.add(U),p.add(Y);{let w=new Er([[0,0],[.62,0],[.7,.06],[.72,.2],[.68,1.25],[.66,1.62],[.7,1.68]].map(j=>new Pt(...j)),72),ct=w.attributes.position;for(let j=0;j<ct.count;j++){let K=ct.getX(j),Ut=ct.getY(j),pt=ct.getZ(j),kt=Math.atan2(pt,-K),N=Math.exp(-kt*kt*9)*Math.max(0,(Ut-1.05)/.63)**1.6;ct.setX(j,K-N*.42),ct.setZ(j,pt*(1-N*.35)),ct.setY(j,Ut+N*.1)}w.computeVertexNormals(),M(w,Ff(),U);let nt=new qn([[.66,1.45,0],[1.05,1.5,0],[1.25,1.1,0],[1.1,.6,0],[.7,.42,0]].map(j=>new X(...j)));M(new hi(nt,40,.075,10),Ff(),U)}let Z=new Oe({color:"#fff",roughness:.1}),Q=M(new xr(.655,48),Z,U);Q.rotation.x=-Math.PI/2,Q.position.y=1.36,Q.castShadow=!1;let st=M(new wi(1,.72,1,18,1),Z,p);st.visible=!1;let $=new X(-1.1,1.72,0),ot=new X(5.6,0,1.4),it=ot.clone(),ft=new X,Ct=0,Ot=(()=>{let w=new fn(.12,10,8);w.scale(1,.16,.55);let ct=w.attributes.position;for(let nt=0;nt<ct.count;nt++)ct.setY(nt,ct.getY(nt)+ct.getX(nt)**2*2.2);return w.computeVertexNormals(),w})(),et=new fn(.045,10,8);et.scale(1.5,.8,.8);let q=new wi(.032,.032,.006,6),St={petals:[Ot,()=>new Oe({roughness:.85,side:je}),15,["#D98C93","#E7B2AE","#C2707C","#F0D3C8"],1],lavender:[et,()=>new Oe({roughness:.9}),34,["#8C76A8","#A48FC0","#6F5C8D","#9AA37C"],1],shimmer:[q,()=>new Oe({metalness:1,roughness:.22}),90,["#E5BE6A","#F2DCA0","#D9A548"],.8]},It=new Pe,Ht=new cn,Et=new X,Vt=new X,se=new In;function Dt(w,ct,nt){if(zt(w),!St[ct])return;let[j,K,Ut,pt,kt]=St[ct],N=new Xi(j,K(),Ut);N.castShadow=N.receiveShadow=!0,N.frustumCulled=!1,w.tops.add(N),w.bits=[];for(let T=0;T<Ut;T++){let tt=Math.sqrt(Math.random())*.54,wt=Math.random()*6.283;w.bits.push({x:Math.cos(wt)*tt,z:Math.sin(wt)*tt,y:nt?0:1.7+Math.random()*1.1+T/Ut*1.3,v:0,rx:(Math.random()-.5)*.5,ry:Math.random()*6.3,rz:(Math.random()-.5)*.5,s:kt*(.75+Math.random()*.5),b:0}),N.setColorAt(T,new _e(pt[T%pt.length]))}w.inst=N,Jt(w,0)}function zt(w){w.inst?.material.dispose(),w.inst?.dispose(),w.tops.clear(),w.inst=null,w.bits=[]}function Jt(w,ct){if(!w.inst)return!1;let nt=!1,j=dh+.012;return w.bits.forEach((K,Ut)=>{(K.y>0||K.v>0)&&(nt=!0,K.v-=15*ct,K.y+=K.v*ct,K.ry+=ct*5,K.y<=0&&(K.y=0,K.b++<2&&K.v<-1?K.v*=-.28:K.v=0));let pt=Math.min(1,K.y);It.compose(Et.set(K.x,j+K.y,K.z),Ht.setFromEuler(se.set(K.rx*(1+pt*5),K.ry,K.rz*(1+pt*5))),Vt.setScalar(K.s)),w.inst.setMatrixAt(Ut,It)}),w.inst.instanceMatrix.needsUpdate=!0,nt}let ht=[],mt=null,bt=0,qt=-1,At=new _e;function ie(w){let ct=W[w.i];mt={...w,t:0,phase:"go",c:ct,second:ct.level>.5},At.set(w.color),mt.second?(ct.mix>.02&&ct.u.uA.value.lerp(ct.u.uB.value,.5),ct.u.uB.value.copy(At),ct.mix=0,ct.u.uTwist.value=0,zt(ct)):(ct.u.uA.value.copy(At),ct.u.uMix.value=0,ct.mix=0,ct.u.uTwist.value=0),Z.color.copy(At).multiply(At).lerp(At,.55)}function Zt(w){let ct=(1+Math.min(ht.length,5)*.3)*l;w*=ct,!mt&&ht.length&&ie(ht.shift());let nt=new X,j=mt?.c,K=0;if(mt){bt=0;let N=ao(mt.i);nt.set(N.x+1.72,1.55,N.z),K=mt.phase==="pour"?1.02:mt.phase==="go"?.55:.3}else bt+=w,nt.copy(bt>.35?ot:it);let Ut=1-Math.exp(-w*(mt?9:4.5));it.lerp(nt,Ut);let pt=mt?0:Math.max(0,Math.sin(Math.min(1,bt)*Math.PI)*.02);Y.position.copy(it),Y.position.y+=pt,Ct+=(K-Ct)*(1-Math.exp(-w*11)),U.rotation.z=Ct,Q.rotation.y=0;let kt=it.distanceTo(nt)>.012||Math.abs(K-Ct)>.004;if(mt){kt=!0,mt.t+=w,Y.updateMatrixWorld(!0),ft.copy($),U.localToWorld(ft);let N=.06+Math.max(.03,j.level*dh),T=mt.second?.7:1.05;if(mt.phase==="go"&&Math.hypot(it.x-nt.x,it.z-nt.z)<.07)mt.phase="pour",mt.t=0;else if(mt.phase==="pour"){let tt=mt.t-.1;if(tt>0){mt.rang||(mt.rang=!0,r("pour",T/ct));let wt=Math.min(1,tt/.13),xt=Math.max(0,(tt-T)/.13),Gt=ft.y-(ft.y-N)*xt,Bt=ft.y-(ft.y-N)*wt,_t=.075+.008*Math.sin(mt.t*38);if(st.visible=xt<1,st.position.set(ft.x,(Gt+Bt)/2,ft.z),st.scale.set(_t,Math.max(.01,Gt-Bt),_t),wt>=1&&xt<1){j.g.visible=!0,j.heat=1,j.rip=1;let yt=Math.min(1,(tt-.13)/T);mt.second?(j.mix=.5*yt,j.u.uTwist.value=yt*1.5):j.level=Math.max(j.level,yt)}xt>=1&&(j.level=1,mt.second&&(j.mix=.5),st.visible=!1,mt.phase="done",mt.t=0,r("plop"),n.dispatchEvent(new CustomEvent("wax-poured",{detail:mt.i})))}}else mt.phase==="done"&&(ht.length||mt.t>.12)&&(mt=null)}return kt||ht.length>0}u=w=>{let ct=Zt(w);W.forEach((j,K)=>{if(j.fly>=0){j.fly+=w*l;let Ut=j.fly/.55;j.g.position.y=.06+Math.sin(Math.min(1,Ut)*1.9)*2.3,j.g.rotation.set(Ut*2.2,Ut*1.6,Ut*.8),j.g.scale.setScalar(Math.max(.001,1-Math.max(0,Ut-.45)/.55)),ct=!0,Ut>=1&&(j.fly=-1,j.g.visible=!1,j.level=0,j.mix=0,j.lift.x=j.lift.v=0,j.g.rotation.set(0,0,0),j.g.scale.setScalar(1),j.g.position.y=.06,zt(j));return}if(j.level>0){j.c.scale.y=Math.max(.03,j.level),j.heat>0&&mt?.c!==j&&(j.heat=Math.max(0,j.heat-w*.5*l),ct=!0),j.rip>0&&(mt?.c!==j&&(j.rip=Math.max(0,j.rip-w*1.1*l)),j.u.uTime.value+=w,j.mix>0&&j.heat>.2&&(j.u.uTwist.value+=w*j.heat*.35),ct=!0);let Ut=j.heat*j.heat*(3-2*j.heat);j.u.uHeat.value=Ut,j.u.uRip.value=j.rip,j.u.uMix.value=j.mix,j.m.roughness=.56-.46*Ut,j.m.clearcoat=.15+.85*Ut,j.m.clearcoatRoughness=.45-.4*Ut}pi(j.lift,K===qt&&j.level===1&&!R?.1:0,w,240,17)&&(ct=!0),j.g.position.y=.06+j.lift.x,Jt(j,w*l)&&(ct=!0)});let nt=R?0:E;return(Math.abs(S.x-nt)>.001||Math.abs(S.v)>.01)&&(ct=!0,S.v+=(R?1:-1)*15*(R?.6+(S.x-E):1)*w*l,S.x+=S.v*w,(R?S.x>=0:S.x<=E)&&(S.x=nt,Math.abs(S.v)>.9?(S.v*=-.16,R&&!z&&(z=!0,r("snap"))):S.v=0),P.rotation.x=S.x,P.visible=R||S.x>E+.02),ct};let he=0;h=()=>{let w=g.aspect,ct=Math.tan(g.fov*Math.PI/360),nt=Math.max((w<1.1?6.3:8.2)/(2*ct*w),5.7/(2*ct)),j=he===2?1.25:.9;g.position.set(0,.7+nt*Math.sin(j),nt*Math.cos(j)),g.lookAt(0,.55,-.05)};function ue(w,ct){let nt=O.getContext("2d");e(nt,O.width,O.height,w,ct),I.needsUpdate=!0,f.touch()}let ge={pour:(w,ct)=>{ht.push({i:w,color:ct}),f.touch()},busy:()=>!!mt||ht.length>0,top:(w,ct)=>{Dt(W[w],ct),r("sprinkle"),f.touch()},pop:w=>{let ct=W[w];ct.level&&ct.fly<0&&(ct.fly=0,r("pop"),f.touch())},hover:w=>{w!==qt&&(qt=w,f.touch())},lid:w=>{R=w,w&&(P.visible=!0),z=!1,f.touch()},write:ue,load(w){ht.length=0,mt=null,st.visible=!1,W.forEach((ct,nt)=>{let j=w[nt];ct.fly=-1,ct.g.rotation.set(0,0,0),ct.g.scale.setScalar(1),zt(ct),ct.heat=0,ct.rip=0,ct.g.visible=!!j,ct.level=j?1:0,ct.c.scale.y=1,ct.mix=0,j&&(ct.u.uA.value.set(j.colors[0]),j.colors[1]&&(ct.u.uB.value.set(j.colors[1]),ct.mix=.5,ct.u.uTwist.value=1.9),j.top&&Dt(ct,j.top,!0)),ct.u.uMix.value=ct.mix,ct.u.uHeat.value=0,ct.u.uRip.value=0,ct.m.roughness=.56,ct.m.clearcoat=.15,ct.m.clearcoatRoughness=.45}),f.touch()},spots:()=>W.map((w,ct)=>{let nt=ao(ct),j=[],K=[];for(let[kt,N]of[[-.72,-.72],[.72,-.72],[.72,.72],[-.72,.72]])for(let T of[.3,Rl]){let tt=new X(nt.x+kt,T,nt.z+N).project(g);j.push(tt.x/2+.5),K.push(.5-tt.y/2)}let Ut=Math.min(...j),pt=Math.min(...K);return{x:Ut,y:pt,w:Math.max(...j)-Ut,h:Math.max(...K)-pt}}),snapshot(w,ct,nt=20,j=1){let K=Y.visible;Y.visible=!1,he=j;let Ut=f.photo(w,ct,nt);return he=0,Y.visible=K,f.size(),Ut},size:f.size,dispose:f.dispose};return f.size(),W.forEach(w=>{w.g.visible=!0}),ge.ready=f.begin(),W.forEach(w=>{w.g.visible=w.level>0}),i?.(ge),ge}var Je=mh(hh());var _n=.13,co=7,Di=(n,t=1)=>n.map(([e,i])=>({X:Math.round(e*t*Ee),Y:Math.round(i*t*Ee)}));function Ni(n,t,e){let i=new Je.default.Clipper,r=new Je.default.Paths;return i.AddPaths(t,Je.default.PolyType.ptSubject,!0),e.length&&i.AddPaths(e,Je.default.PolyType.ptClip,!0),i.Execute(Je.default.ClipType[n],r,Je.default.PolyFillType.pftNonZero,Je.default.PolyFillType.pftNonZero),r}var Hx=n=>n.map(t=>Je.default.Clipper.Orientation(t)?t:[...t].reverse()),Zs=n=>Ni("ctUnion",Hx(n),[]),Uf=(n,t)=>t.length?Ni("ctDifference",n,Zs(t)):n,Xx=n=>n.reduce((t,e)=>t+Je.default.Clipper.Area(e),0)/Ee/Ee,Js=n=>{let t=1e9,e=-1e9,i=1e9,r=-1e9;for(let o of n)for(let l of o)t=Math.min(t,l.X),e=Math.max(e,l.X),i=Math.min(i,l.Y),r=Math.max(r,l.Y);return[t/Ee,e/Ee,i/Ee,r/Ee]},Bf=(n,t)=>{let e=Math.cos(t.r||0),i=Math.sin(t.r||0);return n.map(r=>r.map(o=>({X:Math.round(o.X*e-o.Y*i+t.x*Ee),Y:Math.round(o.X*i+o.Y*e+t.y*Ee)})))};function zf(n,t){let e;if(n.type==="text"){let r=fh(t.fonts[n.font]||t.fonts.brush,n.text||" ");if(!r.length)return[];e=oo(r.map(f=>Di(f,.0017)));let[o,l,u,h]=Js(e);e=e.map(f=>f.map(p=>({X:Math.round(p.X-(o+l)/2*Ee),Y:Math.round(p.Y-(u+h)/2*Ee)})))}else if(n.type==="shape"){let r=t.shapes[n.shape]||t.shapes.heart;e=Uf(Zs(r.add.map(o=>Di(o,.026))),r.cut.map(o=>Di(o,.026)))}else e=n.paths.map(r=>{let o=[];for(let l=0;l<r.length;l+=2)o.push({X:r[l]*10,Y:r[l+1]*10});return o});let i=n.s||1;return e=e.map(r=>r.map(o=>({X:Math.round(o.X*i*(n.flip?-1:1)),Y:Math.round(o.Y*i)}))),n.flip&&e.forEach(r=>r.reverse()),e}var kf=n=>{let t=mi(n,.13);return Ni("ctUnion",t,[]).filter(e=>Je.default.Clipper.Orientation(e)||Math.abs(Je.default.Clipper.Area(e))>.06*Ee*Ee)};function Gf(n,t,e){let i=t.blanks[n.blank],r;if(n.base==="hug"?r=e.length?mi(Ni("ctUnion",mi(Zs(e.flat()),.55),[]).filter(A=>Je.default.Clipper.Orientation(A)),-.22):Zs([Di(t.bases.circle[1][0],co/200)]):r=Zs((t.bases[n.base]||t.bases.heart)[1].map(A=>Di(A,co/100))),!i.hang)return{l:r,hole:null};let[o,l,u,h]=Js(r),f=(A,y)=>{let v=0;for(let P of r)v+=Je.default.Clipper.PointInPolygon({X:Math.round(A*Ee),Y:Math.round(y*Ee)},P)?1:0;return v%2},p=0,g=h,_=(o+l)/2;for(n.base==="bunny"?p=-1.05:p=_;g>u&&!f(p,g);)g-=.03;let x=g;if(g-=.42,n.base==="hug"||!f(p-.3,g)||!f(p+.3,g)){g=x+.08;let A=[];for(let y=0;y<40;y++)A.push([p+.46*Math.cos(y/40*6.2832),g+.46*Math.sin(y/40*6.2832)]);r=Ni("ctUnion",r,[Di(A)])}let M=[];for(let A=0;A<32;A++)M.push([p+.17*Math.cos(A/32*6.2832),g+.17*Math.sin(A/32*6.2832)]);return{l:Uf(r,[Di(M)]),hole:[p,g]}}function Wx(n,t){let e=t.blanks[n.blank],i=e.mm/co,r=y=>+y.toFixed(2),o=[],l=[];n.pieces.forEach((y,v)=>{let P=zf(y,t);if(!P.length)return;let O=y.edge&&y.edge!=="none"?kf(P):null,I=`${v+1} ${y.type==="text"?y.text:y.type==="shape"?t.shapes[y.shape].name:"drawing"}`;l.push(Bf(O||P,y)),O&&o.push([I+" edge, "+t.finish(y.edge).n,O]),o.push([I+", "+t.finish(y.fill).n,P])});let u=Gf(n,t,l);o.unshift(["Board, "+t.finish(n.fill).n,u.l,l]);let h=e.pair?[...o,...o.map(([y,v,P])=>[y+" (second earring)",v,P])]:o,f=Math.max(e.mm*3,200),p=4,g=p,_=p,x=0,M="",A=(y,v,P,O)=>y.map(I=>"M"+I.map(D=>`${r((D.X/Ee-v[0])*i+P)} ${r((v[3]-D.Y/Ee)*i+O)}`).join("L")+"Z").join("");for(let[y,v,P]of h){let O=Js(v),I=(O[1]-O[0])*i,D=(O[3]-O[2])*i;g+I>f&&g>p&&(g=p,_+=x+p,x=0);let E=y.replace(/[&<>"]/g,"");M+=`<g id="${E.replace(/[^\w]+/g,"-")}"><title>${E}</title>${P?`<path fill="none" stroke="#0000FF" stroke-width="0.1" d="${P.map(S=>A(Ni("ctIntersection",mi(Zs(S),-.05),v),O,g,_)).join("")}"/>`:""}<path fill="none" stroke="#FF0000" stroke-width="0.1" d="${A(v,O,g,_)}"/></g>
`,g+=I+p,x=Math.max(x,D)}return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${r(f+p)}mm" height="${r(_+x+p)}mm" viewBox="0 0 ${r(f+p)} ${r(_+x+p)}">
${M}</svg>
`}function Yx(n,{lib:t,stage:e="#F3EDE6",onPick:i=()=>{},onEdit:r=()=>{},onStroke:o=()=>{},sound:l=()=>{},onReady:u}){let h=matchMedia("(prefers-reduced-motion: reduce)").matches,f=()=>!1,p=()=>{},g=qs(n,{bg:e,fov:26,reach:8.5,key:[-6,12,5],tick:H=>f(H),place:()=>p()}),{scene:_,cam:x,cv:M}=g,A=g.renderer.capabilities.getMaxAnisotropy();M.style.touchAction="none";let y=new Le,v=new Le;[y,v].forEach(H=>{H.rotation.x=-Math.PI/2,_.add(H)});let P={},O=H=>{let V=new ai(H);return V.colorSpace=Xe,V.wrapS=V.wrapT=vi,V.anisotropy=A,V},I={},D=()=>{let H=document.createElement("canvas");H.width=H.height=512;let V=H.getContext("2d");V.fillStyle="#DCDCDC",V.fillRect(0,0,512,512);for(let Mt=0;Mt<16e3;Mt++){let dt=150+Math.random()*105|0;V.fillStyle=`rgb(${dt},${dt},${dt})`,V.fillRect(Math.random()*512,Math.random()*512,1.5+Math.random()*3,1.5+Math.random()*3)}return H};function E(H){if(I[H])return I[H];let V=t.finish(H),Mt=Xt=>new Oe({roughness:.6,metalness:0,envMapIntensity:.8,...Xt}),dt=(Xt,te)=>P[Xt]||=te(),lt;if(V.k==="wood")lt=Mt({map:dt("w"+H,()=>O(Al(H==="walnut"?"walnut":"light"))),roughness:.74});else if(V.k==="pattern")lt=Mt({map:dt(H,()=>O(wl(V.p).color)),roughness:.66}),lt.userData.wide=1;else if(V.k==="metal")lt=Mt({color:V.c,metalness:.82,roughness:.2,envMapIntensity:2.6});else if(V.k==="glitter"){let Xt=dt("gl",()=>O(D()));lt=Mt({color:V.c,map:Xt,metalness:.25,roughness:.45,roughnessMap:Xt,bumpMap:Xt,bumpScale:1.2,envMapIntensity:1.7})}else V.k==="acrylic"?lt=new Oe({color:V.c,transparent:!0,opacity:H==="clear"?.3:.62,roughness:.05,envMapIntensity:1.7}):lt=Mt({color:V.c,map:dt("pg",()=>O(to()))});return I[H]=lt}let S=new Oe({color:"#4A2C18",roughness:.85}),R=new Oe({color:"#D9B25C",metalness:1,roughness:.25}),z=new Oe({color:"#C9CDD0",metalness:1,roughness:.25}),F=new Oe({color:"#B58F5E",roughness:.95});function W(H,V,Mt){let dt=new bn(ro(H),{depth:_n-.04,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelOffset:-.02,bevelSegments:2,curveSegments:4}),lt=E(V),Xt=dt.attributes.position,te=new Float32Array(Xt.count*2),[Me,De]=lt.userData.wide?[9.7,3.1]:t.finish(V).k==="wood"?[6,3]:[3,3];for(let Qe=0;Qe<Xt.count;Qe++)te[Qe*2]=Xt.getX(Qe)/Me+.5,te[Qe*2+1]=Xt.getY(Qe)/De+.5;dt.setAttribute("uv",new an(te,2)),dt.translate(0,0,.02);let Ve=t.finish(V).k,Ge=new Ce(dt,[lt,Ve==="acrylic"||Ve==="metal"?lt:S]);return Ge.castShadow=Ge.receiveShadow=!0,Ge.position.z=Mt,Ge}let Y=null,U=[],Z=null,Q="",st=null,$=null,ot=null,it=[co,co],ft=[0,0],Ct=null,Ot=!1,et=H=>U.find(V=>V.d.id===H),q=H=>{H.traverse(V=>V.geometry?.dispose()),H.clear()};function St(H){q(H.g),H.l=zf(H.d,t),H.box=H.l.length?Js(H.l):[-.5,.5,-.5,.5],H.e=H.l.length&&H.d.edge&&H.d.edge!=="none"?kf(H.l):null,H.l.length&&(H.e&&H.g.add(W(H.e,H.d.edge,0)),H.g.add(W(H.l,H.d.fill,H.e?_n:0))),H.h=H.e?_n*2:_n,H.made=It(H.d)}let It=H=>JSON.stringify([H.type,H.text,H.font,H.shape,H.s,H.flip,H.fill,H.edge,H.paths?.length,H.paths?.[0]?.length]);function Ht(){let H=U.map(Me=>Me.l.length?Bf(Me.e||Me.l,Me.d):[]);U.forEach((Me,De)=>{let Ve=_n;for(let Ge=0;Ge<De;Ge++)H[De].length&&H[Ge].length&&Math.abs(Xx(Ni("ctIntersection",H[De],H[Ge])))>.004&&(Ve=Math.max(Ve,U[Ge].z+U[Ge].h));Me.z=Ve});let V=JSON.stringify([Y.blank,Y.base,Y.fill,Y.base==="hug"?U.map(Me=>[Me.made,Me.d.x,Me.d.y,Me.d.r]):0]);if(V===Q)return;Q=V;let Mt=Gf(Y,t,H.filter(Me=>Me.length));Z&&(Z.geometry.dispose(),y.remove(Z)),Z=W(Mt.l,Y.fill,0),y.add(Z),st&&(q(st),y.remove(st)),st=Et(t.blanks[Y.blank].hang,Mt.hole),st&&y.add(st);let dt=Js(Mt.l),lt={hook:1.9,ring:2.3,twine:2.2}[t.blanks[Y.blank].hang]||0;it=[dt[1]-dt[0],dt[3]-dt[2]+lt],ft=[(dt[0]+dt[1])/2,(dt[2]+dt[3]+lt)/2];let Xt=t.blanks[Y.blank].pair,te=it[0]/2+.45;y.position.x=Xt?-te-ft[0]:-ft[0],v.position.x=te-ft[0],v.visible=!!Xt,y.position.z=v.position.z=ft[1],Xt&&(it[0]=it[0]*2+.9),p()}function Et(H,V){if(!H||!V)return null;let Mt=new Le,dt=(te,Me)=>{let De=new Ce(te,Me);return De.castShadow=De.receiveShadow=!0,Mt.add(De),De},lt=(te,Me,De,Ve=60)=>dt(new hi(new qn(te.map(Ge=>new X(...Ge))),Ve,Me,8),De);Mt.position.set(V[0],V[1],0);let Xt=(te,Me,De,Ve,Ge)=>{let Qe=dt(new Pr(Me,De,12,48),Ve);Qe.position.set(0,te,_n*.7),Qe.rotation.x=Ge};if(H==="hook")Xt(.24,.27,.035,R,.55),lt([[0,.5,.16],[0,.95,.16],[.12,1.35,.16],[.42,1.5,.16],[.68,1.28,.14],[.72,.8,.1],[.7,.35,.06]],.032,R),dt(new fn(.09,16,12),R).position.set(0,.72,.16);else if(H==="ring")Xt(.26,.3,.05,z,.55),Xt(.72,.26,.045,z,-.5),Xt(1.5,.72,.07,z,.12);else{for(let te of[-1,1])lt([[0,-.02,.02],[.1*te,.25,.2],[.42*te,1,.1],[.3*te,1.75,.07],[0,2.05,.08+te*.02]],.05,F);for(let te=0;te<2;te++)dt(new fn(.17,20,16),E("wood")).position.set(0,.34+te*.3,.2)}return Mt}function Vt(){v.visible&&((Ot||v.children.length!==y.children.length)&&(v.clear(),y.children.forEach(H=>v.add(H.clone(!0))),Ot=!1),y.children.forEach((H,V)=>{v.children[V].position.copy(H.position),v.children[V].quaternion.copy(H.quaternion),v.children[V].scale.copy(H.scale)}))}function se(H,V){let Mt=U;Y=H,U=H.pieces.map(dt=>{let lt=Mt.find(te=>te.d.id===dt.id),Xt=!lt;return lt||(lt={g:new Le,z:_n,lift:{x:V||h?0:1.6,v:0},wx:{x:0,v:0},wy:{x:0,v:0}}),lt.d=dt,Xt&&y.add(lt.g),lt.made!==It(dt)&&St(lt),lt}),Mt.filter(dt=>!U.includes(dt)).forEach(dt=>{q(dt.g),y.remove(dt.g)}),$&&!et($)&&($=null),ot&&!U.includes(ot.p)&&(ot=null),Ht(),U.forEach(dt=>{dt.at||=dt.z}),Ot=!0,g.touch()}let Dt={x:0,y:.36},zt={x:0,y:.36},Jt=1;p=()=>{let H=Math.tan(x.fov*Math.PI/360),V=Math.max((it[0]+1.2)/(2*H*x.aspect),(it[1]+1.3)/(2*H))/Jt+.6,Mt=Math.max(.015,Dt.y);x.position.set(V*Math.sin(Mt)*Math.sin(Dt.x),V*Math.cos(Mt),V*Math.sin(Mt)*Math.cos(Dt.x)),x.lookAt(0,0,0)},f=H=>{let V=!1,Mt=1-Math.exp(-H*9);for(let lt of["x","y"]){let Xt=zt[lt]-Dt[lt];Math.abs(Xt)>8e-4&&(Dt[lt]+=Xt*Mt,V=!0)}V&&p();let dt=!1;return U.forEach(lt=>{let Xt=ot?.p===lt;pi(lt.lift,Xt?.5:0,H,260,Xt?22:17)&&(dt=!0),lt.lift.x<0&&(lt.lift.x=0,lt.lift.v<-1.2&&!lt.quiet&&l("click"),lt.lift.v*=-.25);let te=lt.z-lt.at;Math.abs(te)>.001&&(lt.at+=te*Mt*1.4,dt=!0),pi(lt.wx,0,H,170,13)&&(dt=!0),pi(lt.wy,0,H,170,13)&&(dt=!0),lt.g.position.set(lt.d.x,lt.d.y,lt.at+lt.lift.x+.002),lt.g.rotation.set(lt.wx.x,lt.wy.x,lt.d.r||0,"XYZ")}),(ot||T||pt)&&(dt=!0),Vt(),ue(),dt?2:V?1:0};let ht=document.createElement("div");ht.className="bd-ov",ht.innerHTML='<svg aria-hidden="true"><polygon/></svg><button type="button" class="bd-turn" aria-label="Turn and resize. Drag it."><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5"/></svg></button><button type="button" class="bd-del" aria-label="Remove this piece"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><canvas aria-hidden="true"></canvas>',ht.hidden=!1,n.append(ht);let mt=ht.querySelector("polygon"),bt=ht.querySelector(".bd-turn"),qt=ht.querySelector(".bd-del"),At=ht.querySelector("canvas"),ie=new X,Zt=0,he=(H,V,Mt)=>(ie.set(H,V,Mt),(Zt?v:y).updateWorldMatrix(!0,!1),ie.applyMatrix4((Zt?v:y).matrixWorld).project(x),[(ie.x/2+.5)*n.clientWidth,(.5-ie.y/2)*n.clientHeight]);function ue(){let H=$&&et($);if(ht.classList.toggle("on",!!H),!H)return;let V=.16,[Mt,dt,lt,Xt]=H.box,te=Math.cos(H.d.r||0),Me=Math.sin(H.d.r||0),De=H.at+H.h+H.lift.x,Ve=[[Mt-V,Xt+V],[dt+V,Xt+V],[dt+V,lt-V],[Mt-V,lt-V]].map(([rn,En])=>he(H.d.x+rn*te-En*Me,H.d.y+rn*Me+En*te,De));mt.setAttribute("points",Ve.map(rn=>rn.map(En=>En.toFixed(1)).join()).join(" "));let Ge=([rn,En])=>[Math.max(20,Math.min(n.clientWidth-20,rn)),Math.max(20,Math.min(n.clientHeight-20,En))],[Qe,is]=Ge(Ve[1]),[Rn,Oi]=Ge(Ve[0]);bt.style.transform=`translate(${Qe}px,${is}px)`,qt.style.transform=`translate(${Rn}px,${Oi}px)`}let ge=new Fr,w=new Pt,ct=new on(new X(0,1,0),0),nt=new X,j=H=>{let V=M.getBoundingClientRect();w.set((H.clientX-V.left)/V.width*2-1,1-(H.clientY-V.top)/V.height*2),ge.setFromCamera(w,x)},K=(H,V)=>{if(j(H),ct.constant=-V,!ge.ray.intersectPlane(ct,nt))return null;let Mt=Zt?v:y;return[nt.x-Mt.position.x,-(nt.z-Mt.position.z)]},Ut=new Map,pt=null,kt=null,N=null,T=null,tt=!1;function wt(H){j(H);for(let[V,Mt]of[[0,y],[1,v]]){if(!Mt.visible)continue;let dt=[];U.forEach((Xt,te)=>{(V?Mt.children[y.children.indexOf(Xt.g)]:Xt.g)?.children.forEach(De=>{De.userData.p=te,dt.push(De)})});let lt=ge.intersectObjects(dt,!1)[0];if(lt)return Zt=V,U[lt.object.userData.p]}return null}let xt=H=>{$=H,ue(),g.wake()};function Gt(H){if(H.button)return;if(M.setPointerCapture?.(H.pointerId),Ut.set(H.pointerId,H),Ct){Zt=0;let Mt=K(H,_n);Mt&&(v.visible&&Mt[0]>it[0]/4+.5&&(Zt=1),N=[K(H,_n)],Wt());return}if(Ut.size===2&&$){let Mt=et($),[dt,lt]=[...Ut.values()];ot=null,pt={p:Mt,d:Math.hypot(dt.clientX-lt.clientX,dt.clientY-lt.clientY),a:Math.atan2(lt.clientY-dt.clientY,lt.clientX-dt.clientX),s:Mt.d.s,r:Mt.d.r||0};return}let V=wt(H);if(tt=!1,V){let Mt=V.at+V.h,dt=K(H,Mt);ot={p:V,z:Mt,dx:V.d.x-dt[0],dy:V.d.y-dt[1],x:V.d.x,y:V.d.y},$!==V.d.id&&($=V.d.id,i(V.d.id)),M.classList.add("grab"),g.wake()}else kt={x:H.clientX,y:H.clientY,a:zt.x,b:zt.y}}function Bt(H){if(Ut.has(H.pointerId)&&Ut.set(H.pointerId,H),N){let V=K(H,_n),Mt=N[N.length-1];V&&Math.hypot(V[0]-Mt[0],V[1]-Mt[1])>.04&&(N.push(V),Wt());return}if(pt&&Ut.size===2){let[V,Mt]=[...Ut.values()],dt=Math.hypot(V.clientX-Mt.clientX,V.clientY-Mt.clientY),lt=Math.atan2(Mt.clientY-V.clientY,Mt.clientX-V.clientX);Yt(pt.p,pt.s*dt/pt.d,pt.r-(lt-pt.a));return}if(ot){let V=K(H,ot.z);if(!V)return;let Mt=V[0]+ot.dx,dt=V[1]+ot.dy;if(!tt&&Math.hypot(Mt-ot.x,dt-ot.y)<.06)return;tt=!0;let lt=5;Mt=Math.max(-lt,Math.min(lt,Mt)),dt=Math.max(-lt,Math.min(lt,dt));let Xt=Math.abs(Mt)<.09;Xt&&!ot.snap&&l("tick"),ot.snap=Xt,Xt&&(Mt=0);let te=ot.p;te.wy.v+=(Mt-te.d.x)*5,te.wx.v-=(dt-te.d.y)*5,te.wy.v=Math.max(-5,Math.min(5,te.wy.v)),te.wx.v=Math.max(-5,Math.min(5,te.wx.v)),te.d.x=Mt,te.d.y=dt,g.wake();return}kt&&(!tt&&Math.hypot(H.clientX-kt.x,H.clientY-kt.y)>5&&(tt=!0),zt.x=Math.max(-1.3,Math.min(1.3,kt.a-(H.clientX-kt.x)*.006)),zt.y=Math.max(0,Math.min(1.15,kt.b-(H.clientY-kt.y)*.005)),g.wake())}function _t(H){if(Ut.delete(H.pointerId),M.classList.remove("grab"),N){let V=N;N=null,Wt(),o(V);return}if(pt){pt=null,ee(),yt();return}if(ot){let V=ot;ot=null,tt&&(Ht(),yt()),g.wake();return}kt&&!tt&&H.type==="pointerup"&&($=null,i(null),ue(),g.wake()),kt=null}let yt=()=>{U.forEach(H=>{for(let V of["x","y","r","s"])H.d[V]&&(H.d[V]=Math.round(H.d[V]*1e3)/1e3)}),r(Y)};function Yt(H,V,Mt){V=Math.max(.25,Math.min(3.4,V));let dt=Math.round(Mt/(Math.PI/12))*(Math.PI/12);Math.abs(Mt-dt)<.05&&(Mt=dt);let lt=V/(H.cut||=H.d.s);H.g.scale.set(lt,lt,1);let Xt=V/H.d.s;H.box=H.box.map(te=>te*Xt),H.d.s=V,H.d.r=Mt,g.wake()}function ee(){U.forEach(H=>{H.cut&&(H.cut=0,H.g.scale.set(1,1,1),St(H))}),Ot=!0,Ht(),g.wake()}M.addEventListener("pointerdown",Gt),M.addEventListener("pointermove",Bt),M.addEventListener("pointerup",_t),M.addEventListener("pointercancel",_t);let G=H=>{H.pointerType==="mouse"&&!Ut.size&&(M.style.cursor=Ct?"crosshair":wt(H)?"move":"grab")},vt=0;M.addEventListener("pointermove",H=>{vt||(vt=setTimeout(()=>{vt=0,G(H)},120))}),bt.addEventListener("pointerdown",H=>{let V=et($);if(!V)return;H.preventDefault(),bt.setPointerCapture(H.pointerId);let Mt=K(H,V.at+V.h),dt=Mt[0]-V.d.x,lt=Mt[1]-V.d.y;T={p:V,d:Math.hypot(dt,lt)||.1,a:Math.atan2(lt,dt),s:V.d.s,r:V.d.r||0}}),bt.addEventListener("pointermove",H=>{if(!T)return;let V=T.p,Mt=K(H,V.at+V.h),dt=Mt[0]-V.d.x,lt=Mt[1]-V.d.y;Yt(V,T.s*Math.hypot(dt,lt)/T.d,T.r+Math.atan2(lt,dt)-T.a)});let Ft=()=>{T&&(T=null,ee(),yt(),l("click"))};bt.addEventListener("pointerup",Ft),bt.addEventListener("pointercancel",Ft),qt.addEventListener("click",()=>{let H=$;H&&(Y.pieces=Y.pieces.filter(V=>V.id!==H),$=null,l("pop"),se(Y),r(Y),i(null))});function Wt(){let H=n.clientWidth,V=n.clientHeight,Mt=Math.min(2,devicePixelRatio||1);At.width!==H*Mt&&(At.width=H*Mt,At.height=V*Mt);let dt=At.getContext("2d");if(dt.setTransform(Mt,0,0,Mt,0,0),dt.clearRect(0,0,H,V),!N)return;let lt=he(0,0,_n),Xt=he(1,0,_n);if(dt.lineWidth=Math.max(2,(Xt[0]-lt[0])*Ct.w),dt.lineCap=dt.lineJoin="round",dt.strokeStyle=Ct.color,dt.beginPath(),N.forEach((te,Me)=>{let De=he(te[0],te[1],_n);Me?dt.lineTo(...De):dt.moveTo(De[0],De[1]+.01)}),N.length===1){let te=he(N[0][0],N[0][1],_n);dt.lineTo(te[0]+.1,te[1])}dt.stroke()}let $t=new ResizeObserver(()=>requestAnimationFrame(ue));$t.observe(n);let Qt={load:se,select:xt,get picked(){return $},recut:()=>{ee()},pen:H=>{Ct=H,M.style.cursor=H?"crosshair":"",H&&(zt.x=0,zt.y=.02,xt(null))},nudge(H,V){let Mt=et($);Mt&&(Mt.d.x+=H,Mt.d.y+=V,Ht(),yt(),g.wake())},spin(H,V){let Mt=et($);Mt&&Yt(Mt,V??Mt.d.s,H??Mt.d.r??0)},settle(){ee(),yt()},view:H=>{[zt.x,zt.y]={top:[0,.02],front:[0,.36],tilt:[-.62,.98]}[H],h&&(Object.assign(Dt,zt),p()),g.wake()},zoom:H=>{Jt=Math.max(.8,Math.min(2.2,Jt*H)),p(),g.wake()},snapshot(H,V,Mt=16){let dt=[Dt.x,Dt.y,Jt];Dt.x=-.12,Dt.y=.36,Jt=1,U.forEach(Xt=>{Xt.lift.x=0,Xt.at=Xt.z,Xt.g.position.set(Xt.d.x,Xt.d.y,Xt.z+.002),Xt.g.rotation.set(0,0,Xt.d.r||0)}),Vt();let lt=g.photo(H,V,Mt);return[Dt.x,Dt.y,Jt]=dt,g.size(),lt},dispose(){$t.disconnect(),clearTimeout(vt),Object.values(P).forEach(H=>H.dispose()),g.dispose(),ht.remove()}};return g.size(),Qt.ready=g.begin(),u?.(Qt),Qt}function qx(n,t){let e=new Je.default.ClipperOffset(2,6),i=new Je.default.Paths;n.forEach(g=>e.AddPath(Di(g.length>1?g:[g[0],[g[0][0]+.01,g[0][1]]]),Je.default.JoinType.jtRound,Je.default.EndType.etOpenRound)),e.Execute(i,t/2*Ee);let r=Ni("ctUnion",i,[]),[o,l,u,h]=Js(r),f=(o+l)/2,p=(u+h)/2;return{x:f,y:p,paths:r.map(g=>g.flatMap(_=>[Math.round((_.X-f*Ee)/10),Math.round((_.Y-p*Ee)/10)]))}}function Zx(n,{mode:t="lines",level:e=.14,bold:i=.03}={}){let r=Math.min(1,720/Math.max(n.width,n.height)),o=Math.max(8,Math.round(n.width*r)),l=Math.max(8,Math.round(n.height*r)),u=document.createElement("canvas");u.width=o,u.height=l;let h=u.getContext("2d",{willReadFrequently:!0});h.fillStyle="#fff",h.fillRect(0,0,o,l),h.drawImage(n,0,0,o,l);let f=h.getImageData(0,0,o,l).data,p=o*l,g=new Float32Array(p),_=new Uint32Array(256);for(let et=0;et<p;et++)g[et]=Math.min(f[et*4],f[et*4+1],f[et*4+2]),_[g[et]|0]++;let x=255;for(let et=0;x>0&&et<p*.12;x--)et+=_[x];let M=new Float64Array((o+1)*(l+1));for(let et=0;et<l;et++){let q=0;for(let St=0;St<o;St++)q+=g[et*o+St],M[(et+1)*(o+1)+St+1]=M[et*(o+1)+St+1]+q}let A=Math.round(Math.max(o,l)/9),y=new Uint8Array(p);for(let et=0;et<l;et++)for(let q=0;q<o;q++){let St=Math.max(0,q-A),It=Math.min(o,q+A+1),Ht=Math.max(0,et-A),Et=Math.min(l,et+A+1),Vt=(M[Et*(o+1)+It]-M[Ht*(o+1)+It]-M[Et*(o+1)+St]+M[Ht*(o+1)+St])/((It-St)*(Et-Ht));(g[et*o+q]<Vt*(1-e)||g[et*o+q]<x*(.62-e))&&(y[et*o+q]=1)}let v=new Int32Array(p),P=[];for(let et=0;et<p;et++)if(y[et]&&!v[et]){let q=P.length+1,St=[et],It=0,Ht=0;for(v[et]=q;St.length;){let Et=St.pop(),Vt=Et%o,se=Et/o|0;It++,(!Vt||!se||Vt===o-1||se===l-1)&&Ht++;for(let Dt=-1;Dt<2;Dt++)for(let zt=-1;zt<2;zt++){let Jt=Vt+Dt,ht=se+zt;if(Jt<0||ht<0||Jt>=o||ht>=l)continue;let mt=ht*o+Jt;y[mt]&&!v[mt]&&(v[mt]=q,St.push(mt))}}P.push({n:It,rim:Ht})}let O=et=>et.rim>2&&et.rim*et.rim>et.n*1.5,I=Math.max(0,...P.filter(et=>!O(et)).map(et=>et.n)),D=P.map(et=>et.n>Math.max(22,I*.012)&&(!O(et)||!I)),E=(et,q)=>et>=0&&q>=0&&et<o&&q<l&&v[q*o+et]>0&&D[v[q*o+et]-1],S=new Map,R=(et,q)=>q*(o+1)+et,z=(et,q)=>{let St=S.get(et);St?St.push(q):S.set(et,[q])};for(let et=0;et<l;et++)for(let q=0;q<o;q++)E(q,et)&&(E(q,et-1)||z(R(q,et),R(q+1,et)),E(q+1,et)||z(R(q+1,et),R(q+1,et+1)),E(q,et+1)||z(R(q+1,et+1),R(q,et+1)),E(q-1,et)||z(R(q,et+1),R(q,et)));let F=[];for(let[et,q]of S)for(;q.length;){let St=[],It=et;do{St.push([It%(o+1),It/(o+1)|0]);let Ht=S.get(It);if(!Ht?.length)break;It=Ht.pop()}while(It!==et);St.length>7&&F.push(St)}let W=et=>{let q=et.length,St=Math.min(4,q/6|0);return et.map((It,Ht)=>{let Et=0,Vt=0,se=0;for(let Dt=-St;Dt<=St;Dt++){let zt=et[(Ht+Dt+q)%q],Jt=St+1-Math.abs(Dt);Et+=zt[0]*Jt,Vt+=zt[1]*Jt,se+=Jt}return[Et/se,Vt/se]})},Y=(et,q)=>{let St=new Uint8Array(et.length),It=[[0,et.length-1]];for(St[0]=St[et.length-1]=1;It.length;){let[Ht,Et]=It.pop(),Vt=0,se=0,[Dt,zt]=et[Ht],Jt=et[Et][0]-Dt,ht=et[Et][1]-zt,mt=Math.hypot(Jt,ht)||1e-6;for(let bt=Ht+1;bt<Et;bt++){let qt=mt<.01?Math.hypot(et[bt][0]-Dt,et[bt][1]-zt):Math.abs(ht*(et[bt][0]-Dt)-Jt*(et[bt][1]-zt))/mt;qt>Vt&&(Vt=qt,se=bt)}Vt>q&&(St[se]=1,It.push([Ht,se],[se,Et]))}return et.filter((Ht,Et)=>St[Et])},U=et=>et.reduce((q,St,It)=>{let Ht=et[(It+1)%et.length];return q+St[0]*Ht[1]-Ht[0]*St[1]},0)/2,Z=F.map(et=>Y(W(et),.5)).filter(et=>et.length>3);if(t==="solid"&&(Z=Z.filter(et=>U(et)>0)),!Z.length)return null;let Q=Z.flat().map(et=>et[0]),st=Z.flat().map(et=>et[1]),$=Math.min(...Q),ot=Math.max(...Q),it=Math.min(...st),ft=Math.max(...st),Ct=3.6/Math.max(ot-$,ft-it),Ot=oo(Z.map(et=>et.map(q=>({X:Math.round((q[0]-($+ot)/2)*Ct*Ee),Y:Math.round(((it+ft)/2-q[1])*Ct*Ee)})).reverse()));return i&&(Ot=mi(Ot,i*Math.max(.3,Math.min(1,1.6*Math.min(ot-$,ft-it)/Math.max(ot-$,ft-it))))),Ot.map(et=>et.flatMap(q=>[Math.round(q.X/10),Math.round(q.Y/10)]))}export{Wx as boardFile,Yx as createBoard,Ux as createStudio,Vx as createWaxBar,Fx as cutFile,qx as strokePiece,Zx as trace};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
