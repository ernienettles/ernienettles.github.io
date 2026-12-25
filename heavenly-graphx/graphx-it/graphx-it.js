var Xf=Object.create;var ph=Object.defineProperty;var Wf=Object.getOwnPropertyDescriptor;var Yf=Object.getOwnPropertyNames;var qf=Object.getPrototypeOf,Zf=Object.prototype.hasOwnProperty;var Jf=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var $f=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of Yf(t))!Zf.call(n,r)&&r!==e&&ph(n,r,{get:()=>t[r],enumerable:!(i=Wf(t,r))||i.enumerable});return n};var mh=(n,t,e)=>(e=n!=null?Xf(qf(n)):{},$f(t||!n||!n.__esModule?ph(e,"default",{value:n,enumerable:!0}):e,n));var hh=Jf((iS,Sl)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof Sl<"u"&&Sl.exports?(Sl.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var r={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?r.chrome=1:r.chrome=0,i.indexOf("chromium")!=-1?r.chromium=1:r.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?r.safari=1:r.safari=0,i.indexOf("firefox")!=-1?r.firefox=1:r.firefox=0,i.indexOf("firefox/17")!=-1?r.firefox17=1:r.firefox17=0,i.indexOf("firefox/15")!=-1?r.firefox15=1:r.firefox15=0,i.indexOf("firefox/3")!=-1?r.firefox3=1:r.firefox3=0,i.indexOf("opera")!=-1?r.opera=1:r.opera=0,i.indexOf("msie 10")!=-1?r.msie10=1:r.msie10=0,i.indexOf("msie 9")!=-1?r.msie9=1:r.msie9=0,i.indexOf("msie 8")!=-1?r.msie8=1:r.msie8=0,i.indexOf("msie 7")!=-1?r.msie7=1:r.msie7=0,i.indexOf("msie ")!=-1?r.msie=1:r.msie=0,n.biginteger_used=null;var o,l=0xdeadbeefcafe,u=(l&16777215)==15715070;function h(s,a,c){n.biginteger_used=1,s!=null&&(typeof s=="number"&&typeof a>"u"?this.fromInt(s):typeof s=="number"?this.fromNumber(s,a,c):a==null&&typeof s!="string"?this.fromString(s,256):this.fromString(s,a))}function f(){return new h(null,void 0,void 0)}function p(s,a,c,d,m,b){for(;--b>=0;){var C=a*this[s++]+c[d]+m;m=Math.floor(C/67108864),c[d++]=C&67108863}return m}function g(s,a,c,d,m,b){for(var C=a&32767,G=a>>15;--b>=0;){var B=this[s]&32767,ht=this[s++]>>15,Nt=G*B+ht*C;B=C*B+((Nt&32767)<<15)+c[d]+(m&1073741823),m=(B>>>30)+(Nt>>>15)+G*ht+(m>>>30),c[d++]=B&1073741823}return m}function _(s,a,c,d,m,b){for(var C=a&16383,G=a>>14;--b>=0;){var B=this[s]&16383,ht=this[s++]>>14,Nt=G*B+ht*C;B=C*B+((Nt&16383)<<14)+c[d]+m,m=(B>>28)+(Nt>>14)+G*ht,c[d++]=B&268435455}return m}u&&e=="Microsoft Internet Explorer"?(h.prototype.am=g,o=30):u&&e!="Netscape"?(h.prototype.am=p,o=26):(h.prototype.am=_,o=28),h.prototype.DB=o,h.prototype.DM=(1<<o)-1,h.prototype.DV=1<<o;var x=52;h.prototype.FV=Math.pow(2,x),h.prototype.F1=x-o,h.prototype.F2=2*o-x;var M="0123456789abcdefghijklmnopqrstuvwxyz",w=new Array,y,v;for(y=48,v=0;v<=9;++v)w[y++]=v;for(y=97,v=10;v<36;++v)w[y++]=v;for(y=65,v=10;v<36;++v)w[y++]=v;function P(s){return M.charAt(s)}function N(s,a){var c=w[s.charCodeAt(a)];return c??-1}function I(s){for(var a=this.t-1;a>=0;--a)s[a]=this[a];s.t=this.t,s.s=this.s}function D(s){this.t=1,this.s=s<0?-1:0,s>0?this[0]=s:s<-1?this[0]=s+this.DV:this.t=0}function A(s){var a=f();return a.fromInt(s),a}function S(s,a){var c;if(a==16)c=4;else if(a==8)c=3;else if(a==256)c=8;else if(a==2)c=1;else if(a==32)c=5;else if(a==4)c=2;else{this.fromRadix(s,a);return}this.t=0,this.s=0;for(var d=s.length,m=!1,b=0;--d>=0;){var C=c==8?s[d]&255:N(s,d);if(C<0){s.charAt(d)=="-"&&(m=!0);continue}m=!1,b==0?this[this.t++]=C:b+c>this.DB?(this[this.t-1]|=(C&(1<<this.DB-b)-1)<<b,this[this.t++]=C>>this.DB-b):this[this.t-1]|=C<<b,b+=c,b>=this.DB&&(b-=this.DB)}c==8&&(s[0]&128)!=0&&(this.s=-1,b>0&&(this[this.t-1]|=(1<<this.DB-b)-1<<b)),this.clamp(),m&&h.ZERO.subTo(this,this)}function R(){for(var s=this.s&this.DM;this.t>0&&this[this.t-1]==s;)--this.t}function z(s){if(this.s<0)return"-"+this.negate().toString(s);var a;if(s==16)a=4;else if(s==8)a=3;else if(s==2)a=1;else if(s==32)a=5;else if(s==4)a=2;else return this.toRadix(s);var c=(1<<a)-1,d,m=!1,b="",C=this.t,G=this.DB-C*this.DB%a;if(C-- >0)for(G<this.DB&&(d=this[C]>>G)>0&&(m=!0,b=P(d));C>=0;)G<a?(d=(this[C]&(1<<G)-1)<<a-G,d|=this[--C]>>(G+=this.DB-a)):(d=this[C]>>(G-=a)&c,G<=0&&(G+=this.DB,--C)),d>0&&(m=!0),m&&(b+=P(d));return m?b:"0"}function F(){var s=f();return h.ZERO.subTo(this,s),s}function Y(){return this.s<0?this.negate():this}function q(s){var a=this.s-s.s;if(a!=0)return a;var c=this.t;if(a=c-s.t,a!=0)return this.s<0?-a:a;for(;--c>=0;)if((a=this[c]-s[c])!=0)return a;return 0}function U(s){var a=1,c;return(c=s>>>16)!=0&&(s=c,a+=16),(c=s>>8)!=0&&(s=c,a+=8),(c=s>>4)!=0&&(s=c,a+=4),(c=s>>2)!=0&&(s=c,a+=2),(c=s>>1)!=0&&(s=c,a+=1),a}function J(){return this.t<=0?0:this.DB*(this.t-1)+U(this[this.t-1]^this.s&this.DM)}function et(s,a){var c;for(c=this.t-1;c>=0;--c)a[c+s]=this[c];for(c=s-1;c>=0;--c)a[c]=0;a.t=this.t+s,a.s=this.s}function st(s,a){for(var c=s;c<this.t;++c)a[c-s]=this[c];a.t=Math.max(this.t-s,0),a.s=this.s}function K(s,a){var c=s%this.DB,d=this.DB-c,m=(1<<d)-1,b=Math.floor(s/this.DB),C=this.s<<c&this.DM,G;for(G=this.t-1;G>=0;--G)a[G+b+1]=this[G]>>d|C,C=(this[G]&m)<<c;for(G=b-1;G>=0;--G)a[G]=0;a[b]=C,a.t=this.t+b+1,a.s=this.s,a.clamp()}function ot(s,a){a.s=this.s;var c=Math.floor(s/this.DB);if(c>=this.t){a.t=0;return}var d=s%this.DB,m=this.DB-d,b=(1<<d)-1;a[0]=this[c]>>d;for(var C=c+1;C<this.t;++C)a[C-c-1]|=(this[C]&b)<<m,a[C-c]=this[C]>>d;d>0&&(a[this.t-c-1]|=(this.s&b)<<m),a.t=this.t-c,a.clamp()}function it(s,a){for(var c=0,d=0,m=Math.min(s.t,this.t);c<m;)d+=this[c]-s[c],a[c++]=d&this.DM,d>>=this.DB;if(s.t<this.t){for(d-=s.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<s.t;)d-=s[c],a[c++]=d&this.DM,d>>=this.DB;d-=s.s}a.s=d<0?-1:0,d<-1?a[c++]=this.DV+d:d>0&&(a[c++]=d),a.t=c,a.clamp()}function ut(s,a){var c=this.abs(),d=s.abs(),m=c.t;for(a.t=m+d.t;--m>=0;)a[m]=0;for(m=0;m<d.t;++m)a[m+c.t]=c.am(0,d[m],a,m,0,c.t);a.s=0,a.clamp(),this.s!=s.s&&h.ZERO.subTo(a,a)}function It(s){for(var a=this.abs(),c=s.t=2*a.t;--c>=0;)s[c]=0;for(c=0;c<a.t-1;++c){var d=a.am(c,a[c],s,2*c,0,1);(s[c+a.t]+=a.am(c+1,2*a[c],s,2*c+1,d,a.t-c-1))>=a.DV&&(s[c+a.t]-=a.DV,s[c+a.t+1]=1)}s.t>0&&(s[s.t-1]+=a.am(c,a[c],s,2*c,0,1)),s.s=0,s.clamp()}function Ft(s,a,c){var d=s.abs();if(!(d.t<=0)){var m=this.abs();if(m.t<d.t){a?.fromInt(0),c!=null&&this.copyTo(c);return}c==null&&(c=f());var b=f(),C=this.s,G=s.s,B=this.DB-U(d[d.t-1]);B>0?(d.lShiftTo(B,b),m.lShiftTo(B,c)):(d.copyTo(b),m.copyTo(c));var ht=b.t,Nt=b[ht-1];if(Nt!=0){var wt=Nt*(1<<this.F1)+(ht>1?b[ht-2]>>this.F2:0),Dt=this.FV/wt,re=(1<<this.F1)/wt,pe=1<<this.F2,ae=c.t,ye=ae-ht,Fe=a??f();for(b.dlShiftTo(ye,Fe),c.compareTo(Fe)>=0&&(c[c.t++]=1,c.subTo(Fe,c)),h.ONE.dlShiftTo(ht,Fe),Fe.subTo(b,b);b.t<ht;)b[b.t++]=0;for(;--ye>=0;){var xn=c[--ae]==Nt?this.DM:Math.floor(c[ae]*Dt+(c[ae-1]+pe)*re);if((c[ae]+=b.am(0,xn,c,ye,0,ht))<xn)for(b.dlShiftTo(ye,Fe),c.subTo(Fe,c);c[ae]<--xn;)c.subTo(Fe,c)}a!=null&&(c.drShiftTo(ht,a),C!=G&&h.ZERO.subTo(a,a)),c.t=ht,c.clamp(),B>0&&c.rShiftTo(B,c),C<0&&h.ZERO.subTo(c,c)}}}function nt(s){var a=f();return this.abs().divRemTo(s,null,a),this.s<0&&a.compareTo(h.ZERO)>0&&s.subTo(a,a),a}function Z(s){this.m=s}function Mt(s){return s.s<0||s.compareTo(this.m)>=0?s.mod(this.m):s}function Rt(s){return s}function Xt(s){s.divRemTo(this.m,null,s)}function Et(s,a,c){s.multiplyTo(a,c),this.reduce(c)}function Vt(s,a){s.squareTo(a),this.reduce(a)}Z.prototype.convert=Mt,Z.prototype.revert=Rt,Z.prototype.reduce=Xt,Z.prototype.mulTo=Et,Z.prototype.sqrTo=Vt;function se(){if(this.t<1)return 0;var s=this[0];if((s&1)==0)return 0;var a=s&3;return a=a*(2-(s&15)*a)&15,a=a*(2-(s&255)*a)&255,a=a*(2-((s&65535)*a&65535))&65535,a=a*(2-s*a%this.DV)%this.DV,a>0?this.DV-a:-a}function Pt(s){this.m=s,this.mp=s.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<s.DB-15)-1,this.mt2=2*s.t}function zt(s){var a=f();return s.abs().dlShiftTo(this.m.t,a),a.divRemTo(this.m,null,a),s.s<0&&a.compareTo(h.ZERO)>0&&this.m.subTo(a,a),a}function Jt(s){var a=f();return s.copyTo(a),this.reduce(a),a}function ct(s){for(;s.t<=this.mt2;)s[s.t++]=0;for(var a=0;a<this.m.t;++a){var c=s[a]&32767,d=c*this.mpl+((c*this.mph+(s[a]>>15)*this.mpl&this.um)<<15)&s.DM;for(c=a+this.m.t,s[c]+=this.m.am(0,d,s,a,0,this.m.t);s[c]>=s.DV;)s[c]-=s.DV,s[++c]++}s.clamp(),s.drShiftTo(this.m.t,s),s.compareTo(this.m)>=0&&s.subTo(this.m,s)}function pt(s,a){s.squareTo(a),this.reduce(a)}function yt(s,a,c){s.multiplyTo(a,c),this.reduce(c)}Pt.prototype.convert=zt,Pt.prototype.revert=Jt,Pt.prototype.reduce=ct,Pt.prototype.mulTo=yt,Pt.prototype.sqrTo=pt;function Zt(){return(this.t>0?this[0]&1:this.s)==0}function At(s,a){if(s>4294967295||s<1)return h.ONE;var c=f(),d=f(),m=a.convert(this),b=U(s)-1;for(m.copyTo(c);--b>=0;)if(a.sqrTo(c,d),(s&1<<b)>0)a.mulTo(d,m,c);else{var C=c;c=d,d=C}return a.revert(c)}function ie(s,a){var c;return s<256||a.isEven()?c=new Z(a):c=new Pt(a),this.exp(s,c)}h.prototype.copyTo=I,h.prototype.fromInt=D,h.prototype.fromString=S,h.prototype.clamp=R,h.prototype.dlShiftTo=et,h.prototype.drShiftTo=st,h.prototype.lShiftTo=K,h.prototype.rShiftTo=ot,h.prototype.subTo=it,h.prototype.multiplyTo=ut,h.prototype.squareTo=It,h.prototype.divRemTo=Ft,h.prototype.invDigit=se,h.prototype.isEven=Zt,h.prototype.exp=At,h.prototype.toString=z,h.prototype.negate=F,h.prototype.abs=Y,h.prototype.compareTo=q,h.prototype.bitLength=J,h.prototype.mod=nt,h.prototype.modPowInt=ie,h.ZERO=A(0),h.ONE=A(1);function qt(){var s=f();return this.copyTo(s),s}function he(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function ue(){return this.t==0?this.s:this[0]<<24>>24}function _e(){return this.t==0?this.s:this[0]<<16>>16}function O(s){return Math.floor(Math.LN2*this.DB/Math.log(s))}function Tt(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function V(s){if(s==null&&(s=10),this.signum()==0||s<2||s>36)return"0";var a=this.chunkSize(s),c=Math.pow(s,a),d=A(c),m=f(),b=f(),C="";for(this.divRemTo(d,m,b);m.signum()>0;)C=(c+b.intValue()).toString(s).substr(1)+C,m.divRemTo(d,m,b);return b.intValue().toString(s)+C}function j(s,a){this.fromInt(0),a==null&&(a=10);for(var c=this.chunkSize(a),d=Math.pow(a,c),m=!1,b=0,C=0,G=0;G<s.length;++G){var B=N(s,G);if(B<0){s.charAt(G)=="-"&&this.signum()==0&&(m=!0);continue}C=a*C+B,++b>=c&&(this.dMultiply(d),this.dAddOffset(C,0),b=0,C=0)}b>0&&(this.dMultiply(Math.pow(a,b)),this.dAddOffset(C,0)),m&&h.ZERO.subTo(this,this)}function Q(s,a,c){if(typeof a=="number")if(s<2)this.fromInt(1);else for(this.fromNumber(s,c),this.testBit(s-1)||this.bitwiseTo(h.ONE.shiftLeft(s-1),xt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(a);)this.dAddOffset(2,0),this.bitLength()>s&&this.subTo(h.ONE.shiftLeft(s-1),this);else{var d=new Array,m=s&7;d.length=(s>>3)+1,a.nextBytes(d),m>0?d[0]&=(1<<m)-1:d[0]=0,this.fromString(d,256)}}function Ut(){var s=this.t,a=new Array;a[0]=this.s;var c=this.DB-s*this.DB%8,d,m=0;if(s-- >0)for(c<this.DB&&(d=this[s]>>c)!=(this.s&this.DM)>>c&&(a[m++]=d|this.s<<this.DB-c);s>=0;)c<8?(d=(this[s]&(1<<c)-1)<<8-c,d|=this[--s]>>(c+=this.DB-8)):(d=this[s]>>(c-=8)&255,c<=0&&(c+=this.DB,--s)),(d&128)!=0&&(d|=-256),m==0&&(this.s&128)!=(d&128)&&++m,(m>0||d!=this.s)&&(a[m++]=d);return a}function St(s){return this.compareTo(s)==0}function Bt(s){return this.compareTo(s)<0?this:s}function E(s){return this.compareTo(s)>0?this:s}function T(s,a,c){var d,m,b=Math.min(s.t,this.t);for(d=0;d<b;++d)c[d]=a(this[d],s[d]);if(s.t<this.t){for(m=s.s&this.DM,d=b;d<this.t;++d)c[d]=a(this[d],m);c.t=this.t}else{for(m=this.s&this.DM,d=b;d<s.t;++d)c[d]=a(m,s[d]);c.t=s.t}c.s=a(this.s,s.s),c.clamp()}function tt(s,a){return s&a}function bt(s){var a=f();return this.bitwiseTo(s,tt,a),a}function xt(s,a){return s|a}function Ht(s){var a=f();return this.bitwiseTo(s,xt,a),a}function kt(s,a){return s^a}function gt(s){var a=f();return this.bitwiseTo(s,kt,a),a}function ft(s,a){return s&~a}function Gt(s){var a=f();return this.bitwiseTo(s,ft,a),a}function ee(){for(var s=f(),a=0;a<this.t;++a)s[a]=this.DM&~this[a];return s.t=this.t,s.s=~this.s,s}function k(s){var a=f();return s<0?this.rShiftTo(-s,a):this.lShiftTo(s,a),a}function _t(s){var a=f();return s<0?this.lShiftTo(-s,a):this.rShiftTo(s,a),a}function Ot(s){if(s==0)return-1;var a=0;return(s&65535)==0&&(s>>=16,a+=16),(s&255)==0&&(s>>=8,a+=8),(s&15)==0&&(s>>=4,a+=4),(s&3)==0&&(s>>=2,a+=2),(s&1)==0&&++a,a}function Yt(){for(var s=0;s<this.t;++s)if(this[s]!=0)return s*this.DB+Ot(this[s]);return this.s<0?this.t*this.DB:-1}function $t(s){for(var a=0;s!=0;)s&=s-1,++a;return a}function Qt(){for(var s=0,a=this.s&this.DM,c=0;c<this.t;++c)s+=$t(this[c]^a);return s}function X(s){var a=Math.floor(s/this.DB);return a>=this.t?this.s!=0:(this[a]&1<<s%this.DB)!=0}function H(s,a){var c=h.ONE.shiftLeft(s);return this.bitwiseTo(c,a,c),c}function vt(s){return this.changeBit(s,xt)}function dt(s){return this.changeBit(s,ft)}function lt(s){return this.changeBit(s,kt)}function Wt(s,a){for(var c=0,d=0,m=Math.min(s.t,this.t);c<m;)d+=this[c]+s[c],a[c++]=d&this.DM,d>>=this.DB;if(s.t<this.t){for(d+=s.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<s.t;)d+=s[c],a[c++]=d&this.DM,d>>=this.DB;d+=s.s}a.s=d<0?-1:0,d>0?a[c++]=d:d<-1&&(a[c++]=this.DV+d),a.t=c,a.clamp()}function te(s){var a=f();return this.addTo(s,a),a}function Me(s){var a=f();return this.subTo(s,a),a}function De(s){var a=f();return this.multiplyTo(s,a),a}function Ve(){var s=f();return this.squareTo(s),s}function Ge(s){var a=f();return this.divRemTo(s,a,null),a}function Qe(s){var a=f();return this.divRemTo(s,null,a),a}function is(s){var a=f(),c=f();return this.divRemTo(s,a,c),new Array(a,c)}function Rn(s){this[this.t]=this.am(0,s-1,this,0,0,this.t),++this.t,this.clamp()}function Oi(s,a){if(s!=0){for(;this.t<=a;)this[this.t++]=0;for(this[a]+=s;this[a]>=this.DV;)this[a]-=this.DV,++a>=this.t&&(this[this.t++]=0),++this[a]}}function rn(){}function En(s){return s}function ss(s,a,c){s.multiplyTo(a,c)}function ho(s,a){s.squareTo(a)}rn.prototype.convert=En,rn.prototype.revert=En,rn.prototype.mulTo=ss,rn.prototype.sqrTo=ho;function uo(s){return this.exp(s,new rn)}function Fi(s,a,c){var d=Math.min(this.t+s.t,a);for(c.s=0,c.t=d;d>0;)c[--d]=0;var m;for(m=c.t-this.t;d<m;++d)c[d+this.t]=this.am(0,s[d],c,d,0,this.t);for(m=Math.min(s.t,a);d<m;++d)this.am(0,s[d],c,d,0,a-d);c.clamp()}function Ll(s,a,c){--a;var d=c.t=this.t+s.t-a;for(c.s=0;--d>=0;)c[d]=0;for(d=Math.max(a-this.t,0);d<s.t;++d)c[this.t+d-a]=this.am(a-d,s[d],c,0,0,this.t+d-a);c.clamp(),c.drShiftTo(1,c)}function ti(s){this.r2=f(),this.q3=f(),h.ONE.dlShiftTo(2*s.t,this.r2),this.mu=this.r2.divide(s),this.m=s}function fo(s){if(s.s<0||s.t>2*this.m.t)return s.mod(this.m);if(s.compareTo(this.m)<0)return s;var a=f();return s.copyTo(a),this.reduce(a),a}function Dl(s){return s}function Nl(s){for(s.drShiftTo(this.m.t-1,this.r2),s.t>this.m.t+1&&(s.t=this.m.t+1,s.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);s.compareTo(this.r2)<0;)s.dAddOffset(1,this.m.t+1);for(s.subTo(this.r2,s);s.compareTo(this.m)>=0;)s.subTo(this.m,s)}function Ol(s,a){s.squareTo(a),this.reduce(a)}function po(s,a,c){s.multiplyTo(a,c),this.reduce(c)}ti.prototype.convert=fo,ti.prototype.revert=Dl,ti.prototype.reduce=Nl,ti.prototype.mulTo=po,ti.prototype.sqrTo=Ol;function L(s,a){var c=s.bitLength(),d,m=A(1),b;if(c<=0)return m;c<18?d=1:c<48?d=3:c<144?d=4:c<768?d=5:d=6,c<8?b=new Z(a):a.isEven()?b=new ti(a):b=new Pt(a);var C=new Array,G=3,B=d-1,ht=(1<<d)-1;if(C[1]=b.convert(this),d>1){var Nt=f();for(b.sqrTo(C[1],Nt);G<=ht;)C[G]=f(),b.mulTo(Nt,C[G-2],C[G]),G+=2}var wt=s.t-1,Dt,re=!0,pe=f(),ae;for(c=U(s[wt])-1;wt>=0;){for(c>=B?Dt=s[wt]>>c-B&ht:(Dt=(s[wt]&(1<<c+1)-1)<<B-c,wt>0&&(Dt|=s[wt-1]>>this.DB+c-B)),G=d;(Dt&1)==0;)Dt>>=1,--G;if((c-=G)<0&&(c+=this.DB,--wt),re)C[Dt].copyTo(m),re=!1;else{for(;G>1;)b.sqrTo(m,pe),b.sqrTo(pe,m),G-=2;G>0?b.sqrTo(m,pe):(ae=m,m=pe,pe=ae),b.mulTo(pe,C[Dt],m)}for(;wt>=0&&(s[wt]&1<<c)==0;)b.sqrTo(m,pe),ae=m,m=pe,pe=ae,--c<0&&(c=this.DB-1,--wt)}return b.revert(m)}function $(s){var a=this.s<0?this.negate():this.clone(),c=s.s<0?s.negate():s.clone();if(a.compareTo(c)<0){var d=a;a=c,c=d}var m=a.getLowestSetBit(),b=c.getLowestSetBit();if(b<0)return a;for(m<b&&(b=m),b>0&&(a.rShiftTo(b,a),c.rShiftTo(b,c));a.signum()>0;)(m=a.getLowestSetBit())>0&&a.rShiftTo(m,a),(m=c.getLowestSetBit())>0&&c.rShiftTo(m,c),a.compareTo(c)>=0?(a.subTo(c,a),a.rShiftTo(1,a)):(c.subTo(a,c),c.rShiftTo(1,c));return b>0&&c.lShiftTo(b,c),c}function mt(s){if(s<=0)return 0;var a=this.DV%s,c=this.s<0?s-1:0;if(this.t>0)if(a==0)c=this[0]%s;else for(var d=this.t-1;d>=0;--d)c=(a*c+this[d])%s;return c}function at(s){var a=s.isEven();if(this.isEven()&&a||s.signum()==0)return h.ZERO;for(var c=s.clone(),d=this.clone(),m=A(1),b=A(0),C=A(0),G=A(1);c.signum()!=0;){for(;c.isEven();)c.rShiftTo(1,c),a?((!m.isEven()||!b.isEven())&&(m.addTo(this,m),b.subTo(s,b)),m.rShiftTo(1,m)):b.isEven()||b.subTo(s,b),b.rShiftTo(1,b);for(;d.isEven();)d.rShiftTo(1,d),a?((!C.isEven()||!G.isEven())&&(C.addTo(this,C),G.subTo(s,G)),C.rShiftTo(1,C)):G.isEven()||G.subTo(s,G),G.rShiftTo(1,G);c.compareTo(d)>=0?(c.subTo(d,c),a&&m.subTo(C,m),b.subTo(G,b)):(d.subTo(c,d),a&&C.subTo(m,C),G.subTo(b,G))}if(d.compareTo(h.ONE)!=0)return h.ZERO;if(G.compareTo(s)>=0)return G.subtract(s);if(G.signum()<0)G.addTo(s,G);else return G;return G.signum()<0?G.add(s):G}var rt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],Kt=(1<<26)/rt[rt.length-1];function oe(s){var a,c=this.abs();if(c.t==1&&c[0]<=rt[rt.length-1]){for(a=0;a<rt.length;++a)if(c[0]==rt[a])return!0;return!1}if(c.isEven())return!1;for(a=1;a<rt.length;){for(var d=rt[a],m=a+1;m<rt.length&&d<Kt;)d*=rt[m++];for(d=c.modInt(d);a<m;)if(d%rt[a++]==0)return!1}return c.millerRabin(s)}function jt(s){var a=this.subtract(h.ONE),c=a.getLowestSetBit();if(c<=0)return!1;var d=a.shiftRight(c);s=s+1>>1,s>rt.length&&(s=rt.length);for(var m=f(),b=0;b<s;++b){m.fromInt(rt[Math.floor(Math.random()*rt.length)]);var C=m.modPow(d,this);if(C.compareTo(h.ONE)!=0&&C.compareTo(a)!=0){for(var G=1;G++<c&&C.compareTo(a)!=0;)if(C=C.modPowInt(2,this),C.compareTo(h.ONE)==0)return!1;if(C.compareTo(a)!=0)return!1}}return!0}h.prototype.chunkSize=O,h.prototype.toRadix=V,h.prototype.fromRadix=j,h.prototype.fromNumber=Q,h.prototype.bitwiseTo=T,h.prototype.changeBit=H,h.prototype.addTo=Wt,h.prototype.dMultiply=Rn,h.prototype.dAddOffset=Oi,h.prototype.multiplyLowerTo=Fi,h.prototype.multiplyUpperTo=Ll,h.prototype.modInt=mt,h.prototype.millerRabin=jt,h.prototype.clone=qt,h.prototype.intValue=he,h.prototype.byteValue=ue,h.prototype.shortValue=_e,h.prototype.signum=Tt,h.prototype.toByteArray=Ut,h.prototype.equals=St,h.prototype.min=Bt,h.prototype.max=E,h.prototype.and=bt,h.prototype.or=Ht,h.prototype.xor=gt,h.prototype.andNot=Gt,h.prototype.not=ee,h.prototype.shiftLeft=k,h.prototype.shiftRight=_t,h.prototype.getLowestSetBit=Yt,h.prototype.bitCount=Qt,h.prototype.testBit=X,h.prototype.setBit=vt,h.prototype.clearBit=dt,h.prototype.flipBit=lt,h.prototype.add=te,h.prototype.subtract=Me,h.prototype.multiply=De,h.prototype.divide=Ge,h.prototype.remainder=Qe,h.prototype.divideAndRemainder=is,h.prototype.modPow=L,h.prototype.modInverse=at,h.prototype.pow=uo,h.prototype.gcd=$,h.prototype.isProbablePrime=oe,h.prototype.square=Ve;var Lt=h;Lt.prototype.IsNegative=function(){return this.compareTo(Lt.ZERO)==-1},Lt.op_Equality=function(s,a){return s.compareTo(a)==0},Lt.op_Inequality=function(s,a){return s.compareTo(a)!=0},Lt.op_GreaterThan=function(s,a){return s.compareTo(a)>0},Lt.op_LessThan=function(s,a){return s.compareTo(a)<0},Lt.op_Addition=function(s,a){return new Lt(s,void 0,void 0).add(new Lt(a,void 0,void 0))},Lt.op_Subtraction=function(s,a){return new Lt(s,void 0,void 0).subtract(new Lt(a,void 0,void 0))},Lt.Int128Mul=function(s,a){return new Lt(s,void 0,void 0).multiply(new Lt(a,void 0,void 0))},Lt.op_Division=function(s,a){return s.divide(a)},Lt.prototype.ToDouble=function(){return parseFloat(this.toString())};var ce=function(s,a){var c;if(typeof Object.getOwnPropertyNames>"u"){for(c in a.prototype)(typeof s.prototype[c]>"u"||s.prototype[c]===Object.prototype[c])&&(s.prototype[c]=a.prototype[c]);for(c in a)typeof s[c]>"u"&&(s[c]=a[c]);s.$baseCtor=a}else{for(var d=Object.getOwnPropertyNames(a.prototype),m=0;m<d.length;m++)typeof Object.getOwnPropertyDescriptor(s.prototype,d[m])>"u"&&Object.defineProperty(s.prototype,d[m],Object.getOwnPropertyDescriptor(a.prototype,d[m]));for(c in a)typeof s[c]>"u"&&(s[c]=a[c]);s.$baseCtor=a}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var s=arguments;this.X=0,this.Y=0,s.length===1?(this.X=s[0].X,this.Y=s[0].Y):s.length===2&&(this.X=s[0],this.Y=s[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(s){this.X=s.X,this.Y=s.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(s,a){this.X=s,this.Y=a},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var s=!0,a=this.m_Parent;a!==null;)s=!s,a=a.m_Parent;return s},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(s){var a=this.m_Childs.length;this.m_Childs.push(s),s.m_Parent=this,s.m_Index=a},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var s=0,a=this.m_AllPolys.length;s<a;s++)this.m_AllPolys[s]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var s=this.m_AllPolys.length;return s>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&s--,s},ce(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(s){return Math.abs(s)},n.Math_Max_Int32_Int32=function(s,a){return Math.max(s,a)},r.msie||r.opera||r.safari?n.Cast_Int32=function(s){return s|0}:n.Cast_Int32=function(s){return~~s},typeof Number.toInteger>"u"&&(Number.toInteger=null),r.chrome?n.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):~~s}:r.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(s){return Number.toInteger(s)}:r.msie7||r.msie8?n.Cast_Int64=function(s){return parseInt(s,10)}:r.msie?n.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):s|0}:n.Cast_Int64=function(s){return s<0?Math.ceil(s):Math.floor(s)},n.Clear=function(s){s.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var s=arguments,a=s.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,a===3)this.X=s[0],this.Y=s[1],this.Z=s[2];else if(a===2)this.X=s[0],this.Y=s[1],this.Z=0;else if(a===1)if(s[0]instanceof n.DoublePoint){var c=s[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y),this.Z=0}else{var d=s[0];typeof d.Z>"u"&&(d.Z=0),this.X=d.X,this.Y=d.Y,this.Z=d.Z}else this.X=0,this.Y=0,this.Z=0;else if(a===2)this.X=s[0],this.Y=s[1];else if(a===1)if(s[0]instanceof n.DoublePoint){var c=s[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y)}else{var d=s[0];this.X=d.X,this.Y=d.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(s,a){return s.X===a.X&&s.Y===a.Y},n.IntPoint.op_Inequality=function(s,a){return s.X!==a.X||s.Y!==a.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(s){this.X=s.X,this.Y=s.Y,n.use_xyz&&(typeof s.Z>"u"?this.Z=0:this.Z=s.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(s){this.X=n.Clipper.Round(s.X),this.Y=n.Clipper.Round(s.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(s,a,c){this.X=s,this.Y=a,n.use_xyz&&(typeof c>"u"?this.Z=0:this.Z=c)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var s=arguments,a=s.length;if(a===4)this.left=s[0],this.top=s[1],this.right=s[2],this.bottom=s[3];else if(a===1){var c=s[0];this.left=c.left,this.top=c.top,this.right=c.right,this.bottom=c.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(s){this.left=s.left,this.top=s.top,this.right=s.right,this.bottom=s.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(s,a,c,d){this.left=s,this.top=a,this.right=c,this.bottom=d},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(s,a){var c=a.Pt.Y-s.Pt.Y;return c>0?1:c<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(s){return s>-n.ClipperBase.tolerance&&s<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(s){return s.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(s,a){var c=a;do{if(n.IntPoint.op_Equality(c.Pt,s))return!0;c=c.Next}while(c!==a);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(s,a,c,d){return d?s.X===a.X&&s.Y===a.Y||s.X===c.X&&s.Y===c.Y||s.X>a.X==s.X<c.X&&s.Y>a.Y==s.Y<c.Y&&Lt.op_Equality(Lt.Int128Mul(s.X-a.X,c.Y-a.Y),Lt.Int128Mul(c.X-a.X,s.Y-a.Y)):s.X===a.X&&s.Y===a.Y||s.X===c.X&&s.Y===c.Y||s.X>a.X==s.X<c.X&&s.Y>a.Y==s.Y<c.Y&&(s.X-a.X)*(c.Y-a.Y)===(c.X-a.X)*(s.Y-a.Y)},n.ClipperBase.prototype.PointOnPolygon=function(s,a,c){for(var d=a;;){if(this.PointOnLineSegment(s,d.Pt,d.Next.Pt,c))return!0;if(d=d.Next,d===a)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var s=arguments,a=s.length,c,d,m,b,C,G,B;return a===3?(c=s[0],d=s[1],B=s[2],B?Lt.op_Equality(Lt.Int128Mul(c.Delta.Y,d.Delta.X),Lt.Int128Mul(c.Delta.X,d.Delta.Y)):n.Cast_Int64(c.Delta.Y*d.Delta.X)===n.Cast_Int64(c.Delta.X*d.Delta.Y)):a===4?(m=s[0],b=s[1],C=s[2],B=s[3],B?Lt.op_Equality(Lt.Int128Mul(m.Y-b.Y,b.X-C.X),Lt.Int128Mul(m.X-b.X,b.Y-C.Y)):n.Cast_Int64((m.Y-b.Y)*(b.X-C.X))-n.Cast_Int64((m.X-b.X)*(b.Y-C.Y))===0):(m=s[0],b=s[1],C=s[2],G=s[3],B=s[4],B?Lt.op_Equality(Lt.Int128Mul(m.Y-b.Y,C.X-G.X),Lt.Int128Mul(m.X-b.X,C.Y-G.Y)):n.Cast_Int64((m.Y-b.Y)*(C.X-G.X))-n.Cast_Int64((m.X-b.X)*(C.Y-G.Y))===0)},n.ClipperBase.SlopesEqual3=function(s,a,c){return c?Lt.op_Equality(Lt.Int128Mul(s.Delta.Y,a.Delta.X),Lt.Int128Mul(s.Delta.X,a.Delta.Y)):n.Cast_Int64(s.Delta.Y*a.Delta.X)===n.Cast_Int64(s.Delta.X*a.Delta.Y)},n.ClipperBase.SlopesEqual4=function(s,a,c,d){return d?Lt.op_Equality(Lt.Int128Mul(s.Y-a.Y,a.X-c.X),Lt.Int128Mul(s.X-a.X,a.Y-c.Y)):n.Cast_Int64((s.Y-a.Y)*(a.X-c.X))-n.Cast_Int64((s.X-a.X)*(a.Y-c.Y))===0},n.ClipperBase.SlopesEqual5=function(s,a,c,d,m){return m?Lt.op_Equality(Lt.Int128Mul(s.Y-a.Y,c.X-d.X),Lt.Int128Mul(s.X-a.X,c.Y-d.Y)):n.Cast_Int64((s.Y-a.Y)*(c.X-d.X))-n.Cast_Int64((s.X-a.X)*(c.Y-d.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var s=0,a=this.m_edges.length;s<a;++s){for(var c=0,d=this.m_edges[s].length;c<d;++c)this.m_edges[s][c]=null;n.Clear(this.m_edges[s])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var s=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=s}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(s,a){a.Value?(s.X>n.ClipperBase.hiRange||s.Y>n.ClipperBase.hiRange||-s.X>n.ClipperBase.hiRange||-s.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(s.X>n.ClipperBase.loRange||s.Y>n.ClipperBase.loRange||-s.X>n.ClipperBase.loRange||-s.Y>n.ClipperBase.loRange)&&(a.Value=!0,this.RangeTest(s,a))},n.ClipperBase.prototype.InitEdge=function(s,a,c,d){s.Next=a,s.Prev=c,s.Curr.X=d.X,s.Curr.Y=d.Y,n.use_xyz&&(s.Curr.Z=d.Z),s.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(s,a){s.Curr.Y>=s.Next.Curr.Y?(s.Bot.X=s.Curr.X,s.Bot.Y=s.Curr.Y,n.use_xyz&&(s.Bot.Z=s.Curr.Z),s.Top.X=s.Next.Curr.X,s.Top.Y=s.Next.Curr.Y,n.use_xyz&&(s.Top.Z=s.Next.Curr.Z)):(s.Top.X=s.Curr.X,s.Top.Y=s.Curr.Y,n.use_xyz&&(s.Top.Z=s.Curr.Z),s.Bot.X=s.Next.Curr.X,s.Bot.Y=s.Next.Curr.Y,n.use_xyz&&(s.Bot.Z=s.Next.Curr.Z)),this.SetDx(s),s.PolyTyp=a},n.ClipperBase.prototype.FindNextLocMin=function(s){for(var a;;){for(;n.IntPoint.op_Inequality(s.Bot,s.Prev.Bot)||n.IntPoint.op_Equality(s.Curr,s.Top);)s=s.Next;if(s.Dx!==n.ClipperBase.horizontal&&s.Prev.Dx!==n.ClipperBase.horizontal)break;for(;s.Prev.Dx===n.ClipperBase.horizontal;)s=s.Prev;for(a=s;s.Dx===n.ClipperBase.horizontal;)s=s.Next;if(s.Top.Y!==s.Prev.Bot.Y){a.Prev.Bot.X<s.Bot.X&&(s=a);break}}return s},n.ClipperBase.prototype.ProcessBound=function(s,a){var c,d=s,m;if(d.OutIdx===n.ClipperBase.Skip){if(s=d,a){for(;s.Top.Y===s.Next.Bot.Y;)s=s.Next;for(;s!==d&&s.Dx===n.ClipperBase.horizontal;)s=s.Prev}else{for(;s.Top.Y===s.Prev.Bot.Y;)s=s.Prev;for(;s!==d&&s.Dx===n.ClipperBase.horizontal;)s=s.Next}if(s===d)a?d=s.Next:d=s.Prev;else{a?s=d.Next:s=d.Prev;var b=new n.LocalMinima;b.Next=null,b.Y=s.Bot.Y,b.LeftBound=null,b.RightBound=s,s.WindDelta=0,d=this.ProcessBound(s,a),this.InsertLocalMinima(b)}return d}if(s.Dx===n.ClipperBase.horizontal&&(a?c=s.Prev:c=s.Next,c.Dx===n.ClipperBase.horizontal?c.Bot.X!==s.Bot.X&&c.Top.X!==s.Bot.X&&this.ReverseHorizontal(s):c.Bot.X!==s.Bot.X&&this.ReverseHorizontal(s)),c=s,a){for(;d.Top.Y===d.Next.Bot.Y&&d.Next.OutIdx!==n.ClipperBase.Skip;)d=d.Next;if(d.Dx===n.ClipperBase.horizontal&&d.Next.OutIdx!==n.ClipperBase.Skip){for(m=d;m.Prev.Dx===n.ClipperBase.horizontal;)m=m.Prev;m.Prev.Top.X>d.Next.Top.X&&(d=m.Prev)}for(;s!==d;)s.NextInLML=s.Next,s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),s=s.Next;s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),d=d.Next}else{for(;d.Top.Y===d.Prev.Bot.Y&&d.Prev.OutIdx!==n.ClipperBase.Skip;)d=d.Prev;if(d.Dx===n.ClipperBase.horizontal&&d.Prev.OutIdx!==n.ClipperBase.Skip){for(m=d;m.Next.Dx===n.ClipperBase.horizontal;)m=m.Next;(m.Next.Top.X===d.Prev.Top.X||m.Next.Top.X>d.Prev.Top.X)&&(d=m.Next)}for(;s!==d;)s.NextInLML=s.Prev,s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),s=s.Prev;s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),d=d.Prev}return d},n.ClipperBase.prototype.AddPath=function(s,a,c){n.use_lines?!c&&a===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):c||n.Error("AddPath: Open paths have been disabled.");var d=s.length-1;if(c)for(;d>0&&n.IntPoint.op_Equality(s[d],s[0]);)--d;for(;d>0&&n.IntPoint.op_Equality(s[d],s[d-1]);)--d;if(c&&d<2||!c&&d<1)return!1;for(var m=new Array,b=0;b<=d;b++)m.push(new n.TEdge);var C=!0;m[1].Curr.X=s[1].X,m[1].Curr.Y=s[1].Y,n.use_xyz&&(m[1].Curr.Z=s[1].Z);var G={Value:this.m_UseFullRange};this.RangeTest(s[0],G),this.m_UseFullRange=G.Value,G.Value=this.m_UseFullRange,this.RangeTest(s[d],G),this.m_UseFullRange=G.Value,this.InitEdge(m[0],m[1],m[d],s[0]),this.InitEdge(m[d],m[0],m[d-1],s[d]);for(var b=d-1;b>=1;--b)G.Value=this.m_UseFullRange,this.RangeTest(s[b],G),this.m_UseFullRange=G.Value,this.InitEdge(m[b],m[b+1],m[b-1],s[b]);for(var B=m[0],ht=B,Nt=B;;){if(ht.Curr===ht.Next.Curr&&(c||ht.Next!==B)){if(ht===ht.Next)break;ht===B&&(B=ht.Next),ht=this.RemoveEdge(ht),Nt=ht;continue}if(ht.Prev===ht.Next)break;if(c&&n.ClipperBase.SlopesEqual4(ht.Prev.Curr,ht.Curr,ht.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(ht.Prev.Curr,ht.Curr,ht.Next.Curr))){ht===B&&(B=ht.Next),ht=this.RemoveEdge(ht),ht=ht.Prev,Nt=ht;continue}if(ht=ht.Next,ht===Nt||!c&&ht.Next===B)break}if(!c&&ht===ht.Next||c&&ht.Prev===ht.Next)return!1;c||(this.m_HasOpenPaths=!0,B.Prev.OutIdx=n.ClipperBase.Skip),ht=B;do this.InitEdge2(ht,a),ht=ht.Next,C&&ht.Curr.Y!==B.Curr.Y&&(C=!1);while(ht!==B);if(C){if(c)return!1;ht.Prev.OutIdx=n.ClipperBase.Skip;var wt=new n.LocalMinima;for(wt.Next=null,wt.Y=ht.Bot.Y,wt.LeftBound=null,wt.RightBound=ht,wt.RightBound.Side=n.EdgeSide.esRight,wt.RightBound.WindDelta=0;ht.Bot.X!==ht.Prev.Top.X&&this.ReverseHorizontal(ht),ht.Next.OutIdx!==n.ClipperBase.Skip;)ht.NextInLML=ht.Next,ht=ht.Next;return this.InsertLocalMinima(wt),this.m_edges.push(m),!0}this.m_edges.push(m);var Dt,re=null;for(n.IntPoint.op_Equality(ht.Prev.Bot,ht.Prev.Top)&&(ht=ht.Next);ht=this.FindNextLocMin(ht),ht!==re;){re===null&&(re=ht);var wt=new n.LocalMinima;wt.Next=null,wt.Y=ht.Bot.Y,ht.Dx<ht.Prev.Dx?(wt.LeftBound=ht.Prev,wt.RightBound=ht,Dt=!1):(wt.LeftBound=ht,wt.RightBound=ht.Prev,Dt=!0),wt.LeftBound.Side=n.EdgeSide.esLeft,wt.RightBound.Side=n.EdgeSide.esRight,c?wt.LeftBound.Next===wt.RightBound?wt.LeftBound.WindDelta=-1:wt.LeftBound.WindDelta=1:wt.LeftBound.WindDelta=0,wt.RightBound.WindDelta=-wt.LeftBound.WindDelta,ht=this.ProcessBound(wt.LeftBound,Dt),ht.OutIdx===n.ClipperBase.Skip&&(ht=this.ProcessBound(ht,Dt));var pe=this.ProcessBound(wt.RightBound,!Dt);pe.OutIdx===n.ClipperBase.Skip&&(pe=this.ProcessBound(pe,!Dt)),wt.LeftBound.OutIdx===n.ClipperBase.Skip?wt.LeftBound=null:wt.RightBound.OutIdx===n.ClipperBase.Skip&&(wt.RightBound=null),this.InsertLocalMinima(wt),Dt||(ht=pe)}return!0},n.ClipperBase.prototype.AddPaths=function(s,a,c){for(var d=!1,m=0,b=s.length;m<b;++m)this.AddPath(s[m],a,c)&&(d=!0);return d},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(s,a,c){return n.IntPoint.op_Equality(s,c)||n.IntPoint.op_Equality(s,a)||n.IntPoint.op_Equality(c,a)?!1:s.X!==c.X?a.X>s.X==a.X<c.X:a.Y>s.Y==a.Y<c.Y},n.ClipperBase.prototype.RemoveEdge=function(s){s.Prev.Next=s.Next,s.Next.Prev=s.Prev;var a=s.Next;return s.Prev=null,a},n.ClipperBase.prototype.SetDx=function(s){s.Delta.X=s.Top.X-s.Bot.X,s.Delta.Y=s.Top.Y-s.Bot.Y,s.Delta.Y===0?s.Dx=n.ClipperBase.horizontal:s.Dx=s.Delta.X/s.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(s){if(this.m_MinimaList===null)this.m_MinimaList=s;else if(s.Y>=this.m_MinimaList.Y)s.Next=this.m_MinimaList,this.m_MinimaList=s;else{for(var a=this.m_MinimaList;a.Next!==null&&s.Y<a.Next.Y;)a=a.Next;s.Next=a.Next,a.Next=s}},n.ClipperBase.prototype.PopLocalMinima=function(s,a){return a.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===s?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(s){var a=s.Top.X;s.Top.X=s.Bot.X,s.Bot.X=a,n.use_xyz&&(a=s.Top.Z,s.Top.Z=s.Bot.Z,s.Bot.Z=a)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var s=this.m_MinimaList;s!==null;){this.InsertScanbeam(s.Y);var a=s.LeftBound;a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),a=s.RightBound,a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),s=s.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(s){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=s;else if(s>this.m_Scanbeam.Y){var a=new n.Scanbeam;a.Y=s,a.Next=this.m_Scanbeam,this.m_Scanbeam=a}else{for(var c=this.m_Scanbeam;c.Next!==null&&s<=c.Next.Y;)c=c.Next;if(s===c.Y)return;var d=new n.Scanbeam;d.Y=s,d.Next=c.Next,c.Next=d}},n.ClipperBase.prototype.PopScanbeam=function(s){return this.m_Scanbeam===null?(s.v=0,!1):(s.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var s=new n.OutRec;return s.Idx=n.ClipperBase.Unassigned,s.IsHole=!1,s.IsOpen=!1,s.FirstLeft=null,s.Pts=null,s.BottomPt=null,s.PolyNode=null,this.m_PolyOuts.push(s),s.Idx=this.m_PolyOuts.length-1,s},n.ClipperBase.prototype.DisposeOutRec=function(s){var a=this.m_PolyOuts[s];a.Pts=null,a=null,this.m_PolyOuts[s]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(s){s.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var a=s.PrevInAEL,c=s.NextInAEL;return s.NextInLML.OutIdx=s.OutIdx,a!==null?a.NextInAEL=s.NextInLML:this.m_ActiveEdges=s.NextInLML,c!==null&&(c.PrevInAEL=s.NextInLML),s.NextInLML.Side=s.Side,s.NextInLML.WindDelta=s.WindDelta,s.NextInLML.WindCnt=s.WindCnt,s.NextInLML.WindCnt2=s.WindCnt2,s=s.NextInLML,s.Curr.X=s.Bot.X,s.Curr.Y=s.Bot.Y,s.PrevInAEL=a,s.NextInAEL=c,n.ClipperBase.IsHorizontal(s)||this.InsertScanbeam(s.Top.Y),s},n.ClipperBase.prototype.SwapPositionsInAEL=function(s,a){if(!(s.NextInAEL===s.PrevInAEL||a.NextInAEL===a.PrevInAEL)){if(s.NextInAEL===a){var c=a.NextInAEL;c!==null&&(c.PrevInAEL=s);var d=s.PrevInAEL;d!==null&&(d.NextInAEL=a),a.PrevInAEL=d,a.NextInAEL=s,s.PrevInAEL=a,s.NextInAEL=c}else if(a.NextInAEL===s){var m=s.NextInAEL;m!==null&&(m.PrevInAEL=a);var b=a.PrevInAEL;b!==null&&(b.NextInAEL=s),s.PrevInAEL=b,s.NextInAEL=a,a.PrevInAEL=s,a.NextInAEL=m}else{var C=s.NextInAEL,G=s.PrevInAEL;s.NextInAEL=a.NextInAEL,s.NextInAEL!==null&&(s.NextInAEL.PrevInAEL=s),s.PrevInAEL=a.PrevInAEL,s.PrevInAEL!==null&&(s.PrevInAEL.NextInAEL=s),a.NextInAEL=C,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=a),a.PrevInAEL=G,a.PrevInAEL!==null&&(a.PrevInAEL.NextInAEL=a)}s.PrevInAEL===null?this.m_ActiveEdges=s:a.PrevInAEL===null&&(this.m_ActiveEdges=a)}},n.ClipperBase.prototype.DeleteFromAEL=function(s){var a=s.PrevInAEL,c=s.NextInAEL;a===null&&c===null&&s!==this.m_ActiveEdges||(a!==null?a.NextInAEL=c:this.m_ActiveEdges=c,c!==null&&(c.PrevInAEL=a),s.NextInAEL=null,s.PrevInAEL=null)},n.Clipper=function(s){typeof s>"u"&&(s=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&s)!==0,this.StrictlySimple=(2&s)!==0,this.PreserveCollinear=(4&s)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(s){var a=new n.Maxima;if(a.X=s,this.m_Maxima===null)this.m_Maxima=a,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(s<this.m_Maxima.X)a.Next=this.m_Maxima,a.Prev=null,this.m_Maxima=a;else{for(var c=this.m_Maxima;c.Next!==null&&s>=c.Next.X;)c=c.Next;if(s===c.X)return;a.Next=c.Next,a.Prev=c,c.Next!==null&&(c.Next.Prev=a),c.Next=a}},n.Clipper.prototype.Execute=function(){var s=arguments,a=s.length,c=s[1]instanceof n.PolyTree;if(a===4&&!c){var d=s[0],m=s[1],b=s[2],C=s[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(m),this.m_SubjFillType=b,this.m_ClipFillType=C,this.m_ClipType=d,this.m_UsingPolyTree=!1;try{var G=this.ExecuteInternal();G&&this.BuildResult(m)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return G}else if(a===4&&c){var d=s[0],B=s[1],b=s[2],C=s[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=b,this.m_ClipFillType=C,this.m_ClipType=d,this.m_UsingPolyTree=!0;try{var G=this.ExecuteInternal();G&&this.BuildResult2(B)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return G}else if(a===2&&!c){var d=s[0],m=s[1];return this.Execute(d,m,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(a===2&&c){var d=s[0],B=s[1];return this.Execute(d,B,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(s){if(!(s.FirstLeft===null||s.IsHole!==s.FirstLeft.IsHole&&s.FirstLeft.Pts!==null)){for(var a=s.FirstLeft;a!==null&&(a.IsHole===s.IsHole||a.Pts===null);)a=a.FirstLeft;s.FirstLeft=a}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var s={},a={};if(!this.PopScanbeam(s))return!1;for(this.InsertLocalMinimaIntoAEL(s.v);this.PopScanbeam(a)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(a.v))return!1;this.ProcessEdgesAtTopOfScanbeam(a.v),s.v=a.v,this.InsertLocalMinimaIntoAEL(s.v)}var c,d,m;for(d=0,m=this.m_PolyOuts.length;d<m;d++)c=this.m_PolyOuts[d],!(c.Pts===null||c.IsOpen)&&(c.IsHole^this.ReverseSolution)==this.Area$1(c)>0&&this.ReversePolyPtLinks(c.Pts);for(this.JoinCommonEdges(),d=0,m=this.m_PolyOuts.length;d<m;d++)c=this.m_PolyOuts[d],c.Pts!==null&&(c.IsOpen?this.FixupOutPolyline(c):this.FixupOutPolygon(c));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var s=0,a=this.m_PolyOuts.length;s<a;++s)this.DisposeOutRec(s);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(s,a,c){var d=new n.Join;d.OutPt1=s,d.OutPt2=a,d.OffPt.X=c.X,d.OffPt.Y=c.Y,n.use_xyz&&(d.OffPt.Z=c.Z),this.m_Joins.push(d)},n.Clipper.prototype.AddGhostJoin=function(s,a){var c=new n.Join;c.OutPt1=s,c.OffPt.X=a.X,c.OffPt.Y=a.Y,n.use_xyz&&(c.OffPt.Z=a.Z),this.m_GhostJoins.push(c)},n.Clipper.prototype.SetZ=function(s,a,c){if(this.ZFillFunction!==null){if(s.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(s,a.Bot)?s.Z=a.Bot.Z:n.IntPoint.op_Equality(s,a.Top)?s.Z=a.Top.Z:n.IntPoint.op_Equality(s,c.Bot)?s.Z=c.Bot.Z:n.IntPoint.op_Equality(s,c.Top)?s.Z=c.Top.Z:this.ZFillFunction(a.Bot,a.Top,c.Bot,c.Top,s)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(s){for(var a={},c,d;this.PopLocalMinima(s,a);){c=a.v.LeftBound,d=a.v.RightBound;var m=null;if(c===null?(this.InsertEdgeIntoAEL(d,null),this.SetWindingCount(d),this.IsContributing(d)&&(m=this.AddOutPt(d,d.Bot))):d===null?(this.InsertEdgeIntoAEL(c,null),this.SetWindingCount(c),this.IsContributing(c)&&(m=this.AddOutPt(c,c.Bot)),this.InsertScanbeam(c.Top.Y)):(this.InsertEdgeIntoAEL(c,null),this.InsertEdgeIntoAEL(d,c),this.SetWindingCount(c),d.WindCnt=c.WindCnt,d.WindCnt2=c.WindCnt2,this.IsContributing(c)&&(m=this.AddLocalMinPoly(c,d,c.Bot)),this.InsertScanbeam(c.Top.Y)),d!==null&&(n.ClipperBase.IsHorizontal(d)?(d.NextInLML!==null&&this.InsertScanbeam(d.NextInLML.Top.Y),this.AddEdgeToSEL(d)):this.InsertScanbeam(d.Top.Y)),!(c===null||d===null)){if(m!==null&&n.ClipperBase.IsHorizontal(d)&&this.m_GhostJoins.length>0&&d.WindDelta!==0)for(var b=0,C=this.m_GhostJoins.length;b<C;b++){var G=this.m_GhostJoins[b];this.HorzSegmentsOverlap(G.OutPt1.Pt.X,G.OffPt.X,d.Bot.X,d.Top.X)&&this.AddJoin(G.OutPt1,m,G.OffPt)}if(c.OutIdx>=0&&c.PrevInAEL!==null&&c.PrevInAEL.Curr.X===c.Bot.X&&c.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(c.PrevInAEL.Curr,c.PrevInAEL.Top,c.Curr,c.Top,this.m_UseFullRange)&&c.WindDelta!==0&&c.PrevInAEL.WindDelta!==0){var B=this.AddOutPt(c.PrevInAEL,c.Bot);this.AddJoin(m,B,c.Top)}if(c.NextInAEL!==d){if(d.OutIdx>=0&&d.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(d.PrevInAEL.Curr,d.PrevInAEL.Top,d.Curr,d.Top,this.m_UseFullRange)&&d.WindDelta!==0&&d.PrevInAEL.WindDelta!==0){var B=this.AddOutPt(d.PrevInAEL,d.Bot);this.AddJoin(m,B,d.Top)}var ht=c.NextInAEL;if(ht!==null)for(;ht!==d;)this.IntersectEdges(d,ht,c.Curr),ht=ht.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(s,a){if(this.m_ActiveEdges===null)s.PrevInAEL=null,s.NextInAEL=null,this.m_ActiveEdges=s;else if(a===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,s))s.PrevInAEL=null,s.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=s,this.m_ActiveEdges=s;else{for(a===null&&(a=this.m_ActiveEdges);a.NextInAEL!==null&&!this.E2InsertsBeforeE1(a.NextInAEL,s);)a=a.NextInAEL;s.NextInAEL=a.NextInAEL,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=s),s.PrevInAEL=a,a.NextInAEL=s}},n.Clipper.prototype.E2InsertsBeforeE1=function(s,a){return a.Curr.X===s.Curr.X?a.Top.Y>s.Top.Y?a.Top.X<n.Clipper.TopX(s,a.Top.Y):s.Top.X>n.Clipper.TopX(a,s.Top.Y):a.Curr.X<s.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(s){return s.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(s){return s.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(s){var a,c;switch(s.PolyTyp===n.PolyType.ptSubject?(a=this.m_SubjFillType,c=this.m_ClipFillType):(a=this.m_ClipFillType,c=this.m_SubjFillType),a){case n.PolyFillType.pftEvenOdd:if(s.WindDelta===0&&s.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(s.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(s.WindCnt!==1)return!1;break;default:if(s.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2!==0;case n.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case n.ClipType.ctUnion:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}case n.ClipType.ctDifference:if(s.PolyTyp===n.PolyType.ptSubject)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2!==0;case n.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case n.ClipType.ctXor:if(s.WindDelta===0)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(s){for(var a=s.PrevInAEL;a!==null&&(a.PolyTyp!==s.PolyTyp||a.WindDelta===0);)a=a.PrevInAEL;if(a===null){var c=s.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;s.WindDelta===0?s.WindCnt=c===n.PolyFillType.pftNegative?-1:1:s.WindCnt=s.WindDelta,s.WindCnt2=0,a=this.m_ActiveEdges}else if(s.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)s.WindCnt=1,s.WindCnt2=a.WindCnt2,a=a.NextInAEL;else if(this.IsEvenOddFillType(s)){if(s.WindDelta===0){for(var d=!0,m=a.PrevInAEL;m!==null;)m.PolyTyp===a.PolyTyp&&m.WindDelta!==0&&(d=!d),m=m.PrevInAEL;s.WindCnt=d?0:1}else s.WindCnt=s.WindDelta;s.WindCnt2=a.WindCnt2,a=a.NextInAEL}else a.WindCnt*a.WindDelta<0?Math.abs(a.WindCnt)>1?a.WindDelta*s.WindDelta<0?s.WindCnt=a.WindCnt:s.WindCnt=a.WindCnt+s.WindDelta:s.WindCnt=s.WindDelta===0?1:s.WindDelta:s.WindDelta===0?s.WindCnt=a.WindCnt<0?a.WindCnt-1:a.WindCnt+1:a.WindDelta*s.WindDelta<0?s.WindCnt=a.WindCnt:s.WindCnt=a.WindCnt+s.WindDelta,s.WindCnt2=a.WindCnt2,a=a.NextInAEL;if(this.IsEvenOddAltFillType(s))for(;a!==s;)a.WindDelta!==0&&(s.WindCnt2=s.WindCnt2===0?1:0),a=a.NextInAEL;else for(;a!==s;)s.WindCnt2+=a.WindDelta,a=a.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(s){this.m_SortedEdges===null?(this.m_SortedEdges=s,s.PrevInSEL=null,s.NextInSEL=null):(s.NextInSEL=this.m_SortedEdges,s.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=s,this.m_SortedEdges=s)},n.Clipper.prototype.PopEdgeFromSEL=function(s){if(s.v=this.m_SortedEdges,s.v===null)return!1;var a=s.v;return this.m_SortedEdges=s.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),a.NextInSEL=null,a.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var s=this.m_ActiveEdges;for(this.m_SortedEdges=s;s!==null;)s.PrevInSEL=s.PrevInAEL,s.NextInSEL=s.NextInAEL,s=s.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(s,a){if(!(s.NextInSEL===null&&s.PrevInSEL===null)&&!(a.NextInSEL===null&&a.PrevInSEL===null)){if(s.NextInSEL===a){var c=a.NextInSEL;c!==null&&(c.PrevInSEL=s);var d=s.PrevInSEL;d!==null&&(d.NextInSEL=a),a.PrevInSEL=d,a.NextInSEL=s,s.PrevInSEL=a,s.NextInSEL=c}else if(a.NextInSEL===s){var c=s.NextInSEL;c!==null&&(c.PrevInSEL=a);var d=a.PrevInSEL;d!==null&&(d.NextInSEL=s),s.PrevInSEL=d,s.NextInSEL=a,a.PrevInSEL=s,a.NextInSEL=c}else{var c=s.NextInSEL,d=s.PrevInSEL;s.NextInSEL=a.NextInSEL,s.NextInSEL!==null&&(s.NextInSEL.PrevInSEL=s),s.PrevInSEL=a.PrevInSEL,s.PrevInSEL!==null&&(s.PrevInSEL.NextInSEL=s),a.NextInSEL=c,a.NextInSEL!==null&&(a.NextInSEL.PrevInSEL=a),a.PrevInSEL=d,a.PrevInSEL!==null&&(a.PrevInSEL.NextInSEL=a)}s.PrevInSEL===null?this.m_SortedEdges=s:a.PrevInSEL===null&&(this.m_SortedEdges=a)}},n.Clipper.prototype.AddLocalMaxPoly=function(s,a,c){this.AddOutPt(s,c),a.WindDelta===0&&this.AddOutPt(a,c),s.OutIdx===a.OutIdx?(s.OutIdx=-1,a.OutIdx=-1):s.OutIdx<a.OutIdx?this.AppendPolygon(s,a):this.AppendPolygon(a,s)},n.Clipper.prototype.AddLocalMinPoly=function(s,a,c){var d,m,b;if(n.ClipperBase.IsHorizontal(a)||s.Dx>a.Dx?(d=this.AddOutPt(s,c),a.OutIdx=s.OutIdx,s.Side=n.EdgeSide.esLeft,a.Side=n.EdgeSide.esRight,m=s,m.PrevInAEL===a?b=a.PrevInAEL:b=m.PrevInAEL):(d=this.AddOutPt(a,c),s.OutIdx=a.OutIdx,s.Side=n.EdgeSide.esRight,a.Side=n.EdgeSide.esLeft,m=a,m.PrevInAEL===s?b=s.PrevInAEL:b=m.PrevInAEL),b!==null&&b.OutIdx>=0&&b.Top.Y<c.Y&&m.Top.Y<c.Y){var C=n.Clipper.TopX(b,c.Y),G=n.Clipper.TopX(m,c.Y);if(C===G&&m.WindDelta!==0&&b.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(C,c.Y),b.Top,new n.IntPoint2(G,c.Y),m.Top,this.m_UseFullRange)){var B=this.AddOutPt(b,c);this.AddJoin(d,B,m.Top)}}return d},n.Clipper.prototype.AddOutPt=function(s,a){if(s.OutIdx<0){var c=this.CreateOutRec();c.IsOpen=s.WindDelta===0;var d=new n.OutPt;return c.Pts=d,d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=d,d.Prev=d,c.IsOpen||this.SetHoleState(s,c),s.OutIdx=c.Idx,d}else{var c=this.m_PolyOuts[s.OutIdx],m=c.Pts,b=s.Side===n.EdgeSide.esLeft;if(b&&n.IntPoint.op_Equality(a,m.Pt))return m;if(!b&&n.IntPoint.op_Equality(a,m.Prev.Pt))return m.Prev;var d=new n.OutPt;return d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=m,d.Prev=m.Prev,d.Prev.Next=d,m.Prev=d,b&&(c.Pts=d),d}},n.Clipper.prototype.GetLastOutPt=function(s){var a=this.m_PolyOuts[s.OutIdx];return s.Side===n.EdgeSide.esLeft?a.Pts:a.Pts.Prev},n.Clipper.prototype.SwapPoints=function(s,a){var c=new n.IntPoint1(s.Value);s.Value.X=a.Value.X,s.Value.Y=a.Value.Y,n.use_xyz&&(s.Value.Z=a.Value.Z),a.Value.X=c.X,a.Value.Y=c.Y,n.use_xyz&&(a.Value.Z=c.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(s,a,c,d){var m;return s>a&&(m=s,s=a,a=m),c>d&&(m=c,c=d,d=m),s<d&&c<a},n.Clipper.prototype.SetHoleState=function(s,a){for(var c=s.PrevInAEL,d=null;c!==null;)c.OutIdx>=0&&c.WindDelta!==0&&(d===null?d=c:d.OutIdx===c.OutIdx&&(d=null)),c=c.PrevInAEL;d===null?(a.FirstLeft=null,a.IsHole=!1):(a.FirstLeft=this.m_PolyOuts[d.OutIdx],a.IsHole=!a.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(s,a){return s.Y===a.Y?n.ClipperBase.horizontal:(a.X-s.X)/(a.Y-s.Y)},n.Clipper.prototype.FirstIsBottomPt=function(s,a){for(var c=s.Prev;n.IntPoint.op_Equality(c.Pt,s.Pt)&&c!==s;)c=c.Prev;var d=Math.abs(this.GetDx(s.Pt,c.Pt));for(c=s.Next;n.IntPoint.op_Equality(c.Pt,s.Pt)&&c!==s;)c=c.Next;var m=Math.abs(this.GetDx(s.Pt,c.Pt));for(c=a.Prev;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Prev;var b=Math.abs(this.GetDx(a.Pt,c.Pt));for(c=a.Next;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Next;var C=Math.abs(this.GetDx(a.Pt,c.Pt));return Math.max(d,m)===Math.max(b,C)&&Math.min(d,m)===Math.min(b,C)?this.Area(s)>0:d>=b&&d>=C||m>=b&&m>=C},n.Clipper.prototype.GetBottomPt=function(s){for(var a=null,c=s.Next;c!==s;)c.Pt.Y>s.Pt.Y?(s=c,a=null):c.Pt.Y===s.Pt.Y&&c.Pt.X<=s.Pt.X&&(c.Pt.X<s.Pt.X?(a=null,s=c):c.Next!==s&&c.Prev!==s&&(a=c)),c=c.Next;if(a!==null)for(;a!==c;)for(this.FirstIsBottomPt(c,a)||(s=a),a=a.Next;n.IntPoint.op_Inequality(a.Pt,s.Pt);)a=a.Next;return s},n.Clipper.prototype.GetLowermostRec=function(s,a){s.BottomPt===null&&(s.BottomPt=this.GetBottomPt(s.Pts)),a.BottomPt===null&&(a.BottomPt=this.GetBottomPt(a.Pts));var c=s.BottomPt,d=a.BottomPt;return c.Pt.Y>d.Pt.Y?s:c.Pt.Y<d.Pt.Y?a:c.Pt.X<d.Pt.X?s:c.Pt.X>d.Pt.X||c.Next===c?a:d.Next===d||this.FirstIsBottomPt(c,d)?s:a},n.Clipper.prototype.OutRec1RightOfOutRec2=function(s,a){do if(s=s.FirstLeft,s===a)return!0;while(s!==null);return!1},n.Clipper.prototype.GetOutRec=function(s){for(var a=this.m_PolyOuts[s];a!==this.m_PolyOuts[a.Idx];)a=this.m_PolyOuts[a.Idx];return a},n.Clipper.prototype.AppendPolygon=function(s,a){var c=this.m_PolyOuts[s.OutIdx],d=this.m_PolyOuts[a.OutIdx],m;this.OutRec1RightOfOutRec2(c,d)?m=d:this.OutRec1RightOfOutRec2(d,c)?m=c:m=this.GetLowermostRec(c,d);var b=c.Pts,C=b.Prev,G=d.Pts,B=G.Prev;s.Side===n.EdgeSide.esLeft?a.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(G),G.Next=b,b.Prev=G,C.Next=B,B.Prev=C,c.Pts=B):(B.Next=b,b.Prev=B,G.Prev=C,C.Next=G,c.Pts=G):a.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(G),C.Next=B,B.Prev=C,G.Next=b,b.Prev=G):(C.Next=G,G.Prev=C,b.Prev=B,B.Next=b),c.BottomPt=null,m===d&&(d.FirstLeft!==c&&(c.FirstLeft=d.FirstLeft),c.IsHole=d.IsHole),d.Pts=null,d.BottomPt=null,d.FirstLeft=c;var ht=s.OutIdx,Nt=a.OutIdx;s.OutIdx=-1,a.OutIdx=-1;for(var wt=this.m_ActiveEdges;wt!==null;){if(wt.OutIdx===Nt){wt.OutIdx=ht,wt.Side=s.Side;break}wt=wt.NextInAEL}d.Idx=c.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(s){if(s!==null){var a,c;a=s;do c=a.Next,a.Next=a.Prev,a.Prev=c,a=c;while(a!==s)}},n.Clipper.SwapSides=function(s,a){var c=s.Side;s.Side=a.Side,a.Side=c},n.Clipper.SwapPolyIndexes=function(s,a){var c=s.OutIdx;s.OutIdx=a.OutIdx,a.OutIdx=c},n.Clipper.prototype.IntersectEdges=function(s,a,c){var d=s.OutIdx>=0,m=a.OutIdx>=0;if(n.use_xyz&&this.SetZ(c,s,a),n.use_lines&&(s.WindDelta===0||a.WindDelta===0)){if(s.WindDelta===0&&a.WindDelta===0)return;s.PolyTyp===a.PolyTyp&&s.WindDelta!==a.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?s.WindDelta===0?m&&(this.AddOutPt(s,c),d&&(s.OutIdx=-1)):d&&(this.AddOutPt(a,c),m&&(a.OutIdx=-1)):s.PolyTyp!==a.PolyTyp&&(s.WindDelta===0&&Math.abs(a.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||a.WindCnt2===0)?(this.AddOutPt(s,c),d&&(s.OutIdx=-1)):a.WindDelta===0&&Math.abs(s.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||s.WindCnt2===0)&&(this.AddOutPt(a,c),m&&(a.OutIdx=-1)));return}if(s.PolyTyp===a.PolyTyp)if(this.IsEvenOddFillType(s)){var b=s.WindCnt;s.WindCnt=a.WindCnt,a.WindCnt=b}else s.WindCnt+a.WindDelta===0?s.WindCnt=-s.WindCnt:s.WindCnt+=a.WindDelta,a.WindCnt-s.WindDelta===0?a.WindCnt=-a.WindCnt:a.WindCnt-=s.WindDelta;else this.IsEvenOddFillType(a)?s.WindCnt2=s.WindCnt2===0?1:0:s.WindCnt2+=a.WindDelta,this.IsEvenOddFillType(s)?a.WindCnt2=a.WindCnt2===0?1:0:a.WindCnt2-=s.WindDelta;var C,G,B,ht;s.PolyTyp===n.PolyType.ptSubject?(C=this.m_SubjFillType,B=this.m_ClipFillType):(C=this.m_ClipFillType,B=this.m_SubjFillType),a.PolyTyp===n.PolyType.ptSubject?(G=this.m_SubjFillType,ht=this.m_ClipFillType):(G=this.m_ClipFillType,ht=this.m_SubjFillType);var Nt,wt;switch(C){case n.PolyFillType.pftPositive:Nt=s.WindCnt;break;case n.PolyFillType.pftNegative:Nt=-s.WindCnt;break;default:Nt=Math.abs(s.WindCnt);break}switch(G){case n.PolyFillType.pftPositive:wt=a.WindCnt;break;case n.PolyFillType.pftNegative:wt=-a.WindCnt;break;default:wt=Math.abs(a.WindCnt);break}if(d&&m)Nt!==0&&Nt!==1||wt!==0&&wt!==1||s.PolyTyp!==a.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(s,a,c):(this.AddOutPt(s,c),this.AddOutPt(a,c),n.Clipper.SwapSides(s,a),n.Clipper.SwapPolyIndexes(s,a));else if(d)(wt===0||wt===1)&&(this.AddOutPt(s,c),n.Clipper.SwapSides(s,a),n.Clipper.SwapPolyIndexes(s,a));else if(m)(Nt===0||Nt===1)&&(this.AddOutPt(a,c),n.Clipper.SwapSides(s,a),n.Clipper.SwapPolyIndexes(s,a));else if((Nt===0||Nt===1)&&(wt===0||wt===1)){var Dt,re;switch(B){case n.PolyFillType.pftPositive:Dt=s.WindCnt2;break;case n.PolyFillType.pftNegative:Dt=-s.WindCnt2;break;default:Dt=Math.abs(s.WindCnt2);break}switch(ht){case n.PolyFillType.pftPositive:re=a.WindCnt2;break;case n.PolyFillType.pftNegative:re=-a.WindCnt2;break;default:re=Math.abs(a.WindCnt2);break}if(s.PolyTyp!==a.PolyTyp)this.AddLocalMinPoly(s,a,c);else if(Nt===1&&wt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Dt>0&&re>0&&this.AddLocalMinPoly(s,a,c);break;case n.ClipType.ctUnion:Dt<=0&&re<=0&&this.AddLocalMinPoly(s,a,c);break;case n.ClipType.ctDifference:(s.PolyTyp===n.PolyType.ptClip&&Dt>0&&re>0||s.PolyTyp===n.PolyType.ptSubject&&Dt<=0&&re<=0)&&this.AddLocalMinPoly(s,a,c);break;case n.ClipType.ctXor:this.AddLocalMinPoly(s,a,c);break}else n.Clipper.SwapSides(s,a)}},n.Clipper.prototype.DeleteFromSEL=function(s){var a=s.PrevInSEL,c=s.NextInSEL;a===null&&c===null&&s!==this.m_SortedEdges||(a!==null?a.NextInSEL=c:this.m_SortedEdges=c,c!==null&&(c.PrevInSEL=a),s.NextInSEL=null,s.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var s={};this.PopEdgeFromSEL(s);)this.ProcessHorizontal(s.v)},n.Clipper.prototype.GetHorzDirection=function(s,a){s.Bot.X<s.Top.X?(a.Left=s.Bot.X,a.Right=s.Top.X,a.Dir=n.Direction.dLeftToRight):(a.Left=s.Top.X,a.Right=s.Bot.X,a.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(s){var a={Dir:null,Left:null,Right:null};this.GetHorzDirection(s,a);for(var c=a.Dir,d=a.Left,m=a.Right,b=s.WindDelta===0,C=s,G=null;C.NextInLML!==null&&n.ClipperBase.IsHorizontal(C.NextInLML);)C=C.NextInLML;C.NextInLML===null&&(G=this.GetMaximaPair(C));var B=this.m_Maxima;if(B!==null)if(c===n.Direction.dLeftToRight){for(;B!==null&&B.X<=s.Bot.X;)B=B.Next;B!==null&&B.X>=C.Top.X&&(B=null)}else{for(;B.Next!==null&&B.Next.X<s.Bot.X;)B=B.Next;B.X<=C.Top.X&&(B=null)}for(var ht=null;;){for(var Nt=s===C,wt=this.GetNextInAEL(s,c);wt!==null;){if(B!==null)if(c===n.Direction.dLeftToRight)for(;B!==null&&B.X<wt.Curr.X;)s.OutIdx>=0&&!b&&this.AddOutPt(s,new n.IntPoint2(B.X,s.Bot.Y)),B=B.Next;else for(;B!==null&&B.X>wt.Curr.X;)s.OutIdx>=0&&!b&&this.AddOutPt(s,new n.IntPoint2(B.X,s.Bot.Y)),B=B.Prev;if(c===n.Direction.dLeftToRight&&wt.Curr.X>m||c===n.Direction.dRightToLeft&&wt.Curr.X<d||wt.Curr.X===s.Top.X&&s.NextInLML!==null&&wt.Dx<s.NextInLML.Dx)break;if(s.OutIdx>=0&&!b){n.use_xyz&&(c===n.Direction.dLeftToRight?this.SetZ(wt.Curr,s,wt):this.SetZ(wt.Curr,wt,s)),ht=this.AddOutPt(s,wt.Curr);for(var Dt=this.m_SortedEdges;Dt!==null;){if(Dt.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,Dt.Bot.X,Dt.Top.X)){var re=this.GetLastOutPt(Dt);this.AddJoin(re,ht,Dt.Top)}Dt=Dt.NextInSEL}this.AddGhostJoin(ht,s.Bot)}if(wt===G&&Nt){s.OutIdx>=0&&this.AddLocalMaxPoly(s,G,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(G);return}if(c===n.Direction.dLeftToRight){var pe=new n.IntPoint2(wt.Curr.X,s.Curr.Y);this.IntersectEdges(s,wt,pe)}else{var pe=new n.IntPoint2(wt.Curr.X,s.Curr.Y);this.IntersectEdges(wt,s,pe)}var ae=this.GetNextInAEL(wt,c);this.SwapPositionsInAEL(s,wt),wt=ae}if(s.NextInLML===null||!n.ClipperBase.IsHorizontal(s.NextInLML))break;s=this.UpdateEdgeIntoAEL(s),s.OutIdx>=0&&this.AddOutPt(s,s.Bot),a={Dir:c,Left:d,Right:m},this.GetHorzDirection(s,a),c=a.Dir,d=a.Left,m=a.Right}if(s.OutIdx>=0&&ht===null){ht=this.GetLastOutPt(s);for(var Dt=this.m_SortedEdges;Dt!==null;){if(Dt.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,Dt.Bot.X,Dt.Top.X)){var re=this.GetLastOutPt(Dt);this.AddJoin(re,ht,Dt.Top)}Dt=Dt.NextInSEL}this.AddGhostJoin(ht,s.Top)}if(s.NextInLML!==null)if(s.OutIdx>=0){if(ht=this.AddOutPt(s,s.Top),s=this.UpdateEdgeIntoAEL(s),s.WindDelta===0)return;var ye=s.PrevInAEL,ae=s.NextInAEL;if(ye!==null&&ye.Curr.X===s.Bot.X&&ye.Curr.Y===s.Bot.Y&&ye.WindDelta===0&&ye.OutIdx>=0&&ye.Curr.Y>ye.Top.Y&&n.ClipperBase.SlopesEqual3(s,ye,this.m_UseFullRange)){var re=this.AddOutPt(ye,s.Bot);this.AddJoin(ht,re,s.Top)}else if(ae!==null&&ae.Curr.X===s.Bot.X&&ae.Curr.Y===s.Bot.Y&&ae.WindDelta!==0&&ae.OutIdx>=0&&ae.Curr.Y>ae.Top.Y&&n.ClipperBase.SlopesEqual3(s,ae,this.m_UseFullRange)){var re=this.AddOutPt(ae,s.Bot);this.AddJoin(ht,re,s.Top)}}else s=this.UpdateEdgeIntoAEL(s);else s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s)},n.Clipper.prototype.GetNextInAEL=function(s,a){return a===n.Direction.dLeftToRight?s.NextInAEL:s.PrevInAEL},n.Clipper.prototype.IsMinima=function(s){return s!==null&&s.Prev.NextInLML!==s&&s.Next.NextInLML!==s},n.Clipper.prototype.IsMaxima=function(s,a){return s!==null&&s.Top.Y===a&&s.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(s,a){return s.Top.Y===a&&s.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(s){return n.IntPoint.op_Equality(s.Next.Top,s.Top)&&s.Next.NextInLML===null?s.Next:n.IntPoint.op_Equality(s.Prev.Top,s.Top)&&s.Prev.NextInLML===null?s.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(s){var a=this.GetMaximaPair(s);return a===null||a.OutIdx===n.ClipperBase.Skip||a.NextInAEL===a.PrevInAEL&&!n.ClipperBase.IsHorizontal(a)?null:a},n.Clipper.prototype.ProcessIntersections=function(s){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(s),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(s){if(this.m_ActiveEdges!==null){var a=this.m_ActiveEdges;for(this.m_SortedEdges=a;a!==null;)a.PrevInSEL=a.PrevInAEL,a.NextInSEL=a.NextInAEL,a.Curr.X=n.Clipper.TopX(a,s),a=a.NextInAEL;for(var c=!0;c&&this.m_SortedEdges!==null;){for(c=!1,a=this.m_SortedEdges;a.NextInSEL!==null;){var d=a.NextInSEL,m=new n.IntPoint0;if(a.Curr.X>d.Curr.X){this.IntersectPoint(a,d,m),m.Y<s&&(m=new n.IntPoint2(n.Clipper.TopX(a,s),s));var b=new n.IntersectNode;b.Edge1=a,b.Edge2=d,b.Pt.X=m.X,b.Pt.Y=m.Y,n.use_xyz&&(b.Pt.Z=m.Z),this.m_IntersectList.push(b),this.SwapPositionsInSEL(a,d),c=!0}else a=d}if(a.PrevInSEL!==null)a.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(s){return s.Edge1.NextInSEL===s.Edge2||s.Edge1.PrevInSEL===s.Edge2},n.Clipper.IntersectNodeSort=function(s,a){return a.Pt.Y-s.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var s=this.m_IntersectList.length,a=0;a<s;a++){if(!this.EdgesAdjacent(this.m_IntersectList[a])){for(var c=a+1;c<s&&!this.EdgesAdjacent(this.m_IntersectList[c]);)c++;if(c===s)return!1;var d=this.m_IntersectList[a];this.m_IntersectList[a]=this.m_IntersectList[c],this.m_IntersectList[c]=d}this.SwapPositionsInSEL(this.m_IntersectList[a].Edge1,this.m_IntersectList[a].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var s=0,a=this.m_IntersectList.length;s<a;s++){var c=this.m_IntersectList[s];this.IntersectEdges(c.Edge1,c.Edge2,c.Pt),this.SwapPositionsInAEL(c.Edge1,c.Edge2)}this.m_IntersectList.length=0};var de=function(s){return s<0?Math.ceil(s-.5):Math.round(s)},we=function(s){return s<0?Math.ceil(s-.5):Math.floor(s+.5)},le=function(s){return s<0?-Math.round(Math.abs(s)):Math.round(s)},be=function(s){return s<0?(s-=.5,s<-2147483648?Math.ceil(s):s|0):(s+=.5,s>2147483647?Math.floor(s):s|0)};r.msie?n.Clipper.Round=de:r.chromium?n.Clipper.Round=le:r.safari?n.Clipper.Round=be:n.Clipper.Round=we,n.Clipper.TopX=function(s,a){return a===s.Top.Y?s.Top.X:s.Bot.X+n.Clipper.Round(s.Dx*(a-s.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(s,a,c){c.X=0,c.Y=0;var d,m;if(s.Dx===a.Dx){c.Y=s.Curr.Y,c.X=n.Clipper.TopX(s,c.Y);return}if(s.Delta.X===0)c.X=s.Bot.X,n.ClipperBase.IsHorizontal(a)?c.Y=a.Bot.Y:(m=a.Bot.Y-a.Bot.X/a.Dx,c.Y=n.Clipper.Round(c.X/a.Dx+m));else if(a.Delta.X===0)c.X=a.Bot.X,n.ClipperBase.IsHorizontal(s)?c.Y=s.Bot.Y:(d=s.Bot.Y-s.Bot.X/s.Dx,c.Y=n.Clipper.Round(c.X/s.Dx+d));else{d=s.Bot.X-s.Bot.Y*s.Dx,m=a.Bot.X-a.Bot.Y*a.Dx;var b=(m-d)/(s.Dx-a.Dx);c.Y=n.Clipper.Round(b),Math.abs(s.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.Round(s.Dx*b+d):c.X=n.Clipper.Round(a.Dx*b+m)}if(c.Y<s.Top.Y||c.Y<a.Top.Y){if(s.Top.Y>a.Top.Y)return c.Y=s.Top.Y,c.X=n.Clipper.TopX(a,s.Top.Y),c.X<s.Top.X;c.Y=a.Top.Y,Math.abs(s.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.TopX(s,c.Y):c.X=n.Clipper.TopX(a,c.Y)}c.Y>s.Curr.Y&&(c.Y=s.Curr.Y,Math.abs(s.Dx)>Math.abs(a.Dx)?c.X=n.Clipper.TopX(a,c.Y):c.X=n.Clipper.TopX(s,c.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(s){for(var a=this.m_ActiveEdges;a!==null;){var c=this.IsMaxima(a,s);if(c){var d=this.GetMaximaPairEx(a);c=d===null||!n.ClipperBase.IsHorizontal(d)}if(c){this.StrictlySimple&&this.InsertMaxima(a.Top.X);var m=a.PrevInAEL;this.DoMaxima(a),m===null?a=this.m_ActiveEdges:a=m.NextInAEL}else{if(this.IsIntermediate(a,s)&&n.ClipperBase.IsHorizontal(a.NextInLML)?(a=this.UpdateEdgeIntoAEL(a),a.OutIdx>=0&&this.AddOutPt(a,a.Bot),this.AddEdgeToSEL(a)):(a.Curr.X=n.Clipper.TopX(a,s),a.Curr.Y=s),n.use_xyz&&(a.Top.Y===s?a.Curr.Z=a.Top.Z:a.Bot.Y===s?a.Curr.Z=a.Bot.Z:a.Curr.Z=0),this.StrictlySimple){var m=a.PrevInAEL;if(a.OutIdx>=0&&a.WindDelta!==0&&m!==null&&m.OutIdx>=0&&m.Curr.X===a.Curr.X&&m.WindDelta!==0){var b=new n.IntPoint1(a.Curr);n.use_xyz&&this.SetZ(b,m,a);var C=this.AddOutPt(m,b),G=this.AddOutPt(a,b);this.AddJoin(C,G,b)}}a=a.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,a=this.m_ActiveEdges;a!==null;){if(this.IsIntermediate(a,s)){var C=null;a.OutIdx>=0&&(C=this.AddOutPt(a,a.Top)),a=this.UpdateEdgeIntoAEL(a);var m=a.PrevInAEL,B=a.NextInAEL;if(m!==null&&m.Curr.X===a.Bot.X&&m.Curr.Y===a.Bot.Y&&C!==null&&m.OutIdx>=0&&m.Curr.Y===m.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,m.Curr,m.Top,this.m_UseFullRange)&&a.WindDelta!==0&&m.WindDelta!==0){var G=this.AddOutPt(ePrev2,a.Bot);this.AddJoin(C,G,a.Top)}else if(B!==null&&B.Curr.X===a.Bot.X&&B.Curr.Y===a.Bot.Y&&C!==null&&B.OutIdx>=0&&B.Curr.Y===B.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,B.Curr,B.Top,this.m_UseFullRange)&&a.WindDelta!==0&&B.WindDelta!==0){var G=this.AddOutPt(B,a.Bot);this.AddJoin(C,G,a.Top)}}a=a.NextInAEL}},n.Clipper.prototype.DoMaxima=function(s){var a=this.GetMaximaPairEx(s);if(a===null){s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s);return}for(var c=s.NextInAEL;c!==null&&c!==a;)this.IntersectEdges(s,c,s.Top),this.SwapPositionsInAEL(s,c),c=s.NextInAEL;s.OutIdx===-1&&a.OutIdx===-1?(this.DeleteFromAEL(s),this.DeleteFromAEL(a)):s.OutIdx>=0&&a.OutIdx>=0?(s.OutIdx>=0&&this.AddLocalMaxPoly(s,a,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(a)):n.use_lines&&s.WindDelta===0?(s.OutIdx>=0&&(this.AddOutPt(s,s.Top),s.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(s),a.OutIdx>=0&&(this.AddOutPt(a,s.Top),a.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(a)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(s){for(var a=0,c=s.length;a<c;a++)s[a].reverse()},n.Clipper.Orientation=function(s){return n.Clipper.Area(s)>=0},n.Clipper.prototype.PointCount=function(s){if(s===null)return 0;var a=0,c=s;do a++,c=c.Next;while(c!==s);return a},n.Clipper.prototype.BuildResult=function(s){n.Clear(s);for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];if(d.Pts!==null){var m=d.Pts.Prev,b=this.PointCount(m);if(!(b<2)){for(var C=new Array(b),G=0;G<b;G++)C[G]=m.Pt,m=m.Prev;s.push(C)}}}},n.Clipper.prototype.BuildResult2=function(s){s.Clear();for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a],m=this.PointCount(d.Pts);if(!(d.IsOpen&&m<2||!d.IsOpen&&m<3)){this.FixHoleLinkage(d);var b=new n.PolyNode;s.m_AllPolys.push(b),d.PolyNode=b,b.m_polygon.length=m;for(var C=d.Pts.Prev,G=0;G<m;G++)b.m_polygon[G]=C.Pt,C=C.Prev}}for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];d.PolyNode!==null&&(d.IsOpen?(d.PolyNode.IsOpen=!0,s.AddChild(d.PolyNode)):d.FirstLeft!==null&&d.FirstLeft.PolyNode!==null?d.FirstLeft.PolyNode.AddChild(d.PolyNode):s.AddChild(d.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(s){for(var a=s.Pts,c=a.Prev;a!==c;)if(a=a.Next,n.IntPoint.op_Equality(a.Pt,a.Prev.Pt)){a===c&&(c=a.Prev);var d=a.Prev;d.Next=a.Next,a.Next.Prev=d,a=d}a===a.Prev&&(s.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(s){var a=null;s.BottomPt=null;for(var c=s.Pts,d=this.PreserveCollinear||this.StrictlySimple;;){if(c.Prev===c||c.Prev===c.Next){s.Pts=null;return}if(n.IntPoint.op_Equality(c.Pt,c.Next.Pt)||n.IntPoint.op_Equality(c.Pt,c.Prev.Pt)||n.ClipperBase.SlopesEqual4(c.Prev.Pt,c.Pt,c.Next.Pt,this.m_UseFullRange)&&(!d||!this.Pt2IsBetweenPt1AndPt3(c.Prev.Pt,c.Pt,c.Next.Pt)))a=null,c.Prev.Next=c.Next,c.Next.Prev=c.Prev,c=c.Prev;else{if(c===a)break;a===null&&(a=c),c=c.Next}}s.Pts=c},n.Clipper.prototype.DupOutPt=function(s,a){var c=new n.OutPt;return c.Pt.X=s.Pt.X,c.Pt.Y=s.Pt.Y,n.use_xyz&&(c.Pt.Z=s.Pt.Z),c.Idx=s.Idx,a?(c.Next=s.Next,c.Prev=s,s.Next.Prev=c,s.Next=c):(c.Prev=s.Prev,c.Next=s,s.Prev.Next=c,s.Prev=c),c},n.Clipper.prototype.GetOverlap=function(s,a,c,d,m){return s<a?c<d?(m.Left=Math.max(s,c),m.Right=Math.min(a,d)):(m.Left=Math.max(s,d),m.Right=Math.min(a,c)):c<d?(m.Left=Math.max(a,c),m.Right=Math.min(s,d)):(m.Left=Math.max(a,d),m.Right=Math.min(s,c)),m.Left<m.Right},n.Clipper.prototype.JoinHorz=function(s,a,c,d,m,b){var C=s.Pt.X>a.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,G=c.Pt.X>d.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(C===G)return!1;if(C===n.Direction.dLeftToRight){for(;s.Next.Pt.X<=m.X&&s.Next.Pt.X>=s.Pt.X&&s.Next.Pt.Y===m.Y;)s=s.Next;b&&s.Pt.X!==m.X&&(s=s.Next),a=this.DupOutPt(s,!b),n.IntPoint.op_Inequality(a.Pt,m)&&(s=a,s.Pt.X=m.X,s.Pt.Y=m.Y,n.use_xyz&&(s.Pt.Z=m.Z),a=this.DupOutPt(s,!b))}else{for(;s.Next.Pt.X>=m.X&&s.Next.Pt.X<=s.Pt.X&&s.Next.Pt.Y===m.Y;)s=s.Next;!b&&s.Pt.X!==m.X&&(s=s.Next),a=this.DupOutPt(s,b),n.IntPoint.op_Inequality(a.Pt,m)&&(s=a,s.Pt.X=m.X,s.Pt.Y=m.Y,n.use_xyz&&(s.Pt.Z=m.Z),a=this.DupOutPt(s,b))}if(G===n.Direction.dLeftToRight){for(;c.Next.Pt.X<=m.X&&c.Next.Pt.X>=c.Pt.X&&c.Next.Pt.Y===m.Y;)c=c.Next;b&&c.Pt.X!==m.X&&(c=c.Next),d=this.DupOutPt(c,!b),n.IntPoint.op_Inequality(d.Pt,m)&&(c=d,c.Pt.X=m.X,c.Pt.Y=m.Y,n.use_xyz&&(c.Pt.Z=m.Z),d=this.DupOutPt(c,!b))}else{for(;c.Next.Pt.X>=m.X&&c.Next.Pt.X<=c.Pt.X&&c.Next.Pt.Y===m.Y;)c=c.Next;!b&&c.Pt.X!==m.X&&(c=c.Next),d=this.DupOutPt(c,b),n.IntPoint.op_Inequality(d.Pt,m)&&(c=d,c.Pt.X=m.X,c.Pt.Y=m.Y,n.use_xyz&&(c.Pt.Z=m.Z),d=this.DupOutPt(c,b))}return C===n.Direction.dLeftToRight===b?(s.Prev=c,c.Next=s,a.Next=d,d.Prev=a):(s.Next=c,c.Prev=s,a.Prev=d,d.Next=a),!0},n.Clipper.prototype.JoinPoints=function(s,a,c){var d=s.OutPt1,m=new n.OutPt,b=s.OutPt2,C=new n.OutPt,G=s.OutPt1.Pt.Y===s.OffPt.Y;if(G&&n.IntPoint.op_Equality(s.OffPt,s.OutPt1.Pt)&&n.IntPoint.op_Equality(s.OffPt,s.OutPt2.Pt)){if(a!==c)return!1;for(m=s.OutPt1.Next;m!==d&&n.IntPoint.op_Equality(m.Pt,s.OffPt);)m=m.Next;var B=m.Pt.Y>s.OffPt.Y;for(C=s.OutPt2.Next;C!==b&&n.IntPoint.op_Equality(C.Pt,s.OffPt);)C=C.Next;var ht=C.Pt.Y>s.OffPt.Y;return B===ht?!1:B?(m=this.DupOutPt(d,!1),C=this.DupOutPt(b,!0),d.Prev=b,b.Next=d,m.Next=C,C.Prev=m,s.OutPt1=d,s.OutPt2=m,!0):(m=this.DupOutPt(d,!0),C=this.DupOutPt(b,!1),d.Next=b,b.Prev=d,m.Prev=C,C.Next=m,s.OutPt1=d,s.OutPt2=m,!0)}else if(G){for(m=d;d.Prev.Pt.Y===d.Pt.Y&&d.Prev!==m&&d.Prev!==b;)d=d.Prev;for(;m.Next.Pt.Y===m.Pt.Y&&m.Next!==d&&m.Next!==b;)m=m.Next;if(m.Next===d||m.Next===b)return!1;for(C=b;b.Prev.Pt.Y===b.Pt.Y&&b.Prev!==C&&b.Prev!==m;)b=b.Prev;for(;C.Next.Pt.Y===C.Pt.Y&&C.Next!==b&&C.Next!==d;)C=C.Next;if(C.Next===b||C.Next===d)return!1;var Nt={Left:null,Right:null};if(!this.GetOverlap(d.Pt.X,m.Pt.X,b.Pt.X,C.Pt.X,Nt))return!1;var wt=Nt.Left,Dt=Nt.Right,re=new n.IntPoint0,pe;return d.Pt.X>=wt&&d.Pt.X<=Dt?(re.X=d.Pt.X,re.Y=d.Pt.Y,n.use_xyz&&(re.Z=d.Pt.Z),pe=d.Pt.X>m.Pt.X):b.Pt.X>=wt&&b.Pt.X<=Dt?(re.X=b.Pt.X,re.Y=b.Pt.Y,n.use_xyz&&(re.Z=b.Pt.Z),pe=b.Pt.X>C.Pt.X):m.Pt.X>=wt&&m.Pt.X<=Dt?(re.X=m.Pt.X,re.Y=m.Pt.Y,n.use_xyz&&(re.Z=m.Pt.Z),pe=m.Pt.X>d.Pt.X):(re.X=C.Pt.X,re.Y=C.Pt.Y,n.use_xyz&&(re.Z=C.Pt.Z),pe=C.Pt.X>b.Pt.X),s.OutPt1=d,s.OutPt2=b,this.JoinHorz(d,m,b,C,re,pe)}else{for(m=d.Next;n.IntPoint.op_Equality(m.Pt,d.Pt)&&m!==d;)m=m.Next;var ae=m.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,m.Pt,s.OffPt,this.m_UseFullRange);if(ae){for(m=d.Prev;n.IntPoint.op_Equality(m.Pt,d.Pt)&&m!==d;)m=m.Prev;if(m.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,m.Pt,s.OffPt,this.m_UseFullRange))return!1}for(C=b.Next;n.IntPoint.op_Equality(C.Pt,b.Pt)&&C!==b;)C=C.Next;var ye=C.Pt.Y>b.Pt.Y||!n.ClipperBase.SlopesEqual4(b.Pt,C.Pt,s.OffPt,this.m_UseFullRange);if(ye){for(C=b.Prev;n.IntPoint.op_Equality(C.Pt,b.Pt)&&C!==b;)C=C.Prev;if(C.Pt.Y>b.Pt.Y||!n.ClipperBase.SlopesEqual4(b.Pt,C.Pt,s.OffPt,this.m_UseFullRange))return!1}return m===d||C===b||m===C||a===c&&ae===ye?!1:ae?(m=this.DupOutPt(d,!1),C=this.DupOutPt(b,!0),d.Prev=b,b.Next=d,m.Next=C,C.Prev=m,s.OutPt1=d,s.OutPt2=m,!0):(m=this.DupOutPt(d,!0),C=this.DupOutPt(b,!1),d.Next=b,b.Prev=d,m.Prev=C,C.Next=m,s.OutPt1=d,s.OutPt2=m,!0)}},n.Clipper.GetBounds=function(s){for(var a=0,c=s.length;a<c&&s[a].length===0;)a++;if(a===c)return new n.IntRect(0,0,0,0);var d=new n.IntRect;for(d.left=s[a][0].X,d.right=d.left,d.top=s[a][0].Y,d.bottom=d.top;a<c;a++)for(var m=0,b=s[a].length;m<b;m++)s[a][m].X<d.left?d.left=s[a][m].X:s[a][m].X>d.right&&(d.right=s[a][m].X),s[a][m].Y<d.top?d.top=s[a][m].Y:s[a][m].Y>d.bottom&&(d.bottom=s[a][m].Y);return d},n.Clipper.prototype.GetBounds2=function(s){var a=s,c=new n.IntRect;for(c.left=s.Pt.X,c.right=s.Pt.X,c.top=s.Pt.Y,c.bottom=s.Pt.Y,s=s.Next;s!==a;)s.Pt.X<c.left&&(c.left=s.Pt.X),s.Pt.X>c.right&&(c.right=s.Pt.X),s.Pt.Y<c.top&&(c.top=s.Pt.Y),s.Pt.Y>c.bottom&&(c.bottom=s.Pt.Y),s=s.Next;return c},n.Clipper.PointInPolygon=function(s,a){var c=0,d=a.length;if(d<3)return 0;for(var m=a[0],b=1;b<=d;++b){var C=b===d?a[0]:a[b];if(C.Y===s.Y&&(C.X===s.X||m.Y===s.Y&&C.X>s.X==m.X<s.X))return-1;if(m.Y<s.Y!=C.Y<s.Y){if(m.X>=s.X)if(C.X>s.X)c=1-c;else{var G=(m.X-s.X)*(C.Y-s.Y)-(C.X-s.X)*(m.Y-s.Y);if(G===0)return-1;G>0==C.Y>m.Y&&(c=1-c)}else if(C.X>s.X){var G=(m.X-s.X)*(C.Y-s.Y)-(C.X-s.X)*(m.Y-s.Y);if(G===0)return-1;G>0==C.Y>m.Y&&(c=1-c)}}m=C}return c},n.Clipper.prototype.PointInPolygon=function(s,a){var c=0,d=a,m=s.X,b=s.Y,C=a.Pt.X,G=a.Pt.Y;do{a=a.Next;var B=a.Pt.X,ht=a.Pt.Y;if(ht===b&&(B===m||G===b&&B>m==C<m))return-1;if(G<b!=ht<b){if(C>=m)if(B>m)c=1-c;else{var Nt=(C-m)*(ht-b)-(B-m)*(G-b);if(Nt===0)return-1;Nt>0==ht>G&&(c=1-c)}else if(B>m){var Nt=(C-m)*(ht-b)-(B-m)*(G-b);if(Nt===0)return-1;Nt>0==ht>G&&(c=1-c)}}C=B,G=ht}while(d!==a);return c},n.Clipper.prototype.Poly2ContainsPoly1=function(s,a){var c=s;do{var d=this.PointInPolygon(c.Pt,a);if(d>=0)return d>0;c=c.Next}while(c!==s);return!0},n.Clipper.prototype.FixupFirstLefts1=function(s,a){for(var c,d,m=0,b=this.m_PolyOuts.length;m<b;m++)c=this.m_PolyOuts[m],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===s&&this.Poly2ContainsPoly1(c.Pts,a.Pts)&&(c.FirstLeft=a)},n.Clipper.prototype.FixupFirstLefts2=function(s,a){for(var c=a.FirstLeft,d,m,b=0,C=this.m_PolyOuts.length;b<C;b++)d=this.m_PolyOuts[b],!(d.Pts===null||d===a||d===s)&&(m=n.Clipper.ParseFirstLeft(d.FirstLeft),!(m!==c&&m!==s&&m!==a)&&(this.Poly2ContainsPoly1(d.Pts,s.Pts)?d.FirstLeft=s:this.Poly2ContainsPoly1(d.Pts,a.Pts)?d.FirstLeft=a:(d.FirstLeft===s||d.FirstLeft===a)&&(d.FirstLeft=c)))},n.Clipper.prototype.FixupFirstLefts3=function(s,a){for(var c,d,m=0,b=this.m_PolyOuts.length;m<b;m++)c=this.m_PolyOuts[m],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===s&&(c.FirstLeft=a)},n.Clipper.ParseFirstLeft=function(s){for(;s!==null&&s.Pts===null;)s=s.FirstLeft;return s},n.Clipper.prototype.JoinCommonEdges=function(){for(var s=0,a=this.m_Joins.length;s<a;s++){var c=this.m_Joins[s],d=this.GetOutRec(c.OutPt1.Idx),m=this.GetOutRec(c.OutPt2.Idx);if(!(d.Pts===null||m.Pts===null)&&!(d.IsOpen||m.IsOpen)){var b;d===m?b=d:this.OutRec1RightOfOutRec2(d,m)?b=m:this.OutRec1RightOfOutRec2(m,d)?b=d:b=this.GetLowermostRec(d,m),this.JoinPoints(c,d,m)&&(d===m?(d.Pts=c.OutPt1,d.BottomPt=null,m=this.CreateOutRec(),m.Pts=c.OutPt2,this.UpdateOutPtIdxs(m),this.Poly2ContainsPoly1(m.Pts,d.Pts)?(m.IsHole=!d.IsHole,m.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts2(m,d),(m.IsHole^this.ReverseSolution)==this.Area$1(m)>0&&this.ReversePolyPtLinks(m.Pts)):this.Poly2ContainsPoly1(d.Pts,m.Pts)?(m.IsHole=d.IsHole,d.IsHole=!m.IsHole,m.FirstLeft=d.FirstLeft,d.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts2(d,m),(d.IsHole^this.ReverseSolution)==this.Area$1(d)>0&&this.ReversePolyPtLinks(d.Pts)):(m.IsHole=d.IsHole,m.FirstLeft=d.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(d,m))):(m.Pts=null,m.BottomPt=null,m.Idx=d.Idx,d.IsHole=b.IsHole,b===m&&(d.FirstLeft=m.FirstLeft),m.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts3(m,d)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(s){var a=s.Pts;do a.Idx=s.Idx,a=a.Prev;while(a!==s.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var s=0;s<this.m_PolyOuts.length;){var a=this.m_PolyOuts[s++],c=a.Pts;if(!(c===null||a.IsOpen))do{for(var d=c.Next;d!==a.Pts;){if(n.IntPoint.op_Equality(c.Pt,d.Pt)&&d.Next!==c&&d.Prev!==c){var m=c.Prev,b=d.Prev;c.Prev=b,b.Next=c,d.Prev=m,m.Next=d,a.Pts=c;var C=this.CreateOutRec();C.Pts=d,this.UpdateOutPtIdxs(C),this.Poly2ContainsPoly1(C.Pts,a.Pts)?(C.IsHole=!a.IsHole,C.FirstLeft=a,this.m_UsingPolyTree&&this.FixupFirstLefts2(C,a)):this.Poly2ContainsPoly1(a.Pts,C.Pts)?(C.IsHole=a.IsHole,a.IsHole=!C.IsHole,C.FirstLeft=a.FirstLeft,a.FirstLeft=C,this.m_UsingPolyTree&&this.FixupFirstLefts2(a,C)):(C.IsHole=a.IsHole,C.FirstLeft=a.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(a,C)),d=c}d=d.Next}c=c.Next}while(c!==a.Pts)}},n.Clipper.Area=function(s){if(!Array.isArray(s))return 0;var a=s.length;if(a<3)return 0;for(var c=0,d=0,m=a-1;d<a;++d)c+=(s[m].X+s[d].X)*(s[m].Y-s[d].Y),m=d;return-c*.5},n.Clipper.prototype.Area=function(s){var a=s;if(s===null)return 0;var c=0;do c=c+(s.Prev.Pt.X+s.Pt.X)*(s.Prev.Pt.Y-s.Pt.Y),s=s.Next;while(s!==a);return c*.5},n.Clipper.prototype.Area$1=function(s){return this.Area(s.Pts)},n.Clipper.SimplifyPolygon=function(s,a){var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPath(s,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.SimplifyPolygons=function(s,a){typeof a>"u"&&(a=n.PolyFillType.pftEvenOdd);var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPaths(s,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.DistanceSqrd=function(s,a){var c=s.X-a.X,d=s.Y-a.Y;return c*c+d*d},n.Clipper.DistanceFromLineSqrd=function(s,a,c){var d=a.Y-c.Y,m=c.X-a.X,b=d*a.X+m*a.Y;return b=d*s.X+m*s.Y-b,b*b/(d*d+m*m)},n.Clipper.SlopesNearCollinear=function(s,a,c,d){return Math.abs(s.X-a.X)>Math.abs(s.Y-a.Y)?s.X>a.X==s.X<c.X?n.Clipper.DistanceFromLineSqrd(s,a,c)<d:a.X>s.X==a.X<c.X?n.Clipper.DistanceFromLineSqrd(a,s,c)<d:n.Clipper.DistanceFromLineSqrd(c,s,a)<d:s.Y>a.Y==s.Y<c.Y?n.Clipper.DistanceFromLineSqrd(s,a,c)<d:a.Y>s.Y==a.Y<c.Y?n.Clipper.DistanceFromLineSqrd(a,s,c)<d:n.Clipper.DistanceFromLineSqrd(c,s,a)<d},n.Clipper.PointsAreClose=function(s,a,c){var d=s.X-a.X,m=s.Y-a.Y;return d*d+m*m<=c},n.Clipper.ExcludeOp=function(s){var a=s.Prev;return a.Next=s.Next,s.Next.Prev=a,a.Idx=0,a},n.Clipper.CleanPolygon=function(s,a){typeof a>"u"&&(a=1.415);var c=s.length;if(c===0)return new Array;for(var d=new Array(c),m=0;m<c;++m)d[m]=new n.OutPt;for(var m=0;m<c;++m)d[m].Pt=s[m],d[m].Next=d[(m+1)%c],d[m].Next.Prev=d[m],d[m].Idx=0;for(var b=a*a,C=d[0];C.Idx===0&&C.Next!==C.Prev;)n.Clipper.PointsAreClose(C.Pt,C.Prev.Pt,b)?(C=n.Clipper.ExcludeOp(C),c--):n.Clipper.PointsAreClose(C.Prev.Pt,C.Next.Pt,b)?(n.Clipper.ExcludeOp(C.Next),C=n.Clipper.ExcludeOp(C),c-=2):n.Clipper.SlopesNearCollinear(C.Prev.Pt,C.Pt,C.Next.Pt,b)?(C=n.Clipper.ExcludeOp(C),c--):(C.Idx=1,C=C.Next);c<3&&(c=0);for(var G=new Array(c),m=0;m<c;++m)G[m]=new n.IntPoint1(C.Pt),C=C.Next;return d=null,G},n.Clipper.CleanPolygons=function(s,a){for(var c=new Array(s.length),d=0,m=s.length;d<m;d++)c[d]=n.Clipper.CleanPolygon(s[d],a);return c},n.Clipper.Minkowski=function(s,a,c,d){var m=d?1:0,b=s.length,C=a.length,G=new Array;if(c)for(var B=0;B<C;B++){for(var ht=new Array(b),Nt=0,wt=s.length,Dt=s[Nt];Nt<wt;Nt++,Dt=s[Nt])ht[Nt]=new n.IntPoint2(a[B].X+Dt.X,a[B].Y+Dt.Y);G.push(ht)}else for(var B=0;B<C;B++){for(var ht=new Array(b),Nt=0,wt=s.length,Dt=s[Nt];Nt<wt;Nt++,Dt=s[Nt])ht[Nt]=new n.IntPoint2(a[B].X-Dt.X,a[B].Y-Dt.Y);G.push(ht)}for(var re=new Array,B=0;B<C-1+m;B++)for(var Nt=0;Nt<b;Nt++){var pe=new Array;pe.push(G[B%C][Nt%b]),pe.push(G[(B+1)%C][Nt%b]),pe.push(G[(B+1)%C][(Nt+1)%b]),pe.push(G[B%C][(Nt+1)%b]),n.Clipper.Orientation(pe)||pe.reverse(),re.push(pe)}return re},n.Clipper.MinkowskiSum=function(s,a,c){if(a[0]instanceof Array){for(var m=a,C=new n.Paths,b=new n.Clipper,G=0;G<m.length;++G){var B=n.Clipper.Minkowski(s,m[G],!0,c);if(b.AddPaths(B,n.PolyType.ptSubject,!0),c){var d=n.Clipper.TranslatePath(m[G],s[0]);b.AddPath(d,n.PolyType.ptClip,!0)}}return b.Execute(n.ClipType.ctUnion,C,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),C}else{var d=a,m=n.Clipper.Minkowski(s,d,!0,c),b=new n.Clipper;return b.AddPaths(m,n.PolyType.ptSubject,!0),b.Execute(n.ClipType.ctUnion,m,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),m}},n.Clipper.TranslatePath=function(s,a){for(var c=new n.Path,d=0;d<s.length;d++)c.push(new n.IntPoint2(s[d].X+a.X,s[d].Y+a.Y));return c},n.Clipper.MinkowskiDiff=function(s,a){var c=n.Clipper.Minkowski(s,a,!1,!0),d=new n.Clipper;return d.AddPaths(c,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),c},n.Clipper.PolyTreeToPaths=function(s){var a=new Array;return n.Clipper.AddPolyNodeToPaths(s,n.Clipper.NodeType.ntAny,a),a},n.Clipper.AddPolyNodeToPaths=function(s,a,c){var d=!0;switch(a){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:d=!s.IsOpen;break;default:break}s.m_polygon.length>0&&d&&c.push(s.m_polygon);for(var m=0,b=s.Childs(),C=b.length,G=b[m];m<C;m++,G=b[m])n.Clipper.AddPolyNodeToPaths(G,a,c)},n.Clipper.OpenPathsFromPolyTree=function(s){for(var a=new n.Paths,c=0,d=s.ChildCount();c<d;c++)s.Childs()[c].IsOpen&&a.push(s.Childs()[c].m_polygon);return a},n.Clipper.ClosedPathsFromPolyTree=function(s){var a=new n.Paths;return n.Clipper.AddPolyNodeToPaths(s,n.Clipper.NodeType.ntClosed,a),a},ce(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(s,a){typeof s>"u"&&(s=2),typeof a>"u"&&(a=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=s,this.ArcTolerance=a,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(s,a,c){var d=s.length-1;if(!(d<0)){var m=new n.PolyNode;if(m.m_jointype=a,m.m_endtype=c,c===n.EndType.etClosedLine||c===n.EndType.etClosedPolygon)for(;d>0&&n.IntPoint.op_Equality(s[0],s[d]);)d--;m.m_polygon.push(s[0]);for(var b=0,C=0,G=1;G<=d;G++)n.IntPoint.op_Inequality(m.m_polygon[b],s[G])&&(b++,m.m_polygon.push(s[G]),(s[G].Y>m.m_polygon[C].Y||s[G].Y===m.m_polygon[C].Y&&s[G].X<m.m_polygon[C].X)&&(C=b));if(!(c===n.EndType.etClosedPolygon&&b<2)&&(this.m_polyNodes.AddChild(m),c===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,C);else{var B=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(m.m_polygon[C].Y>B.Y||m.m_polygon[C].Y===B.Y&&m.m_polygon[C].X<B.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,C))}}},n.ClipperOffset.prototype.AddPaths=function(s,a,c){for(var d=0,m=s.length;d<m;d++)this.AddPath(s[d],a,c)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var s=0;s<this.m_polyNodes.ChildCount();s++){var a=this.m_polyNodes.Childs()[s];(a.m_endtype===n.EndType.etClosedPolygon||a.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(a.m_polygon))&&a.m_polygon.reverse()}else for(var s=0;s<this.m_polyNodes.ChildCount();s++){var a=this.m_polyNodes.Childs()[s];a.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(a.m_polygon)&&a.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(s,a){var c=a.X-s.X,d=a.Y-s.Y;if(c===0&&d===0)return new n.DoublePoint2(0,0);var m=1/Math.sqrt(c*c+d*d);return c*=m,d*=m,new n.DoublePoint2(d,-c)},n.ClipperOffset.prototype.DoOffset=function(s){if(this.m_destPolys=new Array,this.m_delta=s,n.ClipperBase.near_zero(s)){for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];c.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(c.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var d;this.ArcTolerance<=0?d=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(s)*n.ClipperOffset.def_arc_tolerance?d=Math.abs(s)*n.ClipperOffset.def_arc_tolerance:d=this.ArcTolerance;var m=3.14159265358979/Math.acos(1-d/Math.abs(s));this.m_sin=Math.sin(n.ClipperOffset.two_pi/m),this.m_cos=Math.cos(n.ClipperOffset.two_pi/m),this.m_StepsPerRad=m/n.ClipperOffset.two_pi,s<0&&(this.m_sin=-this.m_sin);for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];this.m_srcPoly=c.m_polygon;var b=this.m_srcPoly.length;if(!(b===0||s<=0&&(b<3||c.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,b===1){if(c.m_jointype===n.JoinType.jtRound)for(var C=1,G=0,B=1;B<=m;B++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+C*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+G*s)));var ht=C;C=C*this.m_cos-this.m_sin*G,G=ht*this.m_sin+G*this.m_cos}else for(var C=-1,G=-1,B=0;B<4;++B)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+C*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+G*s))),C<0?C=1:G<0?G=1:C=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var B=0;B<b-1;B++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[B],this.m_srcPoly[B+1]));if(c.m_endtype===n.EndType.etClosedLine||c.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[b-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[b-2])),c.m_endtype===n.EndType.etClosedPolygon){for(var Nt=b-1,B=0;B<b;B++)Nt=this.OffsetPoint(B,Nt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(c.m_endtype===n.EndType.etClosedLine){for(var Nt=b-1,B=0;B<b;B++)Nt=this.OffsetPoint(B,Nt,c.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var wt=this.m_normals[b-1],B=b-1;B>0;B--)this.m_normals[B]=new n.DoublePoint2(-this.m_normals[B-1].X,-this.m_normals[B-1].Y);this.m_normals[0]=new n.DoublePoint2(-wt.X,-wt.Y),Nt=0;for(var B=b-1;B>=0;B--)Nt=this.OffsetPoint(B,Nt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var Nt=0,B=1;B<b-1;++B)Nt=this.OffsetPoint(B,Nt,c.m_jointype);var Dt;if(c.m_endtype===n.EndType.etOpenButt){var B=b-1;Dt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[B].X+this.m_normals[B].X*s),n.ClipperOffset.Round(this.m_srcPoly[B].Y+this.m_normals[B].Y*s)),this.m_destPoly.push(Dt),Dt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[B].X-this.m_normals[B].X*s),n.ClipperOffset.Round(this.m_srcPoly[B].Y-this.m_normals[B].Y*s)),this.m_destPoly.push(Dt)}else{var B=b-1;Nt=b-2,this.m_sinA=0,this.m_normals[B]=new n.DoublePoint2(-this.m_normals[B].X,-this.m_normals[B].Y),c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(B,Nt):this.DoRound(B,Nt)}for(var B=b-1;B>0;B--)this.m_normals[B]=new n.DoublePoint2(-this.m_normals[B-1].X,-this.m_normals[B-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),Nt=b-1;for(var B=Nt-1;B>0;--B)Nt=this.OffsetPoint(B,Nt,c.m_jointype);c.m_endtype===n.EndType.etOpenButt?(Dt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*s)),this.m_destPoly.push(Dt),Dt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*s)),this.m_destPoly.push(Dt)):(Nt=1,this.m_sinA=0,c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var s=arguments,a=s[0]instanceof n.PolyTree;if(a){var c=s[0],d=s[1];c.Clear(),this.FixOrientations(),this.DoOffset(d);var m=new n.Clipper(0);if(m.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var b=n.Clipper.GetBounds(this.m_destPolys),C=new n.Path;if(C.push(new n.IntPoint2(b.left-10,b.bottom+10)),C.push(new n.IntPoint2(b.right+10,b.bottom+10)),C.push(new n.IntPoint2(b.right+10,b.top-10)),C.push(new n.IntPoint2(b.left-10,b.top-10)),m.AddPath(C,n.PolyType.ptSubject,!0),m.ReverseSolution=!0,m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.ChildCount()===1&&c.Childs()[0].ChildCount()>0){var G=c.Childs()[0];c.Childs()[0]=G.Childs()[0],c.Childs()[0].m_Parent=c;for(var B=1;B<G.ChildCount();B++)c.AddChild(G.Childs()[B])}else c.Clear()}}else{var c=s[0],d=s[1];n.Clear(c),this.FixOrientations(),this.DoOffset(d);var m=new n.Clipper(0);if(m.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var b=n.Clipper.GetBounds(this.m_destPolys),C=new n.Path;C.push(new n.IntPoint2(b.left-10,b.bottom+10)),C.push(new n.IntPoint2(b.right+10,b.bottom+10)),C.push(new n.IntPoint2(b.right+10,b.top-10)),C.push(new n.IntPoint2(b.left-10,b.top-10)),m.AddPath(C,n.PolyType.ptSubject,!0),m.ReverseSolution=!0,m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.length>0&&c.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(s,a,c){if(this.m_sinA=this.m_normals[a].X*this.m_normals[s].Y-this.m_normals[s].X*this.m_normals[a].Y,Math.abs(this.m_sinA*this.m_delta)<1){var d=this.m_normals[a].X*this.m_normals[s].X+this.m_normals[s].Y*this.m_normals[a].Y;if(d>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[a].Y*this.m_delta))),a}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[a].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[s])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)));else switch(c){case n.JoinType.jtMiter:{var m=1+(this.m_normals[s].X*this.m_normals[a].X+this.m_normals[s].Y*this.m_normals[a].Y);m>=this.m_miterLim?this.DoMiter(s,a,m):this.DoSquare(s,a);break}case n.JoinType.jtSquare:this.DoSquare(s,a);break;case n.JoinType.jtRound:this.DoRound(s,a);break}return a=s,a},n.ClipperOffset.prototype.DoSquare=function(s,a){var c=Math.tan(Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[s].X+this.m_normals[a].Y*this.m_normals[s].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[a].X-this.m_normals[a].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[a].Y+this.m_normals[a].X*c)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[s].X+this.m_normals[s].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[s].Y-this.m_normals[s].X*c))))},n.ClipperOffset.prototype.DoMiter=function(s,a,c){var d=this.m_delta/c;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+(this.m_normals[a].X+this.m_normals[s].X)*d),n.ClipperOffset.Round(this.m_srcPoly[s].Y+(this.m_normals[a].Y+this.m_normals[s].Y)*d)))},n.ClipperOffset.prototype.DoRound=function(s,a){for(var c=Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[s].X+this.m_normals[a].Y*this.m_normals[s].Y),d=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(c))),1),m=this.m_normals[a].X,b=this.m_normals[a].Y,C,G=0;G<d;++G)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+m*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+b*this.m_delta))),C=m,m=m*this.m_cos-this.m_sin*b,b=C*this.m_sin+b*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)))},n.Error=function(s){try{throw new Error(s)}catch(a){alert(a.message)}},n.JS={},n.JS.AreaOfPolygon=function(s,a){return a||(a=1),n.Clipper.Area(s)/(a*a)},n.JS.AreaOfPolygons=function(s,a){a||(a=1);for(var c=0,d=0;d<s.length;d++)c+=n.Clipper.Area(s[d]);return c/(a*a)},n.JS.BoundsOfPath=function(s,a){return n.JS.BoundsOfPaths([s],a)},n.JS.BoundsOfPaths=function(s,a){a||(a=1);var c=n.Clipper.GetBounds(s);return c.left/=a,c.bottom/=a,c.right/=a,c.top/=a,c},n.JS.Clean=function(d,a){if(!(d instanceof Array))return[];var c=d[0]instanceof Array,d=n.JS.Clone(d);if(typeof a!="number"||a===null)return n.Error("Delta is not a number in Clean()."),d;if(d.length===0||d.length===1&&d[0].length===0||a<0)return d;c||(d=[d]);for(var m=d.length,b,C,G,B,ht,Nt,wt,Dt=[],re=0;re<m;re++)if(C=d[re],b=C.length,b!==0){if(b<3){G=C,Dt.push(G);continue}for(G=C,B=a*a,ht=C[0],Nt=1,wt=1;wt<b;wt++)(C[wt].X-ht.X)*(C[wt].X-ht.X)+(C[wt].Y-ht.Y)*(C[wt].Y-ht.Y)<=B||(G[Nt]=C[wt],ht=C[wt],Nt++);ht=C[Nt-1],(C[0].X-ht.X)*(C[0].X-ht.X)+(C[0].Y-ht.Y)*(C[0].Y-ht.Y)<=B&&Nt--,Nt<b&&G.splice(Nt,b-Nt),G.length&&Dt.push(G)}return!c&&Dt.length?Dt=Dt[0]:!c&&Dt.length===0?Dt=[]:c&&Dt.length===0&&(Dt=[[]]),Dt},n.JS.Clone=function(s){if(!(s instanceof Array))return[];if(s.length===0)return[];if(s.length===1&&s[0].length===0)return[[]];var a=s[0]instanceof Array;a||(s=[s]);var c=s.length,d,m,b,C,G=new Array(c);for(m=0;m<c;m++){for(d=s[m].length,C=new Array(d),b=0;b<d;b++)C[b]={X:s[m][b].X,Y:s[m][b].Y};G[m]=C}return a||(G=G[0]),G},n.JS.Lighten=function(s,a){if(!(s instanceof Array))return[];if(typeof a!="number"||a===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(s);if(s.length===0||s.length===1&&s[0].length===0||a<0)return n.JS.Clone(s);var c=s[0]instanceof Array;c||(s=[s]);var d,m,b,C,G,B,ht,Nt,wt,Dt,re,pe,ae,ye,Fe,xn,rs,Vf=s.length,Hf=a*a,os=[];for(d=0;d<Vf;d++)if(b=s[d],B=b.length,B!==0){for(C=0;C<1e6;C++){for(G=[],B=b.length,b[B-1].X!==b[0].X||b[B-1].Y!==b[0].Y?(pe=1,b.push({X:b[0].X,Y:b[0].Y}),B=b.length):pe=0,re=[],m=0;m<B-2;m++)ht=b[m],wt=b[m+1],Nt=b[m+2],xn=ht.X,rs=ht.Y,ae=Nt.X-xn,ye=Nt.Y-rs,(ae!==0||ye!==0)&&(Fe=((wt.X-xn)*ae+(wt.Y-rs)*ye)/(ae*ae+ye*ye),Fe>1?(xn=Nt.X,rs=Nt.Y):Fe>0&&(xn+=ae*Fe,rs+=ye*Fe)),ae=wt.X-xn,ye=wt.Y-rs,Dt=ae*ae+ye*ye,Dt<=Hf&&(re[m+1]=1,m++);for(G.push({X:b[0].X,Y:b[0].Y}),m=1;m<B-1;m++)re[m]||G.push({X:b[m].X,Y:b[m].Y});if(G.push({X:b[B-1].X,Y:b[B-1].Y}),pe&&b.pop(),re.length)b=G;else break}B=G.length,G[B-1].X===G[0].X&&G[B-1].Y===G[0].Y&&G.pop(),G.length>2&&os.push(G)}return c||(os=os[0]),typeof os>"u"&&(os=[]),os},n.JS.PerimeterOfPath=function(s,a,c){if(typeof s>"u")return 0;var d=Math.sqrt,m=0,b,C,G=0,B=0,ht=0,Nt=0,wt=s.length;if(wt<2)return 0;for(a&&(s[wt]=s[0],wt++);--wt;)b=s[wt],G=b.X,B=b.Y,C=s[wt-1],ht=C.X,Nt=C.Y,m+=d((G-ht)*(G-ht)+(B-Nt)*(B-Nt));return a&&s.pop(),m/c},n.JS.PerimeterOfPaths=function(s,a,c){c||(c=1);for(var d=0,m=0;m<s.length;m++)d+=n.JS.PerimeterOfPath(s[m],a,c);return d},n.JS.ScaleDownPath=function(s,a){var c,d;for(a||(a=1),c=s.length;c--;)d=s[c],d.X=d.X/a,d.Y=d.Y/a},n.JS.ScaleDownPaths=function(s,a){var c,d,m;for(a||(a=1),c=s.length;c--;)for(d=s[c].length;d--;)m=s[c][d],m.X=m.X/a,m.Y=m.Y/a},n.JS.ScaleUpPath=function(s,a){var c,d,m=Math.round;for(a||(a=1),c=s.length;c--;)d=s[c],d.X=m(d.X*a),d.Y=m(d.Y*a)},n.JS.ScaleUpPaths=function(s,a){var c,d,m,b=Math.round;for(a||(a=1),c=s.length;c--;)for(d=s[c].length;d--;)m=s[c][d],m.X=b(m.X*a),m.Y=b(m.Y*a)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(s,a){var c=new n.ExPolygon;c.outer=s.Contour();var d=s.Childs(),m=d.length;c.holes=new Array(m);var b,C,G,B,ht,Nt;for(G=0;G<m;G++)for(b=d[G],c.holes[G]=b.Contour(),B=0,ht=b.Childs(),Nt=ht.length;B<Nt;B++)C=ht[B],n.JS.AddOuterPolyNodeToExPolygons(C,a);a.push(c)},n.JS.ExPolygonsToPaths=function(s){var a,c,d,m,b=new n.Paths;for(a=0,d=s.length;a<d;a++)for(b.push(s[a].outer),c=0,m=s[a].holes.length;c<m;c++)b.push(s[a].holes[c]);return b},n.JS.PolyTreeToExPolygons=function(s){var a=new n.ExPolygons,c,d,m,b;for(d=0,m=s.Childs(),b=m.length;d<b;d++)c=m[d],n.JS.AddOuterPolyNodeToExPolygons(c,a);return a}})()});var Ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qh=0,yc=1,tu=2;var qi=1,eu=2,Us=3,Jn=0,Ke=1,je=2,ui=0,Bs=1,vc=2,Mc=3,Sc=4,Ta=5;var Zi=100,nu=101,iu=102,su=103,ru=104,ou=200,Ji=201,au=202,lu=203,bc=204,Tc=205,cu=206,hu=207,uu=208,fu=209,du=210,pu=211,mu=212,gu=213,_u=214,Wo=0,Yo=1,qo=2,Ss=3,Zo=4,Jo=5,$o=6,Ko=7,wa=0,xu=1,yu=2,$n=0,wc=1,Ac=2,Ec=3,Pc=4,Cc=5,Ic=6,Br=7;var Rc=300,fi=301,Ri=302,zr=303,kr=304,vi=1e3,Vn=1001,jo=1002,ze=1003,Aa=1004;var Lc=1005;var ln=1006,vu=1007;var $i=1008;var dn=1009,Dc=1010,Nc=1011,zs=1012,Ea=1013,Un=1014,pn=1015,An=1016,Pa=1017,Ca=1018,Ki=1020,Oc=35902,Fc=35899,Uc=1021,Bc=1022,Bn=1023,Xn=1026,Kn=1027,Ia=1028,Ra=1029,Li=1030,La=1031;var Da=1033,Gr=33776,Vr=33777,Hr=33778,Xr=33779,Na=35840,Oa=35841,Fa=35842,Ua=35843,Ba=36196,za=37492,ka=37496,Ga=37488,Va=37489,Wr=37490,Ha=37491,Xa=37808,Wa=37809,Ya=37810,qa=37811,Za=37812,Ja=37813,$a=37814,Ka=37815,ja=37816,Qa=37817,tl=37818,el=37819,nl=37820,il=37821,sl=36492,rl=36494,ol=36495,al=36283,ll=36284,Yr=36285,cl=36286;var ar=2300,Qo=2301,Ho=2302,ac=2303,lc=2400,cc=2401,hc=2402;var Mu=3200;var qr=0,Su=1,di="",Xe="srgb",lr="srgb-linear",cr="linear",Re="srgb";var Xo=7680;var bu=519,Tu=512,wu=513,Au=514,zc=515,Eu=516,Pu=517,kc=518,Gc=519,Cu=35044;var Vc="300 es",Cn=2e3,bs=2001;function Kf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var jf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jf.Float16Array=Float16Array);function Qf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Iu(){let n=hr("canvas");return n.style.display="block",n}var gh={},Ts=null;function Hc(...n){let t="THREE."+n.shift();Ts?Ts("log",t,...n):console.log(t,...n)}function Ru(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function me(...n){n=Ru(n);let t="THREE."+n.shift();if(Ts)Ts("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=Ru(n);let t="THREE."+n.shift();if(Ts)Ts("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hn(...n){let t=n.join(" ");t in gh||(gh[t]=!0,me(...n))}function Lu(n,t,e){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}var Du={[Wo]:Wo,[qo]:$o,[Zo]:Zo,[Ss]:Jo,[Yo]:Yo,[$o]:qo,[Ko]:Ko,[Jo]:Ss},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,l=r.length;o<l;o++)r[o].call(this,t);t.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_h=1234567,ir=Math.PI/180,ws=180/Math.PI;function ji(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Xc(n,t){return(n%t+t)%t}function td(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function ed(n,t,e){return n!==t?(e-n)/(t-n):0}function sr(n,t,e){return(1-e)*n+e*t}function nd(n,t,e,i){return sr(n,t,1-Math.exp(-e*i))}function id(n,t=1){return t-Math.abs(Xc(n,t*2)-t)}function sd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function rd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function od(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ad(n,t){return n+Math.random()*(t-n)}function ld(n){return n*(.5-Math.random())}function cd(n){n!==void 0&&(_h=n);let t=_h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hd(n){return n*ir}function ud(n){return n*ws}function fd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function dd(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Zr(n){return Math.pow(2,Math.floor(Math.log2(n)))}function pd(n,t,e,i,r){let o=Math.cos,l=Math.sin,u=o(e/2),h=l(e/2),f=o((t+i)/2),p=l((t+i)/2),g=o((t-i)/2),_=l((t-i)/2),x=o((i-t)/2),M=l((i-t)/2);switch(r){case"XYX":n.set(u*p,h*g,h*_,u*f);break;case"YZY":n.set(h*_,u*p,h*g,u*f);break;case"ZXZ":n.set(h*g,h*_,u*p,u*f);break;case"XZX":n.set(u*p,h*M,h*x,u*f);break;case"YXY":n.set(h*x,u*p,h*M,u*f);break;case"ZYZ":n.set(h*M,h*x,u*p,u*f);break;default:me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Wc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Ou(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var hl={DEG2RAD:ir,RAD2DEG:ws,generateUUID:ji,clamp:Se,euclideanModulo:Xc,mapLinear:td,inverseLerp:ed,lerp:sr,damp:nd,pingpong:id,smoothstep:sd,smootherstep:rd,randInt:od,randFloat:ad,randFloatSpread:ld,seededRandom:cd,degToRad:hd,radToDeg:ud,isPowerOfTwo:fd,ceilPowerOfTwo:dd,floorPowerOfTwo:Zr,setQuaternionFromProperEuler:pd,normalize:Ou,denormalize:Nu},Ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),o=this.x-t.x,l=this.y-t.y;return this.x=o*i-l*r+t.x,this.y=o*r+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,o,l,u){let h=i[r+0],f=i[r+1],p=i[r+2],g=i[r+3],_=o[l+0],x=o[l+1],M=o[l+2],w=o[l+3];if(g!==w||h!==_||f!==x||p!==M){let y=h*_+f*x+p*M+g*w;y<0&&(_=-_,x=-x,M=-M,w=-w,y=-y);let v=1-u;if(y<.9995){let P=Math.acos(y),N=Math.sin(P);v=Math.sin(v*P)/N,u=Math.sin(u*P)/N,h=h*v+_*u,f=f*v+x*u,p=p*v+M*u,g=g*v+w*u}else{h=h*v+_*u,f=f*v+x*u,p=p*v+M*u,g=g*v+w*u;let P=1/Math.sqrt(h*h+f*f+p*p+g*g);h*=P,f*=P,p*=P,g*=P}}t[e]=h,t[e+1]=f,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,r,o,l){let u=i[r],h=i[r+1],f=i[r+2],p=i[r+3],g=o[l],_=o[l+1],x=o[l+2],M=o[l+3];return t[e]=u*M+p*g+h*x-f*_,t[e+1]=h*M+p*_+f*g-u*x,t[e+2]=f*M+p*x+u*_-h*g,t[e+3]=p*M-u*g-h*_-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,o=t._z,l=t._order,u=Math.cos,h=Math.sin,f=u(i/2),p=u(r/2),g=u(o/2),_=h(i/2),x=h(r/2),M=h(o/2);switch(l){case"XYZ":this._x=_*p*g+f*x*M,this._y=f*x*g-_*p*M,this._z=f*p*M+_*x*g,this._w=f*p*g-_*x*M;break;case"YXZ":this._x=_*p*g+f*x*M,this._y=f*x*g-_*p*M,this._z=f*p*M-_*x*g,this._w=f*p*g+_*x*M;break;case"ZXY":this._x=_*p*g-f*x*M,this._y=f*x*g+_*p*M,this._z=f*p*M+_*x*g,this._w=f*p*g-_*x*M;break;case"ZYX":this._x=_*p*g-f*x*M,this._y=f*x*g+_*p*M,this._z=f*p*M-_*x*g,this._w=f*p*g+_*x*M;break;case"YZX":this._x=_*p*g+f*x*M,this._y=f*x*g+_*p*M,this._z=f*p*M-_*x*g,this._w=f*p*g-_*x*M;break;case"XZY":this._x=_*p*g-f*x*M,this._y=f*x*g-_*p*M,this._z=f*p*M+_*x*g,this._w=f*p*g+_*x*M;break;default:me("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],o=e[8],l=e[1],u=e[5],h=e[9],f=e[2],p=e[6],g=e[10],_=i+u+g;if(_>0){let x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(p-h)*x,this._y=(o-f)*x,this._z=(l-r)*x}else if(i>u&&i>g){let x=2*Math.sqrt(1+i-u-g);this._w=(p-h)/x,this._x=.25*x,this._y=(r+l)/x,this._z=(o+f)/x}else if(u>g){let x=2*Math.sqrt(1+u-i-g);this._w=(o-f)/x,this._x=(r+l)/x,this._y=.25*x,this._z=(h+p)/x}else{let x=2*Math.sqrt(1+g-i-u);this._w=(l-r)/x,this._x=(o+f)/x,this._y=(h+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,u=e._x,h=e._y,f=e._z,p=e._w;return this._x=i*p+l*u+r*f-o*h,this._y=r*p+l*h+o*u-i*f,this._z=o*p+l*f+i*h-r*u,this._w=l*p-i*u-r*h-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,u=this.dot(t);u<0&&(i=-i,r=-r,o=-o,l=-l,u=-u);let h=1-e;if(u<.9995){let f=Math.acos(u),p=Math.sin(f);h=Math.sin(h*f)/p,e=Math.sin(e*f)/p,this._x=this._x*h+i*e,this._y=this._y*h+r*e,this._z=this._z*h+o*e,this._w=this._w*h+l*e,this._onChangeCallback()}else this._x=this._x*h+i*e,this._y=this._y*h+r*e,this._z=this._z*h+o*e,this._w=this._w*h+l*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*r,this.y=o[1]*e+o[4]*i+o[7]*r,this.z=o[2]*e+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=t.elements,l=1/(o[3]*e+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*r+o[12])*l,this.y=(o[1]*e+o[5]*i+o[9]*r+o[13])*l,this.z=(o[2]*e+o[6]*i+o[10]*r+o[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,o=t.x,l=t.y,u=t.z,h=t.w,f=2*(l*r-u*i),p=2*(u*e-o*r),g=2*(o*i-l*e);return this.x=e+h*f+l*g-u*p,this.y=i+h*p+u*f-o*g,this.z=r+h*g+o*p-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r,this.y=o[1]*e+o[5]*i+o[9]*r,this.z=o[2]*e+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,o=t.z,l=e.x,u=e.y,h=e.z;return this.x=r*h-o*u,this.y=o*l-i*h,this.z=i*u-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Fl.copy(this).projectOnVector(t),this.sub(Fl)}reflect(t){return this.sub(Fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fl=new W,xh=new cn,ve=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,o,l,u,h,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,u,h,f)}set(t,e,i,r,o,l,u,h,f){let p=this.elements;return p[0]=t,p[1]=r,p[2]=u,p[3]=e,p[4]=o,p[5]=h,p[6]=i,p[7]=l,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],u=i[3],h=i[6],f=i[1],p=i[4],g=i[7],_=i[2],x=i[5],M=i[8],w=r[0],y=r[3],v=r[6],P=r[1],N=r[4],I=r[7],D=r[2],A=r[5],S=r[8];return o[0]=l*w+u*P+h*D,o[3]=l*y+u*N+h*A,o[6]=l*v+u*I+h*S,o[1]=f*w+p*P+g*D,o[4]=f*y+p*N+g*A,o[7]=f*v+p*I+g*S,o[2]=_*w+x*P+M*D,o[5]=_*y+x*N+M*A,o[8]=_*v+x*I+M*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],u=t[5],h=t[6],f=t[7],p=t[8];return e*l*p-e*u*f-i*o*p+i*u*h+r*o*f-r*l*h}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],u=t[5],h=t[6],f=t[7],p=t[8],g=p*l-u*f,_=u*h-p*o,x=f*o-l*h,M=e*g+i*_+r*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=g*w,t[1]=(r*f-p*i)*w,t[2]=(u*i-r*l)*w,t[3]=_*w,t[4]=(p*e-r*h)*w,t[5]=(r*o-u*e)*w,t[6]=x*w,t[7]=(i*h-f*e)*w,t[8]=(l*e-i*o)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,o,l,u){let h=Math.cos(o),f=Math.sin(o);return this.set(i*h,i*f,-i*(h*l+f*u)+l+t,-r*f,r*h,-r*(-f*l+h*u)+u+e,0,0,1),this}scale(t,e){return Hn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ul.makeScale(t,e)),this}rotate(t){return Hn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ul.makeRotation(-t)),this}translate(t,e){return Hn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ul.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new ve,yh=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),vh=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function md(){let n={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(r,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Re&&(r.r=oi(r.r),r.g=oi(r.g),r.b=oi(r.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Re&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===di?cr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[lr]:{primaries:t,whitePoint:i,transfer:cr,toXYZ:yh,fromXYZ:vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:yh,fromXYZ:vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var Ae=md();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ms(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var as,ta=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{as===void 0&&(as=hr("canvas")),as.width=t.width,as.height=t.height;let r=as.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=as}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let l=0;l<o.length;l++)o[l]=oi(o[l]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gd=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let l=0,u=r.length;l<u;l++)r[l].isDataTexture?o.push(Bl(r[l].image)):o.push(Bl(r[l]))}else o=Bl(r);i.url=o}return e||(t.images[this.uuid]=i),i}};function Bl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(me("Texture: Unable to serialize Texture."),{})}var _d=0,zl=new W,hn=class n extends Fn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vn,r=Vn,o=ln,l=$i,u=Bn,h=dn,f=n.DEFAULT_ANISOTROPY,p=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ji(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=h,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zl).x}get height(){return this.source.getSize(zl).y}get depth(){return this.source.getSize(zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){me(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vi:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case jo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vi:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case jo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Rc;hn.DEFAULT_ANISOTROPY=1;var Ne=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*r+l[12]*o,this.y=l[1]*e+l[5]*i+l[9]*r+l[13]*o,this.z=l[2]*e+l[6]*i+l[10]*r+l[14]*o,this.w=l[3]*e+l[7]*i+l[11]*r+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,o,h=t.elements,f=h[0],p=h[4],g=h[8],_=h[1],x=h[5],M=h[9],w=h[2],y=h[6],v=h[10];if(Math.abs(p-_)<.01&&Math.abs(g-w)<.01&&Math.abs(M-y)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+w)<.1&&Math.abs(M+y)<.1&&Math.abs(f+x+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(f+1)/2,I=(x+1)/2,D=(v+1)/2,A=(p+_)/4,S=(g+w)/4,R=(M+y)/4;return N>I&&N>D?N<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(N),r=A/i,o=S/i):I>D?I<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(I),i=A/r,o=R/r):D<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(D),i=S/o,r=R/o),this.set(i,r,o,e),this}let P=Math.sqrt((y-M)*(y-M)+(g-w)*(g-w)+(_-p)*(_-p));return Math.abs(P)<.001&&(P=1),this.x=(y-M)/P,this.y=(g-w)/P,this.z=(_-p)/P,this.w=Math.acos((f+x+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ea=class extends Fn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new hn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++){let u=this.textures[o],h=u.images?u.images[0]:u.image;h.width=t,h.height=e,h.depth=i,u.isData3DTexture!==!0&&(u.isArrayTexture=h.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new As(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$e=class extends ea{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ur=class extends hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var na=class extends hn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ze,this.minFilter=ze,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Pe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,o,l,u,h,f,p,g,_,x,M,w,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,u,h,f,p,g,_,x,M,w,y)}set(t,e,i,r,o,l,u,h,f,p,g,_,x,M,w,y){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=r,v[1]=o,v[5]=l,v[9]=u,v[13]=h,v[2]=f,v[6]=p,v[10]=g,v[14]=_,v[3]=x,v[7]=M,v[11]=w,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/ls.setFromMatrixColumn(t,0).length(),o=1/ls.setFromMatrixColumn(t,1).length(),l=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,o=t.z,l=Math.cos(i),u=Math.sin(i),h=Math.cos(r),f=Math.sin(r),p=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let _=l*p,x=l*g,M=u*p,w=u*g;e[0]=h*p,e[4]=-h*g,e[8]=f,e[1]=x+M*f,e[5]=_-w*f,e[9]=-u*h,e[2]=w-_*f,e[6]=M+x*f,e[10]=l*h}else if(t.order==="YXZ"){let _=h*p,x=h*g,M=f*p,w=f*g;e[0]=_+w*u,e[4]=M*u-x,e[8]=l*f,e[1]=l*g,e[5]=l*p,e[9]=-u,e[2]=x*u-M,e[6]=w+_*u,e[10]=l*h}else if(t.order==="ZXY"){let _=h*p,x=h*g,M=f*p,w=f*g;e[0]=_-w*u,e[4]=-l*g,e[8]=M+x*u,e[1]=x+M*u,e[5]=l*p,e[9]=w-_*u,e[2]=-l*f,e[6]=u,e[10]=l*h}else if(t.order==="ZYX"){let _=l*p,x=l*g,M=u*p,w=u*g;e[0]=h*p,e[4]=M*f-x,e[8]=_*f+w,e[1]=h*g,e[5]=w*f+_,e[9]=x*f-M,e[2]=-f,e[6]=u*h,e[10]=l*h}else if(t.order==="YZX"){let _=l*h,x=l*f,M=u*h,w=u*f;e[0]=h*p,e[4]=w-_*g,e[8]=M*g+x,e[1]=g,e[5]=l*p,e[9]=-u*p,e[2]=-f*p,e[6]=x*g+M,e[10]=_-w*g}else if(t.order==="XZY"){let _=l*h,x=l*f,M=u*h,w=u*f;e[0]=h*p,e[4]=-g,e[8]=f*p,e[1]=_*g+w,e[5]=l*p,e[9]=x*g-M,e[2]=M*g-x,e[6]=u*p,e[10]=w*g+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,yd)}lookAt(t,e,i){let r=this.elements;return yn.subVectors(t,e),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),gi.crossVectors(i,yn),gi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),gi.crossVectors(i,yn)),gi.normalize(),mo.crossVectors(yn,gi),r[0]=gi.x,r[4]=mo.x,r[8]=yn.x,r[1]=gi.y,r[5]=mo.y,r[9]=yn.y,r[2]=gi.z,r[6]=mo.z,r[10]=yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],u=i[4],h=i[8],f=i[12],p=i[1],g=i[5],_=i[9],x=i[13],M=i[2],w=i[6],y=i[10],v=i[14],P=i[3],N=i[7],I=i[11],D=i[15],A=r[0],S=r[4],R=r[8],z=r[12],F=r[1],Y=r[5],q=r[9],U=r[13],J=r[2],et=r[6],st=r[10],K=r[14],ot=r[3],it=r[7],ut=r[11],It=r[15];return o[0]=l*A+u*F+h*J+f*ot,o[4]=l*S+u*Y+h*et+f*it,o[8]=l*R+u*q+h*st+f*ut,o[12]=l*z+u*U+h*K+f*It,o[1]=p*A+g*F+_*J+x*ot,o[5]=p*S+g*Y+_*et+x*it,o[9]=p*R+g*q+_*st+x*ut,o[13]=p*z+g*U+_*K+x*It,o[2]=M*A+w*F+y*J+v*ot,o[6]=M*S+w*Y+y*et+v*it,o[10]=M*R+w*q+y*st+v*ut,o[14]=M*z+w*U+y*K+v*It,o[3]=P*A+N*F+I*J+D*ot,o[7]=P*S+N*Y+I*et+D*it,o[11]=P*R+N*q+I*st+D*ut,o[15]=P*z+N*U+I*K+D*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[12],l=t[1],u=t[5],h=t[9],f=t[13],p=t[2],g=t[6],_=t[10],x=t[14],M=t[3],w=t[7],y=t[11],v=t[15],P=h*x-f*_,N=u*x-f*g,I=u*_-h*g,D=l*x-f*p,A=l*_-h*p,S=l*g-u*p;return e*(w*P-y*N+v*I)-i*(M*P-y*D+v*A)+r*(M*N-w*D+v*S)-o*(M*I-w*A+y*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[1],l=t[5],u=t[9],h=t[2],f=t[6],p=t[10];return e*(l*p-u*f)-i*(o*p-u*h)+r*(o*f-l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],u=t[5],h=t[6],f=t[7],p=t[8],g=t[9],_=t[10],x=t[11],M=t[12],w=t[13],y=t[14],v=t[15],P=e*u-i*l,N=e*h-r*l,I=e*f-o*l,D=i*h-r*u,A=i*f-o*u,S=r*f-o*h,R=p*w-g*M,z=p*y-_*M,F=p*v-x*M,Y=g*y-_*w,q=g*v-x*w,U=_*v-x*y,J=P*U-N*q+I*Y+D*F-A*z+S*R;if(J===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/J;return t[0]=(u*U-h*q+f*Y)*et,t[1]=(r*q-i*U-o*Y)*et,t[2]=(w*S-y*A+v*D)*et,t[3]=(_*A-g*S-x*D)*et,t[4]=(h*F-l*U-f*z)*et,t[5]=(e*U-r*F+o*z)*et,t[6]=(y*I-M*S-v*N)*et,t[7]=(p*S-_*I+x*N)*et,t[8]=(l*q-u*F+f*R)*et,t[9]=(i*F-e*q-o*R)*et,t[10]=(M*A-w*I+v*P)*et,t[11]=(g*I-p*A-x*P)*et,t[12]=(u*z-l*Y-h*R)*et,t[13]=(e*Y-i*z+r*R)*et,t[14]=(w*N-M*D-y*P)*et,t[15]=(p*D-g*N+_*P)*et,this}scale(t){let e=this.elements,i=t.x,r=t.y,o=t.z;return e[0]*=i,e[4]*=r,e[8]*=o,e[1]*=i,e[5]*=r,e[9]*=o,e[2]*=i,e[6]*=r,e[10]*=o,e[3]*=i,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),o=1-i,l=t.x,u=t.y,h=t.z,f=o*l,p=o*u;return this.set(f*l+i,f*u-r*h,f*h+r*u,0,f*u+r*h,p*u+i,p*h-r*l,0,f*h-r*u,p*h+r*l,o*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,o,l){return this.set(1,i,o,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,o=e._x,l=e._y,u=e._z,h=e._w,f=o+o,p=l+l,g=u+u,_=o*f,x=o*p,M=o*g,w=l*p,y=l*g,v=u*g,P=h*f,N=h*p,I=h*g,D=i.x,A=i.y,S=i.z;return r[0]=(1-(w+v))*D,r[1]=(x+I)*D,r[2]=(M-N)*D,r[3]=0,r[4]=(x-I)*A,r[5]=(1-(_+v))*A,r[6]=(y+P)*A,r[7]=0,r[8]=(M+N)*S,r[9]=(y-P)*S,r[10]=(1-(_+w))*S,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let l=ls.set(r[0],r[1],r[2]).length(),u=ls.set(r[4],r[5],r[6]).length(),h=ls.set(r[8],r[9],r[10]).length();o<0&&(l=-l),Ln.copy(this);let f=1/l,p=1/u,g=1/h;return Ln.elements[0]*=f,Ln.elements[1]*=f,Ln.elements[2]*=f,Ln.elements[4]*=p,Ln.elements[5]*=p,Ln.elements[6]*=p,Ln.elements[8]*=g,Ln.elements[9]*=g,Ln.elements[10]*=g,e.setFromRotationMatrix(Ln),i.x=l,i.y=u,i.z=h,this}makePerspective(t,e,i,r,o,l,u=Cn,h=!1){let f=this.elements,p=2*o/(e-t),g=2*o/(i-r),_=(e+t)/(e-t),x=(i+r)/(i-r),M,w;if(h)M=o/(l-o),w=l*o/(l-o);else if(u===Cn)M=-(l+o)/(l-o),w=-2*l*o/(l-o);else if(u===bs)M=-l/(l-o),w=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=_,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=M,f[14]=w,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,r,o,l,u=Cn,h=!1){let f=this.elements,p=2/(e-t),g=2/(i-r),_=-(e+t)/(e-t),x=-(i+r)/(i-r),M,w;if(h)M=1/(l-o),w=l/(l-o);else if(u===Cn)M=-2/(l-o),w=-(l+o)/(l-o);else if(u===bs)M=-1/(l-o),w=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return f[0]=p,f[4]=0,f[8]=0,f[12]=_,f[1]=0,f[5]=g,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=M,f[14]=w,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ls=new W,Ln=new Pe,xd=new W(0,0,0),yd=new W(1,1,1),gi=new W,mo=new W,yn=new W,Mh=new Pe,Sh=new cn,In=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,o=r[0],l=r[4],u=r[8],h=r[1],f=r[5],p=r[9],g=r[2],_=r[6],x=r[10];switch(e){case"XYZ":this._y=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(Se(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(h,o));break;case"ZYX":this._y=Math.asin(-Se(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(h,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(u,x));break;case"XZY":this._z=Math.asin(-Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-p,x),this._y=0);break;default:me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Es=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,bh=new W,cs=new cn,ei=new Pe,go=new W,$s=new W,Md=new W,Sd=new cn,Th=new W(1,0,0),wh=new W(0,1,0),Ah=new W(0,0,1),Eh={type:"added"},bd={type:"removed"},hs={type:"childadded",child:null},kl={type:"childremoved",child:null},Gl=!0,Vl=!0,un=class n extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new In,i=new cn,r=new W(1,1,1);function o(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new ve}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Gl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new Es,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Ah,t)}translateOnAxis(t,e){return bh.copy(t).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Ah,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?go.copy(t):go.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt($s,go,this.up):ei.lookAt(go,$s,this.up),this.quaternion.setFromRotationMatrix(ei),r&&(ei.extractRotation(r.matrixWorld),cs.setFromRotationMatrix(ei),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eh),hs.child=t,this.dispatchEvent(hs),hs.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bd),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eh),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*r,o[13]+=i-o[1]*e-o[5]*i-o[9]*r,o[14]+=r-o[2]*e-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(u=>({...u})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(u,h){return u[h.uuid]===void 0&&(u[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let h=u.shapes;if(Array.isArray(h))for(let f=0,p=h.length;f<p;f++){let g=h[f];o(t.shapes,g)}else o(t.shapes,h)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let h=0,f=this.material.length;h<f;h++)u.push(o(t.materials,this.material[h]));r.material=u}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let u=0;u<this.children.length;u++)r.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let u=0;u<this.animations.length;u++){let h=this.animations[u];r.animations.push(o(t.animations,h))}}if(e){let u=l(t.geometries),h=l(t.materials),f=l(t.textures),p=l(t.images),g=l(t.shapes),_=l(t.skeletons),x=l(t.animations),M=l(t.nodes);u.length>0&&(i.geometries=u),h.length>0&&(i.materials=h),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),g.length>0&&(i.shapes=g),_.length>0&&(i.skeletons=_),x.length>0&&(i.animations=x),M.length>0&&(i.nodes=M)}return i.object=r,i;function l(u){let h=[];for(let f in u){let p=u[f];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=t}};un.DEFAULT_UP=new W(0,1,0);var Le=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Td={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,o=null,l=null,u=this._targetRay,h=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(let w of t.hand.values()){let y=e.getJointPose(w,i),v=this._getHandJoint(f,w);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let p=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],_=p.position.distanceTo(g.position),x=.02,M=.005;f.inputState.pinching&&_>x+M?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&_<=x-M&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));u!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(Td)))}return u!==null&&(u.visible=r!==null),h!==null&&(h.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Le;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ui={h:0,s:0,l:0};function Hl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ge=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Ae.workingColorSpace){if(t=Xc(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,l=2*i-o;this.r=Hl(l,o,t+1/3),this.g=Hl(l,o,t),this.b=Hl(l,o,t-1/3)}return Ae.colorSpaceToWorking(this,r),this}setStyle(t,e=Xe){function i(o){o!==void 0&&parseFloat(o)<1&&me("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=r[1],u=r[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(u))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:me("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(o,16),e);me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return Ae.workingToColorSpace(en.copy(this),t),Math.round(Se(en.r*255,0,255))*65536+Math.round(Se(en.g*255,0,255))*256+Math.round(Se(en.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(en.copy(this),e);let i=en.r,r=en.g,o=en.b,l=Math.max(i,r,o),u=Math.min(i,r,o),h,f,p=(u+l)/2;if(u===l)h=0,f=0;else{let g=l-u;switch(f=p<=.5?g/(l+u):g/(2-l-u),l){case i:h=(r-o)/g+(r<o?6:0);break;case r:h=(o-i)/g+2;break;case o:h=(i-r)/g+4;break}h/=6}return t.h=h,t.s=f,t.l=p,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=Xe){Ae.workingToColorSpace(en.copy(this),t);let e=en.r,i=en.g,r=en.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(Ui),Dn.s===0&&(Dn.h=Ui.h),Ui.s===0&&(Ui.h=Dn.h);let i=sr(Dn.h,Ui.h,e),r=sr(Dn.s,Ui.s,e),o=sr(Dn.l,Ui.l,e);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*r,this.g=o[1]*e+o[4]*i+o[7]*r,this.b=o[2]*e+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new ge;ge.NAMES=Fu;var Mi=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Nn=new W,ni=new W,Xl=new W,ii=new W,us=new W,fs=new W,Ph=new W,Wl=new W,Yl=new W,ql=new W,Zl=new Ne,Jl=new Ne,$l=new Ne,fr=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Nn.subVectors(t,e),r.cross(Nn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,i,r,o){Nn.subVectors(r,e),ni.subVectors(i,e),Xl.subVectors(t,e);let l=Nn.dot(Nn),u=Nn.dot(ni),h=Nn.dot(Xl),f=ni.dot(ni),p=ni.dot(Xl),g=l*f-u*u;if(g===0)return o.set(0,0,0),null;let _=1/g,x=(f*h-u*p)*_,M=(l*p-u*h)*_;return o.set(1-x-M,M,x)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,i,r,o,l,u,h){return this.getBarycoord(t,e,i,r,ii)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(o,ii.x),h.addScaledVector(l,ii.y),h.addScaledVector(u,ii.z),h)}static getInterpolatedAttribute(t,e,i,r,o,l){return Zl.setScalar(0),Jl.setScalar(0),$l.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,i),$l.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(Zl,o.x),l.addScaledVector(Jl,o.y),l.addScaledVector($l,o.z),l}static isFrontFacing(t,e,i,r){return Nn.subVectors(i,e),ni.subVectors(t,e),Nn.cross(ni).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Nn.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,o=this.c,l,u;us.subVectors(r,i),fs.subVectors(o,i),Wl.subVectors(t,i);let h=us.dot(Wl),f=fs.dot(Wl);if(h<=0&&f<=0)return e.copy(i);Yl.subVectors(t,r);let p=us.dot(Yl),g=fs.dot(Yl);if(p>=0&&g<=p)return e.copy(r);let _=h*g-p*f;if(_<=0&&h>=0&&p<=0&&h-p>0)return l=h/(h-p),e.copy(i).addScaledVector(us,l);ql.subVectors(t,o);let x=us.dot(ql),M=fs.dot(ql);if(M>=0&&x<=M)return e.copy(o);let w=x*f-h*M;if(w<=0&&f>=0&&M<=0)return u=f/(f-M),e.copy(i).addScaledVector(fs,u);let y=p*M-x*g;if(y<=0&&g-p>=0&&x-M>=0)return Ph.subVectors(o,r),u=(g-p)/(g-p+(x-M)),e.copy(r).addScaledVector(Ph,u);let v=1/(y+w+_);return l=w*v,u=_*v,e.copy(i).addScaledVector(us,l).addScaledVector(fs,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,u=o.count;l<u;l++)t.isMesh===!0?t.getVertexPosition(l,On):On.fromBufferAttribute(o,l),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_o.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_o.copy(i.boundingBox)),_o.applyMatrix4(t.matrixWorld),this.union(_o)}let r=t.children;for(let o=0,l=r.length;o<l;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ks),xo.subVectors(this.max,Ks),ds.subVectors(t.a,Ks),ps.subVectors(t.b,Ks),ms.subVectors(t.c,Ks),!Kl(wd,ds,ps,ms,xo)))return!1;_i.subVectors(ps,ds),xi.subVectors(ms,ps),Bi.subVectors(ds,ms);let e=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Bi.z,Bi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Bi.z,0,-Bi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Bi.y,Bi.x,0];return Kl(e,ds,ps,ms,xo)?(yo.crossVectors(_i,xi),e=[yo.x,yo.y,yo.z],Kl(e,ds,ps,ms,xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},si=[new W,new W,new W,new W,new W,new W,new W,new W],On=new W,_o=new Wn,ds=new W,ps=new W,ms=new W,_i=new W,xi=new W,Bi=new W,Ks=new W,xo=new W,yo=new W,zi=new W,wd=[1,0,0,0,1,0,0,0,1];function Kl(n,t,e,i,r){for(let o=0,l=n.length-3;o<=l;o+=3){zi.fromArray(n,o);let u=r.x*Math.abs(zi.x)+r.y*Math.abs(zi.y)+r.z*Math.abs(zi.z),h=t.dot(zi),f=e.dot(zi),p=i.dot(zi);if(Math.max(-Math.max(h,f,p),Math.min(h,f,p))>u)return!1}return!0}var He=new W,vo=new Ct,Ad=0,an=class extends Fn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cu,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=t!==void 0?Wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ou(t,this.array)}};var Cs=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Is=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var xe=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ed=new Wn,js=new W,jl=new W,Si=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ed.setFromPoints(t).getCenter(i);let r=0;for(let o=0,l=t.length;o<l;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);let e=js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(js,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(jl)),this.expandByPoint(js.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pd=0,Pn=new Pe,Ql=new un,gs=new W,vn=new Wn,Qs=new Wn,kn=new W,Mo=new W,So=new W,ke=class n extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kf(t)?Is:Cs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new ve().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Pn.makeRotationFromQuaternion(t),this.applyMatrix4(Pn),this}rotateX(t){return Pn.makeRotationX(t),this.applyMatrix4(Pn),this}rotateY(t){return Pn.makeRotationY(t),this.applyMatrix4(Pn),this}rotateZ(t){return Pn.makeRotationZ(t),this.applyMatrix4(Pn),this}translate(t,e,i){return Pn.makeTranslation(t,e,i),this.applyMatrix4(Pn),this}scale(t,e,i){return Pn.makeScale(t,e,i),this.applyMatrix4(Pn),this}lookAt(t){return Ql.lookAt(t),Ql.updateMatrix(),this.applyMatrix4(Ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let l=t[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new xe(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let o=e[i];vn.setFromBufferAttribute(o),this.morphTargetsRelative?(Mo.addVectors(this.boundingBox.min,vn.min),So.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Mo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let o=0,l=e.length;o<l;o++){let u=e[o];Qs.setFromBufferAttribute(u),this.morphTargetsRelative?(Mo.addVectors(vn.min,Qs.min),So.addVectors(vn.max,Qs.max),vn.expandByPoint(Mo),vn.expandByPoint(So)):(vn.expandByPoint(Qs.min),vn.expandByPoint(Qs.max))}vn.getCenter(i);let r=0;for(let o=0,l=t.count;o<l;o++)kn.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(kn));if(e)for(let o=0,l=e.length;o<l;o++){let u=e[o],h=this.morphTargetsRelative;for(let f=0,p=u.count;f<p;f++)kn.fromBufferAttribute(u,f),h&&(gs.fromBufferAttribute(t,f),kn.add(gs)),r=Math.max(r,i.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,o=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));let u=[],h=[],f=new Uint8Array(i.count);for(let z=0;z<i.count;z++)u[z]=new W,h[z]=new W;let p=new W,g=new W,_=new W,x=new Ct,M=new Ct,w=new Ct,y=new W,v=new W;function P(z,F,Y){f[z]=f[F]=f[Y]=1,p.fromBufferAttribute(i,z),g.fromBufferAttribute(i,F),_.fromBufferAttribute(i,Y),x.fromBufferAttribute(o,z),M.fromBufferAttribute(o,F),w.fromBufferAttribute(o,Y),g.sub(p),_.sub(p),M.sub(x),w.sub(x);let q=1/(M.x*w.y-w.x*M.y);isFinite(q)&&(y.copy(g).multiplyScalar(w.y).addScaledVector(_,-M.y).multiplyScalar(q),v.copy(_).multiplyScalar(M.x).addScaledVector(g,-w.x).multiplyScalar(q),u[z].add(y),u[F].add(y),u[Y].add(y),h[z].add(v),h[F].add(v),h[Y].add(v))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let z=0,F=N.length;z<F;++z){let Y=N[z],q=Y.start,U=Y.count;for(let J=q,et=Math.min(t.count,q+U);J<et;J+=3)P(t.getX(J+0),t.getX(J+1),t.getX(J+2))}let I=new W,D=new W,A=new W,S=new W;function R(z){A.fromBufferAttribute(r,z),S.copy(A);let F=u[z];I.copy(F),I.sub(A.multiplyScalar(A.dot(F))).normalize(),I.lengthSq()===0&&(Math.abs(S.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(S,I).normalize()),D.crossVectors(S,F);let q=D.dot(h[z])<0?-1:1;l.setXYZW(z,I.x,I.y,I.z,q)}for(let z=0,F=i.count;z<F;++z)f[z]&&R(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let _=0,x=i.count;_<x;_++)i.setXYZ(_,0,0,0);let r=new W,o=new W,l=new W,u=new W,h=new W,f=new W,p=new W,g=new W;if(t)for(let _=0,x=t.count;_<x;_+=3){let M=t.getX(_+0),w=t.getX(_+1),y=t.getX(_+2);r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,w),l.fromBufferAttribute(e,y),p.subVectors(l,o),g.subVectors(r,o),p.cross(g),u.fromBufferAttribute(i,M),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,y),u.add(p),h.add(p),f.add(p),i.setXYZ(M,u.x,u.y,u.z),i.setXYZ(w,h.x,h.y,h.z),i.setXYZ(y,f.x,f.y,f.z)}else for(let _=0,x=e.count;_<x;_+=3)r.fromBufferAttribute(e,_+0),o.fromBufferAttribute(e,_+1),l.fromBufferAttribute(e,_+2),p.subVectors(l,o),g.subVectors(r,o),p.cross(g),i.setXYZ(_+0,p.x,p.y,p.z),i.setXYZ(_+1,p.x,p.y,p.z),i.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(u,h){let f=u.array,p=u.itemSize,g=u.normalized,_=new f.constructor(h.length*p),x=0,M=0;for(let w=0,y=h.length;w<y;w++){u.isInterleavedBufferAttribute?x=h[w]*u.data.stride+u.offset:x=h[w]*p;for(let v=0;v<p;v++)_[M++]=f[x++]}return new an(_,p,g)}if(this.index===null)return me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let u in r){let h=r[u],f=t(h,i);e.setAttribute(u,f)}let o=this.morphAttributes;for(let u in o){let h=[],f=o[u];for(let p=0,g=f.length;p<g;p++){let _=f[p],x=t(_,i);h.push(x)}e.morphAttributes[u]=h}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let u=0,h=l.length;u<h;u++){let f=l[u];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let f in h)h[f]!==void 0&&(t[f]=h[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let f=i[h];t.data.attributes[h]=f.toJSON(t.data)}let r={},o=!1;for(let h in this.morphAttributes){let f=this.morphAttributes[h],p=[];for(let g=0,_=f.length;g<_;g++){let x=f[g];p.push(x.toJSON(t.data))}p.length>0&&(r[h]=p,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere=u.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let f in r){let p=r[f];this.setAttribute(f,p.clone(e))}let o=t.morphAttributes;for(let f in o){let p=[],g=o[f];for(let _=0,x=g.length;_<x;_++)p.push(g[_].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let f=0,p=l.length;f<p;f++){let g=l[f];this.addGroup(g.start,g.count,g.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tc=new W,Cd=new W,Id=new ve,on=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=tc.subVectors(i,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(tc),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(r,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Id.getNormalMatrix(t),r=this.coplanarPoint(tc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rd=0,Yn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Bs,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Tc,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ge(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xo,this.stencilZFail=Xo,this.stencilZPass=Xo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){me(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let l=[];for(let u in o){let h=o[u];delete h.metadata,l.push(h)}return l}if(e){let o=r(t.textures),l=r(t.images);o.length>0&&(i.textures=o),l.length>0&&(i.images=l)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ge().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new on().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ct().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ri=new W,ec=new W,bo=new W,To=new W,Hi=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){ec.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),To.copy(this.origin).sub(ec);let o=t.distanceTo(e)*.5,l=-this.direction.dot(bo),u=To.dot(this.direction),h=-To.dot(bo),f=To.lengthSq(),p=Math.abs(1-l*l),g,_,x,M;if(p>0)if(g=l*h-u,_=l*u-h,M=o*p,g>=0)if(_>=-M)if(_<=M){let w=1/p;g*=w,_*=w,x=g*(g+l*_+2*u)+_*(l*g+_+2*h)+f}else _=o,g=Math.max(0,-(l*_+u)),x=-g*g+_*(_+2*h)+f;else _=-o,g=Math.max(0,-(l*_+u)),x=-g*g+_*(_+2*h)+f;else _<=-M?(g=Math.max(0,-(-l*o+u)),_=g>0?-o:Math.min(Math.max(-o,-h),o),x=-g*g+_*(_+2*h)+f):_<=M?(g=0,_=Math.min(Math.max(-o,-h),o),x=_*(_+2*h)+f):(g=Math.max(0,-(l*o+u)),_=g>0?o:Math.min(Math.max(-o,-h),o),x=-g*g+_*(_+2*h)+f);else _=l>0?-o:o,g=Math.max(0,-(l*_+u)),x=-g*g+_*(_+2*h)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(ec).addScaledVector(bo,_),x}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);let i=ri.dot(this.direction),r=ri.dot(ri)-i*i,o=t.radius*t.radius;if(r>o)return null;let l=Math.sqrt(o-r),u=i-l,h=i+l;return h<0?null:u<0?this.at(h,e):this.at(u,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,o,l,u,h,f=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return f>=0?(i=(t.min.x-_.x)*f,r=(t.max.x-_.x)*f):(i=(t.max.x-_.x)*f,r=(t.min.x-_.x)*f),p>=0?(o=(t.min.y-_.y)*p,l=(t.max.y-_.y)*p):(o=(t.max.y-_.y)*p,l=(t.min.y-_.y)*p),i>l||o>r||((o>i||isNaN(i))&&(i=o),(l<r||isNaN(r))&&(r=l),g>=0?(u=(t.min.z-_.z)*g,h=(t.max.z-_.z)*g):(u=(t.max.z-_.z)*g,h=(t.min.z-_.z)*g),i>h||u>r)||((u>i||i!==i)&&(i=u),(h<r||r!==r)&&(r=h),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,i,r,o){let l=this.origin,u=this.direction,h=u.x,f=u.y,p=u.z,g=t.x-l.x,_=t.y-l.y,x=t.z-l.z,M=e.x-l.x,w=e.y-l.y,y=e.z-l.z,v=i.x-l.x,P=i.y-l.y,N=i.z-l.z,I=Math.abs(h),D=Math.abs(f),A=Math.abs(p),S,R,z,F,Y,q,U,J,et,st,K,ot;if(I>=D&&I>=A?(z=h,q=g,et=M,ot=v,h>=0?(S=f,R=p,F=_,Y=x,U=w,J=y,st=P,K=N):(S=p,R=f,F=x,Y=_,U=y,J=w,st=N,K=P)):D>=A?(z=f,q=_,et=w,ot=P,f>=0?(S=p,R=h,F=x,Y=g,U=y,J=M,st=N,K=v):(S=h,R=p,F=g,Y=x,U=M,J=y,st=v,K=N)):(z=p,q=x,et=y,ot=N,p>=0?(S=h,R=f,F=g,Y=_,U=M,J=w,st=v,K=P):(S=f,R=h,F=_,Y=g,U=w,J=M,st=P,K=v)),z===0)return null;let it=S/z,ut=R/z,It=1/z,Ft=F-it*q,nt=Y-ut*q,Z=U-it*et,Mt=J-ut*et,Rt=st-it*ot,Xt=K-ut*ot,Et=Rt*Mt-Xt*Z,Vt=Ft*Xt-nt*Rt,se=Z*nt-Mt*Ft;if(r){if(Et<0||Vt<0||se<0)return null}else if((Et<0||Vt<0||se<0)&&(Et>0||Vt>0||se>0))return null;let Pt=Et+Vt+se;if(Pt===0)return null;let zt=It*(Et*q+Vt*et+se*ot);return(Pt>0?zt<0:zt>0)?null:this.at(zt/Pt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ia=class extends Yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ch=new Pe,ki=new Hi,wo=new Si,Ih=new W,Ao=new W,Eo=new W,Po=new W,Rh=new W,Lh=new W,Dh=new W,Co=new Ct,Io=new Ct,Ro=new Ct,nc=new Ne,Lo=new Ne,Nh=new W,Do=new W,Ce=class extends un{constructor(t=new ke,e=new ia){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let u=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,o=r.attributes[t],l=r.morphAttributes[t],u=r.morphTargetsRelative;i.fromBufferAttribute(o,e);let h=this.morphTargetInfluences;if(l&&h){Lo.setScalar(0);for(let f=0,p=l.length;f<p;f++){let g=h[f];g!==0&&(nc.fromBufferAttribute(l[f],e),u?Lo.addScaledVector(nc,g):Lo.addScaledVector(nc.sub(i),g))}i.add(Lo)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(o),ki.copy(t.ray).recast(t.near),!(wo.containsPoint(ki.origin)===!1&&(ki.intersectSphere(wo,Ih)===null||ki.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Ch.copy(o).invert(),ki.copy(t.ray).applyMatrix4(Ch),!(i.boundingBox!==null&&ki.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,i){let r,o=this.geometry,l=this.material,u=o.index,h=o.attributes.position,f=o.attributes.uv,p=o.attributes.uv1,g=o.attributes.normal,_=o.groups,x=o.drawRange;if(u!==null)if(Array.isArray(l))for(let M=0,w=_.length;M<w;M++){let y=_[M],v=l[y.materialIndex],P=Math.max(y.start,x.start),N=Math.min(u.count,Math.min(y.start+y.count,x.start+x.count));for(let I=P,D=N;I<D;I+=3){let A=u.getX(I),S=u.getX(I+1),R=u.getX(I+2);r=No(this,v,t,i,f,p,g,A,S,R),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let M=Math.max(0,x.start),w=Math.min(u.count,x.start+x.count);for(let y=M,v=w;y<v;y+=3){let P=u.getX(y),N=u.getX(y+1),I=u.getX(y+2);r=No(this,l,t,i,f,p,g,P,N,I),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}else if(h!==void 0)if(Array.isArray(l))for(let M=0,w=_.length;M<w;M++){let y=_[M],v=l[y.materialIndex],P=Math.max(y.start,x.start),N=Math.min(h.count,Math.min(y.start+y.count,x.start+x.count));for(let I=P,D=N;I<D;I+=3){let A=I,S=I+1,R=I+2;r=No(this,v,t,i,f,p,g,A,S,R),r&&(r.faceIndex=Math.floor(I/3),r.face.materialIndex=y.materialIndex,e.push(r))}}else{let M=Math.max(0,x.start),w=Math.min(h.count,x.start+x.count);for(let y=M,v=w;y<v;y+=3){let P=y,N=y+1,I=y+2;r=No(this,l,t,i,f,p,g,P,N,I),r&&(r.faceIndex=Math.floor(y/3),e.push(r))}}}};function Ld(n,t,e,i,r,o,l,u){let h;if(t.side===Ke?h=i.intersectTriangle(l,o,r,!0,u):h=i.intersectTriangle(r,o,l,t.side===Jn,u),h===null)return null;Do.copy(u),Do.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(Do);return f<e.near||f>e.far?null:{distance:f,point:Do.clone(),object:n}}function No(n,t,e,i,r,o,l,u,h,f){n.getVertexAttribute("position",u,Ao),n.getVertexAttribute("position",h,Eo),n.getVertexAttribute("position",f,Po);let p=Ld(n,t,e,i,Ao,Eo,Po,Nh);if(p){let g=new W;fr.getBarycoord(Nh,Ao,Eo,Po,g),r&&(n.getVertexAttribute("uv",u,Co),n.getVertexAttribute("uv",h,Io),n.getVertexAttribute("uv",f,Ro),p.uv=new Ct().addScaledVector(Co,g.x).addScaledVector(Io,g.y).addScaledVector(Ro,g.z)),o&&(n.getVertexAttribute("uv1",u,Co),n.getVertexAttribute("uv1",h,Io),n.getVertexAttribute("uv1",f,Ro),p.uv1=new Ct().addScaledVector(Co,g.x).addScaledVector(Io,g.y).addScaledVector(Ro,g.z)),l&&(n.getVertexAttribute("normal",u,Rh),n.getVertexAttribute("normal",h,Lh),n.getVertexAttribute("normal",f,Dh),p.normal=new W().addScaledVector(Rh,g.x).addScaledVector(Lh,g.y).addScaledVector(Dh,g.z),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let _={a:u,b:h,c:f,normal:new W,materialIndex:0};fr.getNormal(Ao,Eo,Po,_.normal),p.face=_,p.barycoord=g}return p}var dr=class extends hn{constructor(t=null,e=1,i=1,r,o,l,u,h,f=ze,p=ze,g,_){super(null,l,u,h,f,p,r,o,g,_),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rs=class extends an{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new Pe,Oh=new Pe,Oo=[],Fh=new Wn,Dd=new Pe,tr=new Ce,er=new Si,Xi=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Dd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),Fh.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(Fh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,_s),er.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,l=t*o+1;for(let u=0;u<i.length;u++)i[u]=r[l+u]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(i),t.ray.intersectsSphere(er)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,_s),Oh.multiplyMatrices(i,_s),tr.matrixWorld=Oh,tr.raycast(t,Oo);for(let l=0,u=Oo.length;l<u;l++){let h=Oo[l];h.instanceId=o,h.object=this,e.push(h)}Oo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(r*this.count),r,this.count,Ia,pn));let o=this.morphTexture.source.data.data,l=0;for(let f=0;f<i.length;f++)l+=i[f];let u=this.geometry.morphTargetsRelative?1:1-l,h=r*t;return o[h]=u,o.set(i,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Gi=new Si,Nd=new Ct(.5,.5),Fo=new W,bi=class{constructor(t=new on,e=new on,i=new on,r=new on,o=new on,l=new on){this.planes=[t,e,i,r,o,l]}set(t,e,i,r,o,l){let u=this.planes;return u[0].copy(t),u[1].copy(e),u[2].copy(i),u[3].copy(r),u[4].copy(o),u[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Cn,i=!1){let r=this.planes,o=t.elements,l=o[0],u=o[1],h=o[2],f=o[3],p=o[4],g=o[5],_=o[6],x=o[7],M=o[8],w=o[9],y=o[10],v=o[11],P=o[12],N=o[13],I=o[14],D=o[15];if(r[0].setComponents(f-l,x-p,v-M,D-P).normalize(),r[1].setComponents(f+l,x+p,v+M,D+P).normalize(),r[2].setComponents(f+u,x+g,v+w,D+N).normalize(),r[3].setComponents(f-u,x-g,v-w,D-N).normalize(),i)r[4].setComponents(h,_,y,I).normalize(),r[5].setComponents(f-h,x-_,v-y,D-I).normalize();else if(r[4].setComponents(f-h,x-_,v-y,D-I).normalize(),e===Cn)r[5].setComponents(f+h,x+_,v+y,D+I).normalize();else if(e===bs)r[5].setComponents(h,_,y,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){Gi.center.set(0,0,0);let e=Nd.distanceTo(t.center);return Gi.radius=.7071067811865476+e,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Fo.x=r.normal.x>0?t.max.x:t.min.x,Fo.y=r.normal.y>0?t.max.y:t.min.y,Fo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uh=new Pe,sa=class n{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];Uh.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new bi),i[r].setFromProjectionMatrix(Uh,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new bi),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var pr=class extends hn{constructor(t=[],e=fi,i,r,o,l,u,h,f,p){super(t,e,i,r,o,l,u,h,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ai=class extends hn{constructor(t,e,i,r,o,l,u,h,f){super(t,e,i,r,o,l,u,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends hn{constructor(t,e,i=Un,r,o,l,u=ze,h=ze,f,p=Xn,g=1){if(p!==Xn&&p!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let _={width:t,height:e,depth:g};super(_,r,o,l,u,h,p,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mr=class extends li{constructor(t,e=Un,i=fi,r,o,l=ze,u=ze,h,f=Xn){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,i,r,o,l,u,h,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gr=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ti=class n extends ke{constructor(t=1,e=1,i=1,r=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:o,depthSegments:l};let u=this;r=Math.floor(r),o=Math.floor(o),l=Math.floor(l);let h=[],f=[],p=[],g=[],_=0,x=0;M("z","y","x",-1,-1,i,e,t,l,o,0),M("z","y","x",1,-1,i,e,-t,l,o,1),M("x","z","y",1,1,t,i,e,r,l,2),M("x","z","y",1,-1,t,i,-e,r,l,3),M("x","y","z",1,-1,t,e,i,r,o,4),M("x","y","z",-1,-1,t,e,-i,r,o,5),this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(g,2));function M(w,y,v,P,N,I,D,A,S,R,z){let F=I/S,Y=D/R,q=I/2,U=D/2,J=A/2,et=S+1,st=R+1,K=0,ot=0,it=new W;for(let ut=0;ut<st;ut++){let It=ut*Y-U;for(let Ft=0;Ft<et;Ft++){let nt=Ft*F-q;it[w]=nt*P,it[y]=It*N,it[v]=J,f.push(it.x,it.y,it.z),it[w]=0,it[y]=0,it[v]=A>0?1:-1,p.push(it.x,it.y,it.z),g.push(Ft/S),g.push(1-ut/R),K+=1}}for(let ut=0;ut<R;ut++)for(let It=0;It<S;It++){let Ft=_+It+et*ut,nt=_+It+et*(ut+1),Z=_+(It+1)+et*(ut+1),Mt=_+(It+1)+et*ut;h.push(Ft,nt,Mt),h.push(nt,Z,Mt),ot+=6}u.addGroup(x,ot,z),x+=ot,_+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_r=class n extends ke{constructor(t=1,e=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let l=[],u=[],h=[],f=[],p=e/2,g=Math.PI/2*t,_=e,x=2*g+_,M=i*2+o,w=r+1,y=new W,v=new W;for(let P=0;P<=M;P++){let N=0,I=0,D=0,A=0;if(P<=i){let z=P/i,F=z*Math.PI/2;I=-p-t*Math.cos(F),D=t*Math.sin(F),A=-t*Math.cos(F),N=z*g}else if(P<=i+o){let z=(P-i)/o;I=-p+z*e,D=t,A=0,N=g+z*_}else{let z=(P-i-o)/i,F=z*Math.PI/2;I=p+t*Math.sin(F),D=t*Math.cos(F),A=t*Math.sin(F),N=g+_+z*g}let S=Math.max(0,Math.min(1,N/x)),R=0;P===0?R=-.5/r:P===M&&(R=.5/r);for(let z=0;z<=r;z++){let F=z/r,Y=F*Math.PI*2,q=Math.sin(Y),U=Math.cos(Y);v.x=-D*U,v.y=I,v.z=D*q,u.push(v.x,v.y,v.z),y.set(-D*U,A,D*q),y.normalize(),h.push(y.x,y.y,y.z),f.push(F+R,S)}if(P>0){let z=(P-1)*w;for(let F=0;F<r;F++){let Y=z+F,q=z+F+1,U=P*w+F,J=P*w+F+1;l.push(Y,q,U),l.push(q,J,U)}}}this.setIndex(l),this.setAttribute("position",new xe(u,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},xr=class n extends ke{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let o=[],l=[],u=[],h=[],f=new W,p=new Ct;l.push(0,0,0),u.push(0,0,1),h.push(.5,.5);for(let g=0,_=3;g<=e;g++,_+=3){let x=i+g/e*r;f.x=t*Math.cos(x),f.y=t*Math.sin(x),l.push(f.x,f.y,f.z),u.push(0,0,1),p.x=(l[_]/t+1)/2,p.y=(l[_+1]/t+1)/2,h.push(p.x,p.y)}for(let g=1;g<=e;g++)o.push(g,g+1,0);this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wi=class n extends ke{constructor(t=1,e=1,i=1,r=32,o=1,l=!1,u=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:u,thetaLength:h};let f=this;r=Math.floor(r),o=Math.floor(o);let p=[],g=[],_=[],x=[],M=0,w=[],y=i/2,v=0;P(),l===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(p),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(x,2));function P(){let I=new W,D=new W,A=0,S=(e-t)/i;for(let R=0;R<=o;R++){let z=[],F=R/o,Y=F*(e-t)+t;for(let q=0;q<=r;q++){let U=q/r,J=U*h+u,et=Math.sin(J),st=Math.cos(J);D.x=Y*et,D.y=-F*i+y,D.z=Y*st,g.push(D.x,D.y,D.z),I.set(et,S,st).normalize(),_.push(I.x,I.y,I.z),x.push(U,1-F),z.push(M++)}w.push(z)}for(let R=0;R<r;R++)for(let z=0;z<o;z++){let F=w[z][R],Y=w[z+1][R],q=w[z+1][R+1],U=w[z][R+1];(t>0||z!==0)&&(p.push(F,Y,U),A+=3),(e>0||z!==o-1)&&(p.push(Y,q,U),A+=3)}f.addGroup(v,A,0),v+=A}function N(I){let D=M,A=new Ct,S=new W,R=0,z=I===!0?t:e,F=I===!0?1:-1;for(let q=1;q<=r;q++)g.push(0,y*F,0),_.push(0,F,0),x.push(.5,.5),M++;let Y=M;for(let q=0;q<=r;q++){let J=q/r*h+u,et=Math.cos(J),st=Math.sin(J);S.x=z*st,S.y=y*F,S.z=z*et,g.push(S.x,S.y,S.z),_.push(0,F,0),A.x=et*.5+.5,A.y=st*.5*F+.5,x.push(A.x,A.y),M++}for(let q=0;q<r;q++){let U=D+q,J=Y+q;I===!0?p.push(J,J+1,U):p.push(J+1,J,U),R+=3}f.addGroup(v,R,I===!0?1:2),v+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),o=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),o+=i.distanceTo(r),e.push(o),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,o=i.length,l;e?l=e:l=t*i[o-1];let u=0,h=o-1,f;for(;u<=h;)if(r=Math.floor(u+(h-u)/2),f=i[r]-l,f<0)u=r+1;else if(f>0)h=r-1;else{h=r;break}if(r=h,i[r]===l)return r/(o-1);let p=i[r],_=i[r+1]-p,x=(l-p)/_;return(r+x)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let l=this.getPoint(r),u=this.getPoint(o),h=e||(l.isVector2?new Ct:new W);return h.copy(u).sub(l).normalize(),h}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,r=[],o=[],l=[],u=new W,h=new Pe;for(let x=0;x<=t;x++){let M=x/t;r[x]=this.getTangentAt(M,new W)}o[0]=new W,l[0]=new W;let f=Number.MAX_VALUE,p=Math.abs(r[0].x),g=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=f&&(f=p,i.set(1,0,0)),g<=f&&(f=g,i.set(0,1,0)),_<=f&&i.set(0,0,1),u.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],u),l[0].crossVectors(r[0],o[0]);for(let x=1;x<=t;x++){if(o[x]=o[x-1].clone(),l[x]=l[x-1].clone(),u.crossVectors(r[x-1],r[x]),u.length()>Number.EPSILON){u.normalize();let M=Math.acos(Se(r[x-1].dot(r[x]),-1,1));o[x].applyMatrix4(h.makeRotationAxis(u,M))}l[x].crossVectors(r[x],o[x])}if(e===!0){let x=Math.acos(Se(o[0].dot(o[t]),-1,1));x/=t,r[0].dot(u.crossVectors(o[0],o[t]))>0&&(x=-x);for(let M=1;M<=t;M++)o[M].applyMatrix4(h.makeRotationAxis(r[M],x*M)),l[M].crossVectors(r[M],o[M])}return{tangents:r,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ls=class extends Mn{constructor(t=0,e=0,i=1,r=1,o=0,l=Math.PI*2,u=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=u,this.aRotation=h}getPoint(t,e=new Ct){let i=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(l?o=0:o=r),this.aClockwise===!0&&!l&&(o===r?o=-r:o=o-r);let u=this.aStartAngle+t*o,h=this.aX+this.xRadius*Math.cos(u),f=this.aY+this.yRadius*Math.sin(u);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=h-this.aX,x=f-this.aY;h=_*p-x*g+this.aX,f=_*g+x*p+this.aY}return i.set(h,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends Ls{constructor(t,e,i,r,o,l){super(t,e,i,i,r,o,l),this.isArcCurve=!0,this.type="ArcCurve"}};function Yc(){let n=0,t=0,e=0,i=0;function r(o,l,u,h){n=o,t=u,e=-3*o+3*l-2*u-h,i=2*o-2*l+u+h}return{initCatmullRom:function(o,l,u,h,f){r(l,u,f*(u-o),f*(h-l))},initNonuniformCatmullRom:function(o,l,u,h,f,p,g){let _=(l-o)/f-(u-o)/(f+p)+(u-l)/p,x=(u-l)/p-(h-l)/(p+g)+(h-u)/g;_*=p,x*=p,r(l,u,_,x)},calc:function(o){let l=o*o,u=l*o;return n+t*o+e*l+i*u}}}var Bh=new W,zh=new W,ic=new Yc,sc=new Yc,rc=new Yc,qn=class extends Mn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new W){let i=e,r=this.points,o=r.length,l=(o-(this.closed?0:1))*t,u=Math.floor(l),h=l-u;this.closed?u+=u>0?0:(Math.floor(Math.abs(u)/o)+1)*o:h===0&&u===o-1&&(u=o-2,h=1);let f,p;this.closed||u>0?f=r[(u-1)%o]:(zh.subVectors(r[0],r[1]).add(r[0]),f=zh);let g=r[u%o],_=r[(u+1)%o];if(this.closed||u+2<o?p=r[(u+2)%o]:(Bh.subVectors(r[o-1],r[o-2]).add(r[o-1]),p=Bh),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,M=Math.pow(f.distanceToSquared(g),x),w=Math.pow(g.distanceToSquared(_),x),y=Math.pow(_.distanceToSquared(p),x);w<1e-4&&(w=1),M<1e-4&&(M=w),y<1e-4&&(y=w),ic.initNonuniformCatmullRom(f.x,g.x,_.x,p.x,M,w,y),sc.initNonuniformCatmullRom(f.y,g.y,_.y,p.y,M,w,y),rc.initNonuniformCatmullRom(f.z,g.z,_.z,p.z,M,w,y)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(f.x,g.x,_.x,p.x,this.tension),sc.initCatmullRom(f.y,g.y,_.y,p.y,this.tension),rc.initCatmullRom(f.z,g.z,_.z,p.z,this.tension));return i.set(ic.calc(h),sc.calc(h),rc.calc(h)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new W().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function kh(n,t,e,i,r){let o=(i-t)*.5,l=(r-e)*.5,u=n*n,h=n*u;return(2*e-2*i+o+l)*h+(-3*e+3*i-2*o-l)*u+o*n+e}function Od(n,t){let e=1-n;return e*e*t}function Fd(n,t){return 2*(1-n)*n*t}function Ud(n,t){return n*n*t}function rr(n,t,e,i){return Od(n,t)+Fd(n,e)+Ud(n,i)}function Bd(n,t){let e=1-n;return e*e*e*t}function zd(n,t){let e=1-n;return 3*e*e*n*t}function kd(n,t){return 3*(1-n)*n*n*t}function Gd(n,t){return n*n*n*t}function or(n,t,e,i,r){return Bd(n,t)+zd(n,e)+kd(n,i)+Gd(n,r)}var yr=class extends Mn{constructor(t=new Ct,e=new Ct,i=new Ct,r=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Ct){let i=e,r=this.v0,o=this.v1,l=this.v2,u=this.v3;return i.set(or(t,r.x,o.x,l.x,u.x),or(t,r.y,o.y,l.y,u.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oa=class extends Mn{constructor(t=new W,e=new W,i=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new W){let i=e,r=this.v0,o=this.v1,l=this.v2,u=this.v3;return i.set(or(t,r.x,o.x,l.x,u.x),or(t,r.y,o.y,l.y,u.y),or(t,r.z,o.z,l.z,u.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vr=class extends Mn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends Mn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mr=class extends Mn{constructor(t=new Ct,e=new Ct,i=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Ct){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(rr(t,r.x,o.x,l.x),rr(t,r.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sr=class extends Mn{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(rr(t,r.x,o.x,l.x),rr(t,r.y,o.y,l.y),rr(t,r.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},br=class extends Mn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let i=e,r=this.points,o=(r.length-1)*t,l=Math.floor(o),u=o-l,h=r[l===0?l:l-1],f=r[l],p=r[l>r.length-2?r.length-1:l+1],g=r[l>r.length-3?r.length-1:l+2];return i.set(kh(u,h.x,f.x,p.x,g.x),kh(u,h.y,f.y,p.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Ct().fromArray(r))}return this}},la=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:qn,CubicBezierCurve:yr,CubicBezierCurve3:oa,EllipseCurve:Ls,LineCurve:vr,LineCurve3:aa,QuadraticBezierCurve:Mr,QuadraticBezierCurve3:Sr,SplineCurve:br}),ca=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let l=r[o]-i,u=this.curves[o],h=u.getLength(),f=h===0?0:1-l/h;return u.getPointAt(f,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,o=this.curves;r<o.length;r++){let l=o[r],u=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,h=l.getPoints(u);for(let f=0;f<h.length;f++){let p=h[f];i&&i.equals(p)||(e.push(p),i=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new la[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},ci=class extends ca{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new vr(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let o=new Mr(this.currentPoint.clone(),new Ct(t,e),new Ct(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,o,l){let u=new yr(this.currentPoint.clone(),new Ct(t,e),new Ct(i,r),new Ct(o,l));return this.curves.push(u),this.currentPoint.set(o,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new br(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,o,l){let u=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+u,e+h,i,r,o,l),this}absarc(t,e,i,r,o,l){return this.absellipse(t,e,i,i,r,o,l),this}ellipse(t,e,i,r,o,l,u,h){let f=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+f,e+p,i,r,o,l,u,h),this}absellipse(t,e,i,r,o,l,u,h){let f=new Ls(t,e,i,r,o,l,u,h);if(this.curves.length>0){let g=f.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(f);let p=f.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sn=class extends ci{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new ci().fromJSON(r))}return this}};function Vd(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,o=Uu(n,0,r,e,!0),l=[];if(!o||o.next===o.prev)return l;let u,h,f;if(i&&(o=qd(n,t,o,e)),n.length>80*e){u=n[0],h=n[1];let p=u,g=h;for(let _=e;_<r;_+=e){let x=n[_],M=n[_+1];x<u&&(u=x),M<h&&(h=M),x>p&&(p=x),M>g&&(g=M)}f=Math.max(p-u,g-h),f=f!==0?32767/f:0}return Tr(o,l,e,u,h,f,0),l}function Uu(n,t,e,i,r){let o;if(r===sp(n,t,e,i)>0)for(let l=t;l<e;l+=i)o=Gh(l/i|0,n[l],n[l+1],o);else for(let l=e-i;l>=t;l-=i)o=Gh(l/i|0,n[l],n[l+1],o);return o&&Ds(o,o.next)&&(Ar(o),o=o.next),o}function Wi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ds(e,e.next)||Be(e.prev,e,e.next)===0)){if(Ar(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Tr(n,t,e,i,r,o,l){if(!n)return;!l&&o&&jd(n,i,r,o);let u=n;for(;n.prev!==n.next;){let h=n.prev,f=n.next;if(o?Xd(n,i,r,o):Hd(n)){t.push(h.i,n.i,f.i),Ar(n),n=f.next,u=f.next;continue}if(n=f,n===u){l?l===1?(n=Wd(Wi(n),t),Tr(n,t,e,i,r,o,2)):l===2&&Yd(n,t,e,i,r,o):Tr(Wi(n),t,e,i,r,o,1);break}}}function Hd(n){let t=n.prev,e=n,i=n.next;if(Be(t,e,i)>=0)return!1;let r=t.x,o=e.x,l=i.x,u=t.y,h=e.y,f=i.y,p=Math.min(r,o,l),g=Math.min(u,h,f),_=Math.max(r,o,l),x=Math.max(u,h,f),M=i.next;for(;M!==t;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=x&&nr(r,u,o,h,l,f,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function Xd(n,t,e,i){let r=n.prev,o=n,l=n.next;if(Be(r,o,l)>=0)return!1;let u=r.x,h=o.x,f=l.x,p=r.y,g=o.y,_=l.y,x=Math.min(u,h,f),M=Math.min(p,g,_),w=Math.max(u,h,f),y=Math.max(p,g,_),v=uc(x,M,t,e,i),P=uc(w,y,t,e,i),N=n.prevZ,I=n.nextZ;for(;N&&N.z>=v&&I&&I.z<=P;){if(N.x>=x&&N.x<=w&&N.y>=M&&N.y<=y&&N!==r&&N!==l&&nr(u,p,h,g,f,_,N.x,N.y)&&Be(N.prev,N,N.next)>=0||(N=N.prevZ,I.x>=x&&I.x<=w&&I.y>=M&&I.y<=y&&I!==r&&I!==l&&nr(u,p,h,g,f,_,I.x,I.y)&&Be(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;N&&N.z>=v;){if(N.x>=x&&N.x<=w&&N.y>=M&&N.y<=y&&N!==r&&N!==l&&nr(u,p,h,g,f,_,N.x,N.y)&&Be(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;I&&I.z<=P;){if(I.x>=x&&I.x<=w&&I.y>=M&&I.y<=y&&I!==r&&I!==l&&nr(u,p,h,g,f,_,I.x,I.y)&&Be(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function Wd(n,t){let e=n;do{let i=e.prev,r=e.next.next;!Ds(i,r)&&zu(i,e,e.next,r)&&wr(i,r)&&wr(r,i)&&(t.push(i.i,e.i,r.i),Ar(e),Ar(e.next),e=n=r),e=e.next}while(e!==n);return Wi(e)}function Yd(n,t,e,i,r,o){let l=n;do{let u=l.next.next;for(;u!==l.prev;){if(l.i!==u.i&&ep(l,u)){let h=ku(l,u);l=Wi(l,l.next),h=Wi(h,h.next),Tr(l,t,e,i,r,o,0),Tr(h,t,e,i,r,o,0);return}u=u.next}l=l.next}while(l!==n)}function qd(n,t,e,i){let r=[];for(let o=0,l=t.length;o<l;o++){let u=t[o]*i,h=o<l-1?t[o+1]*i:n.length,f=Uu(n,u,h,i,!1);f===f.next&&(f.steiner=!0),r.push(tp(f))}r.sort(Zd);for(let o=0;o<r.length;o++)e=Jd(r[o],e);return e}function Zd(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function Jd(n,t){let e=$d(n,t);if(!e)return t;let i=ku(e,n);return Wi(i,i.next),Wi(e,e.next)}function $d(n,t){let e=t,i=n.x,r=n.y,o=-1/0,l;if(Ds(n,e))return e;do{if(Ds(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,l=e.x<e.next.x?e:e.next,g===i))return l}e=e.next}while(e!==t);if(!l)return null;let u=l,h=l.x,f=l.y,p=1/0;e=l;do{if(i>=e.x&&e.x>=h&&i!==e.x&&Bu(r<f?i:o,r,h,f,r<f?o:i,r,e.x,e.y)){let g=Math.abs(r-e.y)/(i-e.x);wr(e,n)&&(g<p||g===p&&(e.x>l.x||e.x===l.x&&Kd(l,e)))&&(l=e,p=g)}e=e.next}while(e!==u);return l}function Kd(n,t){return Be(n.prev,n,t.prev)<0&&Be(t.next,n,n.next)<0}function jd(n,t,e,i){let r=n;do r.z===0&&(r.z=uc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Qd(r)}function Qd(n){let t,e=1;do{let i=n,r;n=null;let o=null;for(t=0;i;){t++;let l=i,u=0;for(let f=0;f<e&&(u++,l=l.nextZ,!!l);f++);let h=e;for(;u>0||h>0&&l;)u!==0&&(h===0||!l||i.z<=l.z)?(r=i,i=i.nextZ,u--):(r=l,l=l.nextZ,h--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=l}o.nextZ=null,e*=2}while(t>1);return n}function uc(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bu(n,t,e,i,r,o,l,u){return(r-l)*(t-u)>=(n-l)*(o-u)&&(n-l)*(i-u)>=(e-l)*(t-u)&&(e-l)*(o-u)>=(r-l)*(i-u)}function nr(n,t,e,i,r,o,l,u){return!(n===l&&t===u)&&Bu(n,t,e,i,r,o,l,u)}function ep(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!np(n,t)&&(wr(n,t)&&wr(t,n)&&ip(n,t)&&(Be(n.prev,n,t.prev)||Be(n,t.prev,t))||Ds(n,t)&&Be(n.prev,n,n.next)>0&&Be(t.prev,t,t.next)>0)}function Be(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ds(n,t){return n.x===t.x&&n.y===t.y}function zu(n,t,e,i){let r=Bo(Be(n,t,e)),o=Bo(Be(n,t,i)),l=Bo(Be(e,i,n)),u=Bo(Be(e,i,t));return!!(r!==o&&l!==u||r===0&&Uo(n,e,t)||o===0&&Uo(n,i,t)||l===0&&Uo(e,n,i)||u===0&&Uo(e,t,i))}function Uo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Bo(n){return n>0?1:n<0?-1:0}function np(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&zu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function wr(n,t){return Be(n.prev,n,n.next)<0?Be(n,t,n.next)>=0&&Be(n,n.prev,t)>=0:Be(n,t,n.prev)<0||Be(n,n.next,t)<0}function ip(n,t){let e=n,i=!1,r=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function ku(n,t){let e=fc(n.i,n.x,n.y),i=fc(t.i,t.x,t.y),r=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Gh(n,t,e,i){let r=fc(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ar(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sp(n,t,e,i){let r=0;for(let o=t,l=e-i;o<e;o+=i)r+=(n[l]-n[o])*(n[o+1]+n[l+1]),l=o;return r}var dc=class{static triangulate(t,e,i=2){return Vd(t,e,i)}},Vi=class n{static area(t){let e=t.length,i=0;for(let r=e-1,o=0;o<e;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],o=[];Vh(t),Hh(i,t);let l=t.length;e.forEach(Vh);for(let h=0;h<e.length;h++)r.push(l),l+=e[h].length,Hh(i,e[h]);let u=dc.triangulate(i,r);for(let h=0;h<u.length;h+=3)o.push(u.slice(h,h+3));return o}};function Vh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Hh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var bn=class n extends ke{constructor(t=new Sn([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],o=[];for(let u=0,h=t.length;u<h;u++){let f=t[u];l(f)}this.setAttribute("position",new xe(r,3)),this.setAttribute("uv",new xe(o,2)),this.computeVertexNormals();function l(u){let h=[],f=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,_=e.bevelEnabled!==void 0?e.bevelEnabled:!0,x=e.bevelThickness!==void 0?e.bevelThickness:.2,M=e.bevelSize!==void 0?e.bevelSize:x-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,P=e.UVGenerator!==void 0?e.UVGenerator:rp,N,I=!1,D,A,S,R;if(v){N=v.getSpacedPoints(p),I=!0,_=!1;let ct=v.isCatmullRomCurve3?v.closed:!1;D=v.computeFrenetFrames(p,ct),A=new W,S=new W,R=new W}_||(y=0,x=0,M=0,w=0);let z=u.extractPoints(f),F=z.shape,Y=z.holes;!Vi.isClockWise(F)&&(F=F.reverse());for(let ct=0,pt=Y.length;ct<pt;ct++){let yt=Y[ct];Vi.isClockWise(yt)&&(Y[ct]=yt.reverse())}function U(ct){let yt=10000000000000001e-36,Zt=ct[0];for(let At=1;At<=ct.length;At++){let ie=At%ct.length,qt=ct[ie],he=qt.x-Zt.x,ue=qt.y-Zt.y,_e=he*he+ue*ue,O=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Zt.x),Math.abs(Zt.y)),Tt=yt*O*O;if(_e<=Tt){ct.splice(ie,1),At--;continue}Zt=qt}}U(F),Y.forEach(U);let J=Y.length,et=F;for(let ct=0;ct<J;ct++){let pt=Y[ct];F=F.concat(pt)}function st(ct,pt,yt){return pt||fe("ExtrudeGeometry: vec does not exist"),ct.clone().addScaledVector(pt,yt)}let K=F.length;function ot(ct,pt,yt){let Zt,At,ie,qt=ct.x-pt.x,he=ct.y-pt.y,ue=yt.x-ct.x,_e=yt.y-ct.y,O=qt*qt+he*he,Tt=qt*_e-he*ue;if(Math.abs(Tt)>Number.EPSILON){let V=Math.sqrt(O),j=Math.sqrt(ue*ue+_e*_e),Q=pt.x-he/V,Ut=pt.y+qt/V,St=yt.x-_e/j,Bt=yt.y+ue/j,E=((St-Q)*_e-(Bt-Ut)*ue)/(qt*_e-he*ue);Zt=Q+qt*E-ct.x,At=Ut+he*E-ct.y;let T=Zt*Zt+At*At;if(T<=2)return new Ct(Zt,At);ie=Math.sqrt(T/2)}else{let V=!1;qt>Number.EPSILON?ue>Number.EPSILON&&(V=!0):qt<-Number.EPSILON?ue<-Number.EPSILON&&(V=!0):Math.sign(he)===Math.sign(_e)&&(V=!0),V?(Zt=-he,At=qt,ie=Math.sqrt(O)):(Zt=qt,At=he,ie=Math.sqrt(O/2))}return new Ct(Zt/ie,At/ie)}let it=[];for(let ct=0,pt=et.length,yt=pt-1,Zt=ct+1;ct<pt;ct++,yt++,Zt++)yt===pt&&(yt=0),Zt===pt&&(Zt=0),it[ct]=ot(et[ct],et[yt],et[Zt]);let ut=[],It,Ft=it.concat();for(let ct=0,pt=J;ct<pt;ct++){let yt=Y[ct];It=[];for(let Zt=0,At=yt.length,ie=At-1,qt=Zt+1;Zt<At;Zt++,ie++,qt++)ie===At&&(ie=0),qt===At&&(qt=0),It[Zt]=ot(yt[Zt],yt[ie],yt[qt]);ut.push(It),Ft=Ft.concat(It)}let nt;if(y===0)nt=Vi.triangulateShape(et,Y);else{let ct=[],pt=[];for(let yt=0;yt<y;yt++){let Zt=yt/y,At=x*Math.cos(Zt*Math.PI/2),ie=M*Math.sin(Zt*Math.PI/2)+w;for(let qt=0,he=et.length;qt<he;qt++){let ue=st(et[qt],it[qt],ie);Vt(ue.x,ue.y,-At),Zt===0&&ct.push(ue)}for(let qt=0,he=J;qt<he;qt++){let ue=Y[qt];It=ut[qt];let _e=[];for(let O=0,Tt=ue.length;O<Tt;O++){let V=st(ue[O],It[O],ie);Vt(V.x,V.y,-At),Zt===0&&_e.push(V)}Zt===0&&pt.push(_e)}}nt=Vi.triangulateShape(ct,pt)}let Z=nt.length,Mt=M+w;for(let ct=0;ct<K;ct++){let pt=_?st(F[ct],Ft[ct],Mt):F[ct];I?(S.copy(D.normals[0]).multiplyScalar(pt.x),A.copy(D.binormals[0]).multiplyScalar(pt.y),R.copy(N[0]).add(S).add(A),Vt(R.x,R.y,R.z)):Vt(pt.x,pt.y,0)}for(let ct=1;ct<=p;ct++)for(let pt=0;pt<K;pt++){let yt=_?st(F[pt],Ft[pt],Mt):F[pt];I?(S.copy(D.normals[ct]).multiplyScalar(yt.x),A.copy(D.binormals[ct]).multiplyScalar(yt.y),R.copy(N[ct]).add(S).add(A),Vt(R.x,R.y,R.z)):Vt(yt.x,yt.y,g/p*ct)}for(let ct=y-1;ct>=0;ct--){let pt=ct/y,yt=x*Math.cos(pt*Math.PI/2),Zt=M*Math.sin(pt*Math.PI/2)+w;for(let At=0,ie=et.length;At<ie;At++){let qt=st(et[At],it[At],Zt);Vt(qt.x,qt.y,g+yt)}for(let At=0,ie=Y.length;At<ie;At++){let qt=Y[At];It=ut[At];for(let he=0,ue=qt.length;he<ue;he++){let _e=st(qt[he],It[he],Zt);I?Vt(_e.x,_e.y+N[p-1].y,N[p-1].x+yt):Vt(_e.x,_e.y,g+yt)}}}Rt(),Xt();function Rt(){let ct=r.length/3;if(_){let pt=0,yt=K*pt;for(let Zt=0;Zt<Z;Zt++){let At=nt[Zt];se(At[2]+yt,At[1]+yt,At[0]+yt)}pt=p+y*2,yt=K*pt;for(let Zt=0;Zt<Z;Zt++){let At=nt[Zt];se(At[0]+yt,At[1]+yt,At[2]+yt)}}else{for(let pt=0;pt<Z;pt++){let yt=nt[pt];se(yt[2],yt[1],yt[0])}for(let pt=0;pt<Z;pt++){let yt=nt[pt];se(yt[0]+K*p,yt[1]+K*p,yt[2]+K*p)}}i.addGroup(ct,r.length/3-ct,0)}function Xt(){let ct=r.length/3,pt=0;Et(et,pt),pt+=et.length;for(let yt=0,Zt=Y.length;yt<Zt;yt++){let At=Y[yt];Et(At,pt),pt+=At.length}i.addGroup(ct,r.length/3-ct,1)}function Et(ct,pt){let yt=ct.length;for(;--yt>=0;){let Zt=yt,At=yt-1;At<0&&(At=ct.length-1);for(let ie=0,qt=p+y*2;ie<qt;ie++){let he=K*ie,ue=K*(ie+1),_e=pt+Zt+he,O=pt+At+he,Tt=pt+At+ue,V=pt+Zt+ue;Pt(_e,O,Tt,V)}}}function Vt(ct,pt,yt){h.push(ct),h.push(pt),h.push(yt)}function se(ct,pt,yt){zt(ct),zt(pt),zt(yt);let Zt=r.length/3,At=P.generateTopUV(i,r,Zt-3,Zt-2,Zt-1);Jt(At[0]),Jt(At[1]),Jt(At[2])}function Pt(ct,pt,yt,Zt){zt(ct),zt(pt),zt(Zt),zt(pt),zt(yt),zt(Zt);let At=r.length/3,ie=P.generateSideWallUV(i,r,At-6,At-3,At-2,At-1);Jt(ie[0]),Jt(ie[1]),Jt(ie[3]),Jt(ie[1]),Jt(ie[2]),Jt(ie[3])}function zt(ct){r.push(h[ct*3+0]),r.push(h[ct*3+1]),r.push(h[ct*3+2])}function Jt(ct){o.push(ct.x),o.push(ct.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return op(e,i,t)}static fromJSON(t,e){let i=[];for(let o=0,l=t.shapes.length;o<l;o++){let u=e[t.shapes[o]];i.push(u)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new la[r.type]().fromJSON(r)),new n(i,t.options)}},rp={generateTopUV:function(n,t,e,i,r){let o=t[e*3],l=t[e*3+1],u=t[i*3],h=t[i*3+1],f=t[r*3],p=t[r*3+1];return[new Ct(o,l),new Ct(u,h),new Ct(f,p)]},generateSideWallUV:function(n,t,e,i,r,o){let l=t[e*3],u=t[e*3+1],h=t[e*3+2],f=t[i*3],p=t[i*3+1],g=t[i*3+2],_=t[r*3],x=t[r*3+1],M=t[r*3+2],w=t[o*3],y=t[o*3+1],v=t[o*3+2];return Math.abs(u-p)<Math.abs(l-f)?[new Ct(l,1-h),new Ct(f,1-g),new Ct(_,1-M),new Ct(w,1-v)]:[new Ct(u,1-h),new Ct(p,1-g),new Ct(x,1-M),new Ct(y,1-v)]}};function op(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Er=class n extends ke{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=Se(r,0,Math.PI*2);let o=[],l=[],u=[],h=[],f=[],p=1/e,g=new W,_=new Ct,x=new W,M=new W,w=new W,y=0,v=0;for(let P=0;P<=t.length-1;P++)switch(P){case 0:y=t[P+1].x-t[P].x,v=t[P+1].y-t[P].y,x.x=v*1,x.y=-y,x.z=v*0,w.copy(x),x.normalize(),h.push(x.x,x.y,x.z);break;case t.length-1:w.normalize(),h.push(w.x,w.y,w.z);break;default:y=t[P+1].x-t[P].x,v=t[P+1].y-t[P].y,x.x=v*1,x.y=-y,x.z=v*0,M.copy(x),x.x+=w.x,x.y+=w.y,x.z+=w.z,x.normalize(),h.push(x.x,x.y,x.z),w.copy(M)}for(let P=0;P<=e;P++){let N=i+P*p*r,I=Math.sin(N),D=Math.cos(N);for(let A=0;A<=t.length-1;A++){g.x=t[A].x*I,g.y=t[A].y,g.z=t[A].x*D,l.push(g.x,g.y,g.z),_.x=P/e,_.y=A/(t.length-1),u.push(_.x,_.y);let S=h[3*A+0]*I,R=h[3*A+1],z=h[3*A+0]*D;f.push(S,R,z)}}for(let P=0;P<e;P++)for(let N=0;N<t.length-1;N++){let I=N+P*t.length,D=I,A=I+t.length,S=I+t.length+1,R=I+1;o.push(D,A,R),o.push(S,R,A)}this.setIndex(o),this.setAttribute("position",new xe(l,3)),this.setAttribute("uv",new xe(u,2)),this.setAttribute("normal",new xe(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Zn=class n extends ke{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let o=t/2,l=e/2,u=Math.floor(i),h=Math.floor(r),f=u+1,p=h+1,g=t/u,_=e/h,x=[],M=[],w=[],y=[];for(let v=0;v<p;v++){let P=v*_-l;for(let N=0;N<f;N++){let I=N*g-o;M.push(I,-P,0),w.push(0,0,1),y.push(N/u),y.push(1-v/h)}}for(let v=0;v<h;v++)for(let P=0;P<u;P++){let N=P+f*v,I=P+f*(v+1),D=P+1+f*(v+1),A=P+1+f*v;x.push(N,I,A),x.push(I,D,A)}this.setIndex(x),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(w,3)),this.setAttribute("uv",new xe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var fn=class n extends ke{constructor(t=1,e=32,i=16,r=0,o=Math.PI*2,l=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:o,thetaStart:l,thetaLength:u},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let h=Math.min(l+u,Math.PI),f=0,p=[],g=new W,_=new W,x=[],M=[],w=[],y=[];for(let v=0;v<=i;v++){let P=[],N=v/i,I=l+N*u,D=t*Math.cos(I),A=Math.sqrt(t*t-D*D),S=0;v===0&&l===0?S=.5/e:v===i&&h===Math.PI&&(S=-.5/e);for(let R=0;R<=e;R++){let z=R/e,F=r+z*o;g.x=-A*Math.cos(F),g.y=D,g.z=A*Math.sin(F),M.push(g.x,g.y,g.z),_.copy(g).normalize(),w.push(_.x,_.y,_.z),y.push(z+S,1-N),P.push(f++)}p.push(P)}for(let v=0;v<i;v++)for(let P=0;P<e;P++){let N=p[v][P+1],I=p[v][P],D=p[v+1][P],A=p[v+1][P+1];(v!==0||l>0)&&x.push(N,I,A),(v!==i-1||h<Math.PI)&&x.push(I,D,A)}this.setIndex(x),this.setAttribute("position",new xe(M,3)),this.setAttribute("normal",new xe(w,3)),this.setAttribute("uv",new xe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Pr=class n extends ke{constructor(t=1,e=.4,i=12,r=48,o=Math.PI*2,l=0,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:o,thetaStart:l,thetaLength:u},i=Math.floor(i),r=Math.floor(r);let h=[],f=[],p=[],g=[],_=new W,x=new W,M=new W;for(let w=0;w<=i;w++){let y=l+w/i*u;for(let v=0;v<=r;v++){let P=v/r*o;x.x=(t+e*Math.cos(y))*Math.cos(P),x.y=(t+e*Math.cos(y))*Math.sin(P),x.z=e*Math.sin(y),f.push(x.x,x.y,x.z),_.x=t*Math.cos(P),_.y=t*Math.sin(P),M.subVectors(x,_).normalize(),p.push(M.x,M.y,M.z),g.push(v/r),g.push(w/i)}}for(let w=1;w<=i;w++)for(let y=1;y<=r;y++){let v=(r+1)*w+y-1,P=(r+1)*(w-1)+y-1,N=(r+1)*(w-1)+y,I=(r+1)*w+y;h.push(v,P,I),h.push(P,N,I)}this.setIndex(h),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(p,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hi=class n extends ke{constructor(t=new Sr(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:o};let l=t.computeFrenetFrames(e,o);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let u=new W,h=new W,f=new Ct,p=new W,g=[],_=[],x=[],M=[];w(),this.setIndex(M),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(_,3)),this.setAttribute("uv",new xe(x,2));function w(){for(let N=0;N<e;N++)y(N);y(o===!1?e:0),P(),v()}function y(N){p=t.getPointAt(N/e,p);let I=l.normals[N],D=l.binormals[N];for(let A=0;A<=r;A++){let S=A/r*Math.PI*2,R=Math.sin(S),z=-Math.cos(S);h.x=z*I.x+R*D.x,h.y=z*I.y+R*D.y,h.z=z*I.z+R*D.z,h.normalize(),_.push(h.x,h.y,h.z),u.x=p.x+i*h.x,u.y=p.y+i*h.y,u.z=p.z+i*h.z,g.push(u.x,u.y,u.z)}}function v(){for(let N=1;N<=e;N++)for(let I=1;I<=r;I++){let D=(r+1)*(N-1)+(I-1),A=(r+1)*N+(I-1),S=(r+1)*N+I,R=(r+1)*(N-1)+I;M.push(D,A,R),M.push(A,S,R)}}function P(){for(let N=0;N<=e;N++)for(let I=0;I<=r;I++)f.x=N/e,f.y=I/r,x.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new la[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Cr=class extends Yn{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ge(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Qi(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Xh(r))r.isRenderTargetTexture?(me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Xh(r[0])){let o=[];for(let l=0,u=r.length;l<u;l++)o[l]=r[l].clone();t[e][i]=o}else t[e][i]=r.slice();else t[e][i]=r}}return t}function sn(n){let t={};for(let e=0;e<n.length;e++){let i=Qi(n[e]);for(let r in i)t[r]=i[r]}return t}function Xh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ap(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Gu={clone:Qi,merge:sn},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends Yn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ct().fromArray(r.value);break;case"v3":this.uniforms[i].value=new W().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ve().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Pe().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ha=class extends Tn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends Yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ir=class extends Yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ua=class extends Yn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Mu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fa=class extends Yn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ai=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],o=e[i-1];n:{t:{let l;e:{i:if(!(t<r)){for(let u=i+2;;){if(r===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(o=r,r=e[++i],t<r)break t}l=e.length;break e}if(!(t>=o)){let u=e[1];t<u&&(i=2,o=u);for(let h=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(r=o,o=e[--i-1],t>=o)break t}l=i,i=0;break e}break n}for(;i<l;){let u=i+l>>>1;t<e[u]?l=u:i=u+1}if(r=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let l=0;l!==r;++l)e[l]=i[o+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},da=class extends Ai{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(t,e,i){let r=this.parameterPositions,o=t-2,l=t+1,u=r[o],h=r[l];if(u===void 0)switch(this.getSettings_().endingStart){case cc:o=t,u=2*e-i;break;case hc:o=r.length-2,u=e+r[o]-r[o+1];break;default:o=t,u=i}if(h===void 0)switch(this.getSettings_().endingEnd){case cc:l=t,h=2*i-e;break;case hc:l=1,h=i+r[1]-r[0];break;default:l=t-1,h=e}let f=(i-e)*.5,p=this.valueSize;this._weightPrev=f/(e-u),this._weightNext=f/(h-i),this._offsetPrev=o*p,this._offsetNext=l*p}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=t*u,f=h-u,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,x=this._weightNext,M=(i-e)/(r-e),w=M*M,y=w*M,v=-_*y+2*_*w-_*M,P=(1+_)*y+(-1.5-2*_)*w+(-.5+_)*M+1,N=(-1-x)*y+(1.5+x)*w+.5*M,I=x*y-x*w;for(let D=0;D!==u;++D)o[D]=v*l[p+D]+P*l[f+D]+N*l[h+D]+I*l[g+D];return o}},pa=class extends Ai{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=t*u,f=h-u,p=(i-e)/(r-e),g=1-p;for(let _=0;_!==u;++_)o[_]=l[f+_]*g+l[h+_]*p;return o}},ma=class extends Ai{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ga=class extends Ai{interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=t*u,f=h-u,p=this.inTangents,g=this.outTangents;if(!p||!g){let M=(i-e)/(r-e),w=1-M;for(let y=0;y!==u;++y)o[y]=l[f+y]*w+l[h+y]*M;return o}let _=u*2,x=t-1;for(let M=0;M!==u;++M){let w=l[f+M],y=l[h+M],v=x*_+M*2,P=g[v],N=g[v+1],I=t*_+M*2,D=p[I],A=p[I+1],S=up(i,e,P,D,r);o[M]=Vu(S,w,N,A,y)}return o}};function Vu(n,t,e,i,r){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*r}function hp(n,t,e,i,r){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(r-i)}function up(n,t,e,i,r){let o=(n-t)/(r-t);for(let l=0;l<8;l++){let u=Vu(o,t,e,i,r)-n;if(Math.abs(u)<1e-10)break;let h=hp(o,t,e,i,r);if(Math.abs(h)<1e-10)break;o=Math.max(0,Math.min(1,o-u/h))}return o}var wn=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),zo(t.settings)&&(i.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new pa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ga(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Qo:e=this.InterpolantFactoryMethodLinear;break;case Ho:e=this.InterpolantFactoryMethodSmooth;break;case ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Qo;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;zo(this.settings)&&(Wh(this.settings.inTangents,t),Wh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;zo(this.settings)&&(Yh(this.settings.inTangents,t),Yh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,o=0,l=r-1;for(;o!==r&&i[o]<t;)++o;for(;l!==-1&&i[l]>e;)--l;if(++l,o!==0||l!==r){o>=l&&(l=Math.max(l,1),o=l-1);let u=this.getValueSize();this.times=i.slice(o,l),this.values=this.values.slice(o*u,l*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let u=0;u!==o;u++){let h=i[u];if(typeof h=="number"&&isNaN(h)){fe("KeyframeTrack: Time is not a valid number.",this,u,h),t=!1;break}if(l!==null&&l>h){fe("KeyframeTrack: Out of order keys.",this,u,h,l),t=!1;break}l=h}if(r!==void 0&&Qf(r))for(let u=0,h=r.length;u!==h;++u){let f=r[u];if(isNaN(f)){fe("KeyframeTrack: Value is not a valid number.",this,u,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ho,o=t.length-1,l=1;for(let u=1;u<o;++u){let h=!1,f=t[u],p=t[u+1];if(f!==p&&(u!==1||f!==t[0]))if(r)h=!0;else{let g=u*i,_=g-i,x=g+i;for(let M=0;M!==i;++M){let w=e[g+M];if(w!==e[_+M]||w!==e[x+M]){h=!0;break}}}if(h){if(u!==l){t[l]=t[u];let g=u*i,_=l*i;for(let x=0;x!==i;++x)e[_+x]=e[g+x]}++l}}if(o>0){t[l]=t[o];for(let u=o*i,h=l*i,f=0;f!==i;++f)e[h+f]=e[u+f];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,zo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Wh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Yh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=Qo;var Ei=class extends wn{constructor(t,e,i){super(t,e,i)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=ar;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var _a=class extends wn{constructor(t,e,i,r){super(t,e,i,r)}};_a.prototype.ValueTypeName="color";var xa=class extends wn{constructor(t,e,i,r){super(t,e,i,r)}};xa.prototype.ValueTypeName="number";var ya=class extends Ai{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,u=this.valueSize,h=(i-e)/(r-e),f=t*u;for(let p=f+u;f!==p;f+=4)cn.slerpFlat(o,0,l,f-u,l,f,h);return o}},Rr=class extends wn{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new ya(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends wn{constructor(t,e,i){super(t,e,i)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ar;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var va=class extends wn{constructor(t,e,i,r){super(t,e,i,r)}};va.prototype.ValueTypeName="vector";var Ma=class{constructor(t,e,i){let r=this,o=!1,l=0,u=0,h,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){u++,o===!1&&r.onStart!==void 0&&r.onStart(p,l,u),o=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,u),l===u&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,g){return f.push(p,g),this},this.removeHandler=function(p){let g=f.indexOf(p);return g!==-1&&f.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=f.length;g<_;g+=2){let x=f[g],M=f[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return M}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hu=new Ma,Sa=class{constructor(t){this.manager=t!==void 0?t:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,o){i.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ge(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var oc=new Pe,qh=new W,Zh=new W,Dr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.mapType=dn,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){oc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(oc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,l=r?r.z/o.x:1,u=r?r.w/o.y:1,h=r?r.x/o.x:0,f=r?r.y/o.y:0;t.coordinateSystem===bs||t.reversedDepth?e.set(.5*l,0,0,.5*l+h,0,.5*u,0,.5*u+f,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+h,0,.5*u,0,.5*u+f,0,0,.5,.5,0,0,0,1),e.multiply(oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ko=new W,Go=new cn,Gn=new W,Nr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ko,Go,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Go,Gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ko,Go,Gn),Gn.x===1&&Gn.y===1&&Gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ko,Go,Gn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},yi=new W,Jh=new Ct,$h=new Ct,nn=class extends Nr{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,Jh,$h),e.subVectors($h,Jh)}setViewOffset(t,e,i,r,o,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ir*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,o=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let h=l.fullWidth,f=l.fullHeight;o+=l.offsetX*r/h,e-=l.offsetY*i/f,r*=l.width/h,i*=l.height/f}let u=this.filmOffset;u!==0&&(o+=t*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pc=class extends Dr{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0}},Or=class extends Lr{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new pc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Yi=class extends Nr{constructor(t=-1,e=1,i=1,r=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-t,l=i+t,u=r+e,h=r-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,u-=p*this.view.offsetY,h=u-p*this.view.height}this.projectionMatrix.makeOrthographic(o,l,u,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mc=class extends Dr{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ns=class extends Lr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ys=-90,vs=1,Os=class extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nn(ys,vs,t,e);r.layers=this.layers,this.add(r);let o=new nn(ys,vs,t,e);o.layers=this.layers,this.add(o);let l=new nn(ys,vs,t,e);l.layers=this.layers,this.add(l);let u=new nn(ys,vs,t,e);u.layers=this.layers,this.add(u);let h=new nn(ys,vs,t,e);h.layers=this.layers,this.add(h);let f=new nn(ys,vs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,o,l,u,h]=e;for(let f of e)this.remove(f);if(t===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,l,u,h,f,p]=this.children,g=t.getRenderTarget(),_=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),M=t.xr.enabled;t.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,2,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(i,3,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,4,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=w,t.setRenderTarget(i,5,r),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,_,x),t.xr.enabled=M,i.texture.needsPMREMUpdate=!0}},ba=class extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Zc="\\[\\]\\.:\\/",fp=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",dp="[^"+Zc.replace("\\.","")+"]",pp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),mp=/(WCOD+)?/.source.replace("WCOD",dp),gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),_p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),xp=new RegExp("^"+pp+mp+gp+_p+"$"),yp=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],gc=class{constructor(t,e,i){let r=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fp,"")}static parseTrackName(t){let e=xp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);yp.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let l=0;l<o.length;l++){let u=o[l];if(u.name===e||u.uuid===e)return u;let h=i(u.children);if(h)return h}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){me("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(i)||Vo.includes(e.objectIndex)||Vo.includes(r)||Vo.includes(o)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let l=t[r];if(l===void 0){let f=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?u=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(l[o]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}h=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(h=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=gc;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $x=new Float32Array(1);var Kh=new Pe,Fr=class{constructor(t,e,i=0,r=1/0){this.ray=new Hi(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Es,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(t,e=!0,i=[]){return _c(t,this,i,e),i.sort(jh),i}intersectObjects(t,e=!0,i=[]){for(let r=0,o=t.length;r<o;r++)_c(t[r],this,i,e);return i.sort(jh),i}};function jh(n,t){return n.distance-t.distance}function _c(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let o=n.children;for(let l=0,u=o.length;l<u;l++)_c(o[l],t,e,!0)}}var Fs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Se(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Se(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=r,this}};var Ur=class extends Fn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function $c(n,t,e,i){let r=vp(i);switch(e){case Uc:return n*t;case Ia:return n*t/r.components*r.byteLength;case Ra:return n*t/r.components*r.byteLength;case Li:return n*t*2/r.components*r.byteLength;case La:return n*t*2/r.components*r.byteLength;case Bc:return n*t*3/r.components*r.byteLength;case Bn:return n*t*4/r.components*r.byteLength;case Da:return n*t*4/r.components*r.byteLength;case Gr:case Vr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hr:case Xr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oa:case Ua:return Math.max(n,16)*Math.max(t,8)/4;case Na:case Fa:return Math.max(n,8)*Math.max(t,8)/2;case Ba:case za:case Ga:case Va:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ka:case Wr:case Ha:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sl:case rl:case ol:return Math.ceil(n/4)*Math.ceil(t/4)*16;case al:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yr:case cl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vp(n){switch(n){case dn:case Dc:return{byteLength:1,components:1};case zs:case Nc:case An:return{byteLength:2,components:1};case Pa:case Ca:return{byteLength:2,components:4};case Un:case Ea:case pn:return{byteLength:4,components:1};case Oc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ff(){let n=null,t=!1,e=null,i=null;function r(o,l){i=n.requestAnimationFrame(r),e(o,l)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Ep(n){let t=new WeakMap;function e(h,f){let p=h.array,g=h.usage,_=p.byteLength,x=n.createBuffer();n.bindBuffer(f,x),n.bufferData(f,p,g),h.onUploadCallback();let M;if(p instanceof Float32Array)M=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)M=n.HALF_FLOAT;else if(p instanceof Uint16Array)M=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=n.SHORT;else if(p instanceof Uint32Array)M=n.UNSIGNED_INT;else if(p instanceof Int32Array)M=n.INT;else if(p instanceof Int8Array)M=n.BYTE;else if(p instanceof Uint8Array)M=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:h.version,size:_}}function i(h,f,p){let g=f.array,_=f.updateRanges;if(n.bindBuffer(p,h),_.length===0)n.bufferSubData(p,0,g);else{_.sort(r);let x=0;for(let M=1;M<_.length;M++){let w=_[x],y=_[M];y.start<=w.start+w.count+1?w.count=Math.max(w.count,y.start+y.count-w.start):(++x,_[x]=y)}_.length=x+1;for(let M=0,w=_.length;M<w;M++){let y=_[M];n.bufferSubData(p,y.start*g.BYTES_PER_ELEMENT,g,y.start,y.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(h,f){return h.start-f.start}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=t.get(h);f&&(n.deleteBuffer(f.buffer),t.delete(h))}function u(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let p=t.get(h);if(p===void 0)t.set(h,e(h,f));else if(p.version<h.version){if(p.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,h,f),p.version=h.version}}return{get:o,remove:l,update:u}}var Pp=`#ifdef USE_ALPHAHASH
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
	`)}var ne={common:{diffuse:{value:new ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ge(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new ge(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Qn={basic:{uniforms:sn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Te.meshbasic_vert,fragmentShader:Te.meshbasic_frag},lambert:{uniforms:sn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ge(0)},envMapIntensity:{value:1}}]),vertexShader:Te.meshlambert_vert,fragmentShader:Te.meshlambert_frag},phong:{uniforms:sn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ge(0)},specular:{value:new ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Te.meshphong_vert,fragmentShader:Te.meshphong_frag},standard:{uniforms:sn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag},toon:{uniforms:sn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new ge(0)}}]),vertexShader:Te.meshtoon_vert,fragmentShader:Te.meshtoon_frag},matcap:{uniforms:sn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Te.meshmatcap_vert,fragmentShader:Te.meshmatcap_frag},points:{uniforms:sn([ne.points,ne.fog]),vertexShader:Te.points_vert,fragmentShader:Te.points_frag},dashed:{uniforms:sn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Te.linedashed_vert,fragmentShader:Te.linedashed_frag},depth:{uniforms:sn([ne.common,ne.displacementmap]),vertexShader:Te.depth_vert,fragmentShader:Te.depth_frag},normal:{uniforms:sn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Te.meshnormal_vert,fragmentShader:Te.meshnormal_frag},sprite:{uniforms:sn([ne.sprite,ne.fog]),vertexShader:Te.sprite_vert,fragmentShader:Te.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Te.background_vert,fragmentShader:Te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Te.backgroundCube_vert,fragmentShader:Te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Te.cube_vert,fragmentShader:Te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Te.equirect_vert,fragmentShader:Te.equirect_frag},distance:{uniforms:sn([ne.common,ne.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Te.distance_vert,fragmentShader:Te.distance_frag},shadow:{uniforms:sn([ne.lights,ne.fog,{color:{value:new ge(0)},opacity:{value:1}}]),vertexShader:Te.shadow_vert,fragmentShader:Te.shadow_frag}};Qn.physical={uniforms:sn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new ge(0)},specularColor:{value:new ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Te.meshphysical_vert,fragmentShader:Te.meshphysical_frag};var ul={r:0,b:0,g:0},h0=new Pe,df=new ve;df.set(-1,0,0,0,1,0,0,0,1);function u0(n,t,e,i,r,o){let l=new ge(0),u=r===!0?0:1,h,f,p=null,g=0,_=null,x=new WeakMap,M=null;function w(D){let A=D.isScene===!0?D.background:null;if(A&&A.isTexture){let S=A.mapping;(S===fi||S===Ri||S===zr||S===kr)&&D.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=y(D):A=t.get(A)}return A}function y(D){let A=D.background,S=x.get(D);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},x.set(D,S));let R=D.backgroundBlurriness;if(S.texture!==A||S.version!==A.pmremVersion||S.blurriness!==R){let z=A.image;if(!(z&&(A.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;M===null&&(M=new Qc(n)),S.renderTarget=M.fromTexture(A,R,S.renderTarget),S.texture!==A&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),A.addEventListener("dispose",S.onTextureDispose),S.texture=A),S.version=A.pmremVersion,S.blurriness=R}return S.renderTarget.texture}function v(D){let A=!1,S=w(D);S===null?N(l,u):S&&S.isColor&&(N(S,1),A=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function P(D,A){let S=w(A);S&&S.isCubeTexture?(f===void 0&&(f=new Ce(new Ti(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Qi(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(R,z,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(df),f.material.toneMapped=Ae.getTransfer(S.colorSpace)!==Re,(p!==S||g!==S.version||_!==n.toneMapping)&&(f.material.needsUpdate=!0,p=S,g=S.version,_=n.toneMapping),f.layers.enableAll(),D.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(h===void 0&&(h=new Ce(new Zn(2,2),new Tn({name:"BackgroundMaterial",uniforms:Qi(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=S,h.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,h.material.toneMapped=Ae.getTransfer(S.colorSpace)!==Re,S.matrixAutoUpdate===!0&&S.updateMatrix(),h.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||g!==S.version||_!==n.toneMapping)&&(h.material.needsUpdate=!0,p=S,g=S.version,_=n.toneMapping),h.layers.enableAll(),D.unshift(h,h.geometry,h.material,0,0,null))}function N(D,A){D.getRGB(ul,qc(n)),e.buffers.color.setClear(ul.r,ul.g,ul.b,A,o)}function I(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),x=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return l},setClearColor:function(D,A=1){l.set(D),u=A,N(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(D){u=D,N(l,u)},render:v,addToRenderList:P,dispose:I}}function f0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=_(null),o=r,l=!1;function u(Y,q,U,J,et){let st=!1,K=g(Y,J,U,q);o!==K&&(o=K,f(o.object)),st=x(Y,J,U,et),st&&M(Y,J,U,et),et!==null&&t.update(et,n.ELEMENT_ARRAY_BUFFER),(st||l)&&(l=!1,I(Y,q,U,J),et!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function h(){return n.createVertexArray()}function f(Y){return n.bindVertexArray(Y)}function p(Y){return n.deleteVertexArray(Y)}function g(Y,q,U,J){let et=J.wireframe===!0,st=i[q.id];st===void 0&&(st={},i[q.id]=st);let K=Y.isInstancedMesh===!0?Y.id:0,ot=st[K];ot===void 0&&(ot={},st[K]=ot);let it=ot[U.id];it===void 0&&(it={},ot[U.id]=it);let ut=it[et];return ut===void 0&&(ut=_(h()),it[et]=ut),ut}function _(Y){let q=[],U=[],J=[];for(let et=0;et<e;et++)q[et]=0,U[et]=0,J[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:U,attributeDivisors:J,object:Y,attributes:{},index:null}}function x(Y,q,U,J){let et=o.attributes,st=q.attributes,K=0,ot=U.getAttributes();for(let it in ot)if(ot[it].location>=0){let It=et[it],Ft=st[it];if(Ft===void 0&&(it==="instanceMatrix"&&Y.instanceMatrix&&(Ft=Y.instanceMatrix),it==="instanceColor"&&Y.instanceColor&&(Ft=Y.instanceColor)),It===void 0||It.attribute!==Ft||Ft&&It.data!==Ft.data)return!0;K++}return o.attributesNum!==K||o.index!==J}function M(Y,q,U,J){let et={},st=q.attributes,K=0,ot=U.getAttributes();for(let it in ot)if(ot[it].location>=0){let It=st[it];It===void 0&&(it==="instanceMatrix"&&Y.instanceMatrix&&(It=Y.instanceMatrix),it==="instanceColor"&&Y.instanceColor&&(It=Y.instanceColor));let Ft={};Ft.attribute=It,It&&It.data&&(Ft.data=It.data),et[it]=Ft,K++}o.attributes=et,o.attributesNum=K,o.index=J}function w(){let Y=o.newAttributes;for(let q=0,U=Y.length;q<U;q++)Y[q]=0}function y(Y){v(Y,0)}function v(Y,q){let U=o.newAttributes,J=o.enabledAttributes,et=o.attributeDivisors;U[Y]=1,J[Y]===0&&(n.enableVertexAttribArray(Y),J[Y]=1),et[Y]!==q&&(n.vertexAttribDivisor(Y,q),et[Y]=q)}function P(){let Y=o.newAttributes,q=o.enabledAttributes;for(let U=0,J=q.length;U<J;U++)q[U]!==Y[U]&&(n.disableVertexAttribArray(U),q[U]=0)}function N(Y,q,U,J,et,st,K){K===!0?n.vertexAttribIPointer(Y,q,U,et,st):n.vertexAttribPointer(Y,q,U,J,et,st)}function I(Y,q,U,J){w();let et=J.attributes,st=U.getAttributes(),K=q.defaultAttributeValues;for(let ot in st){let it=st[ot];if(it.location>=0){let ut=et[ot];if(ut===void 0&&(ot==="instanceMatrix"&&Y.instanceMatrix&&(ut=Y.instanceMatrix),ot==="instanceColor"&&Y.instanceColor&&(ut=Y.instanceColor)),ut!==void 0){let It=ut.normalized,Ft=ut.itemSize,nt=t.get(ut);if(nt===void 0)continue;let Z=nt.buffer,Mt=nt.type,Rt=nt.bytesPerElement,Xt=Mt===n.INT||Mt===n.UNSIGNED_INT||ut.gpuType===Ea;if(ut.isInterleavedBufferAttribute){let Et=ut.data,Vt=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,se=ut.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Pt=0;Pt<it.locationSize;Pt++)v(it.location+Pt,Et.meshPerAttribute);Y.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Pt=0;Pt<it.locationSize;Pt++)y(it.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Pt=0;Pt<it.locationSize;Pt++)N(it.location+Pt,Ft/it.locationSize,Mt,It,Vt*Rt,(se+Ft/it.locationSize*Pt)*Rt,Xt)}else{if(ut.isInstancedBufferAttribute){for(let Et=0;Et<it.locationSize;Et++)v(it.location+Et,ut.meshPerAttribute);Y.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Et=0;Et<it.locationSize;Et++)y(it.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Et=0;Et<it.locationSize;Et++)N(it.location+Et,Ft/it.locationSize,Mt,It,Ft*Rt,Ft/it.locationSize*Et*Rt,Xt)}}else if(K!==void 0){let It=K[ot];if(It!==void 0)switch(It.length){case 2:n.vertexAttrib2fv(it.location,It);break;case 3:n.vertexAttrib3fv(it.location,It);break;case 4:n.vertexAttrib4fv(it.location,It);break;default:n.vertexAttrib1fv(it.location,It)}}}}P()}function D(){z();for(let Y in i){let q=i[Y];for(let U in q){let J=q[U];for(let et in J){let st=J[et];for(let K in st)p(st[K].object),delete st[K];delete J[et]}}delete i[Y]}}function A(Y){if(i[Y.id]===void 0)return;let q=i[Y.id];for(let U in q){let J=q[U];for(let et in J){let st=J[et];for(let K in st)p(st[K].object),delete st[K];delete J[et]}}delete i[Y.id]}function S(Y){for(let q in i){let U=i[q];for(let J in U){let et=U[J];if(et[Y.id]===void 0)continue;let st=et[Y.id];for(let K in st)p(st[K].object),delete st[K];delete et[Y.id]}}}function R(Y){for(let q in i){let U=i[q],J=Y.isInstancedMesh===!0?Y.id:0,et=U[J];if(et!==void 0){for(let st in et){let K=et[st];for(let ot in K)p(K[ot].object),delete K[ot];delete et[st]}delete U[J],Object.keys(U).length===0&&delete i[q]}}}function z(){F(),l=!0,o!==r&&(o=r,f(o.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:u,reset:z,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfObject:R,releaseStatesOfProgram:S,initAttributes:w,enableAttribute:y,disableUnusedAttributes:P}}function d0(n,t,e){let i;function r(h){i=h}function o(h,f){n.drawArrays(i,h,f),e.update(f,i,1)}function l(h,f,p){p!==0&&(n.drawArraysInstanced(i,h,f,p),e.update(f,i,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,f,0,p);let _=0;for(let x=0;x<p;x++)_+=f[x];e.update(_,i,1)}this.setMode=r,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function p0(n,t,e,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(S){return!(S!==Bn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(S){let R=S===An&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==dn&&S!==pn&&!R&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=h(f);p!==f&&(me("WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),P=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),N=n.getParameter(n.MAX_VARYING_VECTORS),I=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:h,textureFormatReadable:l,textureTypeReadable:u,precision:f,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:P,maxVaryings:N,maxFragmentUniforms:I,maxSamples:D,samples:A}}function m0(n){let t=this,e=null,i=0,r=!1,o=!1,l=new on,u=new ve,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let x=g.length!==0||_||i!==0||r;return r=_,i=g.length,x},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,_){e=p(g,_,0)},this.setState=function(g,_,x){let M=g.clippingPlanes,w=g.clipIntersection,y=g.clipShadows,v=n.get(g);if(!r||M===null||M.length===0||o&&!y)o?p(null):f();else{let P=o?0:i,N=P*4,I=v.clippingState||null;h.value=I,I=p(M,_,N,x);for(let D=0;D!==N;++D)I[D]=e[D];v.clippingState=I,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=P}};function f(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(g,_,x,M){let w=g!==null?g.length:0,y=null;if(w!==0){if(y=h.value,M!==!0||y===null){let v=x+w*4,P=_.matrixWorldInverse;u.getNormalMatrix(P),(y===null||y.length<v)&&(y=new Float32Array(v));for(let N=0,I=x;N!==w;++N,I+=4)l.copy(g[N]).applyMatrix4(P,u),l.normal.toArray(y,I),y[I+3]=l.constant}h.value=y,h.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,y}}var qu=256,g0=3,_0=20,pf=256,mf=16,x0=3,y0=new W,v0=new ge,Gs=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,o={}){let{size:l=256,position:u=y0}=o,h=this._renderer;this._setSize(l);let f=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=h.autoClear,_=h.autoClearColor,x=h.autoClearDepth,M=h.autoClearStencil,w=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,w===null&&(t.background=h.getClearColor(v0));let y=new Os(i,r,p);return y.position.copy(u),y.update(h,t),h.autoClear=g,h.autoClearColor=_,h.autoClearDepth=x,h.autoClearStencil=M,t.background=w,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qu,Zr(t))}_fromTexture(t,e){t.mapping===fi||t.mapping===Ri?this._setSize(t.image.length===0?qu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=pl(t,!1,!1),i=Math.log2(t)-g0;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=M0(),this._integrationMaterial=S0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/mf);for(let l=0;l<=i;l++){let u=n.lodToRoughness(l,i);if(l>i-x0)o.roughness.value=u,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let h=u>0?Math.log2(e)+.5*Math.log2(6/(pf*Math.pow(u,4)))+.5:0;r.roughness.value=u,r.lodBias.value=h,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=b0());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,i)}};function M0(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function T0(n){let t=new WeakMap,e=new WeakMap,i=null;function r(_,x=!1){return _==null?null:x?l(_):o(_)}function o(_){if(_&&_.isTexture){let x=_.mapping;if(x===zr||x===kr)if(t.has(_)){let M=t.get(_).texture;return u(M,_.mapping)}else{let M=_.image;if(M&&M.height>0){let w=new Kr(M.height);return w.fromEquirectangularTexture(n,_),t.set(_,w),_.addEventListener("dispose",f),u(w.texture,_.mapping)}else return null}}return _}function l(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){let x=_.mapping,M=x===zr||x===kr,w=x===fi||x===Ri;if(M||w){let y=e.get(_),v=y!==void 0?y.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==v)return i===null&&(i=new Gs(n)),y=M?i.fromEquirectangular(_,y):i.fromCubemap(_,y),y.texture.pmremVersion=_.pmremVersion,e.set(_,y),y.texture;if(y!==void 0)return y.texture;{let P=_.image;return M&&P&&P.height>0||w&&P&&h(P)?(i===null&&(i=new Gs(n)),y=M?i.fromEquirectangular(_):i.fromCubemap(_),y.texture.pmremVersion=_.pmremVersion,e.set(_,y),_.addEventListener("dispose",p),y.texture):null}}}return _}function u(_,x){return x===zr?_.mapping=fi:x===kr&&(_.mapping=Ri),_}function h(_){let x=0,M=6;for(let w=0;w<M;w++)_[w]!==void 0&&x++;return x===M}function f(_){let x=_.target;x.removeEventListener("dispose",f);let M=t.get(x);M!==void 0&&(t.delete(x),M.dispose())}function p(_){let x=_.target;x.removeEventListener("dispose",p);let M=e.get(x);M!==void 0&&(e.delete(x),M.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function w0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Hn("WebGLRenderer: "+i+" extension not supported."),r}}}function A0(n,t,e,i){let r={},o=new WeakMap,l=new FinalizationRegistry(M=>delete r[M]);function u(M){h(M.target)}function h(M){M.index!==null&&t.remove(M.index);for(let y in M.attributes)t.remove(M.attributes[y]);M.removeEventListener("dispose",u),delete r[M.id],l.unregister(M);let w=o.get(M);w&&(t.remove(w),o.delete(M)),i.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,e.memory.geometries--}function f(M,w){return r[w.id]!==void 0||(w.addEventListener("dispose",u),r[w.id]=new WeakRef(w),l.register(w,w.id,w),e.memory.geometries++),w}function p(M){let w=M.attributes;for(let y in w)t.update(w[y],n.ARRAY_BUFFER)}function g(M){let w=M.index,y=M.attributes.position,v=0;if(y===void 0)return;let P=w!==null?w.count:y.count-1,N=y.count>=65535?Is:Cs,I=new N(Math.ceil(P/3)*6,1),D=I.array;if(w!==null){let S=w.array;v=w.version;for(let R=0,z=0;R<P;R+=3){let F=S[R+0],Y=S[R+1],q=S[R+2];D[z++]=F,D[z++]=Y,D[z++]=Y,D[z++]=q,D[z++]=q,D[z++]=F}}else{v=y.version;for(let S=0,R=0;S<P;S+=3){let z=S+0,F=S+1,Y=S+2;D[R++]=z,D[R++]=F,D[R++]=F,D[R++]=Y,D[R++]=Y,D[R++]=z}}I.version=v;let A=o.get(M);A&&t.remove(A),o.set(M,I)}function _(M){let w=o.get(M);if(w){let y=M.index;y!==null&&w.version<y.version&&g(M)}else g(M);return o.get(M)}function x(){for(let M in r){let w=r[M].deref();w!==void 0&&h(w)}}return{get:f,update:p,getWireframeAttribute:_,dispose:x}}function E0(n,t,e){let i;function r(g){i=g}let o,l;function u(g){o=g.type,l=g.bytesPerElement}function h(g,_){n.drawElements(i,_,o,g*l),e.update(_,i,1)}function f(g,_,x){x!==0&&(n.drawElementsInstanced(i,_,o,g*l,x),e.update(_,i,x))}function p(g,_,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,o,g,0,x);let w=0;for(let y=0;y<x;y++)w+=_[y];e.update(w,i,1)}this.setMode=r,this.setIndex=u,this.render=h,this.renderInstances=f,this.renderMultiDraw=p}function P0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,l,u){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=u*(o/3);break;case n.LINES:e.lines+=u*(o/2);break;case n.LINE_STRIP:e.lines+=u*(o-1);break;case n.LINE_LOOP:e.lines+=u*o;break;case n.POINTS:e.points+=u*o;break;default:fe("WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function C0(n,t,e){let i=new WeakMap,r=new Ne;function o(l,u,h){let f=l.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=p!==void 0?p.length:0,_=i.get(u);if(_===void 0||_.count!==g){let z=function(){S.dispose(),i.delete(u),u.removeEventListener("dispose",z)};_!==void 0&&_.texture.dispose();let x=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,w=u.morphAttributes.color!==void 0,y=u.morphAttributes.position||[],v=u.morphAttributes.normal||[],P=u.morphAttributes.color||[],N=0;x===!0&&(N=1),M===!0&&(N=2),w===!0&&(N=3);let I=u.attributes.position.count*N,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let A=new Float32Array(I*D*4*g),S=new ur(A,I,D,g);S.type=pn,S.needsUpdate=!0;let R=N*4;for(let F=0;F<g;F++){let Y=y[F],q=v[F],U=P[F],J=I*D*4*F;for(let et=0;et<Y.count;et++){let st=et*R;x===!0&&(r.fromBufferAttribute(Y,et),A[J+st+0]=r.x,A[J+st+1]=r.y,A[J+st+2]=r.z,A[J+st+3]=0),M===!0&&(r.fromBufferAttribute(q,et),A[J+st+4]=r.x,A[J+st+5]=r.y,A[J+st+6]=r.z,A[J+st+7]=0),w===!0&&(r.fromBufferAttribute(U,et),A[J+st+8]=r.x,A[J+st+9]=r.y,A[J+st+10]=r.z,A[J+st+11]=U.itemSize===4?r.w:1)}}_={count:g,texture:S,size:new Ct(I,D)},i.set(u,_),u.addEventListener("dispose",z)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let x=0;for(let w=0;w<f.length;w++)x+=f[w];let M=u.morphTargetsRelative?1:1-x;h.getUniforms().setValue(n,"morphTargetBaseInfluence",M),h.getUniforms().setValue(n,"morphTargetInfluences",f)}h.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}return{update:o}}function I0(n,t,e,i,r){let o=new WeakMap;function l(f){let p=r.render.frame,g=f.geometry,_=t.get(f,g);if(o.get(_)!==p&&(t.update(_),o.set(_,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",h)===!1&&f.addEventListener("dispose",h),o.get(f)!==p&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return _}function u(){o=new WeakMap}function h(f){let p=f.target;p.removeEventListener("dispose",h),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:l,dispose:u}}var R0={[wc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Pc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Br]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function L0(n,t,e,i,r,o){let l=new $e(t,e,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,h=null,f=null,p=new ke;p.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new xe([0,2,0,0,2,0],2));let g=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new Ce(p,g),x=new Yi(-1,1,1,-1,0,1),M=null,w=null,y=!1,v,P=null,N=[],I=!1,D=performance.now();this.setSize=function(A,S){l.setSize(A,S),u!==null&&u.setSize(A,S),h!==null&&h.setSize(A,S);for(let R=0;R<N.length;R++){let z=N[R];z.setSize&&z.setSize(A,S)}},this.setEffects=function(A){N=A,I=N.length>0&&N[0].isRenderPass===!0;let S=l.width,R=l.height;N.length>0&&u===null&&(u=new $e(S,R,{type:An,depthBuffer:!1,stencilBuffer:!1}),h=new $e(S,R,{type:An,depthBuffer:!1,stencilBuffer:!1}));let z=r===!0&&N.some(F=>F.needsDepthTexture===!0);z!==(l.depthTexture!==null)&&(z===!0&&f===null&&(f=new li(S,R),o===!0&&(f.format=Kn,f.type=Ki)),l.dispose(),l.depthTexture=z?f:null,l.resolveDepthBuffer=z,l.storeMultisampledDepthBuffer=z);for(let F=0;F<N.length;F++){let Y=N[F];Y.setSize&&Y.setSize(S,R),z&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(f)}},this.begin=function(A,S){if(y||A.toneMapping===$n&&N.length===0)return!1;if(P=S,S!==null){let R=S.width,z=S.height;(l.width!==R||l.height!==z)&&this.setSize(R,z)}return I===!1&&A.setRenderTarget(l),v=A.toneMapping,A.toneMapping=$n,!0},this.hasRenderPass=function(){return I},this.end=function(A){A.toneMapping=v,y=!0;let S=performance.now(),R=(S-D)/1e3;D=S;let z=l,F=u;for(let Y=0;Y<N.length;Y++){let q=N[Y];q.enabled!==!1&&(q.render(A,F,z,R),q.needsSwap!==!1&&(z=F,F=F===u?h:u))}if(M!==A.outputColorSpace||w!==A.toneMapping){M=A.outputColorSpace,w=A.toneMapping,g.defines={},Ae.getTransfer(M)===Re&&(g.defines.SRGB_TRANSFER="");let Y=R0[w];Y&&(g.defines[Y]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=z.texture,A.setRenderTarget(P),A.render(_,x),P=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){l.dispose(),u!==null&&u.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),p.dispose(),g.dispose()}}var gf=new hn,_f=new li(1,1),xf=new mr(1),yf=new ur,vf=new na,Mf=new pr,Zu=[],Ju=[],$u=new Float32Array(16),Ku=new Float32Array(9),ju=new Float32Array(4);function Hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,o=Zu[r];if(o===void 0&&(o=new Float32Array(r),Zu[r]=o),t!==0){i.toArray(o,0);for(let l=1,u=0;l!==t;++l)u+=e,n[l].toArray(o,u)}return o}function We(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gl(n,t){let e=Ju[t];e===void 0&&(e=new Int32Array(t),Ju[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function D0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function N0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function F0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function U0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(We(e,i))return;ju.set(i),n.uniformMatrix2fv(this.addr,!1,ju),Ye(e,i)}}function B0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(We(e,i))return;Ku.set(i),n.uniformMatrix3fv(this.addr,!1,Ku),Ye(e,i)}}function z0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(We(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(We(e,i))return;$u.set(i),n.uniformMatrix4fv(this.addr,!1,$u),Ye(e,i)}}function k0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function X0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function _l(n){return n.version===0&&(n.compareFunction=Gc,n.needsUpdate=!0),n}function Z0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=_l(_f):o=gf,e.setTexture2D(t||o,r)}function J0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||vf,r)}function $0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=_l(xf):o=Mf,e.setTextureCube(t||o,r)}function K0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||yf,r)}function j0(n){switch(n){case 5126:return D0;case 35664:return N0;case 35665:return O0;case 35666:return F0;case 35674:return U0;case 35675:return B0;case 35676:return z0;case 5124:case 35670:return k0;case 35667:case 35671:return G0;case 35668:case 35672:return V0;case 35669:case 35673:return H0;case 5125:return X0;case 36294:return W0;case 36295:return Y0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Z0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return K0}}function Q0(n,t){n.uniform1fv(this.addr,t)}function t_(n,t){let e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function e_(n,t){let e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function n_(n,t){let e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function i_(n,t){let e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function s_(n,t){let e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function r_(n,t){let e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function o_(n,t){n.uniform1iv(this.addr,t)}function a_(n,t){n.uniform2iv(this.addr,t)}function l_(n,t){n.uniform3iv(this.addr,t)}function c_(n,t){n.uniform4iv(this.addr,t)}function h_(n,t){n.uniform1uiv(this.addr,t)}function u_(n,t){n.uniform2uiv(this.addr,t)}function f_(n,t){n.uniform3uiv(this.addr,t)}function d_(n,t){n.uniform4uiv(this.addr,t)}function p_(n,t,e){let i=this.cache,r=t.length,o=gl(e,r);We(i,o)||(n.uniform1iv(this.addr,o),Ye(i,o));let l;this.type===n.SAMPLER_2D_SHADOW?l=_l(_f):l=gf;for(let u=0;u!==r;++u)e.setTexture2D(t[u]||l,o[u])}function m_(n,t,e){let i=this.cache,r=t.length,o=gl(e,r);We(i,o)||(n.uniform1iv(this.addr,o),Ye(i,o));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||vf,o[l])}function g_(n,t,e){let i=this.cache,r=t.length,o=gl(e,r);We(i,o)||(n.uniform1iv(this.addr,o),Ye(i,o));let l;this.type===n.SAMPLER_CUBE_SHADOW?l=_l(xf):l=Mf;for(let u=0;u!==r;++u)e.setTextureCube(t[u]||l,o[u])}function __(n,t,e){let i=this.cache,r=t.length,o=gl(e,r);We(i,o)||(n.uniform1iv(this.addr,o),Ye(i,o));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||yf,o[l])}function x_(n){switch(n){case 5126:return Q0;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return o_;case 35667:case 35671:return a_;case 35668:case 35672:return l_;case 35669:case 35673:return c_;case 5125:return h_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}var th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}},eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x_(e.type)}},nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let o=0,l=r.length;o!==l;++o){let u=r[o];u.setValue(t,e[u.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Qu(n,t){n.seq.push(t),n.map[t.id]=t}function y_(n,t,e){let i=n.name,r=i.length;for(Kc.lastIndex=0;;){let o=Kc.exec(i),l=Kc.lastIndex,u=o[1],h=o[2]==="]",f=o[3];if(h&&(u=u|0),f===void 0||f==="["&&l+2===r){Qu(e,f===void 0?new th(u,n,t):new eh(u,n,t));break}else{let g=e.map[u];g===void 0&&(g=new nh(u),Qu(e,g)),e=g}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){let u=t.getActiveUniform(e,l),h=t.getUniformLocation(e,u.name);y_(u,h,this)}let r=[],o=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(l):o.push(l);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,i,r){let o=this.map[e];o!==void 0&&o.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let o=0,l=e.length;o!==l;++o){let u=e[o],h=i[u.id];h.needsUpdate!==!1&&u.setValue(t,h.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,o=t.length;r!==o;++r){let l=t[r];l.id in e&&i.push(l)}return i}};function tf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var v_=37297,M_=0;function S_(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let l=r;l<o;l++){let u=l+1;i.push(`${u===t?">":" "} ${u}: ${e[l]}`)}return i.join(`
`)}var ef=new ve;function b_(n){Ae._getMatrix(ef,Ae.workingColorSpace,n);let t=`mat3( ${ef.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case cr:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let u=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+S_(n.getShaderSource(t),u)}else return o}function T_(n,t){let e=b_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var w_={[wc]:"Linear",[Ac]:"Reinhard",[Ec]:"Cineon",[Pc]:"ACESFilmic",[Ic]:"AgX",[Br]:"Neutral",[Cc]:"Custom"};function A_(n,t){let e=w_[t];return e===void 0?(me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fl=new W;function E_(){Ae.getLuminanceCoefficients(fl);let n=fl.x.toFixed(4),t=fl.y.toFixed(4),e=fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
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
#define LOW_PRECISION`),t}var O_={[qi]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function F_(n){return O_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U_={[Ri]:"ENVMAP_MODE_REFRACTION"};function B_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":U_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var z_={[wa]:"ENVMAP_BLENDING_MULTIPLY",[xu]:"ENVMAP_BLENDING_MIX",[yu]:"ENVMAP_BLENDING_ADD"};function k_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":z_[n.combine]||"ENVMAP_BLENDING_NONE"}function G_(n,t,e,i){let r=n.getContext(),o=e.defines,l=e.vertexShader,u=e.fragmentShader,h=F_(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=B_(e),g=k_(e),_=P_(e),x=C_(o),M=r.createProgram(),w,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($r).join(`
`),w.length>0&&(w+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter($r).join(`
`),y.length>0&&(y+=`
`)):(w=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),y=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$n?"#define TONE_MAPPING":"",e.toneMapping!==$n?Te.tonemapping_pars_fragment:"",e.toneMapping!==$n?A_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Te.colorspace_pars_fragment,T_("linearToOutputTexel",e.outputColorSpace),E_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),l=ih(l),l=sf(l,e),l=rf(l,e),u=ih(u),u=sf(u,e),u=rf(u,e),l=of(l),u=of(u),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,w=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,y=["#define varying in",e.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let P=v+w+l,N=v+y+u,I=tf(r,r.VERTEX_SHADER,P),D=tf(r,r.FRAGMENT_SHADER,N);r.attachShader(M,I),r.attachShader(M,D),e.index0AttributeName!==void 0?r.bindAttribLocation(M,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(M,0,"position"),r.linkProgram(M);function A(F){if(n.debug.checkShaderErrors){let Y=r.getProgramInfoLog(M)||"",q=r.getShaderInfoLog(I)||"",U=r.getShaderInfoLog(D)||"",J=Y.trim(),et=q.trim(),st=U.trim(),K=!0,ot=!0;if(r.getProgramParameter(M,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,M,I,D);else{let it=nf(r,I,"vertex"),ut=nf(r,D,"fragment");fe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(M,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+J+`
`+it+`
`+ut)}else J!==""?me("WebGLProgram: Program Info Log:",J):(et===""||st==="")&&(ot=!1);ot&&(F.diagnostics={runnable:K,programLog:J,vertexShader:{log:et,prefix:w},fragmentShader:{log:st,prefix:y}})}r.deleteShader(I),r.deleteShader(D),S=new ks(r,M),R=I_(r,M)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let R;this.getAttributes=function(){return R===void 0&&A(this),R};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=r.getProgramParameter(M,v_)),z},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M_++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=I,this.fragmentShader=D,this}var V_=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rh(t),e.set(t,i)),i}},rh=class{constructor(t){this.id=V_++,this.code=t,this.usedTimes=0}};function H_(n){return n===Li||n===Wr||n===Yr}function X_(n,t,e,i,r,o){let l=new Es,u=new sh,h=new Set,f=[],p=new Map,g=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function M(S,R,z,F,Y,q){let U=F.fog,J=Y.geometry,et=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,st=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,K=t.get(S.envMap||et,st),ot=_[S.type],it=i.precision;S.precision!==null&&(it=i.getMaxPrecision(S.precision),it!==S.precision&&me("WebGLProgram.getParameters:",S.precision,"not supported, using",it,"instead."));let ut=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,It=ut!==void 0?ut.length:0,Ft=0;J.morphAttributes.position!==void 0&&(Ft=1),J.morphAttributes.normal!==void 0&&(Ft=2),J.morphAttributes.color!==void 0&&(Ft=3);let nt,Z,Mt,Rt;if(ot){let lt=Qn[ot];nt=lt.vertexShader,Z=lt.fragmentShader}else{nt=S.vertexShader,Z=S.fragmentShader;let lt=u.getVertexShaderStage(S),Wt=u.getFragmentShaderStage(S);u.update(S,lt,Wt),Mt=lt.id,Rt=Wt.id}let Xt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),Vt=Y.isInstancedMesh===!0,se=Y.isBatchedMesh===!0,Pt=!!S.map,zt=!!S.matcap,Jt=!!K,ct=Jt&&K.isPMREMTexture===!0,pt=!!S.aoMap,yt=!!S.lightMap,Zt=!!S.bumpMap&&S.wireframe===!1,At=!!S.normalMap,ie=!!S.displacementMap,qt=!!S.emissiveMap,he=!!S.metalnessMap,ue=!!S.roughnessMap,_e=S.anisotropy>0,O=S.clearcoat>0,Tt=S.diffuseRoughness>0,V=S.dispersion>0,j=S.retroreflectivity>0,Q=S.iridescence>0,Ut=S.sheen>0,St=S.transmission>0,Bt=_e&&!!S.anisotropyMap,E=O&&!!S.clearcoatMap,T=O&&!!S.clearcoatNormalMap,tt=O&&!!S.clearcoatRoughnessMap,bt=Tt&&!!S.diffuseRoughnessMap,xt=Q&&!!S.iridescenceMap,Ht=Q&&!!S.iridescenceThicknessMap,kt=Ut&&!!S.sheenColorMap,gt=Ut&&!!S.sheenRoughnessMap,ft=!!S.specularMap,Gt=!!S.specularColorMap,ee=!!S.specularIntensityMap,k=St&&!!S.transmissionMap,_t=St&&!!S.thicknessMap,Ot=!!S.gradientMap,Yt=!!S.alphaMap,$t=S.alphaTest>0,Qt=!!S.alphaHash,X=!!S.extensions,H=$n;S.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(H=n.toneMapping);let vt=ct?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,dt={shaderID:ot,shaderType:S.type,shaderName:S.name,vertexShader:nt,fragmentShader:Z,defines:S.defines,customVertexShaderID:Mt,customFragmentShaderID:Rt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:it,batching:se,batchingColor:se&&Y._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&Y.instanceColor!==null,instancingMorph:Vt&&Y.morphTexture!==null,outputColorSpace:Xt===null?n.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Pt,matcap:zt,envMap:Jt,envMapMode:Jt&&K.mapping,envMapPMREM:ct,envMapMaxLod:ct?vt.length-1:null,envMapSize:ct?vt[0].width:null,aoMap:pt,lightMap:yt,bumpMap:Zt,normalMap:At,displacementMap:ie,emissiveMap:qt,normalMapObjectSpace:At&&S.normalMapType===Su,normalMapTangentSpace:At&&S.normalMapType===qr,packedNormalMap:At&&S.normalMapType===qr&&H_(S.normalMap.format),metalnessMap:he,roughnessMap:ue,anisotropy:_e,anisotropyMap:Bt,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:Tt,diffuseRoughnessMap:bt,dispersion:V,retroreflection:j,iridescence:Q,iridescenceMap:xt,iridescenceThicknessMap:Ht,sheen:Ut,sheenColorMap:kt,sheenRoughnessMap:gt,specularMap:ft,specularColorMap:Gt,specularIntensityMap:ee,transmission:St,transmissionMap:k,thicknessMap:_t,gradientMap:Ot,opaque:S.transparent===!1&&S.blending===Bs&&S.alphaToCoverage===!1,alphaMap:Yt,alphaTest:$t,alphaHash:Qt,combine:S.combine,mapUv:Pt&&x(S.map.channel),aoMapUv:pt&&x(S.aoMap.channel),lightMapUv:yt&&x(S.lightMap.channel),bumpMapUv:Zt&&x(S.bumpMap.channel),normalMapUv:At&&x(S.normalMap.channel),displacementMapUv:ie&&x(S.displacementMap.channel),emissiveMapUv:qt&&x(S.emissiveMap.channel),metalnessMapUv:he&&x(S.metalnessMap.channel),roughnessMapUv:ue&&x(S.roughnessMap.channel),anisotropyMapUv:Bt&&x(S.anisotropyMap.channel),clearcoatMapUv:E&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&x(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&x(S.diffuseRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&x(S.sheenRoughnessMap.channel),specularMapUv:ft&&x(S.specularMap.channel),specularColorMapUv:Gt&&x(S.specularColorMap.channel),specularIntensityMapUv:ee&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:Yt&&x(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(At||_e),vertexNormals:!!J.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!J.attributes.uv&&(Pt||Yt),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||J.attributes.normal===void 0&&At===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Et,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:J.attributes.position!==void 0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Ft,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(lt=>lt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:H,decodeVideoTexture:Pt&&S.map.isVideoTexture===!0&&Ae.getTransfer(S.map.colorSpace)===Re,decodeVideoTextureEmissive:qt&&S.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(S.emissiveMap.colorSpace)===Re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===je,flipSided:S.side===Ke,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:X&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&S.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dt.vertexUv1s=h.has(1),dt.vertexUv2s=h.has(2),dt.vertexUv3s=h.has(3),h.clear(),dt}function w(S){let R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(let z in S.defines)R.push(z),R.push(S.defines[z]);return S.isRawShaderMaterial===!1&&(y(R,S),v(R,S)),R.push(S.customProgramCacheKey),R.join()}function y(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapPMREM),S.push(R.envMapMaxLod),S.push(R.envMapSize),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.diffuseRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.numSunLights),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numSunLightShadows),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbeGrids),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function v(S,R){l.disableAll(),R.instancing&&l.enable(0),R.instancingColor&&l.enable(1),R.instancingMorph&&l.enable(2),R.matcap&&l.enable(3),R.envMap&&l.enable(4),R.normalMapObjectSpace&&l.enable(5),R.normalMapTangentSpace&&l.enable(6),R.clearcoat&&l.enable(7),R.iridescence&&l.enable(8),R.alphaTest&&l.enable(9),R.vertexColors&&l.enable(10),R.vertexAlphas&&l.enable(11),R.vertexUv1s&&l.enable(12),R.vertexUv2s&&l.enable(13),R.vertexUv3s&&l.enable(14),R.vertexTangents&&l.enable(15),R.anisotropy&&l.enable(16),R.alphaHash&&l.enable(17),R.batching&&l.enable(18),R.dispersion&&l.enable(19),R.retroreflection&&l.enable(24),R.diffuseRoughness&&l.enable(25),R.batchingColor&&l.enable(20),R.gradientMap&&l.enable(21),R.packedNormalMap&&l.enable(22),R.vertexNormals&&l.enable(23),S.push(l.mask),l.disableAll(),R.fog&&l.enable(0),R.useFog&&l.enable(1),R.flatShading&&l.enable(2),R.logarithmicDepthBuffer&&l.enable(3),R.reversedDepthBuffer&&l.enable(4),R.skinning&&l.enable(5),R.morphTargets&&l.enable(6),R.morphNormals&&l.enable(7),R.morphColors&&l.enable(8),R.premultipliedAlpha&&l.enable(9),R.shadowMapEnabled&&l.enable(10),R.doubleSided&&l.enable(11),R.flipSided&&l.enable(12),R.useDepthPacking&&l.enable(13),R.dithering&&l.enable(14),R.transmission&&l.enable(15),R.sheen&&l.enable(16),R.opaque&&l.enable(17),R.pointsUvs&&l.enable(18),R.decodeVideoTexture&&l.enable(19),R.decodeVideoTextureEmissive&&l.enable(20),R.alphaToCoverage&&l.enable(21),R.numLightProbeGrids>0&&l.enable(22),R.hasPositionAttribute&&l.enable(23),S.push(l.mask)}function P(S){let R=_[S.type],z;if(R){let F=Qn[R];z=Gu.clone(F.uniforms)}else z=S.uniforms;return z}function N(S,R){let z=p.get(R);return z!==void 0?++z.usedTimes:(z=new G_(n,R,S,r),f.push(z),p.set(R,z)),z}function I(S){if(--S.usedTimes===0){let R=f.indexOf(S);f[R]=f[f.length-1],f.pop(),p.delete(S.cacheKey),S.destroy()}}function D(S){u.remove(S)}function A(){u.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:P,acquireProgram:N,releaseProgram:I,releaseShaderCache:D,programs:f,dispose:A}}function W_(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let u=n.get(l);return u===void 0&&(u={},n.set(l,u)),u}function i(l){n.delete(l)}function r(l,u,h){n.get(l)[u]=h}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:o}}function Y_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function lf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function cf(){let n=[],t=0,e=[],i=[],r=[];function o(){t=0,e.length=0,i.length=0,r.length=0}function l(_){let x=0;return _.isInstancedMesh&&(x+=2),_.isSkinnedMesh&&(x+=1),x}function u(_,x,M,w,y,v){let P=n[t];return P===void 0?(P={id:_.id,object:_,geometry:x,material:M,materialVariant:l(_),groupOrder:w,renderOrder:_.renderOrder,z:y,group:v},n[t]=P):(P.id=_.id,P.object=_,P.geometry=x,P.material=M,P.materialVariant=l(_),P.groupOrder=w,P.renderOrder=_.renderOrder,P.z=y,P.group=v),t++,P}function h(_,x,M,w,y,v,P){P.reversedDepth===!0&&(y=-y);let N=u(_,x,M,w,y,v);M.transmission>0?i.push(N):M.transparent===!0?r.push(N):e.push(N)}function f(_,x,M,w,y,v){let P=u(_,x,M,w,y,v);M.transmission>0?i.unshift(P):M.transparent===!0?r.unshift(P):e.unshift(P)}function p(_,x){e.length>1&&e.sort(_||Y_),i.length>1&&i.sort(x||lf),r.length>1&&r.sort(x||lf)}function g(){for(let _=t,x=n.length;_<x;_++){let M=n[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:e,transmissive:i,transparent:r,init:o,push:h,unshift:f,finish:g,sort:p}}function q_(){let n=new WeakMap;function t(i,r){let o=n.get(i),l;return o===void 0?(l=new cf,n.set(i,[l])):r>=o.length?(l=new cf,o.push(l)):l=o[r],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function Z_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ge};break;case"SpotLight":e={position:new W,direction:new W,color:new ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ge,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ge,groundColor:new ge};break;case"RectAreaLight":e={color:new ge,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function J_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $_=0;function K_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function j_(n){let t=new Z_,e=J_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new W,o=new Pe,l=new Pe;function u(f){let p=0,g=0,_=0,x=0,M=0,w=0,y=0,v=0,P=0,N=0,I=0,D=0,A=0,S=0,R=0,z=0;f.sort(K_);for(let Y=0,q=f.length;Y<q;Y++){let U=f[Y],J=U.color,et=U.intensity,st=U.distance,K=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Li?K=U.shadow.map.texture:K=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)p+=J.r*et,g+=J.g*et,_+=J.b*et;else if(U.isSunLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let it=U.shadow,ut=e.get(U);ut.shadowIntensity=it.intensity,ut.shadowBias=it.bias,ut.shadowNormalBias=it.normalBias,ut.shadowRadius=it.radius,ut.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[M]=ut,i.sunShadowMap[M]=K;let It=it.getViewportCount();for(let Ft=0;Ft<It;Ft++)i.sunShadowMatrix[w+Ft]=it.getMatrix(Ft),i.sunShadowCascade[w+Ft]=it._cascadeData[Ft];w+=It,M++}i.sun[x]=ot,x++}else if(U.isDirectionalLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let it=U.shadow,ut=e.get(U);ut.shadowIntensity=it.intensity,ut.shadowBias=it.bias,ut.shadowNormalBias=it.normalBias,ut.shadowRadius=it.radius,ut.shadowMapSize=it.mapSize,i.directionalShadow[y]=ut,i.directionalShadowMap[y]=K,i.directionalShadowMatrix[y]=U.shadow.matrix,D++}i.directional[y]=ot,y++}else if(U.isSpotLight){let ot=t.get(U);ot.position.setFromMatrixPosition(U.matrixWorld),ot.color.copy(J).multiplyScalar(et),ot.distance=st,ot.coneCos=Math.cos(U.angle),ot.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ot.decay=U.decay,i.spot[P]=ot;let it=U.shadow;if(U.map&&(i.spotLightMap[R]=U.map,R++,it.updateMatrices(U),U.castShadow&&z++),i.spotLightMatrix[P]=it.matrix,U.castShadow){let ut=e.get(U);ut.shadowIntensity=it.intensity,ut.shadowBias=it.bias,ut.shadowNormalBias=it.normalBias,ut.shadowRadius=it.radius,ut.shadowMapSize=it.mapSize,i.spotShadow[P]=ut,i.spotShadowMap[P]=K,S++}P++}else if(U.isRectAreaLight){let ot=t.get(U);ot.color.copy(J).multiplyScalar(et),ot.halfWidth.set(U.width*.5,0,0),ot.halfHeight.set(0,U.height*.5,0),i.rectArea[N]=ot,N++}else if(U.isPointLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),ot.distance=U.distance,ot.decay=U.decay,U.castShadow){let it=U.shadow,ut=e.get(U);ut.shadowIntensity=it.intensity,ut.shadowBias=it.bias,ut.shadowNormalBias=it.normalBias,ut.shadowRadius=it.radius,ut.shadowMapSize=it.mapSize,ut.shadowCameraNear=it.camera.near,ut.shadowCameraFar=it.camera.far,i.pointShadow[v]=ut,i.pointShadowMap[v]=K,i.pointShadowMatrix[v]=U.shadow.matrix,A++}i.point[v]=ot,v++}else if(U.isHemisphereLight){let ot=t.get(U);ot.skyColor.copy(U.color).multiplyScalar(et),ot.groundColor.copy(U.groundColor).multiplyScalar(et),i.hemi[I]=ot,I++}}N>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=g,i.ambient[2]=_;let F=i.hash;(F.sunLength!==x||F.directionalLength!==y||F.pointLength!==v||F.spotLength!==P||F.rectAreaLength!==N||F.hemiLength!==I||F.numSunShadows!==M||F.numDirectionalShadows!==D||F.numPointShadows!==A||F.numSpotShadows!==S||F.numSpotMaps!==R)&&(i.sun.length=x,i.directional.length=y,i.spot.length=P,i.rectArea.length=N,i.point.length=v,i.hemi.length=I,i.sunShadow.length=M,i.sunShadowMap.length=M,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+R-z,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=z,F.sunLength=x,F.directionalLength=y,F.pointLength=v,F.spotLength=P,F.rectAreaLength=N,F.hemiLength=I,F.numSunShadows=M,F.numDirectionalShadows=D,F.numPointShadows=A,F.numSpotShadows=S,F.numSpotMaps=R,i.version=$_++)}function h(f,p){let g=0,_=0,x=0,M=0,w=0,y=0,v=p.matrixWorldInverse;for(let P=0,N=f.length;P<N;P++){let I=f[P];if(I.isSunLight){let D=i.sun[g];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(v),g++}else if(I.isDirectionalLight){let D=i.directional[_];D.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(v),_++}else if(I.isSpotLight){let D=i.spot[M];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(v),D.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(v),M++}else if(I.isRectAreaLight){let D=i.rectArea[w];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(v),l.identity(),o.copy(I.matrixWorld),o.premultiply(v),l.extractRotation(o),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),D.halfWidth.applyMatrix4(l),D.halfHeight.applyMatrix4(l),w++}else if(I.isPointLight){let D=i.point[x];D.position.setFromMatrixPosition(I.matrixWorld),D.position.applyMatrix4(v),x++}else if(I.isHemisphereLight){let D=i.hemi[y];D.direction.setFromMatrixPosition(I.matrixWorld),D.direction.transformDirection(v),y++}}}return{setup:u,setupView:h,state:i}}function hf(n){let t=new j_(n),e=[],i=[],r=[];function o(g){p.camera=g,e.length=0,i.length=0,r.length=0}function l(g){g.isLightProbeGrid?r.push(g):e.push(g)}function u(g){i.push(g)}function h(){t.setup(e),r.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function f(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:h,setupLightsView:f,pushLight:l,pushShadow:u}}function Q_(n){let t=new WeakMap;function e(r,o=0){let l=t.get(r),u;return l===void 0?(u=new hf(n),t.set(r,[u])):o>=l.length?(u=new hf(n),l.push(u)):u=l[o],u}function i(){t=new WeakMap}return{get:e,dispose:i}}var tx=`void main() {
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
}`,nx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],ix=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],uf=new Pe,Jr=new W,jc=new W;function sx(n,t,e){let i=new bi,r=new Ct,o=new Ct,l=new Ne,u=new ua,h=new fa,f={},p=e.maxTextureSize,g={[Jn]:Ke,[Ke]:Jn,[je]:je},_=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),x=_.clone();x.defines.HORIZONTAL_PASS=1;let M=new ke;M.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Ce(M,_),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qi;let v=this.type;this.render=function(A,S,R){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||A.length===0)return;this.type===eu&&(me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qi);let z=n.getRenderTarget(),F=n.getActiveCubeFace(),Y=n.getActiveMipmapLevel(),q=n.state;q.setBlending(ui),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let U=v!==this.type;U&&S.traverse(function(J){J.material&&(Array.isArray(J.material)?J.material.forEach(et=>et.needsUpdate=!0):J.material.needsUpdate=!0)});for(let J=0,et=A.length;J<et;J++){let st=A[J],K=st.shadow;if(K===void 0){me("WebGLShadowMap:",st,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let ot=K.getFrameExtents();r.multiply(ot),o.copy(K.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(o.x=Math.floor(p/ot.x),r.x=o.x*ot.x,K.mapSize.x=o.x),r.y>p&&(o.y=Math.floor(p/ot.y),r.y=o.y*ot.y,K.mapSize.y=o.y));let it=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=it,K.map===null||U===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Us){if(st.isPointLight){me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new $e(r.x,r.y,{format:Li,type:An,minFilter:ln,magFilter:ln,generateMipmaps:!1}),K.map.texture.name=st.name+".shadowMap",K.map.depthTexture=new li(r.x,r.y,pn),K.map.depthTexture.name=st.name+".shadowMapDepth",K.map.depthTexture.format=Xn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ze,K.map.depthTexture.magFilter=ze}else st.isPointLight?(K.map=new Kr(r.x),K.map.depthTexture=new mr(r.x,Un)):(K.map=new $e(r.x,r.y),K.map.depthTexture=new li(r.x,r.y,Un)),K.map.depthTexture.name=st.name+".shadowMap",K.map.depthTexture.format=Xn,this.type===qi?(K.map.depthTexture.compareFunction=it?kc:zc,K.map.depthTexture.minFilter=ln,K.map.depthTexture.magFilter=ln):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=ze,K.map.depthTexture.magFilter=ze);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let ut=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();st.isPointLight!==!0&&K.updateMatrices(st,R);let It=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:R.layers;for(let Ft=0;Ft<ut;Ft++){let nt=K.getCamera(Ft);if(st.isPointLight){let Z=K.camera,Mt=K.matrix,Rt=st.distance||Z.far;Rt!==Z.far&&(Z.far=Rt,Z.updateProjectionMatrix()),Jr.setFromMatrixPosition(st.matrixWorld),Z.position.copy(Jr),jc.copy(Z.position),jc.add(nx[Ft]),Z.up.copy(ix[Ft]),Z.lookAt(jc),Z.updateMatrixWorld(),Mt.makeTranslation(-Jr.x,-Jr.y,-Jr.z),uf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),K._frustum.setFromProjectionMatrix(uf,Z.coordinateSystem,Z.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,Ft),n.clear();else{Ft===0&&(n.setRenderTarget(K.map),n.clear());let Z=K.getViewport(Ft);l.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),q.viewport(l)}i=K.getFrustum(Ft),I(S,R,nt,st,It,this.type)}K.isPointLightShadow!==!0&&this.type===Us&&P(K,R),K.needsUpdate=!1}v=this.type,y.needsUpdate=!1,n.setRenderTarget(z,F,Y)};function P(A,S){let R=t.update(w);_.defines.VSM_SAMPLES!==A.blurSamples&&(_.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null?A.mapPass=new $e(r.x,r.y,{format:Li,type:An}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),_.uniforms.shadow_pass.value=A.map.depthTexture,_.uniforms.resolution.value.set(A.map.width,A.map.height),_.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(S,null,R,_,w,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(S,null,R,x,w,null)}function N(A,S,R,z){let F=null,Y=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(Y!==void 0)F=Y;else if(F=R.isPointLight===!0?h:u,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let q=F.uuid,U=S.uuid,J=f[q];J===void 0&&(J={},f[q]=J);let et=J[U];et===void 0&&(et=F.clone(),J[U]=et,S.addEventListener("dispose",D)),F=et}if(F.visible=S.visible,F.wireframe=S.wireframe,z===Us?F.side=S.shadowSide!==null?S.shadowSide:S.side:F.side=S.shadowSide!==null?S.shadowSide:g[S.side],F.alphaMap=S.alphaMap,F.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,F.map=S.map,F.clipShadows=S.clipShadows,F.clippingPlanes=S.clippingPlanes,F.clipIntersection=S.clipIntersection,F.displacementMap=S.displacementMap,F.displacementScale=S.displacementScale,F.displacementBias=S.displacementBias,F.wireframeLinewidth=S.wireframeLinewidth,F.linewidth=S.linewidth,R.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let q=n.properties.get(F);q.light=R}return F}function I(A,S,R,z,F,Y){if(A.visible===!1)return;if(A.layers.test(F)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&Y===Us)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);let J=t.update(A),et=A.material;if(Array.isArray(et)){let st=J.groups;for(let K=0,ot=st.length;K<ot;K++){let it=st[K],ut=et[it.materialIndex];if(ut&&ut.visible){let It=N(A,ut,z,Y);A.onBeforeShadow(n,A,S,R,J,It,it),n.renderBufferDirect(R,null,J,It,A,it),A.onAfterShadow(n,A,S,R,J,It,it)}}}else if(et.visible){let st=N(A,et,z,Y);A.onBeforeShadow(n,A,S,R,J,st,null),n.renderBufferDirect(R,null,J,st,A,null),A.onAfterShadow(n,A,S,R,J,st,null)}}let U=A.children;for(let J=0,et=U.length;J<et;J++)I(U[J],S,R,z,F,Y)}function D(A){A.target.removeEventListener("dispose",D);for(let R in f){let z=f[R],F=A.target.uuid;F in z&&(z[F].dispose(),delete z[F])}}}function rx(n,t){function e(){let k=!1,_t=new Ne,Ot=null,Yt=new Ne(0,0,0,0);return{setMask:function($t){Ot!==$t&&!k&&(n.colorMask($t,$t,$t,$t),Ot=$t)},setLocked:function($t){k=$t},setClear:function($t,Qt,X,H,vt){vt===!0&&($t*=H,Qt*=H,X*=H),_t.set($t,Qt,X,H),Yt.equals(_t)===!1&&(n.clearColor($t,Qt,X,H),Yt.copy(_t))},reset:function(){k=!1,Ot=null,Yt.set(-1,0,0,0)}}}function i(){let k=!1,_t=!1,Ot=null,Yt=null,$t=null;return{setReversed:function(Qt){if(_t!==Qt){let X=t.get("EXT_clip_control");Qt?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),_t=Qt;let H=$t;$t=null,this.setClear(H)}},getReversed:function(){return _t},setTest:function(Qt){Qt?Et(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(Qt){Ot!==Qt&&!k&&(n.depthMask(Qt),Ot=Qt)},setFunc:function(Qt){if(_t&&(Qt=Du[Qt]),Yt!==Qt){switch(Qt){case Wo:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case qo:n.depthFunc(n.LESS);break;case Ss:n.depthFunc(n.LEQUAL);break;case Zo:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case $o:n.depthFunc(n.GREATER);break;case Ko:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Yt=Qt}},setLocked:function(Qt){k=Qt},setClear:function(Qt){$t!==Qt&&($t=Qt,_t&&(Qt=1-Qt),n.clearDepth(Qt))},reset:function(){k=!1,Ot=null,Yt=null,$t=null,_t=!1}}}function r(){let k=!1,_t=null,Ot=null,Yt=null,$t=null,Qt=null,X=null,H=null,vt=null;return{setTest:function(dt){k||(dt?Et(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(dt){_t!==dt&&!k&&(n.stencilMask(dt),_t=dt)},setFunc:function(dt,lt,Wt){(Ot!==dt||Yt!==lt||$t!==Wt)&&(n.stencilFunc(dt,lt,Wt),Ot=dt,Yt=lt,$t=Wt)},setOp:function(dt,lt,Wt){(Qt!==dt||X!==lt||H!==Wt)&&(n.stencilOp(dt,lt,Wt),Qt=dt,X=lt,H=Wt)},setLocked:function(dt){k=dt},setClear:function(dt){vt!==dt&&(n.clearStencil(dt),vt=dt)},reset:function(){k=!1,_t=null,Ot=null,Yt=null,$t=null,Qt=null,X=null,H=null,vt=null}}}let o=new e,l=new i,u=new r,h={},f=new WeakMap,p={},g={},_={},x=new WeakMap,M=[],w=null,y=!1,v=null,P=null,N=null,I=null,D=null,A=null,S=null,R=new ge(0,0,0),z=0,F=!1,Y=null,q=null,U=null,J=null,et=null,st=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ot=0,it=n.getParameter(n.VERSION);it.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(it)[1]),K=ot>=1):it.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),K=ot>=2);let ut=null,It={},Ft=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),Z=new Ne().fromArray(Ft),Mt=new Ne().fromArray(nt);function Rt(k,_t,Ot,Yt){let $t=new Uint8Array(4),Qt=n.createTexture();n.bindTexture(k,Qt),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let X=0;X<Ot;X++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,Yt,0,n.RGBA,n.UNSIGNED_BYTE,$t):n.texImage2D(_t+X,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$t);return Qt}let Xt={};Xt[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Xt[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xt[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),u.setClear(0),Et(n.DEPTH_TEST),l.setFunc(Ss),At(!1),ie(yc),Et(n.CULL_FACE),yt(ui);function Et(k){p[k]!==!0&&(n.enable(k),p[k]=!0)}function Vt(k){p[k]!==!1&&(n.disable(k),p[k]=!1)}function se(k,_t){return k===n.FRAMEBUFFER?_[n.DRAW_FRAMEBUFFER]===_t&&_[n.READ_FRAMEBUFFER]===_t?!1:(n.bindFramebuffer(n.FRAMEBUFFER,_t),_[n.DRAW_FRAMEBUFFER]=_t,_[n.READ_FRAMEBUFFER]=_t,!0):_[k]===_t?!1:(n.bindFramebuffer(k,_t),_[k]=_t,!0)}function Pt(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),_[k]||null}function zt(k,_t){let Ot=M,Yt=!1;if(k){Ot=x.get(_t),Ot===void 0&&(Ot=[],x.set(_t,Ot));let $t=k.textures;if(Ot.length!==$t.length||Ot[0]!==n.COLOR_ATTACHMENT0){for(let Qt=0,X=$t.length;Qt<X;Qt++)Ot[Qt]=n.COLOR_ATTACHMENT0+Qt;Ot.length=$t.length,Yt=!0}}else Ot[0]!==n.BACK&&(Ot[0]=n.BACK,Yt=!0);Yt&&n.drawBuffers(Ot)}function Jt(k){return w!==k?(n.useProgram(k),w=k,!0):!1}let ct={[Zi]:n.FUNC_ADD,[nu]:n.FUNC_SUBTRACT,[iu]:n.FUNC_REVERSE_SUBTRACT};ct[su]=n.MIN,ct[ru]=n.MAX;let pt={[ou]:n.ZERO,[Ji]:n.ONE,[au]:n.SRC_COLOR,[bc]:n.SRC_ALPHA,[du]:n.SRC_ALPHA_SATURATE,[uu]:n.DST_COLOR,[cu]:n.DST_ALPHA,[lu]:n.ONE_MINUS_SRC_COLOR,[Tc]:n.ONE_MINUS_SRC_ALPHA,[fu]:n.ONE_MINUS_DST_COLOR,[hu]:n.ONE_MINUS_DST_ALPHA,[pu]:n.CONSTANT_COLOR,[mu]:n.ONE_MINUS_CONSTANT_COLOR,[gu]:n.CONSTANT_ALPHA,[_u]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(k,_t,Ot,Yt,$t,Qt,X,H,vt,dt){if(k===ui){y===!0&&(Vt(n.BLEND),y=!1);return}if(y===!1&&(Et(n.BLEND),y=!0),k!==Ta){if(k!==v||dt!==F){if((P!==Zi||D!==Zi)&&(n.blendEquation(n.FUNC_ADD),P=Zi,D=Zi),dt)switch(k){case Bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFunc(n.ONE,n.ONE);break;case Mc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",k);break}else switch(k){case Bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Mc:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",k);break}N=null,I=null,A=null,S=null,R.set(0,0,0),z=0,v=k,F=dt}return}$t=$t||_t,Qt=Qt||Ot,X=X||Yt,(_t!==P||$t!==D)&&(n.blendEquationSeparate(ct[_t],ct[$t]),P=_t,D=$t),(Ot!==N||Yt!==I||Qt!==A||X!==S)&&(n.blendFuncSeparate(pt[Ot],pt[Yt],pt[Qt],pt[X]),N=Ot,I=Yt,A=Qt,S=X),(H.equals(R)===!1||vt!==z)&&(n.blendColor(H.r,H.g,H.b,vt),R.copy(H),z=vt),v=k,F=!1}function Zt(k,_t){k.side===je?Vt(n.CULL_FACE):Et(n.CULL_FACE);let Ot=k.side===Ke;_t&&(Ot=!Ot),At(Ot),k.blending===Bs&&k.transparent===!1?yt(ui):yt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),l.setFunc(k.depthFunc),l.setTest(k.depthTest),l.setMask(k.depthWrite),o.setMask(k.colorWrite);let Yt=k.stencilWrite;u.setTest(Yt),Yt&&(u.setMask(k.stencilWriteMask),u.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),u.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),he(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(k){Y!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),Y=k)}function ie(k){k!==Qh?(Et(n.CULL_FACE),k!==q&&(k===yc?n.cullFace(n.BACK):k===tu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),q=k}function qt(k){k!==U&&(K&&n.lineWidth(k),U=k)}function he(k,_t,Ot){k?(Et(n.POLYGON_OFFSET_FILL),(J!==_t||et!==Ot)&&(J=_t,et=Ot,l.getReversed()&&(_t=-_t,Ot=-Ot),n.polygonOffset(_t,Ot))):Vt(n.POLYGON_OFFSET_FILL)}function ue(k){k?Et(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function _e(k){k===void 0&&(k=n.TEXTURE0+st-1),ut!==k&&(n.activeTexture(k),ut=k)}function O(k,_t,Ot){Ot===void 0&&(ut===null?Ot=n.TEXTURE0+st-1:Ot=ut);let Yt=It[Ot];Yt===void 0&&(Yt={type:void 0,texture:void 0},It[Ot]=Yt),(Yt.type!==k||Yt.texture!==_t)&&(ut!==Ot&&(n.activeTexture(Ot),ut=Ot),n.bindTexture(k,_t||Xt[k]),Yt.type=k,Yt.texture=_t)}function Tt(){let k=It[ut];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function V(){try{n.compressedTexImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function Q(){try{n.texSubImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function Ut(){try{n.texSubImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function St(){try{n.compressedTexSubImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function E(){try{n.texStorage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function T(){try{n.texStorage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function tt(){try{n.texImage2D(...arguments)}catch(k){fe("WebGLState:",k)}}function bt(){try{n.texImage3D(...arguments)}catch(k){fe("WebGLState:",k)}}function xt(k){return g[k]!==void 0?g[k]:n.getParameter(k)}function Ht(k,_t){g[k]!==_t&&(n.pixelStorei(k,_t),g[k]=_t)}function kt(k){Z.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Z.copy(k))}function gt(k){Mt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Mt.copy(k))}function ft(k,_t){let Ot=f.get(_t);Ot===void 0&&(Ot=new WeakMap,f.set(_t,Ot));let Yt=Ot.get(k);Yt===void 0&&(Yt=n.getUniformBlockIndex(_t,k.name),n.uniformBlockBinding(_t,Yt,Yt),Ot.set(k,Yt))}function Gt(k,_t,Ot){let $t=f.get(_t).get(k);h[$t]!==Ot&&(n.bindBufferBase(n.UNIFORM_BUFFER,$t,Ot),h[$t]=Ot)}function ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},g={},ut=null,It={},_={},h={},x=new WeakMap,M=[],w=null,y=!1,v=null,P=null,N=null,I=null,D=null,A=null,S=null,R=new ge(0,0,0),z=0,F=!1,Y=null,q=null,U=null,J=null,et=null,Z.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),u.reset()}return{buffers:{color:o,depth:l,stencil:u},enable:Et,disable:Vt,bindFramebuffer:se,getBoundFramebuffer:Pt,drawBuffers:zt,useProgram:Jt,setBlending:yt,setMaterial:Zt,setFlipSided:At,setCullFace:ie,setLineWidth:qt,setPolygonOffset:he,setScissorTest:ue,activeTexture:_e,bindTexture:O,unbindTexture:Tt,compressedTexImage2D:V,compressedTexImage3D:j,texImage2D:tt,texImage3D:bt,pixelStorei:Ht,getParameter:xt,updateUBOMapping:ft,uniformBlockBinding:Gt,texStorage2D:E,texStorage3D:T,texSubImage2D:Q,texSubImage3D:Ut,compressedTexSubImage2D:St,compressedTexSubImage3D:Bt,scissor:kt,viewport:gt,reset:ee}}function ox(n,t,e,i,r,o,l){let u=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ct,p=new WeakMap,g=new Set,_,x=new WeakMap,M=new Set,w=new FinalizationRegistry(E=>M.delete(E)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,T){return y?new OffscreenCanvas(E,T):hr("canvas")}function P(E,T,tt){let bt=1,xt=Bt(E);if((xt.width>tt||xt.height>tt)&&(bt=tt/Math.max(xt.width,xt.height)),bt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Ht=Math.floor(bt*xt.width),kt=Math.floor(bt*xt.height);_===void 0&&(_=v(Ht,kt));let gt=T?v(Ht,kt):_;return gt.width=Ht,gt.height=kt,gt.getContext("2d").drawImage(E,0,0,Ht,kt),me("WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+Ht+"x"+kt+")."),gt}else return"data"in E&&me("WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),E;return E}function N(E){return E.type===pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function I(E){n.generateMipmap(E)}function D(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(E,T,tt,bt,xt,Ht=!1){if(E!==null){if(n[E]!==void 0)return n[E];me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let kt;bt&&(kt=t.get("EXT_texture_norm16"),kt||me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=T;if(T===n.RED&&(tt===n.FLOAT&&(gt=n.R32F),tt===n.HALF_FLOAT&&(gt=n.R16F),tt===n.UNSIGNED_BYTE&&(gt=n.R8),tt===n.UNSIGNED_SHORT&&kt&&(gt=kt.R16_EXT),tt===n.SHORT&&kt&&(gt=kt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(gt=n.R8UI),tt===n.UNSIGNED_SHORT&&(gt=n.R16UI),tt===n.UNSIGNED_INT&&(gt=n.R32UI),tt===n.BYTE&&(gt=n.R8I),tt===n.SHORT&&(gt=n.R16I),tt===n.INT&&(gt=n.R32I)),T===n.RG&&(tt===n.FLOAT&&(gt=n.RG32F),tt===n.HALF_FLOAT&&(gt=n.RG16F),tt===n.UNSIGNED_BYTE&&(gt=n.RG8),tt===n.UNSIGNED_SHORT&&kt&&(gt=kt.RG16_EXT),tt===n.SHORT&&kt&&(gt=kt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(gt=n.RG8UI),tt===n.UNSIGNED_SHORT&&(gt=n.RG16UI),tt===n.UNSIGNED_INT&&(gt=n.RG32UI),tt===n.BYTE&&(gt=n.RG8I),tt===n.SHORT&&(gt=n.RG16I),tt===n.INT&&(gt=n.RG32I)),T===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(gt=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(gt=n.RGB16UI),tt===n.UNSIGNED_INT&&(gt=n.RGB32UI),tt===n.BYTE&&(gt=n.RGB8I),tt===n.SHORT&&(gt=n.RGB16I),tt===n.INT&&(gt=n.RGB32I)),T===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(gt=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(gt=n.RGBA16UI),tt===n.UNSIGNED_INT&&(gt=n.RGBA32UI),tt===n.BYTE&&(gt=n.RGBA8I),tt===n.SHORT&&(gt=n.RGBA16I),tt===n.INT&&(gt=n.RGBA32I)),T===n.RGB&&(tt===n.UNSIGNED_SHORT&&kt&&(gt=kt.RGB16_EXT),tt===n.SHORT&&kt&&(gt=kt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(gt=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(gt=n.R11F_G11F_B10F)),T===n.RGBA){let ft=Ht?cr:Ae.getTransfer(xt);tt===n.FLOAT&&(gt=n.RGBA32F),tt===n.HALF_FLOAT&&(gt=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(gt=ft===Re?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&kt&&(gt=kt.RGBA16_EXT),tt===n.SHORT&&kt&&(gt=kt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(gt=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(gt=n.RGB5_A1)}return(gt===n.R16F||gt===n.R32F||gt===n.RG16F||gt===n.RG32F||gt===n.RGBA16F||gt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function S(E,T){let tt;return E?T===null||T===Un||T===Ki?tt=n.DEPTH24_STENCIL8:T===pn?tt=n.DEPTH32F_STENCIL8:T===zs&&(tt=n.DEPTH24_STENCIL8,me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Un||T===Ki?tt=n.DEPTH_COMPONENT24:T===pn?tt=n.DEPTH_COMPONENT32F:T===zs&&(tt=n.DEPTH_COMPONENT16),tt}function R(E,T){return N(E)===!0||E.isFramebufferTexture&&E.minFilter!==ze&&E.minFilter!==ln?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function z(E){let T=new WeakRef(E);i.get(E).__ref=T,M.add(T),w.register(E,T,T)}function F(E){let T=i.get(E).__ref;T!==void 0&&(M.delete(T),w.unregister(T))}function Y(E){U(E.target)}function q(E){J(E.target)}function U(E){E.removeEventListener("dispose",Y),F(E),st(E),E.isVideoTexture&&p.delete(E),E.isHTMLTexture&&g.delete(E)}function J(E){E.removeEventListener("dispose",q),F(E),ot(E)}function et(){for(let E of M){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?J(T):U(T))}M.clear(),g.clear()}function st(E){let T=i.get(E);if(T.__webglInit===void 0)return;let tt=E.source,bt=x.get(tt);if(bt){let xt=bt[T.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&K(E),Object.keys(bt).length===0&&x.delete(tt)}i.remove(E)}function K(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let tt=E.source,bt=x.get(tt);delete bt[T.__cacheKey],l.memory.textures--}function ot(E){let T=i.get(E);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=E.depthTexture;if(tt&&tt.renderTarget===E&&U(tt),E.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(T.__webglFramebuffer[xt]))for(let Ht=0;Ht<T.__webglFramebuffer[xt].length;Ht++)n.deleteFramebuffer(T.__webglFramebuffer[xt][Ht]);else n.deleteFramebuffer(T.__webglFramebuffer[xt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[xt])}else{if(Array.isArray(T.__webglFramebuffer))for(let xt=0;xt<T.__webglFramebuffer.length;xt++)n.deleteFramebuffer(T.__webglFramebuffer[xt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let xt=0;xt<T.__webglColorRenderbuffer.length;xt++)T.__webglColorRenderbuffer[xt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[xt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let bt=E.textures;for(let xt=0,Ht=bt.length;xt<Ht;xt++){let kt=i.get(bt[xt]);kt.__webglTexture&&(n.deleteTexture(kt.__webglTexture),l.memory.textures--),i.remove(bt[xt])}i.remove(E)}let it=0;function ut(){it=0}function It(){return it}function Ft(E){it=E}function nt(){let E=it;return E>=r.maxTextures&&me("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),it+=1,E}function Z(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.mipmapsAutoUpdate),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function Mt(E,T){let tt=i.get(E);if(E.isVideoTexture&&Ut(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&tt.__version!==E.version){let bt=E.image;if(bt===null)me("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)me("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(tt,E,T);return}}else E.isExternalTexture&&(tt.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+T)}function Rt(E,T){let tt=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&tt.__version!==E.version){yt(tt,E,T);return}else E.isExternalTexture&&(tt.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+T)}function Xt(E,T){let tt=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&tt.__version!==E.version){yt(tt,E,T);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+T)}function Et(E,T){let tt=i.get(E);if(E.version>0&&tt.__version!==E.version){Zt(tt,E,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+T)}let Vt={[vi]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[jo]:n.MIRRORED_REPEAT},se={[ze]:n.NEAREST,[Aa]:n.NEAREST_MIPMAP_NEAREST,[Lc]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[vu]:n.LINEAR_MIPMAP_NEAREST,[$i]:n.LINEAR_MIPMAP_LINEAR},Pt={[Tu]:n.NEVER,[Gc]:n.ALWAYS,[wu]:n.LESS,[zc]:n.LEQUAL,[Au]:n.EQUAL,[kc]:n.GEQUAL,[Eu]:n.GREATER,[Pu]:n.NOTEQUAL};function zt(E,T){let tt=T.magFilter,bt=T.minFilter;if(T.type===pn&&T.format!==Xn&&T.format!==Kn&&t.has("OES_texture_float_linear")===!1&&((tt!==ze||bt!==ze&&bt!==Aa)&&Hn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=ze,bt=bt!==ze&&bt!==ln&&T.mipmaps.length>0?Aa:ze),n.texParameteri(E,n.TEXTURE_WRAP_S,Vt[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Vt[T.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Vt[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,se[tt]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,se[bt]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Pt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ze||T.minFilter!==Lc&&T.minFilter!==$i||T.type===pn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let xt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,xt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Jt(E,T){let tt=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",Y),z(T));let bt=T.source,xt=x.get(bt);xt===void 0&&(xt={},x.set(bt,xt));let Ht=Z(T);if(Ht!==E.__cacheKey){xt[Ht]===void 0&&(xt[Ht]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,tt=!0),xt[Ht].usedTimes++;let kt=xt[E.__cacheKey];kt!==void 0&&(xt[E.__cacheKey].usedTimes--,kt.usedTimes===0&&K(T)),E.__cacheKey=Ht,E.__webglTexture=xt[Ht].texture}return tt}function ct(E,T,tt){return Math.floor(Math.floor(E/tt)/T)}function pt(E,T,tt,bt){let Ht=E.updateRanges;if(Ht.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,tt,bt,T.data);else{Ht.sort((ee,k)=>ee.start-k.start);let kt=0;for(let ee=1;ee<Ht.length;ee++){let k=Ht[kt],_t=Ht[ee],Ot=k.start+k.count,Yt=ct(_t.start,T.width,4),$t=ct(k.start,T.width,4);_t.start<=Ot+1&&Yt===$t&&ct(_t.start+_t.count-1,T.width,4)===Yt?k.count=Math.max(k.count,_t.start+_t.count-k.start):(++kt,Ht[kt]=_t)}Ht.length=kt+1;let gt=e.getParameter(n.UNPACK_ROW_LENGTH),ft=e.getParameter(n.UNPACK_SKIP_PIXELS),Gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ee=0,k=Ht.length;ee<k;ee++){let _t=Ht[ee],Ot=Math.floor(_t.start/4),Yt=Math.ceil(_t.count/4),$t=Ot%T.width,Qt=Math.floor(Ot/T.width),X=Yt,H=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(n.TEXTURE_2D,0,$t,Qt,X,H,tt,bt,T.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,gt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Gt)}}function yt(E,T,tt){let bt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(bt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(bt=n.TEXTURE_3D);let xt=Jt(E,T),Ht=T.source;e.bindTexture(bt,E.__webglTexture,n.TEXTURE0+tt);let kt=i.get(Ht);if(Ht.version!==kt.__version||xt===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let H=Ae.getPrimaries(Ae.workingColorSpace),vt=T.colorSpace===di?null:Ae.getPrimaries(T.colorSpace),dt=T.colorSpace===di||H===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ft=P(T.image,!1,r.maxTextureSize);ft=St(T,ft);let Gt=o.convert(T.format,T.colorSpace),ee=o.convert(T.type),k=A(T.internalFormat,Gt,ee,T.normalized,T.colorSpace,T.isVideoTexture);zt(bt,T);let _t,Ot=T.mipmaps,Yt=T.isVideoTexture!==!0,$t=kt.__version===void 0||xt===!0,Qt=Ht.dataReady,X=R(T,ft);if(T.isDepthTexture)k=S(T.format===Kn,T.type),$t&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,k,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,k,ft.width,ft.height,0,Gt,ee,null));else if(T.isDataTexture)if(Ot.length>0){Yt&&$t&&e.texStorage2D(n.TEXTURE_2D,X,k,Ot[0].width,Ot[0].height);for(let H=0,vt=Ot.length;H<vt;H++)_t=Ot[H],Yt?Qt&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,_t.width,_t.height,Gt,ee,_t.data):e.texImage2D(n.TEXTURE_2D,H,k,_t.width,_t.height,0,Gt,ee,_t.data);T.generateMipmaps=!1}else Yt?($t&&e.texStorage2D(n.TEXTURE_2D,X,k,ft.width,ft.height),Qt&&pt(T,ft,Gt,ee)):e.texImage2D(n.TEXTURE_2D,0,k,ft.width,ft.height,0,Gt,ee,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Yt&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,X,k,Ot[0].width,Ot[0].height,ft.depth);for(let H=0,vt=Ot.length;H<vt;H++)if(_t=Ot[H],T.format!==Bn)if(Gt!==null)if(Yt){if(Qt)if(T.layerUpdates.size>0){let dt=$c(_t.width,_t.height,T.format,T.type);for(let lt of T.layerUpdates){let Wt=_t.data.subarray(lt*dt/_t.data.BYTES_PER_ELEMENT,(lt+1)*dt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,lt,_t.width,_t.height,1,Gt,Wt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,_t.width,_t.height,ft.depth,Gt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,H,k,_t.width,_t.height,ft.depth,0,_t.data,0,0);else me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?Qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,_t.width,_t.height,ft.depth,Gt,ee,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,H,k,_t.width,_t.height,ft.depth,0,Gt,ee,_t.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Yt&&$t&&e.texStorage2D(n.TEXTURE_2D,X,k,Ot[0].width,Ot[0].height);for(let H=0,vt=Ot.length;H<vt;H++)_t=Ot[H],T.format!==Bn?Gt!==null?Yt?Qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,H,0,0,_t.width,_t.height,Gt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,H,k,_t.width,_t.height,0,_t.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?Qt&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,_t.width,_t.height,Gt,ee,_t.data):e.texImage2D(n.TEXTURE_2D,H,k,_t.width,_t.height,0,Gt,ee,_t.data)}else if(T.isDataArrayTexture)if(Yt){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,X,k,ft.width,ft.height,ft.depth),Qt)if(T.layerUpdates.size>0){let H=$c(ft.width,ft.height,T.format,T.type);for(let vt of T.layerUpdates){let dt=ft.data.subarray(vt*H/ft.data.BYTES_PER_ELEMENT,(vt+1)*H/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,vt,ft.width,ft.height,1,Gt,ee,dt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Gt,ee,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,k,ft.width,ft.height,ft.depth,0,Gt,ee,ft.data);else if(T.isData3DTexture)Yt?($t&&e.texStorage3D(n.TEXTURE_3D,X,k,ft.width,ft.height,ft.depth),Qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Gt,ee,ft.data)):e.texImage3D(n.TEXTURE_3D,0,k,ft.width,ft.height,ft.depth,0,Gt,ee,ft.data);else if(T.isFramebufferTexture){if($t)if(Yt)e.texStorage2D(n.TEXTURE_2D,X,k,ft.width,ft.height);else{let H=ft.width,vt=ft.height;for(let dt=0;dt<X;dt++)e.texImage2D(n.TEXTURE_2D,dt,k,H,vt,0,Gt,ee,null),H>>=1,vt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let H=n.canvas;if(H.getAttribute("content")!=="drawable"&&H.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==H){H.appendChild(ft),g.add(T),H.onpaint=Wt=>{let te=Wt.changedElements;for(let Me of g)te.includes(Me.image)&&(Me.needsUpdate=!0)},H.requestPaint();return}let vt;try{vt=H.getElementImageDefaultSize(ft)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;H.requestPaint();return}let dt=Math.ceil(vt.width),lt=Math.ceil(vt.height);if(dt===0||lt===0)return;($t||E.__width!==dt||E.__height!==lt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,dt,lt,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=dt,E.__height=lt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ft,{width:dt,height:lt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ot.length>0){if(Yt&&$t){let H=Bt(Ot[0]);e.texStorage2D(n.TEXTURE_2D,X,k,H.width,H.height)}for(let H=0,vt=Ot.length;H<vt;H++)_t=Ot[H],Yt?Qt&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,Gt,ee,_t):e.texImage2D(n.TEXTURE_2D,H,k,Gt,ee,_t);T.generateMipmaps=!1}else if(Yt){if($t){let H=Bt(ft);e.texStorage2D(n.TEXTURE_2D,X,k,H.width,H.height)}Qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Gt,ee,ft)}else e.texImage2D(n.TEXTURE_2D,0,k,Gt,ee,ft);N(T)&&T.mipmapsAutoUpdate===!0&&I(bt),kt.__version=Ht.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function Zt(E,T,tt){if(T.image.length!==6)return;let bt=Jt(E,T),xt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+tt);let Ht=i.get(xt);if(xt.version!==Ht.__version||bt===!0){e.activeTexture(n.TEXTURE0+tt);let kt=Ae.getPrimaries(Ae.workingColorSpace),gt=T.colorSpace===di?null:Ae.getPrimaries(T.colorSpace),ft=T.colorSpace===di||kt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Gt=T.isCompressedTexture||T.image[0].isCompressedTexture,ee=T.image[0]&&T.image[0].isDataTexture,k=[];for(let lt=0;lt<6;lt++)!Gt&&!ee?k[lt]=P(T.image[lt],!0,r.maxCubemapSize):k[lt]=ee?T.image[lt].image:T.image[lt],k[lt]=St(T,k[lt]);let _t=k[0],Ot=o.convert(T.format,T.colorSpace),Yt=o.convert(T.type),$t=A(T.internalFormat,Ot,Yt,T.normalized,T.colorSpace),Qt=T.isVideoTexture!==!0,X=Ht.__version===void 0||bt===!0,H=xt.dataReady,vt=R(T,_t);zt(n.TEXTURE_CUBE_MAP,T);let dt;if(T.isDepthTexture){if($t=S(T.format===Kn,T.type),X)if(Qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,$t,_t.width,_t.height);else for(let lt=0;lt<6;lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,$t,_t.width,_t.height,0,Ot,Yt,null)}else if(Gt){Qt&&X&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,$t,_t.width,_t.height);for(let lt=0;lt<6;lt++){dt=k[lt].mipmaps;for(let Wt=0;Wt<dt.length;Wt++){let te=dt[Wt];T.format!==Bn?Ot!==null?Qt?H&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt,0,0,te.width,te.height,Ot,te.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt,$t,te.width,te.height,0,te.data):me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt,0,0,te.width,te.height,Ot,Yt,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt,$t,te.width,te.height,0,Ot,Yt,te.data)}}}else{if(dt=T.mipmaps,Qt&&X){dt.length>0&&vt++;let lt=Bt(k[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,$t,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ee){Qt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,k[lt].width,k[lt].height,Ot,Yt,k[lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,$t,k[lt].width,k[lt].height,0,Ot,Yt,k[lt].data);for(let Wt=0;Wt<dt.length;Wt++){let Me=dt[Wt].image[lt].image;Qt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt+1,0,0,Me.width,Me.height,Ot,Yt,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt+1,$t,Me.width,Me.height,0,Ot,Yt,Me.data)}}else{Qt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ot,Yt,k[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,$t,Ot,Yt,k[lt]);for(let Wt=0;Wt<dt.length;Wt++){let te=dt[Wt];Qt?H&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt+1,0,0,Ot,Yt,te.image[lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Wt+1,$t,Ot,Yt,te.image[lt])}}}N(T)&&T.mipmapsAutoUpdate===!0&&I(n.TEXTURE_CUBE_MAP),Ht.__version=xt.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function At(E,T,tt,bt,xt,Ht){let kt=o.convert(tt.format,tt.colorSpace),gt=o.convert(tt.type),ft=A(tt.internalFormat,kt,gt,tt.normalized,tt.colorSpace),Gt=i.get(T),ee=i.get(tt);if(ee.__renderTarget=T,!Gt.__hasExternalTextures){let k=Math.max(1,T.width>>Ht),_t=Math.max(1,T.height>>Ht);xt===n.TEXTURE_3D||xt===n.TEXTURE_2D_ARRAY?e.texImage3D(xt,Ht,ft,k,_t,T.depth,0,kt,gt,null):e.texImage2D(xt,Ht,ft,k,_t,0,kt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),Q(T)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,bt,xt,ee.__webglTexture,0,j(T)):(xt===n.TEXTURE_2D||xt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,bt,xt,ee.__webglTexture,Ht),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(E,T,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let bt=T.depthTexture,xt=bt&&bt.isDepthTexture?bt.type:null,Ht=S(T.stencilBuffer,xt),kt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Q(T)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(T),Ht,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(T),Ht,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ht,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,E)}else{let bt=T.textures;for(let xt=0;xt<bt.length;xt++){let Ht=bt[xt],kt=o.convert(Ht.format,Ht.colorSpace),gt=o.convert(Ht.type),ft=A(Ht.internalFormat,kt,gt,Ht.normalized,Ht.colorSpace);Q(T)?u.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(T),ft,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(T),ft,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ft,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(E,T,tt){let bt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let xt=i.get(T.depthTexture);xt.__renderTarget=T;let Ht=bt?T.depthTexture.image[0]:T.depthTexture.image;(!xt.__webglTexture||Ht.width!==T.width||Ht.height!==T.height)&&(Ht.width=T.width,Ht.height=T.height,T.depthTexture.needsUpdate=!0),bt?Et(T.depthTexture,0):Mt(T.depthTexture,0);let kt=xt.__webglTexture,gt=j(T),ft=bt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Gt=T.depthTexture.format===Kn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xn)Q(T)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Gt,ft,kt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,Gt,ft,kt,0);else if(T.depthTexture.format===Kn)Q(T)?u.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Gt,ft,kt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,Gt,ft,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(E){let T=i.get(E),tt=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let bt=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),bt){let xt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,bt.removeEventListener("dispose",xt)};bt.addEventListener("dispose",xt),T.__depthDisposeCallback=xt}T.__boundDepthTexture=bt}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let bt=0;bt<6;bt++)qt(T.__webglFramebuffer[bt],E,bt);else E.texture.mipmaps.length>0?qt(T.__webglFramebuffer[0],E,0):qt(T.__webglFramebuffer,E,0);else if(tt){T.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[bt]),T.__webglDepthbuffer[bt]===void 0)T.__webglDepthbuffer[bt]=n.createRenderbuffer(),ie(T.__webglDepthbuffer[bt],E,!1);else{let xt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=T.__webglDepthbuffer[bt];n.bindRenderbuffer(n.RENDERBUFFER,Ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Ht)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ie(T.__webglDepthbuffer,E,!1);else{let xt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ht=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ht),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,Ht)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(E,T,tt){let bt=i.get(E);T!==void 0&&At(bt.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&he(E)}function _e(E){let T=E.texture,tt=i.get(E),bt=i.get(T);E.addEventListener("dispose",q),z(E);let xt=E.textures,Ht=E.isWebGLCubeRenderTarget===!0,kt=xt.length>1;if(kt||(bt.__webglTexture===void 0&&(bt.__webglTexture=n.createTexture()),bt.__version=T.version,l.memory.textures++),Ht){tt.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps.length>0){tt.__webglFramebuffer[gt]=[];for(let ft=0;ft<T.mipmaps.length;ft++)tt.__webglFramebuffer[gt][ft]=n.createFramebuffer()}else tt.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)tt.__webglFramebuffer[gt]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(kt)for(let gt=0,ft=xt.length;gt<ft;gt++){let Gt=i.get(xt[gt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),l.memory.textures++)}if(E.samples>0&&Q(E)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let gt=0;gt<xt.length;gt++){let ft=xt[gt];tt.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[gt]);let Gt=o.convert(ft.format,ft.colorSpace),ee=o.convert(ft.type),k=A(ft.internalFormat,Gt,ee,ft.normalized,ft.colorSpace,E.isXRRenderTarget===!0),_t=j(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,k,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,tt.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(tt.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ht){e.bindTexture(n.TEXTURE_CUBE_MAP,bt.__webglTexture),zt(n.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)At(tt.__webglFramebuffer[gt][ft],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ft);else At(tt.__webglFramebuffer[gt],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);N(T)?I(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let gt=0,ft=xt.length;gt<ft;gt++){let Gt=xt[gt],ee=i.get(Gt),k=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(k=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(k,ee.__webglTexture),zt(k,Gt),At(tt.__webglFramebuffer,E,Gt,n.COLOR_ATTACHMENT0+gt,k,0),N(Gt)&&I(k)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,bt.__webglTexture),zt(gt,T),T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)At(tt.__webglFramebuffer[ft],E,T,n.COLOR_ATTACHMENT0,gt,ft);else At(tt.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,gt,0);N(T)?I(gt):T.mipmaps.length>0&&n.texParameteri(gt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&he(E)}function O(E){let T=E.textures;for(let tt=0,bt=T.length;tt<bt;tt++){let xt=T[tt];if(N(xt)&&xt.mipmapsAutoUpdate===!0){let Ht=D(E),kt=i.get(xt).__webglTexture;e.bindTexture(Ht,kt),I(Ht),e.unbindTexture()}}}let Tt=[];function V(E){if(E.samples>0){if(Q(E)===!1){let T=E.textures,tt=E.width,bt=E.height,xt=n.COLOR_BUFFER_BIT,Ht=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(E),gt=T.length>1;if(gt)for(let Gt=0;Gt<T.length;Gt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Gt=0;Gt<T.length;Gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(xt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(xt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Gt]);let ee=i.get(T[Gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ee,0)}n.blitFramebuffer(0,0,tt,bt,0,0,tt,bt,xt,n.NEAREST),h===!0&&(Tt.length=0,Tt.push(n.COLOR_ATTACHMENT0+Gt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Tt.push(Ht),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Gt=0;Gt<T.length;Gt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Gt]);let ee=i.get(T[Gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Gt,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&h){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function j(E){return Math.min(r.maxSamples,E.samples)}function Q(E){let T=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ut(E){let T=l.render.frame;p.get(E)!==T&&(p.set(E,T),E.update())}function St(E,T){let tt=E.colorSpace,bt=E.format,xt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||tt!==lr&&tt!==di&&(Ae.getTransfer(tt)===Re?(bt!==Bn||xt!==dn)&&me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",tt)),T}function Bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(f.width=E.naturalWidth||E.width,f.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(f.width=E.displayWidth,f.height=E.displayHeight):(f.width=E.width,f.height=E.height),f}this.allocateTextureUnit=nt,this.resetTextureUnits=ut,this.getTextureUnits=It,this.setTextureUnits=Ft,this.setTexture2D=Mt,this.setTexture2DArray=Rt,this.setTexture3D=Xt,this.setTextureCube=Et,this.rebindTextures=ue,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=V,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=At,this.useMultisampledRTT=Q,this.dispose=et}function ax(n,t){function e(i,r=di){let o,l=Ae.getTransfer(r);if(i===dn)return n.UNSIGNED_BYTE;if(i===Pa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ca)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dc)return n.BYTE;if(i===Nc)return n.SHORT;if(i===zs)return n.UNSIGNED_SHORT;if(i===Ea)return n.INT;if(i===Un)return n.UNSIGNED_INT;if(i===pn)return n.FLOAT;if(i===An)return n.HALF_FLOAT;if(i===Uc)return n.ALPHA;if(i===Bc)return n.RGB;if(i===Bn)return n.RGBA;if(i===Xn)return n.DEPTH_COMPONENT;if(i===Kn)return n.DEPTH_STENCIL;if(i===Ia)return n.RED;if(i===Ra)return n.RED_INTEGER;if(i===Li)return n.RG;if(i===La)return n.RG_INTEGER;if(i===Da)return n.RGBA_INTEGER;if(i===Gr||i===Vr||i===Hr||i===Xr)if(l===Re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Gr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Gr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Na||i===Oa||i===Fa||i===Ua)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Na)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Oa)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fa)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ua)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ba||i===za||i===ka||i===Ga||i===Va||i===Wr||i===Ha)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Ba||i===za)return l===Re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===ka)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ga)return o.COMPRESSED_R11_EAC;if(i===Va)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return o.COMPRESSED_RG11_EAC;if(i===Ha)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Xa||i===Wa||i===Ya||i===qa||i===Za||i===Ja||i===$a||i===Ka||i===ja||i===Qa||i===tl||i===el||i===nl||i===il)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Xa)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wa)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ya)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qa)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Za)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ja)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$a)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ka)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ja)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qa)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tl)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===el)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nl)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===il)return l===Re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sl||i===rl||i===ol)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===sl)return l===Re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ol)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===al||i===ll||i===Yr||i===cl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===al)return o.COMPRESSED_RED_RGTC1_EXT;if(i===ll)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ki?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var lx=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Tn({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new Zn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Fn{constructor(t,e){super();let i=this,r=null,o=1,l=null,u="local-floor",h=1,f=null,p=null,g=null,_=null,x=null,M=null,w=typeof XRWebGLBinding<"u",y=new oh,v={},P=e.getContextAttributes(),N=null,I=null,D=[],A=[],S=new Ct,R=null,z=null,F=new nn;F.viewport=new Ne;let Y=new nn;Y.viewport=new Ne;let q=[F,Y],U=new ba,J=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Mt=D[Z];return Mt===void 0&&(Mt=new Ps,D[Z]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let Mt=D[Z];return Mt===void 0&&(Mt=new Ps,D[Z]=Mt),Mt.getGripSpace()},this.getHand=function(Z){let Mt=D[Z];return Mt===void 0&&(Mt=new Ps,D[Z]=Mt),Mt.getHandSpace()};function st(Z){let Mt=A.indexOf(Z.inputSource);if(Mt===-1)return;let Rt=D[Mt];Rt!==void 0&&(Rt.update(Z.inputSource,Z.frame,f||l),Rt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function K(){r.removeEventListener("select",st),r.removeEventListener("selectstart",st),r.removeEventListener("selectend",st),r.removeEventListener("squeeze",st),r.removeEventListener("squeezestart",st),r.removeEventListener("squeezeend",st),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",ot);for(let Z=0;Z<D.length;Z++){let Mt=A[Z];Mt!==null&&(A[Z]=null,D[Z].disconnect(Mt))}J=null,et=null,y.reset();for(let Z in v)delete v[Z];if(t.setRenderTarget(N),x=null,_=null,g=null,r=null,I=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(S.width,S.height,!1),z!==null){let Z=z.camera;Z.fov=z.fov,Z.zoom=z.zoom,Z.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,i.isPresenting===!0&&me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){u=Z,i.isPresenting===!0&&me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return M},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(N=t.getRenderTarget(),r.addEventListener("select",st),r.addEventListener("selectstart",st),r.addEventListener("selectend",st),r.addEventListener("squeeze",st),r.addEventListener("squeezestart",st),r.addEventListener("squeezeend",st),r.addEventListener("end",K),r.addEventListener("inputsourceschange",ot),P.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(S),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Xt=null,Et=null;P.depth&&(Et=P.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=P.stencil?Kn:Xn,Xt=P.stencil?Ki:Un);let Vt={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:o};g=this.getBinding(),_=g.createProjectionLayer(Vt),r.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),I=new $e(_.textureWidth,_.textureHeight,{format:Bn,type:dn,depthTexture:new li(_.textureWidth,_.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:P.stencil,colorSpace:t.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let Rt={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(r,e,Rt),r.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new $e(x.framebufferWidth,x.framebufferHeight,{format:Bn,type:dn,colorSpace:t.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(h),f=null,l=await r.requestReferenceSpace(u),nt.setContext(r),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ot(Z){for(let Mt=0;Mt<Z.removed.length;Mt++){let Rt=Z.removed[Mt],Xt=A.indexOf(Rt);Xt>=0&&(A[Xt]=null,D[Xt].disconnect(Rt))}for(let Mt=0;Mt<Z.added.length;Mt++){let Rt=Z.added[Mt],Xt=A.indexOf(Rt);if(Xt===-1){for(let Vt=0;Vt<D.length;Vt++)if(Vt>=A.length){A.push(Rt),Xt=Vt;break}else if(A[Vt]===null){A[Vt]=Rt,Xt=Vt;break}if(Xt===-1)break}let Et=D[Xt];Et&&Et.connect(Rt)}}function it(Z,Mt){Mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let Mt=Z.near,Rt=Z.far;y.texture!==null&&(y.depthNear>0&&(Mt=y.depthNear),y.depthFar>0&&(Rt=y.depthFar)),U.near=Y.near=F.near=Mt,U.far=Y.far=F.far=Rt,(J!==U.near||et!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),J=U.near,et=U.far),U.layers.mask=Z.layers.mask|6,F.layers.mask=U.layers.mask&-5,Y.layers.mask=U.layers.mask&-3;let Xt=Z.parent,Et=U.cameras;it(U,Xt);for(let Vt=0;Vt<Et.length;Vt++)it(Et[Vt],Xt);U.projectionMatrix.copy(F.projectionMatrix),U.projectionMatrixInverse.copy(F.projectionMatrixInverse),z===null&&Z.isPerspectiveCamera&&(z={camera:Z,fov:Z.fov,zoom:Z.zoom}),ut(Z,U,Xt)};function ut(Z,Mt,Rt){Rt===null?Z.matrix.copy(Mt.matrixWorld):(Z.matrix.copy(Rt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Mt.projectionMatrix),Z.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ws*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(_===null&&x===null))return h},this.setFoveation=function(Z){h=Z,_!==null&&(_.fixedFoveation=Z),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(U)},this.getCameraTexture=function(Z){return v[Z]};let It=null;function Ft(Z,Mt){if(p=Mt.getViewerPose(f||l),M=Mt,p!==null){let Rt=p.views;x!==null&&(t.setRenderTargetFramebuffer(I,x.framebuffer),t.setRenderTarget(I));let Xt=!1;Rt.length!==U.cameras.length&&(U.cameras.length=0,Xt=!0);for(let Pt=0;Pt<Rt.length;Pt++){let zt=Rt[Pt],Jt=null;if(x!==null)Jt=x.getViewport(zt);else{let pt=g.getViewSubImage(_,zt);Jt=pt.viewport,Pt===0&&(t.setRenderTargetTextures(I,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(I))}let ct=q[Pt];ct===void 0&&(ct=new nn,ct.layers.enable(Pt),ct.viewport=new Ne,q[Pt]=ct),ct.matrix.fromArray(zt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(zt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Pt===0&&(U.matrix.copy(ct.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Xt===!0&&U.cameras.push(ct)}let Et=r.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){g=i.getBinding();let Pt=g.getDepthInformation(Rt[0]);Pt&&Pt.isValid&&Pt.texture&&y.init(Pt,r.renderState)}if(Et&&Et.includes("camera-access")&&w){t.state.unbindTexture(),g=i.getBinding();for(let Pt=0;Pt<Rt.length;Pt++){let zt=Rt[Pt].camera;if(zt){let Jt=v[zt];Jt||(Jt=new gr,v[zt]=Jt);let ct=g.getCameraImage(zt);Jt.sourceTexture=ct}}}}for(let Rt=0;Rt<D.length;Rt++){let Xt=A[Rt],Et=D[Rt];Xt!==null&&Et!==void 0&&Et.update(Xt,Mt,f||l)}It&&It(Z,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),M=null}let nt=new ff;nt.setAnimationLoop(Ft),this.setAnimationLoop=function(Z){It=Z},this.dispose=function(){}}},hx=new Pe,Sf=new ve;Sf.set(-1,0,0,0,1,0,0,0,1);function ux(n,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function i(y,v){v.color.getRGB(y.fogColor.value,qc(n)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function r(y,v,P,N,I){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(y,v):v.isMeshLambertMaterial?(o(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(y,v),g(y,v)):v.isMeshPhongMaterial?(o(y,v),p(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(y,v),_(y,v),v.isMeshPhysicalMaterial&&x(y,v,I)):v.isMeshMatcapMaterial?(o(y,v),M(y,v)):v.isMeshDepthMaterial?o(y,v):v.isMeshDistanceMaterial?(o(y,v),w(y,v)):v.isMeshNormalMaterial?o(y,v):v.isLineBasicMaterial?(l(y,v),v.isLineDashedMaterial&&u(y,v)):v.isPointsMaterial?h(y,v,P,N):v.isSpriteMaterial?f(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===Ke&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===Ke&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let P=t.get(v),N=P.envMap,I=P.envMapRotation;N&&(y.envMap.value=N,y.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(I)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Sf),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function l(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function u(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function h(y,v,P,N){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*P,y.scale.value=N*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function f(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function g(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function _(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function x(y,v,P){y.ior.value=v.ior,v.diffuseRoughness>0&&(y.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Ke&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function M(y,v){v.matcap&&(y.matcap.value=v.matcap)}function w(y,v){let P=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function fx(n,t,e,i){let r={},o={};function l(P,N){let I=N.program;i.uniformBlockBinding(P,I,r[P.id])}function u(P,N){let I=r[P.id];I===void 0&&(M(P),I=h(P),r[P.id]=I,P.addEventListener("dispose",y));let D=N.program;i.updateUBOMapping(P,D);let A=t.render.frame;o[P.id]!==A&&(f(P),o[P.id]=A)}function h(P){let N=n.createBuffer(),I=P.__size,D=P.usage;return n.bindBuffer(n.UNIFORM_BUFFER,N),n.bufferData(n.UNIFORM_BUFFER,I,D),n.bindBuffer(n.UNIFORM_BUFFER,null),N}function f(P){let N=r[P.id],I=P.uniforms,D=P.__cache;n.bindBuffer(n.UNIFORM_BUFFER,N);for(let A=0,S=I.length;A<S;A++){let R=I[A];if(Array.isArray(R))for(let z=0,F=R.length;z<F;z++)p(R[z],A,z,D);else p(R,A,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(P,N,I,D){if(_(P,N,I,D)===!0){let A=P.__offset,S=P.value;if(Array.isArray(S)){let R=0;for(let z=0;z<S.length;z++){let F=S[z],Y=w(F,!0);g(F,P.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else g(S,P.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,P.__data)}}function g(P,N,I){typeof P=="number"||typeof P=="boolean"?N[I]=P:P.isMatrix3?(N[I]=P.elements[0],N[I+1]=P.elements[1],N[I+2]=P.elements[2],N[I+3]=0,N[I+4]=P.elements[3],N[I+5]=P.elements[4],N[I+6]=P.elements[5],N[I+7]=0,N[I+8]=P.elements[6],N[I+9]=P.elements[7],N[I+10]=P.elements[8],N[I+11]=0):ArrayBuffer.isView(P)?N.set(P.subarray(0,N.length-I),I):P.toArray(N,I)}function _(P,N,I,D){let A=P.value,S=N+"_"+I;if(Array.isArray(A)){D[S]===void 0&&(D[S]=[]);let R=D[S],z=!1;for(let F=0;F<A.length;F++)x(A[F],R,F)===!0&&(z=!0);return z}return x(A,D,S)}function x(P,N,I){if(N[I]===void 0)return typeof P=="number"||typeof P=="boolean"?N[I]=P:ArrayBuffer.isView(P)?N[I]=P.slice():N[I]=P.clone(),!0;{let D=N[I];if(typeof P=="number"||typeof P=="boolean"){if(D!==P)return N[I]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(D.equals(P)===!1)return D.copy(P),!0}}return!1}function M(P){let N=P.uniforms,I=0,D=16;for(let S=0,R=N.length;S<R;S++){let z=Array.isArray(N[S])?N[S]:[N[S]];for(let F=0,Y=z.length;F<Y;F++){let q=z[F],U=Array.isArray(q.value)?q.value:[q.value],J=Array.isArray(N[S])||Array.isArray(q.value),et=I;for(let K=0,ot=U.length;K<ot;K++){let it=U[K],ut=w(it,J),It=I%D,Ft=It%ut.boundary,nt=It+Ft;I+=Ft,nt!==0&&D-nt<ut.storage&&(I+=D-nt),K===0&&(et=I),I+=ut.storage}let st=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new st((I-et)/Float32Array.BYTES_PER_ELEMENT),q.__offset=et}}let A=I%D;return A>0&&(I+=D-A),P.__size=I,P.__cache={},this}function w(P,N){let I={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(I.boundary=4,I.storage=4):P.isVector2?(I.boundary=8,I.storage=8):P.isVector3||P.isColor?(I.boundary=16,I.storage=12):P.isVector4?(I.boundary=16,I.storage=16):P.isMatrix3?(I.boundary=16,I.storage=48):P.isMatrix4?(I.boundary=16,I.storage=64):P.isTexture?me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(I.boundary=16,I.storage=P.byteLength):me("WebGLRenderer: Unsupported uniform value type.",P),N===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function y(P){let N=P.target;N.removeEventListener("dispose",y),n.deleteBuffer(r[N.id]),delete r[N.id],delete o[N.id]}function v(){for(let P in r)n.deleteBuffer(r[P]);r={},o={}}return{bind:l,update:u,dispose:v}}var dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function px(){return jn===null&&(jn=new dr(dx,16,16,Li,An),jn.name="DFG_LUT",jn.minFilter=ln,jn.magFilter=ln,jn.wrapS=Vn,jn.wrapT=Vn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var ml=class{constructor(t={}){let{canvas:e=Iu(),context:i=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:u=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:x=dn}=t;this.isWebGLRenderer=!0;let M;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=i.getContextAttributes().alpha}else M=l;let w=x,y=new Set([Da,La,Ra]),v=new Set([dn,Un,zs,Ki,Pa,Ca]),P=new Uint32Array(4),N=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,A=null,S=[],R=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,Y=!1,q=null,U=null,J=null,et=null;this._outputColorSpace=Xe;let st=0,K=0,ot=null,it=-1,ut=null,It=new Ne,Ft=new Ne,nt=null,Z=new ge(0),Mt=0,Rt=e.width,Xt=e.height,Et=1,Vt=null,se=null,Pt=new Ne(0,0,Rt,Xt),zt=new Ne(0,0,Rt,Xt),Jt=!1,ct=new bi,pt=new sa,yt=!1,Zt=!1,At=new Pe,ie=new W,qt=new Ne,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function _e(){return ot===null?Et:1}let O=i;function Tt(L,$){return e.getContext(L,$)}let V,j,Q,Ut,St,Bt,E,T,tt,bt,xt,Ht,kt,gt,ft,Gt,ee,k,_t,Ot,Yt,$t,Qt;try{let L={alpha:!0,depth:r,stencil:o,antialias:u,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",lt,!1),O===null){let $="webgl2";if(O=Tt($,L),O===null)throw Tt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}X()}catch(L){throw e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),fe("WebGLRenderer: "+L.message),L}function X(){V=new w0(O),V.init(),Yt=new ax(O,V),j=new p0(O,V,t,Yt),Q=new rx(O,V),j.reversedDepthBuffer&&_&&Q.buffers.depth.setReversed(!0),U=O.createFramebuffer(),J=O.createFramebuffer(),et=O.createFramebuffer(),Ut=new P0(O),St=new W_,Bt=new ox(O,V,Q,St,j,Yt,Ut),E=new T0(F),T=new Ep(O),$t=new f0(O,T),tt=new A0(O,T,Ut,$t),bt=new I0(O,tt,T,$t,Ut),k=new C0(O,j,Bt),ft=new m0(St),xt=new X_(F,E,V,j,$t,ft),Ht=new ux(F,St),kt=new q_,gt=new Q_(V),ee=new u0(F,E,Q,bt,M,h),Gt=new sx(F,bt,j),Qt=new fx(O,Ut,j,Q),_t=new d0(O,V,Ut),Ot=new E0(O,V,Ut),Ut.programs=xt.programs,F.capabilities=j,F.extensions=V,F.properties=St,F.renderLists=kt,F.shadowMap=Gt,F.state=Q,F.info=Ut}w!==dn&&(z=new L0(w,e.width,e.height,u,r,o));let H=new ah(F,O);this.xr=H,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let L=V.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=V.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(L){L===void 0||L===Et||(Et=L,this.setSize(Rt,Xt,!1))},this.getSize=function(L){return L.set(Rt,Xt)},this.setSize=function(L,$,mt=!0){if(H.isPresenting){me("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=L,Xt=$,e.width=Math.floor(L*Et),e.height=Math.floor($*Et),mt===!0&&(e.style.width=L+"px",e.style.height=$+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,L,$)},this.getDrawingBufferSize=function(L){return L.set(Rt*Et,Xt*Et).floor()},this.setDrawingBufferSize=function(L,$,mt){Rt=L,Xt=$,Et=mt,e.width=Math.floor(L*mt),e.height=Math.floor($*mt),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,L,$)},this.setEffects=function(L){if(w===dn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let $=0;$<L.length;$++)if(L[$].isOutputPass===!0){me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(It)},this.getViewport=function(L){return L.copy(Pt)},this.setViewport=function(L,$,mt,at){L.isVector4?Pt.set(L.x,L.y,L.z,L.w):Pt.set(L,$,mt,at),Q.viewport(It.copy(Pt).multiplyScalar(_e()).round())},this.getScissor=function(L){return L.copy(zt)},this.setScissor=function(L,$,mt,at){L.isVector4?zt.set(L.x,L.y,L.z,L.w):zt.set(L,$,mt,at),Q.scissor(Ft.copy(zt).multiplyScalar(_e()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(L){Q.setScissorTest(Jt=L)},this.setOpaqueSort=function(L){Vt=L},this.setTransparentSort=function(L){se=L},this.getClearColor=function(L){return L.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(L=!0,$=!0,mt=!0){let at=0;if(L){let rt=!1;if(ot!==null){let Kt=ot.texture.format;rt=y.has(Kt)}if(rt){let Kt=ot.texture.type,oe=v.has(Kt),jt=ee.getClearColor(),Lt=ee.getClearAlpha(),ce=jt.r,de=jt.g,we=jt.b;oe?(P[0]=ce,P[1]=de,P[2]=we,P[3]=Lt,O.clearBufferuiv(O.COLOR,0,P)):(N[0]=ce,N[1]=de,N[2]=we,N[3]=Lt,O.clearBufferiv(O.COLOR,0,N))}else at|=O.COLOR_BUFFER_BIT}$&&(at|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(at|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&O.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),q=L},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),z!==null&&z.dispose(),ee.dispose(),kt.dispose(),gt.dispose(),Bt.dispose(),St.dispose(),E.dispose(),bt.dispose(),tt.dispose(),$t.dispose(),Qt.dispose(),xt.dispose(),H.dispose(),H.removeEventListener("sessionstart",Qe),H.removeEventListener("sessionend",is),Rn.stop()};function vt(L){L.preventDefault(),Hc("WebGLRenderer: Context Lost."),Y=!0}function dt(){Hc("WebGLRenderer: Context Restored."),Y=!1;let L=Ut.autoReset,$=Gt.enabled,mt=Gt.autoUpdate,at=Gt.needsUpdate,rt=Gt.type;X(),Ut.autoReset=L,Gt.enabled=$,Gt.autoUpdate=mt,Gt.needsUpdate=at,Gt.type=rt}function lt(L){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Wt(L){let $=L.target;$.removeEventListener("dispose",Wt),te($)}function te(L){Me(L),St.remove(L)}function Me(L){let $=St.get(L).programs;$!==void 0&&($.forEach(function(mt){xt.releaseProgram(mt)}),(L.isShaderMaterial||L.isNodeMaterial)&&xt.releaseShaderCache(L))}this.renderBufferDirect=function(L,$,mt,at,rt,Kt){$===null&&($=he);let oe=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,jt=Dl(L,$,mt,at,rt);Q.setMaterial(at,oe);let Lt=mt.index,ce=1;if(at.wireframe===!0){if(Lt=tt.getWireframeAttribute(mt),Lt===void 0)return;ce=2}let de=mt.drawRange,we=mt.attributes.position,le=de.start*ce,be=(de.start+de.count)*ce;Kt!==null&&(le=Math.max(le,Kt.start*ce),be=Math.min(be,(Kt.start+Kt.count)*ce)),Lt!==null?(le=Math.max(le,0),be=Math.min(be,Lt.count)):we!=null&&(le=Math.max(le,0),be=Math.min(be,we.count));let s=be-le;if(s<0||s===1/0)return;$t.setup(rt,at,jt,mt,Lt);let a,c=_t;if(Lt!==null&&(a=T.get(Lt),c=Ot,c.setIndex(a)),rt.isMesh)at.wireframe===!0?(Q.setLineWidth(at.wireframeLinewidth*_e()),c.setMode(O.LINES)):c.setMode(O.TRIANGLES);else if(rt.isLine){let d=at.linewidth;d===void 0&&(d=1),Q.setLineWidth(d*_e()),rt.isLineSegments?c.setMode(O.LINES):rt.isLineLoop?c.setMode(O.LINE_LOOP):c.setMode(O.LINE_STRIP)}else rt.isPoints?c.setMode(O.POINTS):rt.isSprite&&c.setMode(O.TRIANGLES);if(rt.isBatchedMesh)if(V.get("WEBGL_multi_draw"))c.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let d=rt._multiDrawStarts,m=rt._multiDrawCounts,b=rt._multiDrawCount,C=Lt?T.get(Lt).bytesPerElement:1,G=St.get(at).currentProgram.getUniforms();for(let B=0;B<b;B++)G.setValue(O,"_gl_DrawID",B),c.render(d[B]/C,m[B])}else if(rt.isInstancedMesh)c.renderInstances(le,s,rt.count);else if(mt.isInstancedBufferGeometry){let d=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,m=Math.min(mt.instanceCount,d);c.renderInstances(le,s,m)}else c.render(le,s)};function De(L,$,mt,at){q!==null&&L.isNodeMaterial&&q.setObject(at,L),yt===!0&&ft.setState(L,mt,!1),L.transparent===!0&&L.side===je&&L.forceSinglePass===!1?(L.side=Ke,L.needsUpdate=!0,Fi(L,$,at),L.side=Jn,L.needsUpdate=!0,Fi(L,$,at),L.side=je):Fi(L,$,at)}this.compile=function(L,$,mt=null){mt===null&&(mt=L),q!==null&&q.renderStart(L,$,mt),A=gt.get(mt),A.init($),R.push(A),mt.traverseVisible(function(rt){rt.isLight&&rt.layers.test($.layers)&&(A.pushLight(rt),rt.castShadow&&A.pushShadow(rt))}),L!==mt&&L.traverseVisible(function(rt){rt.isLight&&rt.layers.test($.layers)&&(A.pushLight(rt),rt.castShadow&&A.pushShadow(rt))}),A.setupLights(),q!==null&&q.updateLights(A.state.lightsArray),Zt=this.localClippingEnabled,yt=ft.init(this.clippingPlanes,Zt),yt===!0&&ft.setGlobalState(this.clippingPlanes,$),q!==null&&Gt.render(A.state.shadowsArray,mt,$);let at=new Set;return L.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let Kt=rt.material;if(Kt)if(Array.isArray(Kt))for(let oe=0;oe<Kt.length;oe++){let jt=Kt[oe];De(jt,mt,$,rt),at.add(jt)}else De(Kt,mt,$,rt),at.add(Kt)}),A=R.pop(),q!==null&&q.renderEnd(),at},this.compileAsync=function(L,$,mt=null){let at=this.compile(L,$,mt);return new Promise(rt=>{function Kt(){if(at.forEach(function(oe){let Lt=St.get(oe).currentProgram;(Lt===void 0||Lt.isReady())&&at.delete(oe)}),at.size===0){rt(L);return}setTimeout(Kt,10)}V.get("KHR_parallel_shader_compile")!==null?Kt():setTimeout(Kt,10)})};let Ve=null;function Ge(L){Ve&&Ve(L)}function Qe(){Rn.stop()}function is(){Rn.start()}let Rn=new ff;Rn.setAnimationLoop(Ge),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(L){Ve=L,H.setAnimationLoop(L),L===null?Rn.stop():Rn.start()},H.addEventListener("sessionstart",Qe),H.addEventListener("sessionend",is),this.render=function(L,$){if($!==void 0&&$.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;q!==null&&q.renderStart(L,$);let mt=H.enabled===!0&&H.isPresenting===!0,at=z!==null&&(ot===null||mt)&&z.begin(F,ot);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(H.cameraAutoUpdate===!0&&H.updateCamera($),$=H.getCamera()),L.isScene===!0&&L.onBeforeRender(F,L,$,ot),A=gt.get(L,R.length),A.init($),A.state.textureUnits=Bt.getTextureUnits(),R.push(A),At.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?pt.setFromArrayCamera($):ct.setFromProjectionMatrix(At,Cn,$.reversedDepth),Zt=this.localClippingEnabled,yt=ft.init(this.clippingPlanes,Zt),D=kt.get(L,S.length),D.init(),S.push(D),this.info.render.frame++,H.enabled===!0&&H.isPresenting===!0){let oe=F.xr.getDepthSensingMesh();oe!==null&&Oi(oe,$,-1/0,F.sortObjects)}Oi(L,$,0,F.sortObjects),D.finish(),q!==null&&q.updateLights(A.state.lightsArray),F.sortObjects===!0&&D.sort(Vt,se),ue=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,ue&&ee.addToRenderList(D,L),this.info.autoReset===!0&&this.info.reset(),yt===!0&&ft.beginShadows();let rt=A.state.shadowsArray;if(Gt.render(rt,L,$),yt===!0&&ft.endShadows(),(at&&z.hasRenderPass())===!1){let oe=D.opaque,jt=D.transmissive;if(A.setupLights(),$.isArrayCamera){let Lt=$.cameras;if(jt.length>0)for(let ce=0,de=Lt.length;ce<de;ce++){let we=Lt[ce];En(oe,jt,L,we)}ue&&ee.render(L);for(let ce=0,de=Lt.length;ce<de;ce++){let we=Lt[ce];rn(D,L,we,we.viewport)}}else jt.length>0&&En(oe,jt,L,$),ue&&ee.render(L),rn(D,L,$)}ot!==null&&K===0&&(Bt.updateMultisampleRenderTarget(ot),Bt.updateRenderTargetMipmap(ot)),at&&z.end(F),L.isScene===!0&&L.onAfterRender(F,L,$),$t.resetDefaultState(),it=-1,ut=null,R.pop(),R.length>0?(A=R[R.length-1],Bt.setTextureUnits(A.state.textureUnits),yt===!0&&ft.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,S.pop(),S.length>0?D=S[S.length-1]:D=null,q!==null&&q.renderEnd()};function Oi(L,$,mt,at){if(L.visible===!1)return;if(L.layers.test($.layers)){if(L.isGroup)mt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update($);else if(L.isLight)A.pushLight(L),L.castShadow&&A.pushShadow(L);else if(L.isSprite){let oe=$.isArrayCamera?pt:ct;if(!L.frustumCulled||L.intersectsFrustum(oe)){at&&qt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(At);let jt=bt.update(L),Lt=L.material;Lt.visible&&D.push(L,jt,Lt,mt,qt.z,null,$)}}else if(L.isMesh||L.isLine||L.isPoints){let oe=$.isArrayCamera?pt:ct;if(!L.frustumCulled||L.intersectsFrustum(oe)){let jt=bt.update(L),Lt=L.material;if(at&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),qt.copy(L.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),qt.copy(jt.boundingSphere.center)),qt.applyMatrix4(L.matrixWorld).applyMatrix4(At)),Array.isArray(Lt)){let ce=jt.groups;for(let de=0,we=ce.length;de<we;de++){let le=ce[de],be=Lt[le.materialIndex];be&&be.visible&&D.push(L,jt,be,mt,qt.z,le,$)}}else Lt.visible&&D.push(L,jt,Lt,mt,qt.z,null,$)}}}let Kt=L.children;for(let oe=0,jt=Kt.length;oe<jt;oe++)Oi(Kt[oe],$,mt,at)}function rn(L,$,mt,at){let{opaque:rt,transmissive:Kt,transparent:oe}=L;A.setupLightsView(mt),yt===!0&&ft.setGlobalState(F.clippingPlanes,mt),at&&Q.viewport(It.copy(at)),rt.length>0&&ss(rt,$,mt),Kt.length>0&&ss(Kt,$,mt),oe.length>0&&ss(oe,$,mt),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function En(L,$,mt,at){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[at.id]===void 0){let le=V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[at.id]=new $e(1,1,{generateMipmaps:!0,type:le?An:dn,minFilter:$i,samples:Math.max(4,j.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Kt=A.state.transmissionRenderTarget[at.id],oe=at.viewport||It;Kt.setSize(oe.z*F.transmissionResolutionScale,oe.w*F.transmissionResolutionScale);let jt=F.getRenderTarget(),Lt=F.getActiveCubeFace(),ce=F.getActiveMipmapLevel();F.setRenderTarget(Kt),F.getClearColor(Z),Mt=F.getClearAlpha(),Mt<1&&F.setClearColor(16777215,.5),F.clear(),ue&&ee.render(mt);let de=F.toneMapping;F.toneMapping=$n;let we=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),A.setupLightsView(at),yt===!0&&ft.setGlobalState(F.clippingPlanes,at),ss(L,mt,at),Bt.updateMultisampleRenderTarget(Kt),Bt.updateRenderTargetMipmap(Kt),V.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let be=0,s=$.length;be<s;be++){let a=$[be],{object:c,geometry:d,material:m,group:b}=a;if(m.side===je&&c.layers.test(at.layers)){let C=m.side;m.side=Ke,m.needsUpdate=!0,ho(c,mt,at,d,m,b),m.side=C,m.needsUpdate=!0,le=!0}}le===!0&&(Bt.updateMultisampleRenderTarget(Kt),Bt.updateRenderTargetMipmap(Kt))}F.setRenderTarget(jt,Lt,ce),F.setClearColor(Z,Mt),we!==void 0&&(at.viewport=we),F.toneMapping=de}function ss(L,$,mt){let at=$.isScene===!0?$.overrideMaterial:null;for(let rt=0,Kt=L.length;rt<Kt;rt++){let oe=L[rt],{object:jt,geometry:Lt,group:ce}=oe,de=oe.material;de.allowOverride===!0&&at!==null&&(de=at),jt.layers.test(mt.layers)&&ho(jt,$,mt,Lt,de,ce)}}function ho(L,$,mt,at,rt,Kt){q!==null&&rt.isNodeMaterial&&q.setObject(L,rt),L.onBeforeRender(F,$,mt,at,rt,Kt),L.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),rt.onBeforeRender(F,$,mt,at,L,Kt),rt.transparent===!0&&rt.side===je&&rt.forceSinglePass===!1?(rt.side=Ke,rt.needsUpdate=!0,F.renderBufferDirect(mt,$,at,rt,L,Kt),rt.side=Jn,rt.needsUpdate=!0,F.renderBufferDirect(mt,$,at,rt,L,Kt),rt.side=je):F.renderBufferDirect(mt,$,at,rt,L,Kt),L.onAfterRender(F,$,mt,at,rt,Kt)}function uo(L){let $=0;for(let mt of L)mt.texture!==null&&$++;return $}function Fi(L,$,mt){$.isScene!==!0&&($=he);let at=St.get(L),rt=A.state.lights,Kt=A.state.shadowsArray,oe=rt.state.version,jt=xt.getParameters(L,rt.state,Kt,$,mt,A.state.lightProbeGridArray),Lt=xt.getProgramCacheKey(jt),ce=at.programs;at.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?$.environment:null,at.fog=$.fog;let de=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;at.envMap=E.get(L.envMap||at.environment,de),at.envMapRotation=at.environment!==null&&L.envMap===null?$.environmentRotation:L.envMapRotation,ce===void 0&&(L.addEventListener("dispose",Wt),ce=new Map,at.programs=ce,at.programVariants=new Map);let we=ce.get(Lt);if(we!==void 0){if(at.currentProgram===we&&at.lightsStateVersion===oe)return fo(L,jt),we}else jt.uniforms=xt.getUniforms(L),q!==null&&L.isNodeMaterial&&q.build(L,mt,jt),L.onBeforeCompile(jt,F),we=xt.acquireProgram(jt,Lt),ce.set(Lt,we),at.uniforms=jt.uniforms;let le=at.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(le.clippingPlanes=ft.uniform),fo(L,jt),at.needsLights=Ol(L),at.lightsStateVersion=oe,at.needsLights&&(le.ambientLightColor.value=rt.state.ambient,le.sunLights.value=rt.state.sun,le.sunLightShadows.value=rt.state.sunShadow,le.directionalLights.value=rt.state.directional,le.directionalLightShadows.value=rt.state.directionalShadow,le.spotLights.value=rt.state.spot,le.spotLightShadows.value=rt.state.spotShadow,le.rectAreaLights.value=rt.state.rectArea,le.ltc_1.value=rt.state.rectAreaLTC1,le.ltc_2.value=rt.state.rectAreaLTC2,le.pointLights.value=rt.state.point,le.pointLightShadows.value=rt.state.pointShadow,le.hemisphereLights.value=rt.state.hemi,le.sunShadowMatrix.value=rt.state.sunShadowMatrix,le.sunShadowCascade.value=rt.state.sunShadowCascade,le.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,le.spotLightMatrix.value=rt.state.spotLightMatrix,le.spotLightMap.value=rt.state.spotLightMap,le.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=uo(A.state.lightProbeGridArray),at.currentProgram=we,at.uniformsList=null,we}function Ll(L,$,mt,at,rt){let Kt=St.get(L),oe=Kt.currentProgram.id+","+at+","+rt,jt=Kt.programVariants.get(oe);return jt===void 0?(jt=Fi(L,$,mt),Kt.programVariants.set(oe,jt)):(Kt.currentProgram=jt,Kt.uniformsList=null,Kt.outputColorSpace=at,Kt.toneMapping=rt),jt}function ti(L){if(L.uniformsList===null){let $=L.currentProgram.getUniforms();L.uniformsList=ks.seqWithValue($.seq,L.uniforms)}return L.uniformsList}function fo(L,$){let mt=St.get(L);mt.outputColorSpace=$.outputColorSpace,mt.batching=$.batching,mt.batchingColor=$.batchingColor,mt.instancing=$.instancing,mt.instancingColor=$.instancingColor,mt.instancingMorph=$.instancingMorph,mt.skinning=$.skinning,mt.morphTargets=$.morphTargets,mt.morphNormals=$.morphNormals,mt.morphColors=$.morphColors,mt.morphTargetsCount=$.morphTargetsCount,mt.numClippingPlanes=$.numClippingPlanes,mt.numIntersection=$.numClipIntersection,mt.vertexAlphas=$.vertexAlphas,mt.vertexTangents=$.vertexTangents,mt.toneMapping=$.toneMapping}function Dl(L,$,mt,at,rt){$.isScene!==!0&&($=he),Bt.resetTextureUnits();let Kt=$.fog,oe=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?$.environment:null,jt=ot===null?F.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ae.workingColorSpace,Lt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,ce=E.get(at.envMap||oe,Lt),de=at.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,we=!!mt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),le=!!mt.morphAttributes.position,be=!!mt.morphAttributes.normal,s=!!mt.morphAttributes.color,a=$n;at.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(a=F.toneMapping);let c=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,d=c!==void 0?c.length:0,m=St.get(at),b=A.state.lights;if(yt===!0&&(Zt===!0||L!==ut)){let ae=L===ut&&at.id===it;ft.setState(at,L,ae)}let C=!1,G=!1;at.version===m.__version?m.needsLights&&m.lightsStateVersion!==b.state.version||rt.isBatchedMesh&&m.batching===!1||!rt.isBatchedMesh&&m.batching===!0||rt.isBatchedMesh&&m.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&m.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&m.instancing===!1||!rt.isInstancedMesh&&m.instancing===!0||rt.isSkinnedMesh&&m.skinning===!1||!rt.isSkinnedMesh&&m.skinning===!0||rt.isInstancedMesh&&m.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&m.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&m.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&m.instancingMorph===!1&&rt.morphTexture!==null||m.envMap!==ce||at.fog===!0&&m.fog!==Kt||m.numClippingPlanes!==void 0&&(m.numClippingPlanes!==ft.numPlanes||m.numIntersection!==ft.numIntersection)||m.vertexAlphas!==de||m.vertexTangents!==we||m.morphTargets!==le||m.morphNormals!==be||m.morphColors!==s||m.morphTargetsCount!==d||m.numLightProbeGrids!==uo(A.state.lightProbeGridArray)?C=!0:(m.outputColorSpace!==jt||m.toneMapping!==a)&&(G=!0):(C=!0,m.__version=at.version);let B=m.currentProgram;(C===!0||G===!0)&&(B=G===!0?Ll(at,$,rt,jt,a):Fi(at,$,rt),q&&at.isNodeMaterial&&q.onUpdateProgram(at,B,m));let ht=!1,Nt=!1,wt=!1,Dt=B.getUniforms(),re=m.uniforms;if(Q.useProgram(B.program)&&(ht=!0,Nt=!0,wt=!0),at.id!==it&&(it=at.id,Nt=!0),ht||ut!==L){Q.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Dt.setValue(O,"projectionMatrix",L.projectionMatrix),Dt.setValue(O,"viewMatrix",L.matrixWorldInverse);let ye=Dt.map.cameraPosition;ye!==void 0&&ye.setValue(O,ie.setFromMatrixPosition(L.matrixWorld)),j.logarithmicDepthBuffer&&Dt.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Dt.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),ut!==L&&(ut=L,Nt=!0,wt=!0)}if(m.needsLights&&(b.state.sunShadowMap.length>0&&Dt.setValue(O,"sunShadowMap",b.state.sunShadowMap,Bt),b.state.directionalShadowMap.length>0&&Dt.setValue(O,"directionalShadowMap",b.state.directionalShadowMap,Bt),b.state.spotShadowMap.length>0&&Dt.setValue(O,"spotShadowMap",b.state.spotShadowMap,Bt),b.state.pointShadowMap.length>0&&Dt.setValue(O,"pointShadowMap",b.state.pointShadowMap,Bt)),rt.isSkinnedMesh){Dt.setOptional(O,rt,"bindMatrix"),Dt.setOptional(O,rt,"bindMatrixInverse");let ae=rt.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Dt.setValue(O,"boneTexture",ae.boneTexture,Bt))}rt.isBatchedMesh&&(Dt.setOptional(O,rt,"batchingTexture"),Dt.setValue(O,"batchingTexture",rt._matricesTexture,Bt),Dt.setOptional(O,rt,"batchingIdTexture"),Dt.setValue(O,"batchingIdTexture",rt._indirectTexture,Bt),Dt.setOptional(O,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Dt.setValue(O,"batchingColorTexture",rt._colorsTexture,Bt));let pe=mt.morphAttributes;if((pe.position!==void 0||pe.normal!==void 0||pe.color!==void 0)&&k.update(rt,mt,B),(Nt||m.receiveShadow!==rt.receiveShadow)&&(m.receiveShadow=rt.receiveShadow,Dt.setValue(O,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&$.environment!==null&&(re.envMapIntensity.value=$.environmentIntensity),re.dfgLUT!==void 0&&(re.dfgLUT.value=px()),Nt){if(Dt.setValue(O,"toneMappingExposure",F.toneMappingExposure),m.needsLights&&Nl(re,wt),Kt&&at.fog===!0&&Ht.refreshFogUniforms(re,Kt),Ht.refreshMaterialUniforms(re,at,Et,Xt,A.state.transmissionRenderTarget[L.id]),m.needsLights&&m.numLightProbeGrids>0){let ae=I,ye=0;for(let Fe of A.state.lightProbeGridArray)Fe.texture!==null&&(ae.textures[ye]=Fe.texture,ae.min[ye]=Fe.boundingBox.min,ae.max[ye]=Fe.boundingBox.max,ae.resolution[ye]=Fe.resolution,ae.intensity[ye]=Fe.intensity,ye++);for(let Fe in ae)ae[Fe].length=ye;re.probesSH.value=ae.textures,re.probesMin.value=ae.min,re.probesMax.value=ae.max,re.probesResolution.value=ae.resolution,re.probesIntensity.value=ae.intensity}ks.upload(O,ti(m),re,Bt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(ks.upload(O,ti(m),re,Bt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Dt.setValue(O,"center",rt.center),Dt.setValue(O,"modelViewMatrix",rt.modelViewMatrix),Dt.setValue(O,"normalMatrix",rt.normalMatrix),Dt.setValue(O,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){let ae=at.uniformsGroups;for(let ye=0,Fe=ae.length;ye<Fe;ye++){let xn=ae[ye];Qt.update(xn,B),Qt.bind(xn,B)}}return B}function Nl(L,$){L.ambientLightColor.needsUpdate=$,L.sunLights.needsUpdate=$,L.sunLightShadows.needsUpdate=$,L.directionalLights.needsUpdate=$,L.directionalLightShadows.needsUpdate=$,L.pointLights.needsUpdate=$,L.pointLightShadows.needsUpdate=$,L.spotLights.needsUpdate=$,L.spotLightShadows.needsUpdate=$,L.rectAreaLights.needsUpdate=$,L.hemisphereLights.needsUpdate=$}function Ol(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(L,$,mt){let at=St.get(L);at.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),St.get(L.texture).__webglTexture=$,St.get(L.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:mt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,$){let mt=St.get(L);mt.__webglFramebuffer=$,mt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(L,$=0,mt=0){ot=L,st=$,K=mt;let at=null,rt=!1,Kt=!1;if(L){let jt=St.get(L);if(jt.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(O.FRAMEBUFFER,jt.__webglFramebuffer),It.copy(L.viewport),Ft.copy(L.scissor),nt=L.scissorTest,Q.viewport(It),Q.scissor(Ft),Q.setScissorTest(nt),it=-1;return}else if(jt.__webglFramebuffer===void 0)Bt.setupRenderTarget(L);else if(jt.__hasExternalTextures)Bt.rebindTextures(L,St.get(L.texture).__webglTexture,St.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let de=L.depthTexture;if(jt.__boundDepthTexture!==de){if(de!==null&&St.has(de)&&(L.width!==de.image.width||L.height!==de.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(L)}}let Lt=L.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Kt=!0);let ce=St.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(ce[$])?at=ce[$][mt]:at=ce[$],rt=!0):L.samples>0&&Bt.useMultisampledRTT(L)===!1?at=St.get(L).__webglMultisampledFramebuffer:Array.isArray(ce)?at=ce[mt]:at=ce,It.copy(L.viewport),Ft.copy(L.scissor),nt=L.scissorTest}else It.copy(Pt).multiplyScalar(Et).round(),Ft.copy(zt).multiplyScalar(Et).round(),nt=Jt;if(mt!==0&&(at=U),Q.bindFramebuffer(O.FRAMEBUFFER,at)&&Q.drawBuffers(L,at),Q.viewport(It),Q.scissor(Ft),Q.setScissorTest(nt),rt){let jt=St.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+$,jt.__webglTexture,mt)}else if(Kt){let jt=$;for(let Lt=0;Lt<L.textures.length;Lt++){let ce=St.get(L.textures[Lt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Lt,ce.__webglTexture,mt,jt)}}else if(L!==null&&mt!==0){let jt=St.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jt.__webglTexture,mt)}it=-1};function po(L){let $=St.get(L);return($.__readFormat!==L.format||$.__readType!==L.type)&&($.__readFormat=L.format,$.__readType=L.type,$.__formatReadable=j.textureFormatReadable(L.format),$.__typeReadable=j.textureTypeReadable(L.type)),$}this.readRenderTargetPixels=function(L,$,mt,at,rt,Kt,oe,jt=0){if(!(L&&L.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=St.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&oe!==void 0&&(Lt=Lt[oe]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let ce=Q.getBoundFramebuffer(O.READ_FRAMEBUFFER);Q.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);try{let de=L.textures[jt],we=de.format,le=de.type;L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+jt);let be=po(de);if(be.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(be.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=L.width-at&&mt>=0&&mt<=L.height-rt&&O.readPixels($,mt,at,rt,Yt.convert(we),Yt.convert(le),Kt)}finally{Q.bindFramebuffer(O.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(L,$,mt,at,rt,Kt,oe,jt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=St.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&oe!==void 0&&(Lt=Lt[oe]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if($>=0&&$<=L.width-at&&mt>=0&&mt<=L.height-rt){let ce=Q.getBoundFramebuffer(O.READ_FRAMEBUFFER);Q.bindFramebuffer(O.READ_FRAMEBUFFER,Lt);let de=L.textures[jt],we=de.format,le=de.type;L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+jt);let be=po(de);if(be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let s=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,s),O.bufferData(O.PIXEL_PACK_BUFFER,Kt.byteLength,O.STREAM_READ),O.readPixels($,mt,at,rt,Yt.convert(we),Yt.convert(le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),Q.bindFramebuffer(O.READ_FRAMEBUFFER,ce);let a=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Lu(O,a,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,s),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Kt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(s),O.deleteSync(a),Kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,$=null,mt=0){let at=Math.pow(2,-mt),rt=Math.floor(L.image.width*at),Kt=Math.floor(L.image.height*at),oe=$!==null?$.x:0,jt=$!==null?$.y:0;Bt.setTexture2D(L,0),Q.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,mt,0,0,oe,jt,rt,Kt),Q.unbindTexture()},this.copyTextureToTexture=function(L,$,mt=null,at=null,rt=0,Kt=0){let oe,jt,Lt,ce,de,we,le,be,s,a=L.isCompressedTexture?L.mipmaps[Kt]:L.image;if(mt!==null)oe=mt.max.x-mt.min.x,jt=mt.max.y-mt.min.y,Lt=mt.isBox3?mt.max.z-mt.min.z:1,ce=mt.min.x,de=mt.min.y,we=mt.isBox3?mt.min.z:0;else{let Dt=Math.pow(2,-rt);oe=Math.floor(L.width*Dt),jt=Math.floor(L.height*Dt),L.isDataArrayTexture?Lt=a.depth:L.isData3DTexture?Lt=Math.floor(a.depth*Dt):Lt=1,ce=0,de=0,we=0}at!==null?(le=at.x,be=at.y,s=at.z):(le=0,be=0,s=0);let c=Yt.convert($.format),d=Yt.convert($.type),m;$.isData3DTexture?(Bt.setTexture3D($,0),m=O.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Bt.setTexture2DArray($,0),m=O.TEXTURE_2D_ARRAY):(Bt.setTexture2D($,0),m=O.TEXTURE_2D),Q.activeTexture(O.TEXTURE0),Q.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,$.flipY),Q.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Q.pixelStorei(O.UNPACK_ALIGNMENT,$.unpackAlignment);let b=Q.getParameter(O.UNPACK_ROW_LENGTH),C=Q.getParameter(O.UNPACK_IMAGE_HEIGHT),G=Q.getParameter(O.UNPACK_SKIP_PIXELS),B=Q.getParameter(O.UNPACK_SKIP_ROWS),ht=Q.getParameter(O.UNPACK_SKIP_IMAGES);Q.pixelStorei(O.UNPACK_ROW_LENGTH,a.width),Q.pixelStorei(O.UNPACK_IMAGE_HEIGHT,a.height),Q.pixelStorei(O.UNPACK_SKIP_PIXELS,ce),Q.pixelStorei(O.UNPACK_SKIP_ROWS,de),Q.pixelStorei(O.UNPACK_SKIP_IMAGES,we);let Nt=L.isDataArrayTexture||L.isData3DTexture,wt=$.isDataArrayTexture||$.isData3DTexture;if(L.isDepthTexture){let Dt=St.get(L),re=St.get($),pe=St.get(Dt.__renderTarget),ae=St.get(re.__renderTarget);Q.bindFramebuffer(O.READ_FRAMEBUFFER,pe.__webglFramebuffer),Q.bindFramebuffer(O.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let ye=0;ye<Lt;ye++)Nt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(L).__webglTexture,rt,we+ye),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get($).__webglTexture,Kt,s+ye)),O.blitFramebuffer(ce,de,ce+oe,de+jt,le,be,le+oe,be+jt,O.DEPTH_BUFFER_BIT,O.NEAREST);Q.bindFramebuffer(O.READ_FRAMEBUFFER,null),Q.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(rt!==0||L.isRenderTargetTexture||St.has(L)){let Dt=St.get(L),re=St.get($);Q.bindFramebuffer(O.READ_FRAMEBUFFER,J),Q.bindFramebuffer(O.DRAW_FRAMEBUFFER,et);for(let pe=0;pe<Lt;pe++)Nt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Dt.__webglTexture,rt,we+pe):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Dt.__webglTexture,rt),wt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,Kt,s+pe):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,Kt),rt!==0?O.blitFramebuffer(ce,de,ce+oe,de+jt,le,be,le+oe,be+jt,O.COLOR_BUFFER_BIT,O.NEAREST):wt?O.copyTexSubImage3D(m,Kt,le,be,s+pe,ce,de,oe,jt):O.copyTexSubImage2D(m,Kt,le,be,ce,de,oe,jt);Q.bindFramebuffer(O.READ_FRAMEBUFFER,null),Q.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else wt?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(m,Kt,le,be,s,oe,jt,Lt,c,d,a.data):$.isCompressedArrayTexture?O.compressedTexSubImage3D(m,Kt,le,be,s,a.width,a.height,Lt,c,a.data):O.texSubImage3D(m,Kt,le,be,s,oe,jt,Lt,c,d,a):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Kt,le,be,oe,jt,c,d,a.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Kt,le,be,a.width,a.height,c,a.data):O.texSubImage2D(O.TEXTURE_2D,Kt,le,be,oe,jt,c,d,a);Q.pixelStorei(O.UNPACK_ROW_LENGTH,b),Q.pixelStorei(O.UNPACK_IMAGE_HEIGHT,C),Q.pixelStorei(O.UNPACK_SKIP_PIXELS,G),Q.pixelStorei(O.UNPACK_SKIP_ROWS,B),Q.pixelStorei(O.UNPACK_SKIP_IMAGES,ht),Kt===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&O.generateMipmap(m),Q.unbindTexture()},this.initRenderTarget=function(L){St.get(L).__webglFramebuffer===void 0&&Bt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Bt.setTextureCube(L,0):L.isData3DTexture?Bt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Bt.setTexture2DArray(L,0):Bt.setTexture2D(L,0),Q.unbindTexture()},this.resetState=function(){st=0,K=0,ot=null,Q.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var bf={type:"change"},ch={type:"start"},wf={type:"end"},yl=new Hi,Tf=new on,mx=Math.cos(70*hl.DEG2RAD),qe=new W,mn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},lh=1e-6,vl=class extends Ur{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ci.ROTATE,MIDDLE:Ci.DOLLY,RIGHT:Ci.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new cn,this._lastTargetPosition=new W,this._quat=new cn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fs,this._sphericalDelta=new Fs,this._scale=1,this._panOffset=new W,this._rotateStart=new Ct,this._rotateEnd=new Ct,this._rotateDelta=new Ct,this._panStart=new Ct,this._panEnd=new Ct,this._panDelta=new Ct,this._dollyStart=new Ct,this._dollyEnd=new Ct,this._dollyDelta=new Ct,this._dollyDirection=new W,this._mouse=new Ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_x.bind(this),this._onPointerDown=gx.bind(this),this._onPointerUp=xx.bind(this),this._onContextMenu=wx.bind(this),this._onMouseWheel=Mx.bind(this),this._onKeyDown=Sx.bind(this),this._onTouchStart=bx.bind(this),this._onTouchMove=Tx.bind(this),this._onMouseDown=yx.bind(this),this._onMouseMove=vx.bind(this),this._interceptControlDown=Ax.bind(this),this._interceptControlUp=Ex.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(bf),this.update(),this.state=Ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;qe.copy(e).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=mn:i>Math.PI&&(i-=mn),r<-Math.PI?r+=mn:r>Math.PI&&(r-=mn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=l!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),e.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let u=qe.length();l=this._clampDistance(u*this._scale);let h=u-l;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),o=!!h}else if(this.object.isOrthographicCamera){let u=new W(this._mouse.x,this._mouse.y,0);u.unproject(this.object);let h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=h!==this.object.zoom;let f=new W(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(u),this.object.updateMatrixWorld(),l=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(yl.origin.copy(this.object.position),yl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yl.direction))<mx?this.object.lookAt(this.target):(Tf.setFromNormalAndCoplanarPoint(this.object.up,this.target),yl.intersectPlane(Tf,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>lh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>lh||this._lastTargetPosition.distanceToSquared(this.target)>lh?(this.dispatchEvent(bf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?mn/60*this.autoRotateSpeed*t:mn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){qe.setFromMatrixColumn(e,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,e){this.screenSpacePanning===!0?qe.setFromMatrixColumn(e,1):(qe.setFromMatrixColumn(e,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;qe.copy(r).sub(this.target);let o=qe.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=t-i.left,o=e-i.top,l=i.width,u=i.height;this._mouse.x=r/l*2-1,this._mouse.y=-(o/u)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-mn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,o=Math.sqrt(i*i+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/e.clientHeight),this._rotateUp(mn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,o=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(t.pageX+e.x)*.5,u=(t.pageY+e.y)*.5;this._updateZoomParameters(l,u)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function gx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function _x(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function xx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(wf),this.state=Ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function yx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ie.DOLLY;break;case Ci.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}break;case Ci.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(ch)}function vx(n){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Mx(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(n.preventDefault(),this.dispatchEvent(ch),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(wf))}function Sx(n){this.enabled!==!1&&this._handleKeyDown(n)}function bx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=Ie.NONE;break}this._handleTouchStartRotate(n),this.state=Ie.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=Ie.NONE;break}this._handleTouchStartPan(n),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ie.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(ch)}function Tx(n){switch(this._trackPointer(n),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ie.NONE}}function wx(n){this.enabled!==!1&&n.preventDefault()}function Ax(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ex(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ml=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,r=new W,o=new W,l=new W,u=new W,h=[r,o,l,u],f=new W,p=new W,g=new W,_=new W,x=[f,p,g,_],M=new ge,w=new ge,y=new ge,v=new ge,P=[M,w,y,v],N=new Ct,I=new Ct,D=new Ct,A=new Ct,S=[N,I,D,A],R=new Ct,z=new Ct,F=new Ct,Y=new Ct,q=[R,z,F,Y],U=t.attributes,J=U.normal!==void 0,et=U.color!==void 0,st=U.uv!==void 0,K=U.uv1!==void 0,ot=U.position.array,it=J?U.normal.array:null,ut=et?U.color.array:null,It=st?U.uv.array:null,Ft=K?U.uv1.array:null,nt=ot,Z=it,Mt=ut,Rt=It,Xt=Ft,Et=0,Vt=!0;function se(zt,Jt,ct){let pt=h[zt],yt=h[Jt],Zt=h[ct];if(nt.push(pt.x,pt.y,pt.z),nt.push(yt.x,yt.y,yt.z),nt.push(Zt.x,Zt.y,Zt.z),J){let At=x[zt],ie=x[Jt],qt=x[ct];Z.push(At.x,At.y,At.z),Z.push(ie.x,ie.y,ie.z),Z.push(qt.x,qt.y,qt.z)}if(et){let At=P[zt],ie=P[Jt],qt=P[ct];Mt.push(At.r,At.g,At.b),Mt.push(ie.r,ie.g,ie.b),Mt.push(qt.r,qt.g,qt.b)}if(st){let At=S[zt],ie=S[Jt],qt=S[ct];Rt.push(At.x,At.y),Rt.push(ie.x,ie.y),Rt.push(qt.x,qt.y)}if(K){let At=q[zt],ie=q[Jt],qt=q[ct];Xt.push(At.x,At.y),Xt.push(ie.x,ie.y),Xt.push(qt.x,qt.y)}}for(;Vt&&Et<e;){Et++,Vt=!1,ot=nt,nt=[],J&&(it=Z,Z=[]),et&&(ut=Mt,Mt=[]),st&&(It=Rt,Rt=[]),K&&(Ft=Xt,Xt=[]);for(let zt=0,Jt=0,ct=ot.length;zt<ct;zt+=9,Jt+=6){r.fromArray(ot,zt+0),o.fromArray(ot,zt+3),l.fromArray(ot,zt+6),J&&(f.fromArray(it,zt+0),p.fromArray(it,zt+3),g.fromArray(it,zt+6)),et&&(M.fromArray(ut,zt+0),w.fromArray(ut,zt+3),y.fromArray(ut,zt+6)),st&&(N.fromArray(It,Jt+0),I.fromArray(It,Jt+2),D.fromArray(It,Jt+4)),K&&(R.fromArray(Ft,Jt+0),z.fromArray(Ft,Jt+2),F.fromArray(Ft,Jt+4));let pt=r.distanceToSquared(o),yt=o.distanceToSquared(l),Zt=r.distanceToSquared(l);pt>i||yt>i||Zt>i?(Vt=!0,pt>=yt&&pt>=Zt?(u.lerpVectors(r,o,.5),J&&_.lerpVectors(f,p,.5),et&&v.lerpColors(M,w,.5),st&&A.lerpVectors(N,I,.5),K&&Y.lerpVectors(R,z,.5),se(0,3,2),se(3,1,2)):yt>=pt&&yt>=Zt?(u.lerpVectors(o,l,.5),J&&_.lerpVectors(p,g,.5),et&&v.lerpColors(w,y,.5),st&&A.lerpVectors(I,D,.5),K&&Y.lerpVectors(z,F,.5),se(0,1,3),se(3,2,0)):(u.lerpVectors(r,l,.5),J&&_.lerpVectors(f,g,.5),et&&v.lerpColors(M,y,.5),st&&A.lerpVectors(N,D,.5),K&&Y.lerpVectors(R,F,.5),se(0,1,3),se(3,1,2))):se(0,1,2)}}let Pt=new ke;return Pt.setAttribute("position",new xe(nt,3)),J&&Pt.setAttribute("normal",new xe(Z,3)),et&&Pt.setAttribute("color",new xe(Mt,3)),st&&Pt.setAttribute("uv",new xe(Rt,2)),K&&Pt.setAttribute("uv1",new xe(Xt,2)),Pt}};var Px=new Float64Array(1),eS=new Int32Array(Px.buffer);function Af(n,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let i=n.index?n.toNonIndexed():n,r=i.attributes.position,o=r.count,l;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)l=r.array;else{l=new Float64Array(o*3);for(let D=0;D<o;D++)l[3*D+0]=r.getX(D),l[3*D+1]=r.getY(D),l[3*D+2]=r.getZ(D)}let u=Math.cos(t),h=(1+1e-10)/e,f=o/3,p=new Float64Array(f*3);for(let D=0;D<f;D++){let A=9*D,S=l[A+0],R=l[A+1],z=l[A+2],F=l[A+3],Y=l[A+4],q=l[A+5],U=l[A+6],J=l[A+7],et=l[A+8],st=U-F,K=J-Y,ot=et-q,it=S-F,ut=R-Y,It=z-q,Ft=K*It-ot*ut,nt=ot*it-st*It,Z=st*ut-K*it,Mt=1/(Math.sqrt(Ft*Ft+nt*nt+Z*Z)||1);p[3*D+0]=Ft*Mt,p[3*D+1]=nt*Mt,p[3*D+2]=Z*Mt}let g=new Int32Array(o),_=new Float64Array(o*3),x=1;for(;x<o*2;)x<<=1;let M=x-1,w=new Int32Array(x),y=0;for(let D=0;D<o;D++){let A=3*D,S=Math.trunc(l[A+0]*h),R=Math.trunc(l[A+1]*h),z=Math.trunc(l[A+2]*h),F=(Math.imul(S,73856093)^Math.imul(R,19349663)^Math.imul(z,83492791))&M;for(;;){let Y=w[F];if(Y===0){let U=3*y;_[U+0]=S,_[U+1]=R,_[U+2]=z,w[F]=y+1,g[D]=y++;break}let q=3*(Y-1);if(_[q+0]===S&&_[q+1]===R&&_[q+2]===z){g[D]=Y-1;break}F=F+1&M}}let v=new Int32Array(y+1);for(let D=0;D<o;D++)v[g[D]+1]++;for(let D=0;D<y;D++)v[D+1]+=v[D];let P=new Int32Array(o),N=v.slice(0,y);for(let D=0;D<f;D++){let A=3*D;P[N[g[A+0]]++]=D,P[N[g[A+1]]++]=D,P[N[g[A+2]]++]=D}let I=new Float32Array(o*3);for(let D=0;D<f;D++){let A=3*D,S=p[A+0],R=p[A+1],z=p[A+2];for(let F=0;F<3;F++){let Y=A+F,q=g[Y],U=0,J=0,et=0;for(let K=v[q],ot=v[q+1];K<ot;K++){let it=3*P[K],ut=p[it+0],It=p[it+1],Ft=p[it+2];S*ut+R*It+z*Ft>u&&(U+=ut,J+=It,et+=Ft)}let st=1/(Math.sqrt(U*U+J*J+et*et)||1);I[3*Y+0]=U*st,I[3*Y+1]=J*st,I[3*Y+2]=et*st}}return i.setAttribute("normal",new an(I,3,!1)),i}var Ze=mh(hh());function Tl(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Qr=(n=2048,t=656)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e};function Ws(n,t,e,i,r,o=.35,l=8,u=1,h=1){let f=r()*6.28,p=Array.from({length:l},(_,x)=>{let M=f+x/l*Math.PI*2,w=i*(1-o+r()*o*2);return[t+Math.cos(M)*w*u,e+Math.sin(M)*w*h]});n.beginPath();let g=(_,x)=>[(_[0]+x[0])/2,(_[1]+x[1])/2];n.moveTo(...g(p[l-1],p[0]));for(let _=0;_<l;_++)n.quadraticCurveTo(...p[_],...g(p[_],p[(_+1)%l]));n.closePath()}function jr(n,t,e,i,r,o,l,u=1){n.fillStyle=i,n.fillRect(0,0,t,e);for(let p=0;p<9;p++){let g=n.createLinearGradient(0,l()*e,0,l()*e);g.addColorStop(0,"transparent"),g.addColorStop(.5,p%2?o:r),g.addColorStop(1,"transparent"),n.globalAlpha=.16,n.fillStyle=g,n.fillRect(0,0,t,e)}let h=t*(.2+l()*.6),f=e*(.2+l()*.6);for(let p=-20;p<e+20;p+=(3+l()*6)/u){n.globalAlpha=.05+l()*.22,n.strokeStyle=l()>.3?r:o,n.lineWidth=.6+l()*1.8,n.beginPath();let g=.002+l()*.001,_=l()*.5;for(let x=0;x<=t;x+=32){let M=(p-f)/90,w=Math.exp(-((x-h)**2)/9e4)*Math.exp(-M*M)*Math.sign(M||1)*26,y=p+Math.sin(x*g+p*.012+_)*9+w;x?n.lineTo(x,y):n.moveTo(x,y)}n.stroke()}n.globalAlpha=.22,n.fillStyle=r;for(let p=0;p<t*e/5200;p++)n.fillRect(l()*t,l()*e,7+l()*22,1);n.globalAlpha=1}function ts(n,t,e,i=.035){n.fillStyle=t,n.fillRect(0,0,2048,656);for(let r=0;r<900;r++)n.globalAlpha=e()*i,n.fillStyle=e()>.5?"#fff":"#6b5a4a",n.fillRect(e()*2048-100,e()*656,80+e()*420,1+e()*2);n.globalAlpha=1}function Xs(n,t,e,i=2600){let r=[];for(let o=0;o<i;o++){let l=n()*2128-40,u=n()*736-40,h=t*(.82+n()*.36);r.every(f=>Math.hypot(f[0]-l,f[1]-u)>(f[2]+h)/2)&&r.push([l,u,h])}r.forEach((o,l)=>e(...o,l))}function Ef(n,t,e,i){Xs(n,t,(r,o,l)=>{let u=l*.37,h=n()*6.28,f=2+(n()*2|0);i&&i(r,o,u);for(let p=0;p<f;p++){let g=h+p*6.28/f,_=6.28/f*(.55+n()*.22),x=[];for(let M=0;M<=7;M++){let w=g+_*M/7,y=u*(.93+n()*.16);x.push([r+Math.cos(w)*y*1.12,o+Math.sin(w)*y,u*(.34+.24*Math.sin(Math.PI*M/7)+n()*.08)])}e(x)}})}var bl=n=>t=>t.forEach((e,i)=>{if(!i)return;let r=t[i-1];n.lineWidth=(e[2]+r[2])/2,n.beginPath(),n.moveTo(r[0],r[1]),n.lineTo(e[0],e[1]),n.stroke()});function Rf(n,t,e,i,r,o,l,u="rgba(60,85,66,.35)"){n.save(),n.translate(t,e),n.rotate(i);let h=n.createLinearGradient(0,-o,0,o);h.addColorStop(0,l[0]),h.addColorStop(.5,l[1]),h.addColorStop(.52,l[2]),h.addColorStop(1,l[1]),n.fillStyle=h,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(r*.2,-o*1.25,r*.85,-o*1.1,r,0),n.bezierCurveTo(r*.85,o*1.1,r*.2,o*1.25,0,0),n.fill(),n.strokeStyle=u,n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.lineTo(r*.93,0),n.stroke(),n.lineWidth=1;for(let f=1;f<5;f++)for(let p of[-1,1])n.beginPath(),n.moveTo(r*f*.18,0),n.lineTo(r*(f*.18+.16),p*o*.62),n.stroke();n.restore()}function Cx(n,t,e,i,r,o,l=1){let u=[["#A9C0AE","#8FAC97","#7C9A86"],["#C2D2C4","#A8BEAE","#93AC9B"],["#8CA795","#738F7E","#64806F"]],h=t,f=e,p=i;n.lineCap="round";let g=[];for(let _=0;_<r;_++){let x=h+Math.cos(p)*46*l,M=f+Math.sin(p)*46*l;n.strokeStyle="#7E8B6E",n.lineWidth=(5-3*_/r)*l,n.beginPath(),n.moveTo(h,f),n.lineTo(x,M),n.stroke();for(let w of[-1,1])g.push([x,M,p+w*(.85+o()*.35),(76-_*3)*l*(.85+o()*.3),(30-_)*l,u[o()*3|0]]);h=x,f=M,p+=(o()-.5)*.28}g.push([h,f,p,66*l,25*l,u[1]]),g.forEach(_=>Rf(n,..._))}function Pf(n,t,e,i,r,o,l,u,h="rgba(120,60,60,.25)"){let f=u()*6;for(let p=0;p<2;p++)for(let g=0;g<r;g++){n.save(),n.translate(t,e),n.rotate(f+(g+p*.5)*6.283/r);let _=i*(p?.78:1),x=n.createLinearGradient(0,0,_,0);x.addColorStop(0,o[1]),x.addColorStop(1,o[0]),n.fillStyle=x,n.strokeStyle=h,n.lineWidth=1.6,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(_*.3,-_*.42,_*1.05,-_*.34,_,0),n.bezierCurveTo(_*1.05,_*.34,_*.3,_*.42,0,0),n.fill(),n.stroke(),n.restore()}n.fillStyle=l,n.beginPath(),n.arc(t,e,i*.23,0,7),n.fill(),n.fillStyle="rgba(80,45,10,.45)";for(let p=0;p<16;p++){let g=u()*7,_=u()*i*.19;n.beginPath(),n.arc(t+Math.cos(g)*_,e+Math.sin(g)*_,i*.022+.6,0,7),n.fill()}}function Ix(n,t,e,i,r){for(let l=0;l<3;l++)for(let h=0;h<17;h++){n.save(),n.translate(t,e),n.rotate((h+l*.37)*6.283/17+(r()-.5)*.1);let f=i*(1-l*.13)*(.92+r()*.13),p=i*.15,g=n.createLinearGradient(i*.25,0,f,0);g.addColorStop(0,["#C77C10","#DB9214","#E5A11B"][l]),g.addColorStop(1,["#F0B326","#F9C534","#FFD24A"][l]),n.fillStyle=g,n.strokeStyle="#6B3D0B",n.lineWidth=2,n.beginPath(),n.moveTo(i*.2,0),n.quadraticCurveTo(f*.6,-p*1.5,f,0),n.quadraticCurveTo(f*.6,p*1.5,i*.2,0),n.fill(),n.stroke(),n.lineWidth=1,n.beginPath(),n.moveTo(i*.3,0),n.lineTo(f*.82,0),n.stroke(),n.restore()}let o=n.createRadialGradient(t,e,0,t,e,i*.36);o.addColorStop(0,"#2C1A10"),o.addColorStop(.6,"#4B2C16"),o.addColorStop(1,"#6E431D"),n.fillStyle=o,n.beginPath(),n.arc(t,e,i*.35,0,7),n.fill();for(let l=0;l<170;l++){let u=l*2.39996,h=Math.sqrt(l/170)*i*.33;n.fillStyle=l%3?"#8A5A28":"#2A180E",n.beginPath(),n.arc(t+Math.cos(u)*h,e+Math.sin(u)*h,i*.013,0,7),n.fill()}}function Cf(n,t,e){n.fillStyle=e;let i=[];Xs(t,175,(r,o,l)=>i.push([r,o,l]),900),i.forEach(([r,o,l])=>{Ws(n,r,o,l*.44,t,.34,9,1.18,.82),n.fill(),t()>.55&&(Ws(n,r+l*.56,o+l*.3,l*.1,t,.3,6),n.fill())})}var If={leopard(n,t,e){ts(n,"#F6EEE2",e),t.strokeStyle="#5a5a5a",t.lineCap=n.lineCap="round",Ef(e,118,i=>{n.strokeStyle="#4C3020",bl(n)(i),bl(t)(i)},(i,r,o)=>{n.fillStyle="#D3AE86",Ws(n,i,r,o*.78,e,.2,8),n.fill()}),Xs(e,150,(i,r)=>{e()>.62&&(n.fillStyle="#4C3020",Ws(n,i,r,7,e,.3,6),n.fill())},500)},cow(n,t,e){ts(n,"#FCFAF6",e,.03),Cf(n,e,"#1D1A19")},eucalyptus(n,t,e){ts(n,"#FBFAF6",e,.03),[[-40,600,-.5,7],[640,720,-1.2,6],[1010,-60,.7,6],[2100,60,2.6,7],[1480,720,-.75,6],[330,-60,.95,5],[1650,-50,1.3,4]].forEach(i=>Cx(n,...i,e,1.95))},wildflower(n,t,e){ts(n,"#F8DED8",e,.03);for(let r=0;r<46;r++)Rf(n,e()*2048,e()*656,e()*6.3,62+e()*26,17,[["#A9BFAB","#8FAA93","#7D9A83"],["#BFCDB5","#A5B89B","#93A88A"]][r%2]);let i=[[["#FFFFFF","#F3E4DE"],"#E3B04B"],[["#E58E9B","#C96477"],"#F1C75B"],[["#C3A7D3","#9A7BB3"],"#F1C75B"],[["#F6C25B","#E29B2E"],"#7A4A20"],[["#8FB9C4","#6596A5"],"#F4E3B0"]];Xs(e,170,(r,o,l,u)=>{let[h,f]=i[u%5];Pf(n,r,o,l*.5,6+u%3,h,f,e)}),Xs(e,120,(r,o,l)=>{e()>.72&&Pf(n,r,o,21,5,["#fff","#F7D9D3"],"#E3B04B",e)},700)},sunflower(n,t,e){jr(n,2048,656,"#E3C79A","#A67C48","#F6E6C8",e),n.globalAlpha=.93,Cf(n,e,"#4A3230"),n.globalAlpha=1,[[120,520,225],[610,110,200],[1010,560,215],[1420,90,210],[1900,500,235],[1690,700,130],[330,-20,130]].forEach(i=>Ix(n,...i,e))},camo(n,t,e){jr(n,2048,656,"#B98A4C","#7A5427","#DDB67C",e),t.globalAlpha=.55,["#8B622F","#5E3F1D","#A5773B"].forEach((i,r)=>{n.globalAlpha=.82,n.fillStyle=i,Xs(e,330-r*30,(o,l,u)=>{let h=e;Ws(n,o,l,u*.4,h,.5,10,1.5,.62),n.fill()},260)}),n.globalAlpha=1},engraved(n,t,e){jr(n,2048,656,"#C28D4B","#7C4F20","#E3B777",e),t.strokeStyle="#222",t.lineCap=n.lineCap="round",Ef(e,108,i=>{n.strokeStyle="rgba(74,43,17,.82)",bl(n)(i),bl(t)(i)})},gingham(n,t,e){n.fillStyle="#FCFAF6",n.fillRect(0,0,2048,656);let i=82;n.fillStyle="rgba(126,155,136,.5)";for(let r=0;r<2048;r+=i*2)n.fillRect(r,0,i,656);for(let r=0;r<656;r+=i*2)n.fillRect(0,r,2048,i);n.globalAlpha=.09,n.strokeStyle="#4d6455",n.lineWidth=1;for(let r=-656;r<2048;r+=7)n.beginPath(),n.moveTo(r,0),n.lineTo(r+656,656),n.stroke();n.globalAlpha=1},white(n,t,e){ts(n,"#FCF9F5",e,.05)},blush(n,t,e){ts(n,"#F2C3BB",e,.05)},sage(n,t,e){ts(n,"#ACBEB2",e,.05)},wood(n,t,e){jr(n,2048,656,"#DDB47A","#A8783F","#F3D9AE",e)}};function wl(n){let t=Qr(),e=Qr(2048/2,656/2),i=t.getContext("2d"),r=e.getContext("2d");return r.fillStyle="#fff",r.fillRect(0,0,2048,656),r.scale(.5,.5),(If[n]||If.white)(i,r,Tl(n.length*97+n.charCodeAt(0)*7)),{color:t,height:e,cut:n==="leopard"||n==="engraved"}}function Al(n){let t={light:["#E0B77D","#A8783F","#F5DDB4"],walnut:["#6A452B","#3B2314","#8D6240"]}[n],e=Qr(1024,512);return jr(e.getContext("2d"),1024,512,...t,Tl(n.length*31),1.1),e}function Lf(){let n=Qr(1024,512),t=n.getContext("2d"),e=Tl(5);t.fillStyle="#B4681F",t.fillRect(0,0,1024,512);for(let i=0;i<90;i++)t.globalAlpha=.28+e()*.3,t.fillStyle=["#3A1B0A","#5B2B0E","#D98A33"][i%3],Ws(t,e()*1024,e()*512,26+e()*60,e,.45,8,1.3,.8),t.fill();return n}function to(){let n=Qr(512,512),t=n.getContext("2d"),e=Tl(23);t.fillStyle="#FAFAFA",t.fillRect(0,0,512,512);for(let i=0;i<1500;i++){t.globalAlpha=.05+e()*.1,t.strokeStyle=i%2?"#fff":"#C9C4C0",t.lineWidth=.6+e()*1.6;let r=e()*512,o=e()*512,l=40+e()*120;t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+l/2,o+e()*8-4,r+l,o+e()*6-3),t.stroke()}return n}var El=class extends Mi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ti;t.deleteAttribute("uv");let e=new Oe({side:Ke}),i=new Oe,r=new Or(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let o=new Ce(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Xi(t,i,6),u=new un;u.position.set(-10.906,2.009,1.846),u.rotation.set(0,-.195,0),u.scale.set(2.328,7.905,4.651),u.updateMatrix(),l.setMatrixAt(0,u.matrix),u.position.set(-5.607,-.754,-.758),u.rotation.set(0,.994,0),u.scale.set(1.97,1.534,3.955),u.updateMatrix(),l.setMatrixAt(1,u.matrix),u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),u.updateMatrix(),l.setMatrixAt(2,u.matrix),u.position.set(-2.017,.018,6.124),u.rotation.set(0,.333,0),u.scale.set(2.002,4.566,2.064),u.updateMatrix(),l.setMatrixAt(3,u.matrix),u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),u.updateMatrix(),l.setMatrixAt(4,u.matrix),u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),u.updateMatrix(),l.setMatrixAt(5,u.matrix),this.add(l);let h=new Ce(t,Ys(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let f=new Ce(t,Ys(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new Ce(t,Ys(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new Ce(t,Ys(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let _=new Ce(t,Ys(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let x=new Ce(t,Ys(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ys(n){return new Ir({color:0,emissive:16777215,emissiveIntensity:n})}var eo=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Rx=1.55,Lx=1.2,Dx=105e4,Nx=16;function qs(n,{bg:t="#F3EDE6",fov:e=24,floor:i=0,reach:r=8,shade:o=.3,key:l=[-5,9,6],tick:u,place:h}){let f=new ml({antialias:!1,alpha:!0,stencil:!1,depth:!1,powerPreference:"high-performance"});f.setClearColor(0,0),f.shadowMap.enabled=!0,f.shadowMap.type=qi,f.shadowMap.autoUpdate=!1,f.toneMapping=Br;let p=f.domElement;p.setAttribute("aria-hidden","true"),n.replaceChildren(p);let g=new Mi,_=new nn(e,1,.5,120),x=new Gs(f);g.environment=x.fromScene(new El,.04,.1,100,{size:128}).texture,g.environmentIntensity=.46;let M=new Ns("#FFF7EE",Rx),w=new Ns("#FFFFFF",Lx),y=new W(...l).setLength(20);M.castShadow=!0,M.shadow.mapSize.set(1536,1536),M.shadow.normalBias=.014,M.shadow.bias=-3e-4,M.shadow.radius=5,Object.assign(M.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:42}),w.position.set(1,12,5),g.add(M,w);let v=new Ce(new Zn(120,120),new Cr({color:"#5A3B2E",opacity:o}));v.rotation.x=-Math.PI/2,v.position.y=i-.004,v.receiveShadow=!0,g.add(v);let P=new Yi(-1,1,1,-1,0,1),N=new Ce(new Zn(2,2)),I=new Mi;I.add(N),N.frustumCulled=!1;let D="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",A={depthTest:!1,depthWrite:!1,vertexShader:D},S=new Tn({...A,uniforms:{t:{value:null}},fragmentShader:"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=min(texture2D(t,vUv),vec4(4.));}",blending:Ta,blendSrc:Ji,blendDst:Ji,blendSrcAlpha:Ji,blendDstAlpha:Ji,toneMapped:!1}),R=new Tn({...A,uniforms:{t:{value:null},s:{value:1}},fragmentShader:`uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){vec4 p=texture2D(t,vUv)*s;gl_FragColor=vec4(p.a>.0001?p.rgb/p.a:vec3(0.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*p.a,p.a);}`,blending:ui,transparent:!0}),z={type:An},F=new $e(1,1,{...z,samples:4}),Y=new $e(1,1,z),q=new $e(1,1,{...z,depthBuffer:!1}),U=new Set,J=new Ct,et=0,st=!0,K=!1,ot=!0,it=!0,ut=V=>{f.getDrawingBufferSize(J),(V.width!==J.x||V.height!==J.y)&&V.setSize(J.x,J.y)},It=(V,j)=>{N.material=R,R.uniforms.t.value=V,R.uniforms.s.value=j,f.setRenderTarget(null),f.render(I,P)},Ft=(V,j)=>{let Q=1,Ut=0;for(;V>0;)Q/=j,Ut+=Q*(V%j),V=Math.floor(V/j);return Ut},nt=()=>{U.forEach(V=>{V.castShadow=!1}),f.shadowMap.needsUpdate=!0};function Z(){K&&(et&&(et=0,st=!0),st&&(M.position.copy(y),nt(),st=!1),ut(F),f.setRenderTarget(F),f.render(g,_),It(F.texture,1))}function Mt(){ut(Y),ut(q);let V=J.x,j=J.y,Q=et+1,Ut=Ft(Q,2),St=Ft(Q,3);M.position.copy(y),M.position.x+=(Ut-.5)*5,M.position.y+=(St-.5)*3.6,M.position.z+=(Ft(Q,5)-.5)*5,nt(),_.setViewOffset(V,j,Ut-.5,St-.5,V,j),f.setRenderTarget(Y),f.render(g,_),_.clearViewOffset(),N.material=S,S.uniforms.t.value=Y.texture,f.setRenderTarget(q),et||f.clear(),f.autoClear=!1,f.render(I,P),f.autoClear=!0,f.setRenderTarget(null),et++,st=!0}let Rt=0,Xt=0,Et=0,Vt=0,se=0,Pt=()=>{!Rt&&ot&&it&&(Rt=requestAnimationFrame(zt))};function zt(V){if(Rt=0,!ot)return;Zt(V-Xt);let j=Math.min(.045,(V-Xt)/1e3||.016);Xt=V;let Q=u?.(j);Q?(Q!==1&&(st=!0),Z(),Pt(),clearTimeout(Et),Et=0):(Z(),clearTimeout(Et),Et=setTimeout(Jt,220))}function Jt(){if(!(!ot||!it||Rt||Vt>1||!K)){if(et||(st=!0),Mt(),et>=Nx){It(q.texture,1/et);return}Et=setTimeout(()=>requestAnimationFrame(Jt),24)}}let ct=new Uint8Array(4),pt=f.getContext(),yt=()=>{pt.readPixels(0,0,1,1,pt.RGBA,pt.UNSIGNED_BYTE,ct);let V=performance.now();return Z(),pt.readPixels(0,0,1,1,pt.RGBA,pt.UNSIGNED_BYTE,ct),performance.now()-V};function Zt(V){if(!(V>600||document.hidden)){if(V<34){se=Math.max(0,se-.5);return}if(!(++se<6||Vt>2)){if(yt()<18){se=-60;return}se=0,Vt++,Vt===2&&(M.shadow.mapSize.set(768,768),M.shadow.map?.dispose(),M.shadow.map=null,st=!0),qt()}}}let At=()=>{clearTimeout(Et),Rt||(Xt=performance.now(),Pt())},ie=(V,j)=>{_.aspect=V/j,_.updateProjectionMatrix(),h?.(_)};function qt(){let V=n.clientWidth,j=n.clientHeight;!V||!j||(f.setPixelRatio(Math.min(devicePixelRatio||1,1.5,Math.sqrt(Dx/(V*j)))*[1,.8,.62,.5][Vt]),f.setSize(V,j),ie(V,j),st=!0,Z(),At())}let he=0,ue=0,_e=new ResizeObserver(()=>{(n.clientWidth!==he||n.clientHeight!==ue)&&(he=n.clientWidth,ue=n.clientHeight,qt())});_e.observe(n);let O=new IntersectionObserver(([V])=>{it=V.isIntersecting,it?At():(cancelAnimationFrame(Rt),Rt=0,clearTimeout(Et))});return O.observe(n),{scene:g,cam:_,renderer:f,cv:p,soft:U,wake:At,size:qt,begin:()=>{f.setRenderTarget(F);let V=f.compileAsync(g,_);return f.setRenderTarget(null),V.catch(()=>{}).then(()=>{ot&&(K=!0,qt())})},touch:()=>{st=!0,At()},quick:Z,photo(V,j,Q=20){let Ut=f.getPixelRatio();f.setPixelRatio(1),f.setSize(V,j,!1),ie(V,j),et=0;for(let E=0;E<Q;E++)Mt();It(q.texture,1/et);let St=document.createElement("canvas");St.width=V,St.height=j;let Bt=St.getContext("2d");return Bt.fillStyle=t,Bt.fillRect(0,0,V,j),Bt.drawImage(p,0,0),f.setPixelRatio(Ut),St},dispose(){ot=!1,cancelAnimationFrame(Rt),clearTimeout(Et),_e.disconnect(),O.disconnect(),g.traverse(V=>{V.geometry?.dispose(),V.material&&[].concat(V.material).forEach(j=>j.dispose())}),[F,Y,q].forEach(V=>V.dispose()),x.dispose(),f.dispose(),f.forceContextLoss()}}}var pi=(n,t,e,i=170,r=16)=>(n.v+=((t-n.x)*i-n.v*r)*e,n.x+=n.v*e,Math.abs(t-n.x)+Math.abs(n.v)*.05>.0015);var zn=17,ns=6.2,io=9.7,so=3.1,gn=new W,es=new W;function uh(n){let t=n.y/ns,e=(ns+n.z)*Math.sin(t),i=(ns+n.z)*Math.cos(t)-ns,r=n.x/zn;return n.set((zn+i)*Math.sin(r),e,(zn+i)*Math.cos(r)-zn)}function Pl(n){let t=n.attributes.position,e=n.attributes.normal;for(let i=0;i<t.count;i++){gn.fromBufferAttribute(t,i),es.fromBufferAttribute(e,i);let r=gn.y/ns,o=gn.x/zn,l=es.y*Math.cos(r)+es.z*Math.sin(r),u=-es.y*Math.sin(r)+es.z*Math.cos(r);e.setXYZ(i,es.x*Math.cos(o)+u*Math.sin(o),l,-es.x*Math.sin(o)+u*Math.cos(o)),uh(gn),t.setXYZ(i,gn.x,gn.y,gn.z)}return n.computeBoundingSphere(),n}var Ox=new Ml(.6,18);function no(n,t,e=.03,i=0,r=2,o=10){let l=new bn(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:r,curveSegments:o});return[0,1].map(u=>{let h={position:[],normal:[],uv:[]};l.groups.filter(p=>p.materialIndex===u).forEach(p=>{for(let g in h){let _=l.attributes[g];for(let x=p.start*_.itemSize,M=(p.start+p.count)*_.itemSize;x<M;x++)h[g].push(_.array[x])}});let f=new ke;for(let p in h)f.setAttribute(p,new xe(h[p],p==="uv"?2:3));return f=Ox.modify(f),f.translate(0,0,i),l.dispose(),f})}function Cl(n,t,e){let i=n.attributes.position,r=[];for(let o=0;o<i.count;o++)r.push(i.getX(o)/t+.5,i.getY(o)/e+.5);return n.setAttribute("uv",new xe(r,2)),n}function Il(n,t,e){let i=new Sn,r=-n/2,o=-t/2;return i.moveTo(r+e,o),i.lineTo(r+n-e,o),i.absarc(r+n-e,o+e,e,-Math.PI/2,0),i.lineTo(r+n,o+t-e),i.absarc(r+n-e,o+t-e,e,0,Math.PI/2),i.lineTo(r+e,o+t),i.absarc(r+e,o+t-e,e,Math.PI/2,Math.PI),i.lineTo(r,o+e),i.absarc(r+e,o+e,e,Math.PI,Math.PI*1.5),i}var Ee=1e3;function fh(n,t){let e=[],i=0;for(let r of t){let o=n[r];if(!o)continue;let l=null,u=0,h=0,f=o.p.split(" ");for(let p=0;p<f.length;){let g=f[p++],_=()=>+f[p++];if(g==="M")l&&e.push(l),u=_(),h=_(),l=[[i+u,h]];else if(g==="L")u=_(),h=_(),l.push([i+u,h]);else if(g==="Q"||g==="C"){let x=_(),M=_(),w=_(),y=_(),v=g==="C",P=v?_():0,N=v?_():0;for(let I=1;I<=7;I++){let D=I/7,A=1-D;l.push(v?[i+A**3*u+3*A*A*D*x+3*A*D*D*w+D**3*P,A**3*h+3*A*A*D*M+3*A*D*D*y+D**3*N]:[i+A*A*u+2*A*D*x+D*D*w,A*A*h+2*A*D*M+D*D*y])}[u,h]=v?[P,N]:[w,y]}else p++}l&&e.push(l),i+=o.a}return e}function oo(n){let t=new Ze.default.Clipper,e=new Ze.default.Paths;return t.AddPaths(n,Ze.default.PolyType.ptSubject,!0),t.Execute(Ze.default.ClipType.ctUnion,e,Ze.default.PolyFillType.pftNonZero,Ze.default.PolyFillType.pftNonZero),Ze.default.Clipper.CleanPolygons(e,2)}function mi(n,t){let e=new Ze.default.ClipperOffset(2,4),i=new Ze.default.Paths;return e.AddPaths(n,Ze.default.JoinType.jtRound,Ze.default.EndType.etClosedPolygon),e.Execute(i,t*Ee),i}function ro(n,t){let e=new Ze.default.Clipper,i=new Ze.default.PolyTree,r=[];e.AddPaths(n,Ze.default.PolyType.ptSubject,!0),e.Execute(Ze.default.ClipType.ctUnion,i,Ze.default.PolyFillType.pftNonZero,Ze.default.PolyFillType.pftNonZero);let o=u=>u.map(h=>new Ct(h.X/Ee,h.Y/Ee)),l=u=>u.Childs().forEach(h=>{if(h.Contour().length<3)return;let f=new Sn(o(h.Contour()));h.Childs().forEach(p=>{p.Contour().length>2&&(!t||Math.abs(Ze.default.Clipper.Area(p.Contour()))/Ee/Ee>t)&&f.holes.push(new ci(o(p.Contour()))),l(p)}),r.push(f)});return l(i),r}function Df(n,t){let e=t.extra!=="none",i=e?6.5:8.9,r=(e?1.08:0)+(t.x||0),o=fh(n,t.name.trim()),l=o.flatMap(N=>N.map(I=>I[0])),u=o.flatMap(N=>N.map(I=>I[1]));if(!l.length)return null;let h=Math.min(...l),f=Math.max(...l),p=Math.min(...u),g=Math.max(...u),_=(h+f)/2,x=(p+g)/2,M=Math.min(Math.min((i-.3)/(f-h),2.32/(g-p),.0031)*(t.size||1),(i+.3)/(f-h),2.8/(g-p)),w=(f-h)*M/2,y=(g-p)*M/2,v=Math.max(-4.72+w,Math.min(4.72-w,r)),P=Math.max(-1.46+y,Math.min(1.46-y,t.y||0));return oo(o.map(N=>N.map(I=>({X:Math.round(((I[0]-_)*M+v)*Ee),Y:Math.round(((I[1]-x)*M+P)*Ee)}))))}var Nf=n=>{let t=new Sn;return t.moveTo(0,-.62*n),t.bezierCurveTo(-1.15*n,.05*n,-.62*n,.92*n,0,.36*n),t.bezierCurveTo(.62*n,.92*n,1.15*n,.05*n,0,-.62*n),t};function Fx(n,t,e=100){let i=e/io,r=6,o=so*i,l=t[n.font]||t.brush,u=n.name.trim()?Df(l,n):null,h=[["Front",[Il(io,so,.36)]]];u&&n.back!=="none"&&h.push(["Edge",ro(mi(u,.125),.03)]),u&&h.push(["Letters",ro(u)]),n.extra==="heart"&&h.push(["Heart",[Nf(1.02)]]);let f=x=>+x.toFixed(3),p=x=>"M"+x.map(M=>`${f((M.x+io/2)*i)} ${f((so/2-M.y)*i)}`).join("L")+"Z",g=h.length*(o+r)+r,_=e+r*2;return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${f(_)}mm" height="${f(g)}mm" viewBox="0 0 ${f(_)} ${f(g)}">
${h.map(([x,M],w)=>`<g id="${x}" transform="translate(${r} ${f(r+w*(o+r))})" fill="none" stroke="#FF0000" stroke-width="0.1"><title>${x}</title>${M.map(y=>`<path d="${p(y.getPoints(24))}${y.holes.map(v=>p(v.getPoints(24))).join("")}"/>`).join("")}</g>`).join(`
`)}
</svg>
`}function Ux(n,{fonts:t,options:e,design:i,onReady:r,spin:o=!1,interactive:l=!0}){let u=()=>!1,h=()=>{},f=qs(n,{shade:e.shade??.3,bg:e.stage||"#F3EDE6",floor:-2.86,reach:9,key:[-7,11,10],tick:V=>u(V),place:()=>h()}),{scene:p,cam:g,renderer:_,cv:x}=f,M=new Le;M.position.y=.25,p.add(M);let w={},y=_.capabilities.getMaxAnisotropy(),v=(V,j=!0,Q)=>{let Ut=new ai(V);return j&&(Ut.colorSpace=Xe),Ut.anisotropy=y,Q&&(Ut.wrapS=Ut.wrapT=vi),Ut},P=(V,j)=>w[V]||=j(),N=V=>new Oe({roughness:.62,metalness:0,envMapIntensity:.8,...V}),I=V=>N({map:P("w"+V,()=>v(Al(V),!0,!0)),roughness:.72}),D=(V,j)=>V==="wood"?I("light"):V==="walnut"?I("walnut"):N({color:j[V]?.[1]||"#fff",map:P("pg",()=>v(to(),!0,!0)),bumpMap:P("pb",()=>v(to(),!1,!0)),bumpScale:.5,roughness:.52}),A=N({color:"#4A2C18",roughness:.85}),S=new Oe({color:"#D9B25C",metalness:1,roughness:.28}),R=V=>N({color:V,roughness:.78});function z(V){let j={clear:["#EAF1F1",.46,.06],sage:["#8A9E8F",1,.42],blush:["#DFA7A2",1,.4],lavender:["#B79DBB",1,.36],cream:["#EFE4C9",1,.3],tortoise:["#ffffff",1,.1],black:["#171514",1,.16]}[V]||["#fff",1,.3];return new Oe({color:j[0],transparent:j[1]<1,opacity:j[1],roughness:j[2],envMapIntensity:V==="clear"?1.9:1.15,map:V==="tortoise"?P("tort",()=>v(Lf(),!0,!0)):null,side:V==="clear"?je:Jn,depthWrite:V!=="clear"})}let F=(V,j,Q=M,Ut={})=>{let St=new Ce(V,j);return St.castShadow=Ut.cast!==!1,St.receiveShadow=!0,Q.add(St),St},Y=new Le,q=[];M.add(Y);let U=V=>{let j=F(V,null,Y);return q.push(j),j};function J(V,j){no(Il(10.35,3.62,.5),.2,.09,-.34,4).forEach(St=>{Pl(St),Cl(St,7,3.5),V.add(U(St))});let Q=new Sn;Q.moveTo(.12,0),Q.bezierCurveTo(.16,-.62,-.18,-1.2,-1.42,-1.36),Q.quadraticCurveTo(-1.62,-1.36,-1.52,-1.2),Q.bezierCurveTo(-.62,-1.02,-.34,-.55,-.3,0),Q.closePath();for(let St=0;St<8;St++){let Bt=(St-3.5)*1.22+j;if(Math.abs(Bt)>4.8)continue;let E=new bn(Q,{depth:.42,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:3,curveSegments:14});if(E.translate(0,0,-.21),E.rotateY(-Math.PI/2),E.scale(-1,1,1),!E.index){let xt=E.attributes.position.array,Ht=E.attributes.normal.array;for(let kt=0;kt<xt.length;kt+=9)for(let gt of[xt,Ht])for(let ft=0;ft<3;ft++){let Gt=gt[kt+3+ft];gt[kt+3+ft]=gt[kt+6+ft],gt[kt+6+ft]=Gt}}let tt=Af(E,.7),bt=U(tt);uh(gn.set(Bt,-1.62,-.24)),bt.position.copy(gn),bt.rotation.y=Bt/zn,V.add(bt)}let Ut=new Le;no(Il(3,1.75,.42),.16,.07,0,3).forEach(St=>{Cl(St,7,3.5),Ut.add(U(St))}),Ut.position.set(0,2.32,-.72),Ut.rotation.x=.2,V.add(Ut);for(let St of[-.95,.95]){let Bt=new _r(.15,.5,6,12);Bt.rotateX(Math.PI/2);let E=U(Bt);E.position.set(St,1.62,-.98),V.add(E)}}let et=new Le,st=new Le,K=new Le;K.position.set(0,1.62,-1.375),Y.add(et,K),K.add(st),J(et,0),J(st,.61),st.rotation.y=Math.PI,st.position.set(0,-1.62,-1.375);{let V=[];for(let Q=0;Q<=220;Q++){let Ut=Q/220;V.push(new W(-.6+1.2*Ut,1.62+.2*Math.sin(Ut*56),-1.375+.2*Math.cos(Ut*56)))}F(new hi(new qn(V),330,.035,6),S);let j=F(new wi(.05,.05,2.3,12),S);j.rotation.z=Math.PI/2,j.position.set(0,1.62,-1.375)}let[ot,it]=no(Il(io,so,.36),.1,.025,-.01).map(Pl);Cl(ot,1,1);{let V=ot.attributes.position,j=[];for(let Q=0;Q<V.count;Q++){let Ut=Math.atan2(V.getX(Q),zn+V.getZ(Q)),St=Math.hypot(V.getX(Q),zn+V.getZ(Q))-zn,Bt=Math.atan2(V.getY(Q),ns+St);j.push(Ut*zn/io+.5,Bt*ns/so+.5)}ot.setAttribute("uv",new xe(j,2))}let ut=F(ot,N({})),It=F(it,A);It.castShadow=!1;let Ft=new Le;M.add(Ft);let nt=[];function Z(V,j){let Q=new Le;if(V==="none")return Q;let Ut=(St,Bt,E)=>new bn(St,{depth:Bt,bevelEnabled:!0,bevelThickness:E,bevelSize:E,bevelOffset:-E*.5,bevelSegments:7,curveSegments:20});if(V==="bow"){let St=R("#E09A93");nt.push(St);for(let E of[-1,1]){let T=new Sn;T.moveTo(0,0),T.bezierCurveTo(.25*E,.5,.95*E,.78,1.12*E,.5),T.quadraticCurveTo(1.22*E,0,1.12*E,-.5),T.bezierCurveTo(.95*E,-.78,.25*E,-.5,0,0);let tt=F(Ut(T,.06,.15),St,Q);tt.position.z=.14;let bt=new Sn;bt.moveTo(0,0),bt.bezierCurveTo(.1*E,-.5,.32*E,-.9,.5*E,-1.22),bt.lineTo(.66*E,-.98),bt.lineTo(.92*E,-1.02),bt.bezierCurveTo(.66*E,-.6,.4*E,-.25,.1*E,.05);let xt=F(Ut(bt,.03,.08),St,Q);xt.position.z=.06}let Bt=F(new fn(.24,28,20),St,Q);Bt.scale.set(1,1.15,.85),Bt.position.z=.32,Q.scale.setScalar(.92),Q.position.y=.2}else if(V==="flowers"){let St=(E,T,tt,bt,xt,Ht)=>{let kt=R(bt),gt=R(xt);nt.push(kt,gt);for(let Gt=0;Gt<2;Gt++)for(let ee=0;ee<Ht;ee++){let k=(ee+Gt*.5)*6.283/Ht,_t=F(new fn(tt*.36,18,12),kt,Q),Ot=tt*(Gt?.38:.62);_t.scale.set(1.25,.8,.34),_t.rotation.z=k,_t.position.set(E+Math.cos(k)*Ot,T+Math.sin(k)*Ot,.08+Gt*.09)}let ft=F(new fn(tt*.24,18,12),gt,Q);ft.position.set(E,T,.22),ft.scale.z=.6},Bt=R("#7E9A7C");nt.push(Bt);for(let[E,T,tt]of[[-.78,-.62,3.9],[.82,-.5,-.5],[.1,.98,1.5],[-.88,.5,2.6]]){let bt=F(new fn(.3,16,12),Bt,Q);bt.scale.set(1.35,.55,.22),bt.rotation.z=tt,bt.position.set(E,T,.05)}St(-.36,.3,.62,"#D9707F","#F0C04E",7),St(.48,.22,.48,"#FFF9F0","#E9B23C",8),St(.05,-.6,.5,"#B49CCB","#F6E3A6",7)}else{let[St,Bt]=no(Nf(1.02),.12,.03,.1),E=N({color:j,roughness:.4});nt.push(E),F(St,E,Q),F(Bt,A,Q)}return Q}let Mt="",Rt=null;function Xt(V){let j=JSON.stringify(V);if(j===Mt)return;let Q=Rt||{};if(Mt=j,Rt={...V},V.claw!==Q.claw){Y.userData.m?.dispose();let E=Y.userData.m=z(V.claw);q.forEach(T=>{T.material=E;let tt=V.claw==="clear";T.castShadow=!tt,f.soft[tt?"add":"delete"](T)})}if(V.front!==Q.front||V.own!==Q.own){let E=P("f"+V.front+(V.front==="own"?V.own:""),()=>{let T=V.front==="own"?{color:e.own()}:wl(V.front);return{map:v(T.color),bump:T.cut?v(T.height,!1):null}});ut.material.dispose(),ut.material=N({map:E.map,bumpMap:E.bump,bumpScale:E.bump?2.4:0,roughness:.66})}Ft.traverse(E=>E.geometry?.dispose()),Ft.clear(),nt.forEach(E=>E.dispose()),nt=[];let Ut=V.extra!=="none",St=V.name.trim(),Bt=t[V.font]||t.brush;if(St){let E=Df(Bt,V);if(E){let T=V.back==="none"?.11:.21,tt=(bt,xt,Ht,kt,gt)=>{let[ft,Gt]=no(ro(bt,gt),xt,.022,Ht);Cl(ft,6,3),Pl(ft),Pl(Gt),nt.push(kt),F(ft,kt,Ft),F(Gt,A,Ft)};V.back!=="none"&&tt(mi(E,.125),.085,.11,D(V.back,e.backs),.03),tt(E,.11,T,D(V.color,e.colors))}}if(Ut){let E=Z(V.extra,e.colors[V.color==="wood"?"red":V.color][1]);uh(gn.set(St?-3.6:0,0,.1)),E.position.x+=gn.x,E.position.y+=gn.y,E.position.z+=gn.z,E.rotation.y=gn.x/zn,Ft.add(E)}Rt&&Q.name!==void 0&&!eo()&&(At.x=1,At.v=0),f.touch()}let Et=new W(0,.1,-.7),Vt=new vl(g,x);Vt.target.copy(Et),Vt.enablePan=!1,Vt.enableZoom=!1,Vt.enableDamping=!0,Vt.dampingFactor=.08,Vt.minPolarAngle=.75,Vt.maxPolarAngle=1.75,Vt.rotateSpeed=.75,Vt.enabled=l,x.style.touchAction="pan-y";let se=1,Pt=-.34,zt=1.4,Jt=null,ct=o,pt=0,yt=null,Zt=0,At={x:0,v:0},ie={x:0,v:0},qt=()=>f.wake(),he=eo(),ue=()=>{let V=Math.tan(g.fov*Math.PI/360);return Math.max(12.7/(2*V*g.aspect),7.6/(2*V))/se+1.2};h=()=>{g.position.set(Et.x+ue()*Math.sin(zt)*Math.sin(Pt),Et.y+ue()*Math.cos(zt),Et.z+ue()*Math.sin(zt)*Math.cos(Pt)),g.lookAt(Et)};let _e={front:[0,1.5],angle:[-.34,1.4],side:[-1.12,1.36],back:[Math.PI-.25,1.32],top:[-.1,.85]};u=V=>{let j=!1;if(Jt){let St=Jt[0]-Pt;St=Math.atan2(Math.sin(St),Math.cos(St));let Bt=1-Math.exp(-V*7),E=Jt[2]-se;Pt+=St*Bt,zt+=(Jt[1]-zt)*Bt,se+=E*Bt,Math.abs(St)+Math.abs(Jt[1]-zt)+Math.abs(E)<.002?Jt=null:j=!0,h()}else if(yt){yt.t=Math.min(1,yt.t+V/1.15);let St=yt.t<.5?4*yt.t**3:1-(2-2*yt.t)**3/2;if(Pt=yt.from+(yt.to-yt.from)*St,yt.d&&St>.45){let Bt=yt.d;yt.d=null,Tt.set(Bt)}yt.t===1&&(Pt=yt.to-2*Math.PI,yt=null,Zt=0),h(),j=!0}else ct==="sway"?(Zt+=V,Pt+=(-.05+.42*Math.sin(Zt*1.1)-Pt)*Math.min(1,V*2.2),h(),j=!0):ct&&(Pt+=V*.6,h(),j=!0);let Q=g.position.clone();Vt.update(),Jt||(Pt=Vt.getAzimuthalAngle(),zt=Vt.getPolarAngle()),Q.distanceToSquared(g.position)>1e-6&&(j=!0);let Ut=!1;return pi(At,0,V,260,19)&&(Ut=!0),Ft.position.z=Math.max(-.02,At.x*.9),pt>0&&(pt-=V,Ut=!0),pi(ie,pt>0?.52:0,V,150,13)&&(Ut=!0),K.rotation.x=Math.max(-.02,ie.x),Ut?2:j?1:0},Vt.addEventListener("start",()=>{Jt=null,yt=null,ct=!1,n.dispatchEvent(new CustomEvent("gx-drag")),qt()}),Vt.addEventListener("change",qt);let O=V=>{ct=!1,yt=null,Jt=V,he&&([Pt,zt,se]=V,Jt=null,h()),qt()},Tt={set:Xt,view:V=>O([..._e[V],se]),zoom:V=>O([Pt,zt,Math.min(1.9,Math.max(.8,se*V))]),turn:(V,j)=>O([Pt+V,Math.min(1.7,Math.max(.8,zt+j)),se]),twirl:V=>{yt={t:0,from:Pt,to:2*Math.PI-.05,d:V},qt()},spin:V=>{ct=V,qt()},get spinning(){return ct},squeeze:()=>{pt=.32,qt()},snapshot(V,j,Q="angle",Ut=20){let St=[Pt,zt,se],Bt=Jt;Jt=null,At.x=0,Ft.position.z=0,[Pt,zt]=_e[Q],se=1;let E=f.photo(V,j,Ut);return[Pt,zt,se]=St,Jt=Bt,f.size(),E},dispose(){Vt.dispose(),Object.values(w).forEach(V=>V.map?(V.map.dispose(),V.bump?.dispose()):V.dispose()),f.dispose()}};return Xt(i),f.size(),Tt.ready=f.begin(),r?.(Tt),Tt}var Of=1.72,Rl=1.06,dh=.9,ao=n=>new W((n%3-1)*Of,0,((n/3|0)-.5)*Of),lo=(n,t,e,i=Sn)=>{let r=new i,o=-n/2,l=-t/2;return r.moveTo(o+e,l),r.lineTo(o+n-e,l),r.absarc(o+n-e,l+e,e,-Math.PI/2,0),r.lineTo(o+n,l+t-e),r.absarc(o+n-e,l+t-e,e,0,Math.PI/2),r.lineTo(o+e,l+t),r.absarc(o+e,l+t-e,e,Math.PI/2,Math.PI),r.lineTo(o,l+e),r.absarc(o+e,l+e,e,Math.PI,Math.PI*1.5),r};function Bx(n,t,e,i=.9,r=.1){let o=new bn(lo(n,n,e),{depth:t-r*2,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:7,curveSegments:12});o.rotateX(-Math.PI/2),o.translate(0,r,0);let l=o.attributes.position;for(let u=0;u<l.count;u++){let h=i+(1-i)*l.getY(u)/t;l.setX(u,l.getX(u)*h),l.setZ(u,l.getZ(u)*h)}return o}function zx(n,t,e,i=.9){let r=(p,g,_=n)=>lo(_*p,_*p,e*p).getPoints(10).map(x=>[x.x,g,x.y]),o=[r(1,t),r(.97,t*.7),r(i+.02,.12),r(i-.03,.03),r(i-.12,0),r(1,0).map(()=>[0,0,0])],l=[],u=[],h=o[0].length;o.forEach(p=>p.forEach(g=>l.push(...g)));for(let p=0;p<o.length-1;p++)for(let g=0;g<h-1;g++){let _=p*h+g;u.push(_,_+h,_+1,_+1,_+h,_+h+1)}let f=new ke;return f.setAttribute("position",new xe(l,3)),f.setIndex(u),f.computeVertexNormals(),f}var kx=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.);}`;function Gx(){let n={uA:{value:new ge("#fff")},uB:{value:new ge("#fff")},uMix:{value:0},uTwist:{value:0},uHeat:{value:0},uRip:{value:0},uTime:{value:0},uSeed:{value:0}},t=new Oe({roughness:.5});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vO=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;uniform vec3 uA,uB;uniform float uMix,uTwist,uHeat,uRip,uTime,uSeed;`+kx).replace("#include <color_fragment>",`
        vec2 c=vW.xz;float rr=length(c),an=uTwist*(2.6-rr*1.9);c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;
        vec3 q=vec3(c.x*1.5,vW.y*.55,c.y*1.5)+uSeed;float w=fbm(q+1.6*vec3(fbm(q+4.),0.,fbm(q*1.2+9.)));
        float lim=mix(.86,.5,uMix*2.);float k=uMix<=0.?0.:smoothstep(lim-.045,lim+.045,w+.12*(w-.5));
        vec3 wax=mix(uA,uB,k);wax*=1.+.05*(fbm(vW*7.+uSeed)-.5)*(1.-uHeat);wax=mix(wax,wax*wax*1.04,uHeat*.45);diffuseColor.rgb=wax;`).replace("#include <normal_fragment_maps>",`
        if(vO.y>.6){float d=length(vW.xz);float a=uRip*.32*sin(d*19.-uTime*17.)*exp(-d*1.6);vec2 g=d>.001?vW.xz/d*a:vec2(0.);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
        else normal=normalize(normal+.05*(1.-uHeat)*(vec3(n3(vW*9.),n3(vW*9.+5.),n3(vW*9.+9.))-.5));`)},t.userData.u=n,t}var Ff=()=>new Oe({color:"#FFFBF6",roughness:.16,side:je});function Vx(n,{stage:t="#E9EEE8",label:e,onReady:i,sound:r=()=>{}}){let o=eo(),l=o?6:1,u=()=>!1,h=()=>{},f=qs(n,{bg:t,fov:26,reach:7.5,key:[-6,11,4],tick:O=>u(O),place:()=>h()}),{scene:p,cam:g}=f,_=new Oe({color:"#F2F7F6",transparent:!0,opacity:.13,roughness:.05,envMapIntensity:2.4,side:je,depthWrite:!1}),x=_.clone();x.opacity=.24;let M=(O,Tt,V,j)=>{let Q=new Ce(O,Tt);return Q.receiveShadow=!j,j?f.soft.add(Q):Q.castShadow=!0,V.add(Q),Q},w=new Le;p.add(w);let y=zx(1.5,Rl,.26),v=O=>{let Tt=lo(5.56,3.84,.34);if(O)for(let j=0;j<6;j++){let Q=ao(j),Ut=new ci;lo(1.5,1.5,.26).getPoints(8).reverse().forEach((Bt,E)=>E?Ut.lineTo(Bt.x+Q.x,Bt.y-Q.z):Ut.moveTo(Bt.x+Q.x,Bt.y-Q.z)),Tt.holes.push(Ut)}let V=new bn(Tt,{depth:.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3,curveSegments:16});return V.rotateX(-Math.PI/2),V};for(let O=0;O<6;O++)M(y,_,w,!0).position.copy(ao(O));M(v(!0),x,w,!0).position.y=Rl-.01;let P=new Le;P.position.set(0,Rl+.05,-1.92),w.add(P);{let O=new Le;O.position.z=1.92,P.add(O),M(v(!1),x,O,!0);let Tt=new bn(lo(5.1,3.4,.3),{depth:.02,bevelEnabled:!0,bevelThickness:.13,bevelSize:.13,bevelSegments:6,curveSegments:14});Tt.rotateX(-Math.PI/2),M(Tt,_,O,!0).position.y=.14}let N=document.createElement("canvas");N.width=1240,N.height=760;let I=new ai(N);I.colorSpace=Xe,I.anisotropy=8;let D=new Ce(new Zn(3.1,1.9),new Oe({map:I,roughness:.8,side:je}));D.rotation.x=-Math.PI/2,D.position.set(0,.31,1.92),f.soft.add(D),D.receiveShadow=!0,P.add(D);let A=-1.95,S={x:A,v:0},R=!1,z=!1;P.rotation.x=A,P.visible=!1;let F=Bx(1.4,dh,.22),Y=[...Array(6)].map((O,Tt)=>{let V=new Le,j=Gx(),Q=M(F,j,V);j.userData.u.uSeed.value=Tt*3.7,V.position.copy(ao(Tt)),V.position.y=.06,V.visible=!1,w.add(V);let Ut=new Le;return V.add(Ut),{g:V,c:Q,m:j,u:j.userData.u,tops:Ut,level:0,mix:0,heat:0,rip:0,grow:0,mixTo:0,lift:{x:0,v:0},fly:-1,bits:[]}}),q=new Le,U=new Le;q.add(U),p.add(q);{let O=new Er([[0,0],[.62,0],[.7,.06],[.72,.2],[.68,1.25],[.66,1.62],[.7,1.68]].map(j=>new Ct(...j)),72),Tt=O.attributes.position;for(let j=0;j<Tt.count;j++){let Q=Tt.getX(j),Ut=Tt.getY(j),St=Tt.getZ(j),Bt=Math.atan2(St,-Q),E=Math.exp(-Bt*Bt*9)*Math.max(0,(Ut-1.05)/.63)**1.6;Tt.setX(j,Q-E*.42),Tt.setZ(j,St*(1-E*.35)),Tt.setY(j,Ut+E*.1)}O.computeVertexNormals(),M(O,Ff(),U);let V=new qn([[.66,1.45,0],[1.05,1.5,0],[1.25,1.1,0],[1.1,.6,0],[.7,.42,0]].map(j=>new W(...j)));M(new hi(V,40,.075,10),Ff(),U)}let J=new Oe({color:"#fff",roughness:.1}),et=M(new xr(.655,48),J,U);et.rotation.x=-Math.PI/2,et.position.y=1.36,et.castShadow=!1;let st=M(new wi(1,.72,1,18,1),J,p);st.visible=!1;let K=new W(-1.1,1.72,0),ot=new W(5.6,0,1.4),it=ot.clone(),ut=new W,It=0,Ft=(()=>{let O=new fn(.12,10,8);O.scale(1,.16,.55);let Tt=O.attributes.position;for(let V=0;V<Tt.count;V++)Tt.setY(V,Tt.getY(V)+Tt.getX(V)**2*2.2);return O.computeVertexNormals(),O})(),nt=new fn(.045,10,8);nt.scale(1.5,.8,.8);let Z=new wi(.032,.032,.006,6),Mt={petals:[Ft,()=>new Oe({roughness:.85,side:je}),15,["#D98C93","#E7B2AE","#C2707C","#F0D3C8"],1],lavender:[nt,()=>new Oe({roughness:.9}),34,["#8C76A8","#A48FC0","#6F5C8D","#9AA37C"],1],shimmer:[Z,()=>new Oe({metalness:1,roughness:.22}),90,["#E5BE6A","#F2DCA0","#D9A548"],.8]},Rt=new Pe,Xt=new cn,Et=new W,Vt=new W,se=new In;function Pt(O,Tt,V){if(zt(O),!Mt[Tt])return;let[j,Q,Ut,St,Bt]=Mt[Tt],E=new Xi(j,Q(),Ut);E.castShadow=E.receiveShadow=!0,E.frustumCulled=!1,O.tops.add(E),O.bits=[];for(let T=0;T<Ut;T++){let tt=Math.sqrt(Math.random())*.54,bt=Math.random()*6.283;O.bits.push({x:Math.cos(bt)*tt,z:Math.sin(bt)*tt,y:V?0:1.7+Math.random()*1.1+T/Ut*1.3,v:0,rx:(Math.random()-.5)*.5,ry:Math.random()*6.3,rz:(Math.random()-.5)*.5,s:Bt*(.75+Math.random()*.5),b:0}),E.setColorAt(T,new ge(St[T%St.length]))}O.inst=E,Jt(O,0)}function zt(O){O.inst?.material.dispose(),O.inst?.dispose(),O.tops.clear(),O.inst=null,O.bits=[]}function Jt(O,Tt){if(!O.inst)return!1;let V=!1,j=dh+.012;return O.bits.forEach((Q,Ut)=>{(Q.y>0||Q.v>0)&&(V=!0,Q.v-=15*Tt,Q.y+=Q.v*Tt,Q.ry+=Tt*5,Q.y<=0&&(Q.y=0,Q.b++<2&&Q.v<-1?Q.v*=-.28:Q.v=0));let St=Math.min(1,Q.y);Rt.compose(Et.set(Q.x,j+Q.y,Q.z),Xt.setFromEuler(se.set(Q.rx*(1+St*5),Q.ry,Q.rz*(1+St*5))),Vt.setScalar(Q.s)),O.inst.setMatrixAt(Ut,Rt)}),O.inst.instanceMatrix.needsUpdate=!0,V}let ct=[],pt=null,yt=0,Zt=-1,At=new ge;function ie(O){let Tt=Y[O.i];pt={...O,t:0,phase:"go",c:Tt,second:Tt.level>.5},At.set(O.color),pt.second?(Tt.mix>.02&&Tt.u.uA.value.lerp(Tt.u.uB.value,.5),Tt.u.uB.value.copy(At),Tt.mix=0,Tt.u.uTwist.value=0,zt(Tt)):(Tt.u.uA.value.copy(At),Tt.u.uMix.value=0,Tt.mix=0,Tt.u.uTwist.value=0),J.color.copy(At).multiply(At).lerp(At,.55)}function qt(O){let Tt=(1+Math.min(ct.length,5)*.3)*l;O*=Tt,!pt&&ct.length&&ie(ct.shift());let V=new W,j=pt?.c,Q=0;if(pt){yt=0;let E=ao(pt.i);V.set(E.x+1.72,1.55,E.z),Q=pt.phase==="pour"?1.02:pt.phase==="go"?.55:.3}else yt+=O,V.copy(yt>.35?ot:it);let Ut=1-Math.exp(-O*(pt?9:4.5));it.lerp(V,Ut);let St=pt?0:Math.max(0,Math.sin(Math.min(1,yt)*Math.PI)*.02);q.position.copy(it),q.position.y+=St,It+=(Q-It)*(1-Math.exp(-O*11)),U.rotation.z=It,et.rotation.y=0;let Bt=it.distanceTo(V)>.012||Math.abs(Q-It)>.004;if(pt){Bt=!0,pt.t+=O,q.updateMatrixWorld(!0),ut.copy(K),U.localToWorld(ut);let E=.06+Math.max(.03,j.level*dh),T=pt.second?.7:1.05;if(pt.phase==="go"&&Math.hypot(it.x-V.x,it.z-V.z)<.07)pt.phase="pour",pt.t=0;else if(pt.phase==="pour"){let tt=pt.t-.1;if(tt>0){pt.rang||(pt.rang=!0,r("pour",T/Tt));let bt=Math.min(1,tt/.13),xt=Math.max(0,(tt-T)/.13),Ht=ut.y-(ut.y-E)*xt,kt=ut.y-(ut.y-E)*bt,gt=.075+.008*Math.sin(pt.t*38);if(st.visible=xt<1,st.position.set(ut.x,(Ht+kt)/2,ut.z),st.scale.set(gt,Math.max(.01,Ht-kt),gt),bt>=1&&xt<1){j.g.visible=!0,j.heat=1,j.rip=1;let ft=Math.min(1,(tt-.13)/T);pt.second?(j.mix=.5*ft,j.u.uTwist.value=ft*1.5):j.level=Math.max(j.level,ft)}xt>=1&&(j.level=1,pt.second&&(j.mix=.5),st.visible=!1,pt.phase="done",pt.t=0,r("plop"),n.dispatchEvent(new CustomEvent("wax-poured",{detail:pt.i})))}}else pt.phase==="done"&&(ct.length||pt.t>.12)&&(pt=null)}return Bt||ct.length>0}u=O=>{let Tt=qt(O);Y.forEach((j,Q)=>{if(j.fly>=0){j.fly+=O*l;let Ut=j.fly/.55;j.g.position.y=.06+Math.sin(Math.min(1,Ut)*1.9)*2.3,j.g.rotation.set(Ut*2.2,Ut*1.6,Ut*.8),j.g.scale.setScalar(Math.max(.001,1-Math.max(0,Ut-.45)/.55)),Tt=!0,Ut>=1&&(j.fly=-1,j.g.visible=!1,j.level=0,j.mix=0,j.lift.x=j.lift.v=0,j.g.rotation.set(0,0,0),j.g.scale.setScalar(1),j.g.position.y=.06,zt(j));return}if(j.level>0){j.c.scale.y=Math.max(.03,j.level),j.heat>0&&pt?.c!==j&&(j.heat=Math.max(0,j.heat-O*.5*l),Tt=!0),j.rip>0&&(pt?.c!==j&&(j.rip=Math.max(0,j.rip-O*1.1*l)),j.u.uTime.value+=O,j.mix>0&&j.heat>.2&&(j.u.uTwist.value+=O*j.heat*.35),Tt=!0);let Ut=j.heat*j.heat*(3-2*j.heat);j.u.uHeat.value=Ut,j.u.uRip.value=j.rip,j.u.uMix.value=j.mix,j.m.roughness=.56-.46*Ut,j.m.clearcoat=.15+.85*Ut,j.m.clearcoatRoughness=.45-.4*Ut}pi(j.lift,Q===Zt&&j.level===1&&!R?.1:0,O,240,17)&&(Tt=!0),j.g.position.y=.06+j.lift.x,Jt(j,O*l)&&(Tt=!0)});let V=R?0:A;return(Math.abs(S.x-V)>.001||Math.abs(S.v)>.01)&&(Tt=!0,S.v+=(R?1:-1)*15*(R?.6+(S.x-A):1)*O*l,S.x+=S.v*O,(R?S.x>=0:S.x<=A)&&(S.x=V,Math.abs(S.v)>.9?(S.v*=-.16,R&&!z&&(z=!0,r("snap"))):S.v=0),P.rotation.x=S.x,P.visible=R||S.x>A+.02),Tt};let he=0;h=()=>{let O=g.aspect,Tt=Math.tan(g.fov*Math.PI/360),V=Math.max((O<1.1?6.3:8.2)/(2*Tt*O),5.7/(2*Tt)),j=he===2?1.25:.9;g.position.set(0,.7+V*Math.sin(j),V*Math.cos(j)),g.lookAt(0,.55,-.05)};function ue(O,Tt){let V=N.getContext("2d");e(V,N.width,N.height,O,Tt),I.needsUpdate=!0,f.touch()}let _e={pour:(O,Tt)=>{ct.push({i:O,color:Tt}),f.touch()},busy:()=>!!pt||ct.length>0,top:(O,Tt)=>{Pt(Y[O],Tt),r("sprinkle"),f.touch()},pop:O=>{let Tt=Y[O];Tt.level&&Tt.fly<0&&(Tt.fly=0,r("pop"),f.touch())},hover:O=>{O!==Zt&&(Zt=O,f.touch())},lid:O=>{R=O,O&&(P.visible=!0),z=!1,f.touch()},write:ue,load(O){ct.length=0,pt=null,st.visible=!1,Y.forEach((Tt,V)=>{let j=O[V];Tt.fly=-1,Tt.g.rotation.set(0,0,0),Tt.g.scale.setScalar(1),zt(Tt),Tt.heat=0,Tt.rip=0,Tt.g.visible=!!j,Tt.level=j?1:0,Tt.c.scale.y=1,Tt.mix=0,j&&(Tt.u.uA.value.set(j.colors[0]),j.colors[1]&&(Tt.u.uB.value.set(j.colors[1]),Tt.mix=.5,Tt.u.uTwist.value=1.9),j.top&&Pt(Tt,j.top,!0)),Tt.u.uMix.value=Tt.mix,Tt.u.uHeat.value=0,Tt.u.uRip.value=0,Tt.m.roughness=.56,Tt.m.clearcoat=.15,Tt.m.clearcoatRoughness=.45}),f.touch()},spots:()=>Y.map((O,Tt)=>{let V=ao(Tt),j=[],Q=[];for(let[Bt,E]of[[-.72,-.72],[.72,-.72],[.72,.72],[-.72,.72]])for(let T of[.3,Rl]){let tt=new W(V.x+Bt,T,V.z+E).project(g);j.push(tt.x/2+.5),Q.push(.5-tt.y/2)}let Ut=Math.min(...j),St=Math.min(...Q);return{x:Ut,y:St,w:Math.max(...j)-Ut,h:Math.max(...Q)-St}}),snapshot(O,Tt,V=20,j=1){let Q=q.visible;q.visible=!1,he=j;let Ut=f.photo(O,Tt,V);return he=0,q.visible=Q,f.size(),Ut},size:f.size,dispose:f.dispose};return f.size(),Y.forEach(O=>{O.g.visible=!0}),_e.ready=f.begin(),Y.forEach(O=>{O.g.visible=O.level>0}),i?.(_e),_e}var Je=mh(hh());var _n=.13,co=7,Di=(n,t=1)=>n.map(([e,i])=>({X:Math.round(e*t*Ee),Y:Math.round(i*t*Ee)}));function Ni(n,t,e){let i=new Je.default.Clipper,r=new Je.default.Paths;return i.AddPaths(t,Je.default.PolyType.ptSubject,!0),e.length&&i.AddPaths(e,Je.default.PolyType.ptClip,!0),i.Execute(Je.default.ClipType[n],r,Je.default.PolyFillType.pftNonZero,Je.default.PolyFillType.pftNonZero),r}var Hx=n=>n.map(t=>Je.default.Clipper.Orientation(t)?t:[...t].reverse()),Zs=n=>Ni("ctUnion",Hx(n),[]),Uf=(n,t)=>t.length?Ni("ctDifference",n,Zs(t)):n,Xx=n=>n.reduce((t,e)=>t+Je.default.Clipper.Area(e),0)/Ee/Ee,Js=n=>{let t=1e9,e=-1e9,i=1e9,r=-1e9;for(let o of n)for(let l of o)t=Math.min(t,l.X),e=Math.max(e,l.X),i=Math.min(i,l.Y),r=Math.max(r,l.Y);return[t/Ee,e/Ee,i/Ee,r/Ee]},Bf=(n,t)=>{let e=Math.cos(t.r||0),i=Math.sin(t.r||0);return n.map(r=>r.map(o=>({X:Math.round(o.X*e-o.Y*i+t.x*Ee),Y:Math.round(o.X*i+o.Y*e+t.y*Ee)})))};function zf(n,t){let e;if(n.type==="text"){let r=fh(t.fonts[n.font]||t.fonts.brush,n.text||" ");if(!r.length)return[];e=oo(r.map(f=>Di(f,.0017)));let[o,l,u,h]=Js(e);e=e.map(f=>f.map(p=>({X:Math.round(p.X-(o+l)/2*Ee),Y:Math.round(p.Y-(u+h)/2*Ee)})))}else if(n.type==="shape"){let r=t.shapes[n.shape]||t.shapes.heart;e=Uf(Zs(r.add.map(o=>Di(o,.026))),r.cut.map(o=>Di(o,.026)))}else e=n.paths.map(r=>{let o=[];for(let l=0;l<r.length;l+=2)o.push({X:r[l]*10,Y:r[l+1]*10});return o});let i=n.s||1;return e=e.map(r=>r.map(o=>({X:Math.round(o.X*i*(n.flip?-1:1)),Y:Math.round(o.Y*i)}))),n.flip&&e.forEach(r=>r.reverse()),e}var kf=n=>{let t=mi(n,.13);return Ni("ctUnion",t,[]).filter(e=>Je.default.Clipper.Orientation(e)||Math.abs(Je.default.Clipper.Area(e))>.06*Ee*Ee)};function Gf(n,t,e){let i=t.blanks[n.blank],r;if(n.base==="hug"?r=e.length?mi(Ni("ctUnion",mi(Zs(e.flat()),.55),[]).filter(w=>Je.default.Clipper.Orientation(w)),-.22):Zs([Di(t.bases.circle[1][0],co/200)]):r=Zs((t.bases[n.base]||t.bases.heart)[1].map(w=>Di(w,co/100))),!i.hang)return{l:r,hole:null};let[o,l,u,h]=Js(r),f=(w,y)=>{let v=0;for(let P of r)v+=Je.default.Clipper.PointInPolygon({X:Math.round(w*Ee),Y:Math.round(y*Ee)},P)?1:0;return v%2},p=0,g=h,_=(o+l)/2;for(n.base==="bunny"?p=-1.05:p=_;g>u&&!f(p,g);)g-=.03;let x=g;if(g-=.42,n.base==="hug"||!f(p-.3,g)||!f(p+.3,g)){g=x+.08;let w=[];for(let y=0;y<40;y++)w.push([p+.46*Math.cos(y/40*6.2832),g+.46*Math.sin(y/40*6.2832)]);r=Ni("ctUnion",r,[Di(w)])}let M=[];for(let w=0;w<32;w++)M.push([p+.17*Math.cos(w/32*6.2832),g+.17*Math.sin(w/32*6.2832)]);return{l:Uf(r,[Di(M)]),hole:[p,g]}}function Wx(n,t){let e=t.blanks[n.blank],i=e.mm/co,r=y=>+y.toFixed(2),o=[],l=[];n.pieces.forEach((y,v)=>{let P=zf(y,t);if(!P.length)return;let N=y.edge&&y.edge!=="none"?kf(P):null,I=`${v+1} ${y.type==="text"?y.text:y.type==="shape"?t.shapes[y.shape].name:"drawing"}`;l.push(Bf(N||P,y)),N&&o.push([I+" edge, "+t.finish(y.edge).n,N]),o.push([I+", "+t.finish(y.fill).n,P])});let u=Gf(n,t,l);o.unshift(["Board, "+t.finish(n.fill).n,u.l,l]);let h=e.pair?[...o,...o.map(([y,v,P])=>[y+" (second earring)",v,P])]:o,f=Math.max(e.mm*3,200),p=4,g=p,_=p,x=0,M="",w=(y,v,P,N)=>y.map(I=>"M"+I.map(D=>`${r((D.X/Ee-v[0])*i+P)} ${r((v[3]-D.Y/Ee)*i+N)}`).join("L")+"Z").join("");for(let[y,v,P]of h){let N=Js(v),I=(N[1]-N[0])*i,D=(N[3]-N[2])*i;g+I>f&&g>p&&(g=p,_+=x+p,x=0);let A=y.replace(/[&<>"]/g,"");M+=`<g id="${A.replace(/[^\w]+/g,"-")}"><title>${A}</title>${P?`<path fill="none" stroke="#0000FF" stroke-width="0.1" d="${P.map(S=>w(Ni("ctIntersection",mi(Zs(S),-.05),v),N,g,_)).join("")}"/>`:""}<path fill="none" stroke="#FF0000" stroke-width="0.1" d="${w(v,N,g,_)}"/></g>
`,g+=I+p,x=Math.max(x,D)}return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${r(f+p)}mm" height="${r(_+x+p)}mm" viewBox="0 0 ${r(f+p)} ${r(_+x+p)}">
${M}</svg>
`}function Yx(n,{lib:t,stage:e="#F3EDE6",onPick:i=()=>{},onEdit:r=()=>{},onStroke:o=()=>{},sound:l=()=>{},onReady:u}){let h=matchMedia("(prefers-reduced-motion: reduce)").matches,f=()=>!1,p=()=>{},g=qs(n,{bg:e,fov:26,reach:8.5,key:[-6,12,5],tick:X=>f(X),place:()=>p()}),{scene:_,cam:x,cv:M}=g,w=g.renderer.capabilities.getMaxAnisotropy();M.style.touchAction="none";let y=new Le,v=new Le;[y,v].forEach(X=>{X.rotation.x=-Math.PI/2,_.add(X)});let P={},N=X=>{let H=new ai(X);return H.colorSpace=Xe,H.wrapS=H.wrapT=vi,H.anisotropy=w,H},I={},D=()=>{let X=document.createElement("canvas");X.width=X.height=512;let H=X.getContext("2d");H.fillStyle="#DCDCDC",H.fillRect(0,0,512,512);for(let vt=0;vt<16e3;vt++){let dt=150+Math.random()*105|0;H.fillStyle=`rgb(${dt},${dt},${dt})`,H.fillRect(Math.random()*512,Math.random()*512,1.5+Math.random()*3,1.5+Math.random()*3)}return X};function A(X){if(I[X])return I[X];let H=t.finish(X),vt=Wt=>new Oe({roughness:.6,metalness:0,envMapIntensity:.8,...Wt}),dt=(Wt,te)=>P[Wt]||=te(),lt;if(H.k==="wood")lt=vt({map:dt("w"+X,()=>N(Al(X==="walnut"?"walnut":"light"))),roughness:.74});else if(H.k==="pattern")lt=vt({map:dt(X,()=>N(wl(H.p).color)),roughness:.66}),lt.userData.wide=1;else if(H.k==="metal")lt=vt({color:H.c,metalness:.82,roughness:.2,envMapIntensity:2.6});else if(H.k==="glitter"){let Wt=dt("gl",()=>N(D()));lt=vt({color:H.c,map:Wt,metalness:.25,roughness:.45,roughnessMap:Wt,bumpMap:Wt,bumpScale:1.2,envMapIntensity:1.7})}else H.k==="acrylic"?lt=new Oe({color:H.c,transparent:!0,opacity:X==="clear"?.3:.62,roughness:.05,envMapIntensity:1.7}):lt=vt({color:H.c,map:dt("pg",()=>N(to()))});return I[X]=lt}let S=new Oe({color:"#4A2C18",roughness:.85}),R=new Oe({color:"#D9B25C",metalness:1,roughness:.25}),z=new Oe({color:"#C9CDD0",metalness:1,roughness:.25}),F=new Oe({color:"#B58F5E",roughness:.95});function Y(X,H,vt){let dt=new bn(ro(X),{depth:_n-.04,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelOffset:-.02,bevelSegments:2,curveSegments:4}),lt=A(H),Wt=dt.attributes.position,te=new Float32Array(Wt.count*2),[Me,De]=lt.userData.wide?[9.7,3.1]:t.finish(H).k==="wood"?[6,3]:[3,3];for(let Qe=0;Qe<Wt.count;Qe++)te[Qe*2]=Wt.getX(Qe)/Me+.5,te[Qe*2+1]=Wt.getY(Qe)/De+.5;dt.setAttribute("uv",new an(te,2)),dt.translate(0,0,.02);let Ve=t.finish(H).k,Ge=new Ce(dt,[lt,Ve==="acrylic"||Ve==="metal"?lt:S]);return Ge.castShadow=Ge.receiveShadow=!0,Ge.position.z=vt,Ge}let q=null,U=[],J=null,et="",st=null,K=null,ot=null,it=[co,co],ut=[0,0],It=null,Ft=!1,nt=X=>U.find(H=>H.d.id===X),Z=X=>{X.traverse(H=>H.geometry?.dispose()),X.clear()};function Mt(X){Z(X.g),X.l=zf(X.d,t),X.box=X.l.length?Js(X.l):[-.5,.5,-.5,.5],X.e=X.l.length&&X.d.edge&&X.d.edge!=="none"?kf(X.l):null,X.l.length&&(X.e&&X.g.add(Y(X.e,X.d.edge,0)),X.g.add(Y(X.l,X.d.fill,X.e?_n:0))),X.h=X.e?_n*2:_n,X.made=Rt(X.d)}let Rt=X=>JSON.stringify([X.type,X.text,X.font,X.shape,X.s,X.flip,X.fill,X.edge,X.paths?.length,X.paths?.[0]?.length]);function Xt(){let X=U.map(Me=>Me.l.length?Bf(Me.e||Me.l,Me.d):[]);U.forEach((Me,De)=>{let Ve=_n;for(let Ge=0;Ge<De;Ge++)X[De].length&&X[Ge].length&&Math.abs(Xx(Ni("ctIntersection",X[De],X[Ge])))>.004&&(Ve=Math.max(Ve,U[Ge].z+U[Ge].h));Me.z=Ve});let H=JSON.stringify([q.blank,q.base,q.fill,q.base==="hug"?U.map(Me=>[Me.made,Me.d.x,Me.d.y,Me.d.r]):0]);if(H===et)return;et=H;let vt=Gf(q,t,X.filter(Me=>Me.length));J&&(J.geometry.dispose(),y.remove(J)),J=Y(vt.l,q.fill,0),y.add(J),st&&(Z(st),y.remove(st)),st=Et(t.blanks[q.blank].hang,vt.hole),st&&y.add(st);let dt=Js(vt.l),lt={hook:1.9,ring:2.3,twine:2.2}[t.blanks[q.blank].hang]||0;it=[dt[1]-dt[0],dt[3]-dt[2]+lt],ut=[(dt[0]+dt[1])/2,(dt[2]+dt[3]+lt)/2];let Wt=t.blanks[q.blank].pair,te=it[0]/2+.45;y.position.x=Wt?-te-ut[0]:-ut[0],v.position.x=te-ut[0],v.visible=!!Wt,y.position.z=v.position.z=ut[1],Wt&&(it[0]=it[0]*2+.9),p()}function Et(X,H){if(!X||!H)return null;let vt=new Le,dt=(te,Me)=>{let De=new Ce(te,Me);return De.castShadow=De.receiveShadow=!0,vt.add(De),De},lt=(te,Me,De,Ve=60)=>dt(new hi(new qn(te.map(Ge=>new W(...Ge))),Ve,Me,8),De);vt.position.set(H[0],H[1],0);let Wt=(te,Me,De,Ve,Ge)=>{let Qe=dt(new Pr(Me,De,12,48),Ve);Qe.position.set(0,te,_n*.7),Qe.rotation.x=Ge};if(X==="hook")Wt(.24,.27,.035,R,.55),lt([[0,.5,.16],[0,.95,.16],[.12,1.35,.16],[.42,1.5,.16],[.68,1.28,.14],[.72,.8,.1],[.7,.35,.06]],.032,R),dt(new fn(.09,16,12),R).position.set(0,.72,.16);else if(X==="ring")Wt(.26,.3,.05,z,.55),Wt(.72,.26,.045,z,-.5),Wt(1.5,.72,.07,z,.12);else{for(let te of[-1,1])lt([[0,-.02,.02],[.1*te,.25,.2],[.42*te,1,.1],[.3*te,1.75,.07],[0,2.05,.08+te*.02]],.05,F);for(let te=0;te<2;te++)dt(new fn(.17,20,16),A("wood")).position.set(0,.34+te*.3,.2)}return vt}function Vt(){v.visible&&((Ft||v.children.length!==y.children.length)&&(v.clear(),y.children.forEach(X=>v.add(X.clone(!0))),Ft=!1),y.children.forEach((X,H)=>{v.children[H].position.copy(X.position),v.children[H].quaternion.copy(X.quaternion),v.children[H].scale.copy(X.scale)}))}function se(X,H){let vt=U;q=X,U=X.pieces.map(dt=>{let lt=vt.find(te=>te.d.id===dt.id),Wt=!lt;return lt||(lt={g:new Le,z:_n,lift:{x:H||h?0:1.6,v:0},wx:{x:0,v:0},wy:{x:0,v:0}}),lt.d=dt,Wt&&y.add(lt.g),lt.made!==Rt(dt)&&Mt(lt),lt}),vt.filter(dt=>!U.includes(dt)).forEach(dt=>{Z(dt.g),y.remove(dt.g)}),K&&!nt(K)&&(K=null),ot&&!U.includes(ot.p)&&(ot=null),Xt(),U.forEach(dt=>{dt.at||=dt.z}),Ft=!0,g.touch()}let Pt={x:0,y:.36},zt={x:0,y:.36},Jt=1;p=()=>{let X=Math.tan(x.fov*Math.PI/360),H=Math.max((it[0]+1.2)/(2*X*x.aspect),(it[1]+1.3)/(2*X))/Jt+.6,vt=Math.max(.015,Pt.y);x.position.set(H*Math.sin(vt)*Math.sin(Pt.x),H*Math.cos(vt),H*Math.sin(vt)*Math.cos(Pt.x)),x.lookAt(0,0,0)},f=X=>{let H=!1,vt=1-Math.exp(-X*9);for(let lt of["x","y"]){let Wt=zt[lt]-Pt[lt];Math.abs(Wt)>8e-4&&(Pt[lt]+=Wt*vt,H=!0)}H&&p();let dt=!1;return U.forEach(lt=>{let Wt=ot?.p===lt;pi(lt.lift,Wt?.5:0,X,260,Wt?22:17)&&(dt=!0),lt.lift.x<0&&(lt.lift.x=0,lt.lift.v<-1.2&&!lt.quiet&&l("click"),lt.lift.v*=-.25);let te=lt.z-lt.at;Math.abs(te)>.001&&(lt.at+=te*vt*1.4,dt=!0),pi(lt.wx,0,X,170,13)&&(dt=!0),pi(lt.wy,0,X,170,13)&&(dt=!0),lt.g.position.set(lt.d.x,lt.d.y,lt.at+lt.lift.x+.002),lt.g.rotation.set(lt.wx.x,lt.wy.x,lt.d.r||0,"XYZ")}),(ot||T||St)&&(dt=!0),Vt(),ue(),dt?2:H?1:0};let ct=document.createElement("div");ct.className="bd-ov",ct.innerHTML='<svg aria-hidden="true"><polygon/></svg><button type="button" class="bd-turn" aria-label="Turn and resize. Drag it."><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5"/></svg></button><button type="button" class="bd-del" aria-label="Remove this piece"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><canvas aria-hidden="true"></canvas>',ct.hidden=!1,n.append(ct);let pt=ct.querySelector("polygon"),yt=ct.querySelector(".bd-turn"),Zt=ct.querySelector(".bd-del"),At=ct.querySelector("canvas"),ie=new W,qt=0,he=(X,H,vt)=>(ie.set(X,H,vt),(qt?v:y).updateWorldMatrix(!0,!1),ie.applyMatrix4((qt?v:y).matrixWorld).project(x),[(ie.x/2+.5)*n.clientWidth,(.5-ie.y/2)*n.clientHeight]);function ue(){let X=K&&nt(K);if(ct.classList.toggle("on",!!X),!X)return;let H=.16,[vt,dt,lt,Wt]=X.box,te=Math.cos(X.d.r||0),Me=Math.sin(X.d.r||0),De=X.at+X.h+X.lift.x,Ve=[[vt-H,Wt+H],[dt+H,Wt+H],[dt+H,lt-H],[vt-H,lt-H]].map(([rn,En])=>he(X.d.x+rn*te-En*Me,X.d.y+rn*Me+En*te,De));pt.setAttribute("points",Ve.map(rn=>rn.map(En=>En.toFixed(1)).join()).join(" "));let Ge=([rn,En])=>[Math.max(20,Math.min(n.clientWidth-20,rn)),Math.max(20,Math.min(n.clientHeight-20,En))],[Qe,is]=Ge(Ve[1]),[Rn,Oi]=Ge(Ve[0]);yt.style.transform=`translate(${Qe}px,${is}px)`,Zt.style.transform=`translate(${Rn}px,${Oi}px)`}let _e=new Fr,O=new Ct,Tt=new on(new W(0,1,0),0),V=new W,j=X=>{let H=M.getBoundingClientRect();O.set((X.clientX-H.left)/H.width*2-1,1-(X.clientY-H.top)/H.height*2),_e.setFromCamera(O,x)},Q=(X,H)=>{if(j(X),Tt.constant=-H,!_e.ray.intersectPlane(Tt,V))return null;let vt=qt?v:y;return[V.x-vt.position.x,-(V.z-vt.position.z)]},Ut=new Map,St=null,Bt=null,E=null,T=null,tt=!1;function bt(X){j(X);for(let[H,vt]of[[0,y],[1,v]]){if(!vt.visible)continue;let dt=[];U.forEach((Wt,te)=>{(H?vt.children[y.children.indexOf(Wt.g)]:Wt.g)?.children.forEach(De=>{De.userData.p=te,dt.push(De)})});let lt=_e.intersectObjects(dt,!1)[0];if(lt)return qt=H,U[lt.object.userData.p]}return null}let xt=X=>{K=X,ue(),g.wake()};function Ht(X){if(X.button)return;if(M.setPointerCapture?.(X.pointerId),Ut.set(X.pointerId,X),It){qt=0;let vt=Q(X,_n);vt&&(v.visible&&vt[0]>it[0]/4+.5&&(qt=1),E=[Q(X,_n)],Yt());return}if(Ut.size===2&&K){let vt=nt(K),[dt,lt]=[...Ut.values()];ot=null,St={p:vt,d:Math.hypot(dt.clientX-lt.clientX,dt.clientY-lt.clientY),a:Math.atan2(lt.clientY-dt.clientY,lt.clientX-dt.clientX),s:vt.d.s,r:vt.d.r||0};return}let H=bt(X);if(tt=!1,H){let vt=H.at+H.h,dt=Q(X,vt);ot={p:H,z:vt,dx:H.d.x-dt[0],dy:H.d.y-dt[1],x:H.d.x,y:H.d.y},K!==H.d.id&&(K=H.d.id,i(H.d.id)),M.classList.add("grab"),g.wake()}else Bt={x:X.clientX,y:X.clientY,a:zt.x,b:zt.y}}function kt(X){if(Ut.has(X.pointerId)&&Ut.set(X.pointerId,X),E){let H=Q(X,_n),vt=E[E.length-1];H&&Math.hypot(H[0]-vt[0],H[1]-vt[1])>.04&&(E.push(H),Yt());return}if(St&&Ut.size===2){let[H,vt]=[...Ut.values()],dt=Math.hypot(H.clientX-vt.clientX,H.clientY-vt.clientY),lt=Math.atan2(vt.clientY-H.clientY,vt.clientX-H.clientX);Gt(St.p,St.s*dt/St.d,St.r-(lt-St.a));return}if(ot){let H=Q(X,ot.z);if(!H)return;let vt=H[0]+ot.dx,dt=H[1]+ot.dy;if(!tt&&Math.hypot(vt-ot.x,dt-ot.y)<.06)return;tt=!0;let lt=5;vt=Math.max(-lt,Math.min(lt,vt)),dt=Math.max(-lt,Math.min(lt,dt));let Wt=Math.abs(vt)<.09;Wt&&!ot.snap&&l("tick"),ot.snap=Wt,Wt&&(vt=0);let te=ot.p;te.wy.v+=(vt-te.d.x)*5,te.wx.v-=(dt-te.d.y)*5,te.wy.v=Math.max(-5,Math.min(5,te.wy.v)),te.wx.v=Math.max(-5,Math.min(5,te.wx.v)),te.d.x=vt,te.d.y=dt,g.wake();return}Bt&&(!tt&&Math.hypot(X.clientX-Bt.x,X.clientY-Bt.y)>5&&(tt=!0),zt.x=Math.max(-1.3,Math.min(1.3,Bt.a-(X.clientX-Bt.x)*.006)),zt.y=Math.max(0,Math.min(1.15,Bt.b-(X.clientY-Bt.y)*.005)),g.wake())}function gt(X){if(Ut.delete(X.pointerId),M.classList.remove("grab"),E){let H=E;E=null,Yt(),o(H);return}if(St){St=null,ee(),ft();return}if(ot){let H=ot;ot=null,tt&&(Xt(),ft()),g.wake();return}Bt&&!tt&&X.type==="pointerup"&&(K=null,i(null),ue(),g.wake()),Bt=null}let ft=()=>{U.forEach(X=>{for(let H of["x","y","r","s"])X.d[H]&&(X.d[H]=Math.round(X.d[H]*1e3)/1e3)}),r(q)};function Gt(X,H,vt){H=Math.max(.25,Math.min(3.4,H));let dt=Math.round(vt/(Math.PI/12))*(Math.PI/12);Math.abs(vt-dt)<.05&&(vt=dt);let lt=H/(X.cut||=X.d.s);X.g.scale.set(lt,lt,1);let Wt=H/X.d.s;X.box=X.box.map(te=>te*Wt),X.d.s=H,X.d.r=vt,g.wake()}function ee(){U.forEach(X=>{X.cut&&(X.cut=0,X.g.scale.set(1,1,1),Mt(X))}),Ft=!0,Xt(),g.wake()}M.addEventListener("pointerdown",Ht),M.addEventListener("pointermove",kt),M.addEventListener("pointerup",gt),M.addEventListener("pointercancel",gt);let k=X=>{X.pointerType==="mouse"&&!Ut.size&&(M.style.cursor=It?"crosshair":bt(X)?"move":"grab")},_t=0;M.addEventListener("pointermove",X=>{_t||(_t=setTimeout(()=>{_t=0,k(X)},120))}),yt.addEventListener("pointerdown",X=>{let H=nt(K);if(!H)return;X.preventDefault(),yt.setPointerCapture(X.pointerId);let vt=Q(X,H.at+H.h),dt=vt[0]-H.d.x,lt=vt[1]-H.d.y;T={p:H,d:Math.hypot(dt,lt)||.1,a:Math.atan2(lt,dt),s:H.d.s,r:H.d.r||0}}),yt.addEventListener("pointermove",X=>{if(!T)return;let H=T.p,vt=Q(X,H.at+H.h),dt=vt[0]-H.d.x,lt=vt[1]-H.d.y;Gt(H,T.s*Math.hypot(dt,lt)/T.d,T.r+Math.atan2(lt,dt)-T.a)});let Ot=()=>{T&&(T=null,ee(),ft(),l("click"))};yt.addEventListener("pointerup",Ot),yt.addEventListener("pointercancel",Ot),Zt.addEventListener("click",()=>{let X=K;X&&(q.pieces=q.pieces.filter(H=>H.id!==X),K=null,l("pop"),se(q),r(q),i(null))});function Yt(){let X=n.clientWidth,H=n.clientHeight,vt=Math.min(2,devicePixelRatio||1);At.width!==X*vt&&(At.width=X*vt,At.height=H*vt);let dt=At.getContext("2d");if(dt.setTransform(vt,0,0,vt,0,0),dt.clearRect(0,0,X,H),!E)return;let lt=he(0,0,_n),Wt=he(1,0,_n);if(dt.lineWidth=Math.max(2,(Wt[0]-lt[0])*It.w),dt.lineCap=dt.lineJoin="round",dt.strokeStyle=It.color,dt.beginPath(),E.forEach((te,Me)=>{let De=he(te[0],te[1],_n);Me?dt.lineTo(...De):dt.moveTo(De[0],De[1]+.01)}),E.length===1){let te=he(E[0][0],E[0][1],_n);dt.lineTo(te[0]+.1,te[1])}dt.stroke()}let $t=new ResizeObserver(()=>requestAnimationFrame(ue));$t.observe(n);let Qt={load:se,select:xt,get picked(){return K},recut:()=>{ee()},pen:X=>{It=X,M.style.cursor=X?"crosshair":"",X&&(zt.x=0,zt.y=.02,xt(null))},nudge(X,H){let vt=nt(K);vt&&(vt.d.x+=X,vt.d.y+=H,Xt(),ft(),g.wake())},spin(X,H){let vt=nt(K);vt&&Gt(vt,H??vt.d.s,X??vt.d.r??0)},settle(){ee(),ft()},view:X=>{[zt.x,zt.y]={top:[0,.02],front:[0,.36],tilt:[-.62,.98]}[X],h&&(Object.assign(Pt,zt),p()),g.wake()},zoom:X=>{Jt=Math.max(.8,Math.min(2.2,Jt*X)),p(),g.wake()},snapshot(X,H,vt=16){let dt=[Pt.x,Pt.y,Jt];Pt.x=-.12,Pt.y=.36,Jt=1,U.forEach(Wt=>{Wt.lift.x=0,Wt.at=Wt.z,Wt.g.position.set(Wt.d.x,Wt.d.y,Wt.z+.002),Wt.g.rotation.set(0,0,Wt.d.r||0)}),Vt();let lt=g.photo(X,H,vt);return[Pt.x,Pt.y,Jt]=dt,g.size(),lt},dispose(){$t.disconnect(),clearTimeout(_t),Object.values(P).forEach(X=>X.dispose()),g.dispose(),ct.remove()}};return g.size(),Qt.ready=g.begin(),u?.(Qt),Qt}function qx(n,t){let e=new Je.default.ClipperOffset(2,6),i=new Je.default.Paths;n.forEach(g=>e.AddPath(Di(g.length>1?g:[g[0],[g[0][0]+.01,g[0][1]]]),Je.default.JoinType.jtRound,Je.default.EndType.etOpenRound)),e.Execute(i,t/2*Ee);let r=Ni("ctUnion",i,[]),[o,l,u,h]=Js(r),f=(o+l)/2,p=(u+h)/2;return{x:f,y:p,paths:r.map(g=>g.flatMap(_=>[Math.round((_.X-f*Ee)/10),Math.round((_.Y-p*Ee)/10)]))}}function Zx(n,{mode:t="lines",level:e=.14,bold:i=.03}={}){let r=Math.min(1,720/Math.max(n.width,n.height)),o=Math.max(8,Math.round(n.width*r)),l=Math.max(8,Math.round(n.height*r)),u=document.createElement("canvas");u.width=o,u.height=l;let h=u.getContext("2d",{willReadFrequently:!0});h.fillStyle="#fff",h.fillRect(0,0,o,l),h.drawImage(n,0,0,o,l);let f=h.getImageData(0,0,o,l).data,p=o*l,g=new Float32Array(p),_=new Uint32Array(256);for(let nt=0;nt<p;nt++)g[nt]=Math.min(f[nt*4],f[nt*4+1],f[nt*4+2]),_[g[nt]|0]++;let x=255;for(let nt=0;x>0&&nt<p*.12;x--)nt+=_[x];let M=new Float64Array((o+1)*(l+1));for(let nt=0;nt<l;nt++){let Z=0;for(let Mt=0;Mt<o;Mt++)Z+=g[nt*o+Mt],M[(nt+1)*(o+1)+Mt+1]=M[nt*(o+1)+Mt+1]+Z}let w=Math.round(Math.max(o,l)/9),y=new Uint8Array(p);for(let nt=0;nt<l;nt++)for(let Z=0;Z<o;Z++){let Mt=Math.max(0,Z-w),Rt=Math.min(o,Z+w+1),Xt=Math.max(0,nt-w),Et=Math.min(l,nt+w+1),Vt=(M[Et*(o+1)+Rt]-M[Xt*(o+1)+Rt]-M[Et*(o+1)+Mt]+M[Xt*(o+1)+Mt])/((Rt-Mt)*(Et-Xt));(g[nt*o+Z]<Vt*(1-e)||g[nt*o+Z]<x*(.62-e))&&(y[nt*o+Z]=1)}let v=new Int32Array(p),P=[];for(let nt=0;nt<p;nt++)if(y[nt]&&!v[nt]){let Z=P.length+1,Mt=[nt],Rt=0,Xt=0;for(v[nt]=Z;Mt.length;){let Et=Mt.pop(),Vt=Et%o,se=Et/o|0;Rt++,(!Vt||!se||Vt===o-1||se===l-1)&&Xt++;for(let Pt=-1;Pt<2;Pt++)for(let zt=-1;zt<2;zt++){let Jt=Vt+Pt,ct=se+zt;if(Jt<0||ct<0||Jt>=o||ct>=l)continue;let pt=ct*o+Jt;y[pt]&&!v[pt]&&(v[pt]=Z,Mt.push(pt))}}P.push({n:Rt,rim:Xt})}let N=nt=>nt.rim>2&&nt.rim*nt.rim>nt.n*1.5,I=Math.max(0,...P.filter(nt=>!N(nt)).map(nt=>nt.n)),D=P.map(nt=>nt.n>Math.max(22,I*.012)&&(!N(nt)||!I)),A=(nt,Z)=>nt>=0&&Z>=0&&nt<o&&Z<l&&v[Z*o+nt]>0&&D[v[Z*o+nt]-1],S=new Map,R=(nt,Z)=>Z*(o+1)+nt,z=(nt,Z)=>{let Mt=S.get(nt);Mt?Mt.push(Z):S.set(nt,[Z])};for(let nt=0;nt<l;nt++)for(let Z=0;Z<o;Z++)A(Z,nt)&&(A(Z,nt-1)||z(R(Z,nt),R(Z+1,nt)),A(Z+1,nt)||z(R(Z+1,nt),R(Z+1,nt+1)),A(Z,nt+1)||z(R(Z+1,nt+1),R(Z,nt+1)),A(Z-1,nt)||z(R(Z,nt+1),R(Z,nt)));let F=[];for(let[nt,Z]of S)for(;Z.length;){let Mt=[],Rt=nt;do{Mt.push([Rt%(o+1),Rt/(o+1)|0]);let Xt=S.get(Rt);if(!Xt?.length)break;Rt=Xt.pop()}while(Rt!==nt);Mt.length>7&&F.push(Mt)}let Y=nt=>{let Z=nt.length,Mt=Math.min(4,Z/6|0);return nt.map((Rt,Xt)=>{let Et=0,Vt=0,se=0;for(let Pt=-Mt;Pt<=Mt;Pt++){let zt=nt[(Xt+Pt+Z)%Z],Jt=Mt+1-Math.abs(Pt);Et+=zt[0]*Jt,Vt+=zt[1]*Jt,se+=Jt}return[Et/se,Vt/se]})},q=(nt,Z)=>{let Mt=new Uint8Array(nt.length),Rt=[[0,nt.length-1]];for(Mt[0]=Mt[nt.length-1]=1;Rt.length;){let[Xt,Et]=Rt.pop(),Vt=0,se=0,[Pt,zt]=nt[Xt],Jt=nt[Et][0]-Pt,ct=nt[Et][1]-zt,pt=Math.hypot(Jt,ct)||1e-6;for(let yt=Xt+1;yt<Et;yt++){let Zt=pt<.01?Math.hypot(nt[yt][0]-Pt,nt[yt][1]-zt):Math.abs(ct*(nt[yt][0]-Pt)-Jt*(nt[yt][1]-zt))/pt;Zt>Vt&&(Vt=Zt,se=yt)}Vt>Z&&(Mt[se]=1,Rt.push([Xt,se],[se,Et]))}return nt.filter((Xt,Et)=>Mt[Et])},U=nt=>nt.reduce((Z,Mt,Rt)=>{let Xt=nt[(Rt+1)%nt.length];return Z+Mt[0]*Xt[1]-Xt[0]*Mt[1]},0)/2,J=F.map(nt=>q(Y(nt),.5)).filter(nt=>nt.length>3);if(t==="solid"&&(J=J.filter(nt=>U(nt)>0)),!J.length)return null;let et=J.flat().map(nt=>nt[0]),st=J.flat().map(nt=>nt[1]),K=Math.min(...et),ot=Math.max(...et),it=Math.min(...st),ut=Math.max(...st),It=3.6/Math.max(ot-K,ut-it),Ft=oo(J.map(nt=>nt.map(Z=>({X:Math.round((Z[0]-(K+ot)/2)*It*Ee),Y:Math.round(((it+ut)/2-Z[1])*It*Ee)})).reverse()));return i&&(Ft=mi(Ft,i*Math.max(.3,Math.min(1,1.6*Math.min(ot-K,ut-it)/Math.max(ot-K,ut-it))))),Ft.map(nt=>nt.flatMap(Z=>[Math.round(Z.X/10),Math.round(Z.Y/10)]))}export{Wx as boardFile,Yx as createBoard,Ux as createStudio,Vx as createWaxBar,Fx as cutFile,qx as strokePiece,Zx as trace};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
