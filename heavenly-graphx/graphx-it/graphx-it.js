var jf=Object.create;var Sh=Object.defineProperty;var Qf=Object.getOwnPropertyDescriptor;var td=Object.getOwnPropertyNames;var ed=Object.getPrototypeOf,nd=Object.prototype.hasOwnProperty;var id=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var sd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of td(t))!nd.call(n,r)&&r!==e&&Sh(n,r,{get:()=>t[r],enumerable:!(i=Qf(t,r))||i.enumerable});return n};var Vl=(n,t,e)=>(e=n!=null?jf(ed(n)):{},sd(t||!n||!n.__esModule?Sh(e,"default",{value:n,enumerable:!0}):e,n));var wl=id((xS,Tl)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof Tl<"u"&&Tl.exports?(Tl.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var r={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?r.chrome=1:r.chrome=0,i.indexOf("chromium")!=-1?r.chromium=1:r.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?r.safari=1:r.safari=0,i.indexOf("firefox")!=-1?r.firefox=1:r.firefox=0,i.indexOf("firefox/17")!=-1?r.firefox17=1:r.firefox17=0,i.indexOf("firefox/15")!=-1?r.firefox15=1:r.firefox15=0,i.indexOf("firefox/3")!=-1?r.firefox3=1:r.firefox3=0,i.indexOf("opera")!=-1?r.opera=1:r.opera=0,i.indexOf("msie 10")!=-1?r.msie10=1:r.msie10=0,i.indexOf("msie 9")!=-1?r.msie9=1:r.msie9=0,i.indexOf("msie 8")!=-1?r.msie8=1:r.msie8=0,i.indexOf("msie 7")!=-1?r.msie7=1:r.msie7=0,i.indexOf("msie ")!=-1?r.msie=1:r.msie=0,n.biginteger_used=null;var o,l=0xdeadbeefcafe,h=(l&16777215)==15715070;function u(s,a,c){n.biginteger_used=1,s!=null&&(typeof s=="number"&&typeof a>"u"?this.fromInt(s):typeof s=="number"?this.fromNumber(s,a,c):a==null&&typeof s!="string"?this.fromString(s,256):this.fromString(s,a))}function f(){return new u(null,void 0,void 0)}function p(s,a,c,d,m,b){for(;--b>=0;){var P=a*this[s++]+c[d]+m;m=Math.floor(P/67108864),c[d++]=P&67108863}return m}function g(s,a,c,d,m,b){for(var P=a&32767,V=a>>15;--b>=0;){var k=this[s]&32767,ht=this[s++]>>15,Dt=V*k+ht*P;k=P*k+((Dt&32767)<<15)+c[d]+(m&1073741823),m=(k>>>30)+(Dt>>>15)+V*ht+(m>>>30),c[d++]=k&1073741823}return m}function _(s,a,c,d,m,b){for(var P=a&16383,V=a>>14;--b>=0;){var k=this[s]&16383,ht=this[s++]>>14,Dt=V*k+ht*P;k=P*k+((Dt&16383)<<14)+c[d]+m,m=(k>>28)+(Dt>>14)+V*ht,c[d++]=k&268435455}return m}h&&e=="Microsoft Internet Explorer"?(u.prototype.am=g,o=30):h&&e!="Netscape"?(u.prototype.am=p,o=26):(u.prototype.am=_,o=28),u.prototype.DB=o,u.prototype.DM=(1<<o)-1,u.prototype.DV=1<<o;var x=52;u.prototype.FV=Math.pow(2,x),u.prototype.F1=x-o,u.prototype.F2=2*o-x;var y="0123456789abcdefghijklmnopqrstuvwxyz",w=new Array,M,v;for(M=48,v=0;v<=9;++v)w[M++]=v;for(M=97,v=10;v<36;++v)w[M++]=v;for(M=65,v=10;v<36;++v)w[M++]=v;function I(s){return y.charAt(s)}function N(s,a){var c=w[s.charCodeAt(a)];return c??-1}function R(s){for(var a=this.t-1;a>=0;--a)s[a]=this[a];s.t=this.t,s.s=this.s}function D(s){this.t=1,this.s=s<0?-1:0,s>0?this[0]=s:s<-1?this[0]=s+this.DV:this.t=0}function A(s){var a=f();return a.fromInt(s),a}function S(s,a){var c;if(a==16)c=4;else if(a==8)c=3;else if(a==256)c=8;else if(a==2)c=1;else if(a==32)c=5;else if(a==4)c=2;else{this.fromRadix(s,a);return}this.t=0,this.s=0;for(var d=s.length,m=!1,b=0;--d>=0;){var P=c==8?s[d]&255:N(s,d);if(P<0){s.charAt(d)=="-"&&(m=!0);continue}m=!1,b==0?this[this.t++]=P:b+c>this.DB?(this[this.t-1]|=(P&(1<<this.DB-b)-1)<<b,this[this.t++]=P>>this.DB-b):this[this.t-1]|=P<<b,b+=c,b>=this.DB&&(b-=this.DB)}c==8&&(s[0]&128)!=0&&(this.s=-1,b>0&&(this[this.t-1]|=(1<<this.DB-b)-1<<b)),this.clamp(),m&&u.ZERO.subTo(this,this)}function C(){for(var s=this.s&this.DM;this.t>0&&this[this.t-1]==s;)--this.t}function G(s){if(this.s<0)return"-"+this.negate().toString(s);var a;if(s==16)a=4;else if(s==8)a=3;else if(s==2)a=1;else if(s==32)a=5;else if(s==4)a=2;else return this.toRadix(s);var c=(1<<a)-1,d,m=!1,b="",P=this.t,V=this.DB-P*this.DB%a;if(P-- >0)for(V<this.DB&&(d=this[P]>>V)>0&&(m=!0,b=I(d));P>=0;)V<a?(d=(this[P]&(1<<V)-1)<<a-V,d|=this[--P]>>(V+=this.DB-a)):(d=this[P]>>(V-=a)&c,V<=0&&(V+=this.DB,--P)),d>0&&(m=!0),m&&(b+=I(d));return m?b:"0"}function F(){var s=f();return u.ZERO.subTo(this,s),s}function W(){return this.s<0?this.negate():this}function j(s){var a=this.s-s.s;if(a!=0)return a;var c=this.t;if(a=c-s.t,a!=0)return this.s<0?-a:a;for(;--c>=0;)if((a=this[c]-s[c])!=0)return a;return 0}function B(s){var a=1,c;return(c=s>>>16)!=0&&(s=c,a+=16),(c=s>>8)!=0&&(s=c,a+=8),(c=s>>4)!=0&&(s=c,a+=4),(c=s>>2)!=0&&(s=c,a+=2),(c=s>>1)!=0&&(s=c,a+=1),a}function Y(){return this.t<=0?0:this.DB*(this.t-1)+B(this[this.t-1]^this.s&this.DM)}function J(s,a){var c;for(c=this.t-1;c>=0;--c)a[c+s]=this[c];for(c=s-1;c>=0;--c)a[c]=0;a.t=this.t+s,a.s=this.s}function st(s,a){for(var c=s;c<this.t;++c)a[c-s]=this[c];a.t=Math.max(this.t-s,0),a.s=this.s}function et(s,a){var c=s%this.DB,d=this.DB-c,m=(1<<d)-1,b=Math.floor(s/this.DB),P=this.s<<c&this.DM,V;for(V=this.t-1;V>=0;--V)a[V+b+1]=this[V]>>d|P,P=(this[V]&m)<<c;for(V=b-1;V>=0;--V)a[V]=0;a[b]=P,a.t=this.t+b+1,a.s=this.s,a.clamp()}function ut(s,a){a.s=this.s;var c=Math.floor(s/this.DB);if(c>=this.t){a.t=0;return}var d=s%this.DB,m=this.DB-d,b=(1<<d)-1;a[0]=this[c]>>d;for(var P=c+1;P<this.t;++P)a[P-c-1]|=(this[P]&b)<<m,a[P-c]=this[P]>>d;d>0&&(a[this.t-c-1]|=(this.s&b)<<m),a.t=this.t-c,a.clamp()}function nt(s,a){for(var c=0,d=0,m=Math.min(s.t,this.t);c<m;)d+=this[c]-s[c],a[c++]=d&this.DM,d>>=this.DB;if(s.t<this.t){for(d-=s.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<s.t;)d-=s[c],a[c++]=d&this.DM,d>>=this.DB;d-=s.s}a.s=d<0?-1:0,d<-1?a[c++]=this.DV+d:d>0&&(a[c++]=d),a.t=c,a.clamp()}function ot(s,a){var c=this.abs(),d=s.abs(),m=c.t;for(a.t=m+d.t;--m>=0;)a[m]=0;for(m=0;m<d.t;++m)a[m+c.t]=c.am(0,d[m],a,m,0,c.t);a.s=0,a.clamp(),this.s!=s.s&&u.ZERO.subTo(a,a)}function wt(s){for(var a=this.abs(),c=s.t=2*a.t;--c>=0;)s[c]=0;for(c=0;c<a.t-1;++c){var d=a.am(c,a[c],s,2*c,0,1);(s[c+a.t]+=a.am(c+1,2*a[c],s,2*c+1,d,a.t-c-1))>=a.DV&&(s[c+a.t]-=a.DV,s[c+a.t+1]=1)}s.t>0&&(s[s.t-1]+=a.am(c,a[c],s,2*c,0,1)),s.s=0,s.clamp()}function Nt(s,a,c){var d=s.abs();if(!(d.t<=0)){var m=this.abs();if(m.t<d.t){a?.fromInt(0),c!=null&&this.copyTo(c);return}c==null&&(c=f());var b=f(),P=this.s,V=s.s,k=this.DB-B(d[d.t-1]);k>0?(d.lShiftTo(k,b),m.lShiftTo(k,c)):(d.copyTo(b),m.copyTo(c));var ht=b.t,Dt=b[ht-1];if(Dt!=0){var bt=Dt*(1<<this.F1)+(ht>1?b[ht-2]>>this.F2:0),Lt=this.FV/bt,re=(1<<this.F1)/bt,xe=1<<this.F2,ae=c.t,be=ae-ht,He=a??f();for(b.dlShiftTo(be,He),c.compareTo(He)>=0&&(c[c.t++]=1,c.subTo(He,c)),u.ONE.dlShiftTo(ht,He),He.subTo(b,b);b.t<ht;)b[b.t++]=0;for(;--be>=0;){var Tn=c[--ae]==Dt?this.DM:Math.floor(c[ae]*Lt+(c[ae-1]+xe)*re);if((c[ae]+=b.am(0,Tn,c,be,0,ht))<Tn)for(b.dlShiftTo(be,He),c.subTo(He,c);c[ae]<--Tn;)c.subTo(He,c)}a!=null&&(c.drShiftTo(ht,a),P!=V&&u.ZERO.subTo(a,a)),c.t=ht,c.clamp(),k>0&&c.rShiftTo(k,c),P<0&&u.ZERO.subTo(c,c)}}}function it(s){var a=f();return this.abs().divRemTo(s,null,a),this.s<0&&a.compareTo(u.ZERO)>0&&s.subTo(a,a),a}function Z(s){this.m=s}function yt(s){return s.s<0||s.compareTo(this.m)>=0?s.mod(this.m):s}function Ct(s){return s}function Wt(s){s.divRemTo(this.m,null,s)}function Tt(s,a,c){s.multiplyTo(a,c),this.reduce(c)}function Vt(s,a){s.squareTo(a),this.reduce(a)}Z.prototype.convert=yt,Z.prototype.revert=Ct,Z.prototype.reduce=Wt,Z.prototype.mulTo=Tt,Z.prototype.sqrTo=Vt;function se(){if(this.t<1)return 0;var s=this[0];if((s&1)==0)return 0;var a=s&3;return a=a*(2-(s&15)*a)&15,a=a*(2-(s&255)*a)&255,a=a*(2-((s&65535)*a&65535))&65535,a=a*(2-s*a%this.DV)%this.DV,a>0?this.DV-a:-a}function Ut(s){this.m=s,this.mp=s.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<s.DB-15)-1,this.mt2=2*s.t}function Yt(s){var a=f();return s.abs().dlShiftTo(this.m.t,a),a.divRemTo(this.m,null,a),s.s<0&&a.compareTo(u.ZERO)>0&&this.m.subTo(a,a),a}function Kt(s){var a=f();return s.copyTo(a),this.reduce(a),a}function lt(s){for(;s.t<=this.mt2;)s[s.t++]=0;for(var a=0;a<this.m.t;++a){var c=s[a]&32767,d=c*this.mpl+((c*this.mph+(s[a]>>15)*this.mpl&this.um)<<15)&s.DM;for(c=a+this.m.t,s[c]+=this.m.am(0,d,s,a,0,this.m.t);s[c]>=s.DV;)s[c]-=s.DV,s[++c]++}s.clamp(),s.drShiftTo(this.m.t,s),s.compareTo(this.m)>=0&&s.subTo(this.m,s)}function ct(s,a){s.squareTo(a),this.reduce(a)}function vt(s,a,c){s.multiplyTo(a,c),this.reduce(c)}Ut.prototype.convert=Yt,Ut.prototype.revert=Kt,Ut.prototype.reduce=lt,Ut.prototype.mulTo=vt,Ut.prototype.sqrTo=ct;function Ht(){return(this.t>0?this[0]&1:this.s)==0}function Et(s,a){if(s>4294967295||s<1)return u.ONE;var c=f(),d=f(),m=a.convert(this),b=B(s)-1;for(m.copyTo(c);--b>=0;)if(a.sqrTo(c,d),(s&1<<b)>0)a.mulTo(d,m,c);else{var P=c;c=d,d=P}return a.revert(c)}function ee(s,a){var c;return s<256||a.isEven()?c=new Z(a):c=new Ut(a),this.exp(s,c)}u.prototype.copyTo=R,u.prototype.fromInt=D,u.prototype.fromString=S,u.prototype.clamp=C,u.prototype.dlShiftTo=J,u.prototype.drShiftTo=st,u.prototype.lShiftTo=et,u.prototype.rShiftTo=ut,u.prototype.subTo=nt,u.prototype.multiplyTo=ot,u.prototype.squareTo=wt,u.prototype.divRemTo=Nt,u.prototype.invDigit=se,u.prototype.isEven=Ht,u.prototype.exp=Et,u.prototype.toString=G,u.prototype.negate=F,u.prototype.abs=W,u.prototype.compareTo=j,u.prototype.bitLength=Y,u.prototype.mod=it,u.prototype.modPowInt=ee,u.ZERO=A(0),u.ONE=A(1);function Zt(){var s=f();return this.copyTo(s),s}function fe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function de(){return this.t==0?this.s:this[0]<<24>>24}function pe(){return this.t==0?this.s:this[0]<<16>>16}function O(s){return Math.floor(Math.LN2*this.DB/Math.log(s))}function Mt(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function H(s){if(s==null&&(s=10),this.signum()==0||s<2||s>36)return"0";var a=this.chunkSize(s),c=Math.pow(s,a),d=A(c),m=f(),b=f(),P="";for(this.divRemTo(d,m,b);m.signum()>0;)P=(c+b.intValue()).toString(s).substr(1)+P,m.divRemTo(d,m,b);return b.intValue().toString(s)+P}function $(s,a){this.fromInt(0),a==null&&(a=10);for(var c=this.chunkSize(a),d=Math.pow(a,c),m=!1,b=0,P=0,V=0;V<s.length;++V){var k=N(s,V);if(k<0){s.charAt(V)=="-"&&this.signum()==0&&(m=!0);continue}P=a*P+k,++b>=c&&(this.dMultiply(d),this.dAddOffset(P,0),b=0,P=0)}b>0&&(this.dMultiply(Math.pow(a,b)),this.dAddOffset(P,0)),m&&u.ZERO.subTo(this,this)}function tt(s,a,c){if(typeof a=="number")if(s<2)this.fromInt(1);else for(this.fromNumber(s,c),this.testBit(s-1)||this.bitwiseTo(u.ONE.shiftLeft(s-1),dt,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(a);)this.dAddOffset(2,0),this.bitLength()>s&&this.subTo(u.ONE.shiftLeft(s-1),this);else{var d=new Array,m=s&7;d.length=(s>>3)+1,a.nextBytes(d),m>0?d[0]&=(1<<m)-1:d[0]=0,this.fromString(d,256)}}function Gt(){var s=this.t,a=new Array;a[0]=this.s;var c=this.DB-s*this.DB%8,d,m=0;if(s-- >0)for(c<this.DB&&(d=this[s]>>c)!=(this.s&this.DM)>>c&&(a[m++]=d|this.s<<this.DB-c);s>=0;)c<8?(d=(this[s]&(1<<c)-1)<<8-c,d|=this[--s]>>(c+=this.DB-8)):(d=this[s]>>(c-=8)&255,c<=0&&(c+=this.DB,--s)),(d&128)!=0&&(d|=-256),m==0&&(this.s&128)!=(d&128)&&++m,(m>0||d!=this.s)&&(a[m++]=d);return a}function St(s){return this.compareTo(s)==0}function Bt(s){return this.compareTo(s)<0?this:s}function E(s){return this.compareTo(s)>0?this:s}function T(s,a,c){var d,m,b=Math.min(s.t,this.t);for(d=0;d<b;++d)c[d]=a(this[d],s[d]);if(s.t<this.t){for(m=s.s&this.DM,d=b;d<this.t;++d)c[d]=a(this[d],m);c.t=this.t}else{for(m=this.s&this.DM,d=b;d<s.t;++d)c[d]=a(m,s[d]);c.t=s.t}c.s=a(this.s,s.s),c.clamp()}function Q(s,a){return s&a}function _t(s){var a=f();return this.bitwiseTo(s,Q,a),a}function dt(s,a){return s|a}function zt(s){var a=f();return this.bitwiseTo(s,dt,a),a}function kt(s,a){return s^a}function gt(s){var a=f();return this.bitwiseTo(s,kt,a),a}function ft(s,a){return s&~a}function Xt(s){var a=f();return this.bitwiseTo(s,ft,a),a}function ie(){for(var s=f(),a=0;a<this.t;++a)s[a]=this.DM&~this[a];return s.t=this.t,s.s=~this.s,s}function z(s){var a=f();return s<0?this.rShiftTo(-s,a):this.lShiftTo(s,a),a}function xt(s){var a=f();return s<0?this.lShiftTo(-s,a):this.rShiftTo(s,a),a}function It(s){if(s==0)return-1;var a=0;return(s&65535)==0&&(s>>=16,a+=16),(s&255)==0&&(s>>=8,a+=8),(s&15)==0&&(s>>=4,a+=4),(s&3)==0&&(s>>=2,a+=2),(s&1)==0&&++a,a}function qt(){for(var s=0;s<this.t;++s)if(this[s]!=0)return s*this.DB+It(this[s]);return this.s<0?this.t*this.DB:-1}function Jt(s){for(var a=0;s!=0;)s&=s-1,++a;return a}function Qt(){for(var s=0,a=this.s&this.DM,c=0;c<this.t;++c)s+=Jt(this[c]^a);return s}function ue(s){var a=Math.floor(s/this.DB);return a>=this.t?this.s!=0:(this[a]&1<<s%this.DB)!=0}function Ot(s,a){var c=u.ONE.shiftLeft(s);return this.bitwiseTo(c,a,c),c}function Se(s){return this.changeBit(s,dt)}function U(s){return this.changeBit(s,ft)}function q(s){return this.changeBit(s,kt)}function mt(s,a){for(var c=0,d=0,m=Math.min(s.t,this.t);c<m;)d+=this[c]+s[c],a[c++]=d&this.DM,d>>=this.DB;if(s.t<this.t){for(d+=s.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<s.t;)d+=s[c],a[c++]=d&this.DM,d>>=this.DB;d+=s.s}a.s=d<0?-1:0,d>0?a[c++]=d:d<-1&&(a[c++]=this.DV+d),a.t=c,a.clamp()}function At(s){var a=f();return this.addTo(s,a),a}function Ft(s){var a=f();return this.subTo(s,a),a}function te(s){var a=f();return this.multiplyTo(s,a),a}function le(){var s=f();return this.squareTo(s),s}function me(s){var a=f();return this.divRemTo(s,a,null),a}function Pe(s){var a=f();return this.divRemTo(s,null,a),a}function Fe(s){var a=f(),c=f();return this.divRemTo(s,a,c),new Array(a,c)}function Ie(s){this[this.t]=this.am(0,s-1,this,0,0,this.t),++this.t,this.clamp()}function Ze(s,a){if(s!=0){for(;this.t<=a;)this[this.t++]=0;for(this[a]+=s;this[a]>=this.DV;)this[a]-=this.DV,++a>=this.t&&(this[this.t++]=0),++this[a]}}function _n(){}function qn(s){return s}function xn(s,a,c){s.multiplyTo(a,c)}function Ge(s,a){s.squareTo(a)}_n.prototype.convert=qn,_n.prototype.revert=qn,_n.prototype.mulTo=xn,_n.prototype.sqrTo=Ge;function Je(s){return this.exp(s,new _n)}function Zn(s,a,c){var d=Math.min(this.t+s.t,a);for(c.s=0,c.t=d;d>0;)c[--d]=0;var m;for(m=c.t-this.t;d<m;++d)c[d+this.t]=this.am(0,s[d],c,d,0,this.t);for(m=Math.min(s.t,a);d<m;++d)this.am(0,s[d],c,d,0,a-d);c.clamp()}function Bl(s,a,c){--a;var d=c.t=this.t+s.t-a;for(c.s=0;--d>=0;)c[d]=0;for(d=Math.max(a-this.t,0);d<s.t;++d)c[this.t+d-a]=this.am(a-d,s[d],c,0,0,this.t+d-a);c.clamp(),c.drShiftTo(1,c)}function hi(s){this.r2=f(),this.q3=f(),u.ONE.dlShiftTo(2*s.t,this.r2),this.mu=this.r2.divide(s),this.m=s}function mo(s){if(s.s<0||s.t>2*this.m.t)return s.mod(this.m);if(s.compareTo(this.m)<0)return s;var a=f();return s.copyTo(a),this.reduce(a),a}function zl(s){return s}function kl(s){for(s.drShiftTo(this.m.t-1,this.r2),s.t>this.m.t+1&&(s.t=this.m.t+1,s.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);s.compareTo(this.r2)<0;)s.dAddOffset(1,this.m.t+1);for(s.subTo(this.r2,s);s.compareTo(this.m)>=0;)s.subTo(this.m,s)}function Gl(s,a){s.squareTo(a),this.reduce(a)}function go(s,a,c){s.multiplyTo(a,c),this.reduce(c)}hi.prototype.convert=mo,hi.prototype.revert=zl,hi.prototype.reduce=kl,hi.prototype.mulTo=go,hi.prototype.sqrTo=Gl;function L(s,a){var c=s.bitLength(),d,m=A(1),b;if(c<=0)return m;c<18?d=1:c<48?d=3:c<144?d=4:c<768?d=5:d=6,c<8?b=new Z(a):a.isEven()?b=new hi(a):b=new Ut(a);var P=new Array,V=3,k=d-1,ht=(1<<d)-1;if(P[1]=b.convert(this),d>1){var Dt=f();for(b.sqrTo(P[1],Dt);V<=ht;)P[V]=f(),b.mulTo(Dt,P[V-2],P[V]),V+=2}var bt=s.t-1,Lt,re=!0,xe=f(),ae;for(c=B(s[bt])-1;bt>=0;){for(c>=k?Lt=s[bt]>>c-k&ht:(Lt=(s[bt]&(1<<c+1)-1)<<k-c,bt>0&&(Lt|=s[bt-1]>>this.DB+c-k)),V=d;(Lt&1)==0;)Lt>>=1,--V;if((c-=V)<0&&(c+=this.DB,--bt),re)P[Lt].copyTo(m),re=!1;else{for(;V>1;)b.sqrTo(m,xe),b.sqrTo(xe,m),V-=2;V>0?b.sqrTo(m,xe):(ae=m,m=xe,xe=ae),b.mulTo(xe,P[Lt],m)}for(;bt>=0&&(s[bt]&1<<c)==0;)b.sqrTo(m,xe),ae=m,m=xe,xe=ae,--c<0&&(c=this.DB-1,--bt)}return b.revert(m)}function K(s){var a=this.s<0?this.negate():this.clone(),c=s.s<0?s.negate():s.clone();if(a.compareTo(c)<0){var d=a;a=c,c=d}var m=a.getLowestSetBit(),b=c.getLowestSetBit();if(b<0)return a;for(m<b&&(b=m),b>0&&(a.rShiftTo(b,a),c.rShiftTo(b,c));a.signum()>0;)(m=a.getLowestSetBit())>0&&a.rShiftTo(m,a),(m=c.getLowestSetBit())>0&&c.rShiftTo(m,c),a.compareTo(c)>=0?(a.subTo(c,a),a.rShiftTo(1,a)):(c.subTo(a,c),c.rShiftTo(1,c));return b>0&&c.lShiftTo(b,c),c}function pt(s){if(s<=0)return 0;var a=this.DV%s,c=this.s<0?s-1:0;if(this.t>0)if(a==0)c=this[0]%s;else for(var d=this.t-1;d>=0;--d)c=(a*c+this[d])%s;return c}function at(s){var a=s.isEven();if(this.isEven()&&a||s.signum()==0)return u.ZERO;for(var c=s.clone(),d=this.clone(),m=A(1),b=A(0),P=A(0),V=A(1);c.signum()!=0;){for(;c.isEven();)c.rShiftTo(1,c),a?((!m.isEven()||!b.isEven())&&(m.addTo(this,m),b.subTo(s,b)),m.rShiftTo(1,m)):b.isEven()||b.subTo(s,b),b.rShiftTo(1,b);for(;d.isEven();)d.rShiftTo(1,d),a?((!P.isEven()||!V.isEven())&&(P.addTo(this,P),V.subTo(s,V)),P.rShiftTo(1,P)):V.isEven()||V.subTo(s,V),V.rShiftTo(1,V);c.compareTo(d)>=0?(c.subTo(d,c),a&&m.subTo(P,m),b.subTo(V,b)):(d.subTo(c,d),a&&P.subTo(m,P),V.subTo(b,V))}if(d.compareTo(u.ONE)!=0)return u.ZERO;if(V.compareTo(s)>=0)return V.subtract(s);if(V.signum()<0)V.addTo(s,V);else return V;return V.signum()<0?V.add(s):V}var rt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],$t=(1<<26)/rt[rt.length-1];function oe(s){var a,c=this.abs();if(c.t==1&&c[0]<=rt[rt.length-1]){for(a=0;a<rt.length;++a)if(c[0]==rt[a])return!0;return!1}if(c.isEven())return!1;for(a=1;a<rt.length;){for(var d=rt[a],m=a+1;m<rt.length&&d<$t;)d*=rt[m++];for(d=c.modInt(d);a<m;)if(d%rt[a++]==0)return!1}return c.millerRabin(s)}function jt(s){var a=this.subtract(u.ONE),c=a.getLowestSetBit();if(c<=0)return!1;var d=a.shiftRight(c);s=s+1>>1,s>rt.length&&(s=rt.length);for(var m=f(),b=0;b<s;++b){m.fromInt(rt[Math.floor(Math.random()*rt.length)]);var P=m.modPow(d,this);if(P.compareTo(u.ONE)!=0&&P.compareTo(a)!=0){for(var V=1;V++<c&&P.compareTo(a)!=0;)if(P=P.modPowInt(2,this),P.compareTo(u.ONE)==0)return!1;if(P.compareTo(a)!=0)return!1}}return!0}u.prototype.chunkSize=O,u.prototype.toRadix=H,u.prototype.fromRadix=$,u.prototype.fromNumber=tt,u.prototype.bitwiseTo=T,u.prototype.changeBit=Ot,u.prototype.addTo=mt,u.prototype.dMultiply=Ie,u.prototype.dAddOffset=Ze,u.prototype.multiplyLowerTo=Zn,u.prototype.multiplyUpperTo=Bl,u.prototype.modInt=pt,u.prototype.millerRabin=jt,u.prototype.clone=Zt,u.prototype.intValue=fe,u.prototype.byteValue=de,u.prototype.shortValue=pe,u.prototype.signum=Mt,u.prototype.toByteArray=Gt,u.prototype.equals=St,u.prototype.min=Bt,u.prototype.max=E,u.prototype.and=_t,u.prototype.or=zt,u.prototype.xor=gt,u.prototype.andNot=Xt,u.prototype.not=ie,u.prototype.shiftLeft=z,u.prototype.shiftRight=xt,u.prototype.getLowestSetBit=qt,u.prototype.bitCount=Qt,u.prototype.testBit=ue,u.prototype.setBit=Se,u.prototype.clearBit=U,u.prototype.flipBit=q,u.prototype.add=At,u.prototype.subtract=Ft,u.prototype.multiply=te,u.prototype.divide=me,u.prototype.remainder=Pe,u.prototype.divideAndRemainder=Fe,u.prototype.modPow=L,u.prototype.modInverse=at,u.prototype.pow=Je,u.prototype.gcd=K,u.prototype.isProbablePrime=oe,u.prototype.square=le;var Rt=u;Rt.prototype.IsNegative=function(){return this.compareTo(Rt.ZERO)==-1},Rt.op_Equality=function(s,a){return s.compareTo(a)==0},Rt.op_Inequality=function(s,a){return s.compareTo(a)!=0},Rt.op_GreaterThan=function(s,a){return s.compareTo(a)>0},Rt.op_LessThan=function(s,a){return s.compareTo(a)<0},Rt.op_Addition=function(s,a){return new Rt(s,void 0,void 0).add(new Rt(a,void 0,void 0))},Rt.op_Subtraction=function(s,a){return new Rt(s,void 0,void 0).subtract(new Rt(a,void 0,void 0))},Rt.Int128Mul=function(s,a){return new Rt(s,void 0,void 0).multiply(new Rt(a,void 0,void 0))},Rt.op_Division=function(s,a){return s.divide(a)},Rt.prototype.ToDouble=function(){return parseFloat(this.toString())};var he=function(s,a){var c;if(typeof Object.getOwnPropertyNames>"u"){for(c in a.prototype)(typeof s.prototype[c]>"u"||s.prototype[c]===Object.prototype[c])&&(s.prototype[c]=a.prototype[c]);for(c in a)typeof s[c]>"u"&&(s[c]=a[c]);s.$baseCtor=a}else{for(var d=Object.getOwnPropertyNames(a.prototype),m=0;m<d.length;m++)typeof Object.getOwnPropertyDescriptor(s.prototype,d[m])>"u"&&Object.defineProperty(s.prototype,d[m],Object.getOwnPropertyDescriptor(a.prototype,d[m]));for(c in a)typeof s[c]>"u"&&(s[c]=a[c]);s.$baseCtor=a}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var s=arguments;this.X=0,this.Y=0,s.length===1?(this.X=s[0].X,this.Y=s[0].Y):s.length===2&&(this.X=s[0],this.Y=s[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(s){this.X=s.X,this.Y=s.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(s,a){this.X=s,this.Y=a},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var s=!0,a=this.m_Parent;a!==null;)s=!s,a=a.m_Parent;return s},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(s){var a=this.m_Childs.length;this.m_Childs.push(s),s.m_Parent=this,s.m_Index=a},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var s=0,a=this.m_AllPolys.length;s<a;s++)this.m_AllPolys[s]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var s=this.m_AllPolys.length;return s>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&s--,s},he(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(s){return Math.abs(s)},n.Math_Max_Int32_Int32=function(s,a){return Math.max(s,a)},r.msie||r.opera||r.safari?n.Cast_Int32=function(s){return s|0}:n.Cast_Int32=function(s){return~~s},typeof Number.toInteger>"u"&&(Number.toInteger=null),r.chrome?n.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):~~s}:r.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(s){return Number.toInteger(s)}:r.msie7||r.msie8?n.Cast_Int64=function(s){return parseInt(s,10)}:r.msie?n.Cast_Int64=function(s){return s<-2147483648||s>2147483647?s<0?Math.ceil(s):Math.floor(s):s|0}:n.Cast_Int64=function(s){return s<0?Math.ceil(s):Math.floor(s)},n.Clear=function(s){s.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var s=arguments,a=s.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,a===3)this.X=s[0],this.Y=s[1],this.Z=s[2];else if(a===2)this.X=s[0],this.Y=s[1],this.Z=0;else if(a===1)if(s[0]instanceof n.DoublePoint){var c=s[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y),this.Z=0}else{var d=s[0];typeof d.Z>"u"&&(d.Z=0),this.X=d.X,this.Y=d.Y,this.Z=d.Z}else this.X=0,this.Y=0,this.Z=0;else if(a===2)this.X=s[0],this.Y=s[1];else if(a===1)if(s[0]instanceof n.DoublePoint){var c=s[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y)}else{var d=s[0];this.X=d.X,this.Y=d.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(s,a){return s.X===a.X&&s.Y===a.Y},n.IntPoint.op_Inequality=function(s,a){return s.X!==a.X||s.Y!==a.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(s){this.X=s.X,this.Y=s.Y,n.use_xyz&&(typeof s.Z>"u"?this.Z=0:this.Z=s.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(s){this.X=n.Clipper.Round(s.X),this.Y=n.Clipper.Round(s.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(s,a,c){this.X=s,this.Y=a,n.use_xyz&&(typeof c>"u"?this.Z=0:this.Z=c)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var s=arguments,a=s.length;if(a===4)this.left=s[0],this.top=s[1],this.right=s[2],this.bottom=s[3];else if(a===1){var c=s[0];this.left=c.left,this.top=c.top,this.right=c.right,this.bottom=c.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(s){this.left=s.left,this.top=s.top,this.right=s.right,this.bottom=s.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(s,a,c,d){this.left=s,this.top=a,this.right=c,this.bottom=d},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(s,a){var c=a.Pt.Y-s.Pt.Y;return c>0?1:c<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(s){return s>-n.ClipperBase.tolerance&&s<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(s){return s.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(s,a){var c=a;do{if(n.IntPoint.op_Equality(c.Pt,s))return!0;c=c.Next}while(c!==a);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(s,a,c,d){return d?s.X===a.X&&s.Y===a.Y||s.X===c.X&&s.Y===c.Y||s.X>a.X==s.X<c.X&&s.Y>a.Y==s.Y<c.Y&&Rt.op_Equality(Rt.Int128Mul(s.X-a.X,c.Y-a.Y),Rt.Int128Mul(c.X-a.X,s.Y-a.Y)):s.X===a.X&&s.Y===a.Y||s.X===c.X&&s.Y===c.Y||s.X>a.X==s.X<c.X&&s.Y>a.Y==s.Y<c.Y&&(s.X-a.X)*(c.Y-a.Y)===(c.X-a.X)*(s.Y-a.Y)},n.ClipperBase.prototype.PointOnPolygon=function(s,a,c){for(var d=a;;){if(this.PointOnLineSegment(s,d.Pt,d.Next.Pt,c))return!0;if(d=d.Next,d===a)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var s=arguments,a=s.length,c,d,m,b,P,V,k;return a===3?(c=s[0],d=s[1],k=s[2],k?Rt.op_Equality(Rt.Int128Mul(c.Delta.Y,d.Delta.X),Rt.Int128Mul(c.Delta.X,d.Delta.Y)):n.Cast_Int64(c.Delta.Y*d.Delta.X)===n.Cast_Int64(c.Delta.X*d.Delta.Y)):a===4?(m=s[0],b=s[1],P=s[2],k=s[3],k?Rt.op_Equality(Rt.Int128Mul(m.Y-b.Y,b.X-P.X),Rt.Int128Mul(m.X-b.X,b.Y-P.Y)):n.Cast_Int64((m.Y-b.Y)*(b.X-P.X))-n.Cast_Int64((m.X-b.X)*(b.Y-P.Y))===0):(m=s[0],b=s[1],P=s[2],V=s[3],k=s[4],k?Rt.op_Equality(Rt.Int128Mul(m.Y-b.Y,P.X-V.X),Rt.Int128Mul(m.X-b.X,P.Y-V.Y)):n.Cast_Int64((m.Y-b.Y)*(P.X-V.X))-n.Cast_Int64((m.X-b.X)*(P.Y-V.Y))===0)},n.ClipperBase.SlopesEqual3=function(s,a,c){return c?Rt.op_Equality(Rt.Int128Mul(s.Delta.Y,a.Delta.X),Rt.Int128Mul(s.Delta.X,a.Delta.Y)):n.Cast_Int64(s.Delta.Y*a.Delta.X)===n.Cast_Int64(s.Delta.X*a.Delta.Y)},n.ClipperBase.SlopesEqual4=function(s,a,c,d){return d?Rt.op_Equality(Rt.Int128Mul(s.Y-a.Y,a.X-c.X),Rt.Int128Mul(s.X-a.X,a.Y-c.Y)):n.Cast_Int64((s.Y-a.Y)*(a.X-c.X))-n.Cast_Int64((s.X-a.X)*(a.Y-c.Y))===0},n.ClipperBase.SlopesEqual5=function(s,a,c,d,m){return m?Rt.op_Equality(Rt.Int128Mul(s.Y-a.Y,c.X-d.X),Rt.Int128Mul(s.X-a.X,c.Y-d.Y)):n.Cast_Int64((s.Y-a.Y)*(c.X-d.X))-n.Cast_Int64((s.X-a.X)*(c.Y-d.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var s=0,a=this.m_edges.length;s<a;++s){for(var c=0,d=this.m_edges[s].length;c<d;++c)this.m_edges[s][c]=null;n.Clear(this.m_edges[s])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var s=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=s}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(s,a){a.Value?(s.X>n.ClipperBase.hiRange||s.Y>n.ClipperBase.hiRange||-s.X>n.ClipperBase.hiRange||-s.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(s.X>n.ClipperBase.loRange||s.Y>n.ClipperBase.loRange||-s.X>n.ClipperBase.loRange||-s.Y>n.ClipperBase.loRange)&&(a.Value=!0,this.RangeTest(s,a))},n.ClipperBase.prototype.InitEdge=function(s,a,c,d){s.Next=a,s.Prev=c,s.Curr.X=d.X,s.Curr.Y=d.Y,n.use_xyz&&(s.Curr.Z=d.Z),s.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(s,a){s.Curr.Y>=s.Next.Curr.Y?(s.Bot.X=s.Curr.X,s.Bot.Y=s.Curr.Y,n.use_xyz&&(s.Bot.Z=s.Curr.Z),s.Top.X=s.Next.Curr.X,s.Top.Y=s.Next.Curr.Y,n.use_xyz&&(s.Top.Z=s.Next.Curr.Z)):(s.Top.X=s.Curr.X,s.Top.Y=s.Curr.Y,n.use_xyz&&(s.Top.Z=s.Curr.Z),s.Bot.X=s.Next.Curr.X,s.Bot.Y=s.Next.Curr.Y,n.use_xyz&&(s.Bot.Z=s.Next.Curr.Z)),this.SetDx(s),s.PolyTyp=a},n.ClipperBase.prototype.FindNextLocMin=function(s){for(var a;;){for(;n.IntPoint.op_Inequality(s.Bot,s.Prev.Bot)||n.IntPoint.op_Equality(s.Curr,s.Top);)s=s.Next;if(s.Dx!==n.ClipperBase.horizontal&&s.Prev.Dx!==n.ClipperBase.horizontal)break;for(;s.Prev.Dx===n.ClipperBase.horizontal;)s=s.Prev;for(a=s;s.Dx===n.ClipperBase.horizontal;)s=s.Next;if(s.Top.Y!==s.Prev.Bot.Y){a.Prev.Bot.X<s.Bot.X&&(s=a);break}}return s},n.ClipperBase.prototype.ProcessBound=function(s,a){var c,d=s,m;if(d.OutIdx===n.ClipperBase.Skip){if(s=d,a){for(;s.Top.Y===s.Next.Bot.Y;)s=s.Next;for(;s!==d&&s.Dx===n.ClipperBase.horizontal;)s=s.Prev}else{for(;s.Top.Y===s.Prev.Bot.Y;)s=s.Prev;for(;s!==d&&s.Dx===n.ClipperBase.horizontal;)s=s.Next}if(s===d)a?d=s.Next:d=s.Prev;else{a?s=d.Next:s=d.Prev;var b=new n.LocalMinima;b.Next=null,b.Y=s.Bot.Y,b.LeftBound=null,b.RightBound=s,s.WindDelta=0,d=this.ProcessBound(s,a),this.InsertLocalMinima(b)}return d}if(s.Dx===n.ClipperBase.horizontal&&(a?c=s.Prev:c=s.Next,c.Dx===n.ClipperBase.horizontal?c.Bot.X!==s.Bot.X&&c.Top.X!==s.Bot.X&&this.ReverseHorizontal(s):c.Bot.X!==s.Bot.X&&this.ReverseHorizontal(s)),c=s,a){for(;d.Top.Y===d.Next.Bot.Y&&d.Next.OutIdx!==n.ClipperBase.Skip;)d=d.Next;if(d.Dx===n.ClipperBase.horizontal&&d.Next.OutIdx!==n.ClipperBase.Skip){for(m=d;m.Prev.Dx===n.ClipperBase.horizontal;)m=m.Prev;m.Prev.Top.X>d.Next.Top.X&&(d=m.Prev)}for(;s!==d;)s.NextInLML=s.Next,s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),s=s.Next;s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Prev.Top.X&&this.ReverseHorizontal(s),d=d.Next}else{for(;d.Top.Y===d.Prev.Bot.Y&&d.Prev.OutIdx!==n.ClipperBase.Skip;)d=d.Prev;if(d.Dx===n.ClipperBase.horizontal&&d.Prev.OutIdx!==n.ClipperBase.Skip){for(m=d;m.Next.Dx===n.ClipperBase.horizontal;)m=m.Next;(m.Next.Top.X===d.Prev.Top.X||m.Next.Top.X>d.Prev.Top.X)&&(d=m.Next)}for(;s!==d;)s.NextInLML=s.Prev,s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),s=s.Prev;s.Dx===n.ClipperBase.horizontal&&s!==c&&s.Bot.X!==s.Next.Top.X&&this.ReverseHorizontal(s),d=d.Prev}return d},n.ClipperBase.prototype.AddPath=function(s,a,c){n.use_lines?!c&&a===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):c||n.Error("AddPath: Open paths have been disabled.");var d=s.length-1;if(c)for(;d>0&&n.IntPoint.op_Equality(s[d],s[0]);)--d;for(;d>0&&n.IntPoint.op_Equality(s[d],s[d-1]);)--d;if(c&&d<2||!c&&d<1)return!1;for(var m=new Array,b=0;b<=d;b++)m.push(new n.TEdge);var P=!0;m[1].Curr.X=s[1].X,m[1].Curr.Y=s[1].Y,n.use_xyz&&(m[1].Curr.Z=s[1].Z);var V={Value:this.m_UseFullRange};this.RangeTest(s[0],V),this.m_UseFullRange=V.Value,V.Value=this.m_UseFullRange,this.RangeTest(s[d],V),this.m_UseFullRange=V.Value,this.InitEdge(m[0],m[1],m[d],s[0]),this.InitEdge(m[d],m[0],m[d-1],s[d]);for(var b=d-1;b>=1;--b)V.Value=this.m_UseFullRange,this.RangeTest(s[b],V),this.m_UseFullRange=V.Value,this.InitEdge(m[b],m[b+1],m[b-1],s[b]);for(var k=m[0],ht=k,Dt=k;;){if(ht.Curr===ht.Next.Curr&&(c||ht.Next!==k)){if(ht===ht.Next)break;ht===k&&(k=ht.Next),ht=this.RemoveEdge(ht),Dt=ht;continue}if(ht.Prev===ht.Next)break;if(c&&n.ClipperBase.SlopesEqual4(ht.Prev.Curr,ht.Curr,ht.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(ht.Prev.Curr,ht.Curr,ht.Next.Curr))){ht===k&&(k=ht.Next),ht=this.RemoveEdge(ht),ht=ht.Prev,Dt=ht;continue}if(ht=ht.Next,ht===Dt||!c&&ht.Next===k)break}if(!c&&ht===ht.Next||c&&ht.Prev===ht.Next)return!1;c||(this.m_HasOpenPaths=!0,k.Prev.OutIdx=n.ClipperBase.Skip),ht=k;do this.InitEdge2(ht,a),ht=ht.Next,P&&ht.Curr.Y!==k.Curr.Y&&(P=!1);while(ht!==k);if(P){if(c)return!1;ht.Prev.OutIdx=n.ClipperBase.Skip;var bt=new n.LocalMinima;for(bt.Next=null,bt.Y=ht.Bot.Y,bt.LeftBound=null,bt.RightBound=ht,bt.RightBound.Side=n.EdgeSide.esRight,bt.RightBound.WindDelta=0;ht.Bot.X!==ht.Prev.Top.X&&this.ReverseHorizontal(ht),ht.Next.OutIdx!==n.ClipperBase.Skip;)ht.NextInLML=ht.Next,ht=ht.Next;return this.InsertLocalMinima(bt),this.m_edges.push(m),!0}this.m_edges.push(m);var Lt,re=null;for(n.IntPoint.op_Equality(ht.Prev.Bot,ht.Prev.Top)&&(ht=ht.Next);ht=this.FindNextLocMin(ht),ht!==re;){re===null&&(re=ht);var bt=new n.LocalMinima;bt.Next=null,bt.Y=ht.Bot.Y,ht.Dx<ht.Prev.Dx?(bt.LeftBound=ht.Prev,bt.RightBound=ht,Lt=!1):(bt.LeftBound=ht,bt.RightBound=ht.Prev,Lt=!0),bt.LeftBound.Side=n.EdgeSide.esLeft,bt.RightBound.Side=n.EdgeSide.esRight,c?bt.LeftBound.Next===bt.RightBound?bt.LeftBound.WindDelta=-1:bt.LeftBound.WindDelta=1:bt.LeftBound.WindDelta=0,bt.RightBound.WindDelta=-bt.LeftBound.WindDelta,ht=this.ProcessBound(bt.LeftBound,Lt),ht.OutIdx===n.ClipperBase.Skip&&(ht=this.ProcessBound(ht,Lt));var xe=this.ProcessBound(bt.RightBound,!Lt);xe.OutIdx===n.ClipperBase.Skip&&(xe=this.ProcessBound(xe,!Lt)),bt.LeftBound.OutIdx===n.ClipperBase.Skip?bt.LeftBound=null:bt.RightBound.OutIdx===n.ClipperBase.Skip&&(bt.RightBound=null),this.InsertLocalMinima(bt),Lt||(ht=xe)}return!0},n.ClipperBase.prototype.AddPaths=function(s,a,c){for(var d=!1,m=0,b=s.length;m<b;++m)this.AddPath(s[m],a,c)&&(d=!0);return d},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(s,a,c){return n.IntPoint.op_Equality(s,c)||n.IntPoint.op_Equality(s,a)||n.IntPoint.op_Equality(c,a)?!1:s.X!==c.X?a.X>s.X==a.X<c.X:a.Y>s.Y==a.Y<c.Y},n.ClipperBase.prototype.RemoveEdge=function(s){s.Prev.Next=s.Next,s.Next.Prev=s.Prev;var a=s.Next;return s.Prev=null,a},n.ClipperBase.prototype.SetDx=function(s){s.Delta.X=s.Top.X-s.Bot.X,s.Delta.Y=s.Top.Y-s.Bot.Y,s.Delta.Y===0?s.Dx=n.ClipperBase.horizontal:s.Dx=s.Delta.X/s.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(s){if(this.m_MinimaList===null)this.m_MinimaList=s;else if(s.Y>=this.m_MinimaList.Y)s.Next=this.m_MinimaList,this.m_MinimaList=s;else{for(var a=this.m_MinimaList;a.Next!==null&&s.Y<a.Next.Y;)a=a.Next;s.Next=a.Next,a.Next=s}},n.ClipperBase.prototype.PopLocalMinima=function(s,a){return a.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===s?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(s){var a=s.Top.X;s.Top.X=s.Bot.X,s.Bot.X=a,n.use_xyz&&(a=s.Top.Z,s.Top.Z=s.Bot.Z,s.Bot.Z=a)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var s=this.m_MinimaList;s!==null;){this.InsertScanbeam(s.Y);var a=s.LeftBound;a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),a=s.RightBound,a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),s=s.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(s){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=s;else if(s>this.m_Scanbeam.Y){var a=new n.Scanbeam;a.Y=s,a.Next=this.m_Scanbeam,this.m_Scanbeam=a}else{for(var c=this.m_Scanbeam;c.Next!==null&&s<=c.Next.Y;)c=c.Next;if(s===c.Y)return;var d=new n.Scanbeam;d.Y=s,d.Next=c.Next,c.Next=d}},n.ClipperBase.prototype.PopScanbeam=function(s){return this.m_Scanbeam===null?(s.v=0,!1):(s.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var s=new n.OutRec;return s.Idx=n.ClipperBase.Unassigned,s.IsHole=!1,s.IsOpen=!1,s.FirstLeft=null,s.Pts=null,s.BottomPt=null,s.PolyNode=null,this.m_PolyOuts.push(s),s.Idx=this.m_PolyOuts.length-1,s},n.ClipperBase.prototype.DisposeOutRec=function(s){var a=this.m_PolyOuts[s];a.Pts=null,a=null,this.m_PolyOuts[s]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(s){s.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var a=s.PrevInAEL,c=s.NextInAEL;return s.NextInLML.OutIdx=s.OutIdx,a!==null?a.NextInAEL=s.NextInLML:this.m_ActiveEdges=s.NextInLML,c!==null&&(c.PrevInAEL=s.NextInLML),s.NextInLML.Side=s.Side,s.NextInLML.WindDelta=s.WindDelta,s.NextInLML.WindCnt=s.WindCnt,s.NextInLML.WindCnt2=s.WindCnt2,s=s.NextInLML,s.Curr.X=s.Bot.X,s.Curr.Y=s.Bot.Y,s.PrevInAEL=a,s.NextInAEL=c,n.ClipperBase.IsHorizontal(s)||this.InsertScanbeam(s.Top.Y),s},n.ClipperBase.prototype.SwapPositionsInAEL=function(s,a){if(!(s.NextInAEL===s.PrevInAEL||a.NextInAEL===a.PrevInAEL)){if(s.NextInAEL===a){var c=a.NextInAEL;c!==null&&(c.PrevInAEL=s);var d=s.PrevInAEL;d!==null&&(d.NextInAEL=a),a.PrevInAEL=d,a.NextInAEL=s,s.PrevInAEL=a,s.NextInAEL=c}else if(a.NextInAEL===s){var m=s.NextInAEL;m!==null&&(m.PrevInAEL=a);var b=a.PrevInAEL;b!==null&&(b.NextInAEL=s),s.PrevInAEL=b,s.NextInAEL=a,a.PrevInAEL=s,a.NextInAEL=m}else{var P=s.NextInAEL,V=s.PrevInAEL;s.NextInAEL=a.NextInAEL,s.NextInAEL!==null&&(s.NextInAEL.PrevInAEL=s),s.PrevInAEL=a.PrevInAEL,s.PrevInAEL!==null&&(s.PrevInAEL.NextInAEL=s),a.NextInAEL=P,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=a),a.PrevInAEL=V,a.PrevInAEL!==null&&(a.PrevInAEL.NextInAEL=a)}s.PrevInAEL===null?this.m_ActiveEdges=s:a.PrevInAEL===null&&(this.m_ActiveEdges=a)}},n.ClipperBase.prototype.DeleteFromAEL=function(s){var a=s.PrevInAEL,c=s.NextInAEL;a===null&&c===null&&s!==this.m_ActiveEdges||(a!==null?a.NextInAEL=c:this.m_ActiveEdges=c,c!==null&&(c.PrevInAEL=a),s.NextInAEL=null,s.PrevInAEL=null)},n.Clipper=function(s){typeof s>"u"&&(s=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&s)!==0,this.StrictlySimple=(2&s)!==0,this.PreserveCollinear=(4&s)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(s){var a=new n.Maxima;if(a.X=s,this.m_Maxima===null)this.m_Maxima=a,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(s<this.m_Maxima.X)a.Next=this.m_Maxima,a.Prev=null,this.m_Maxima=a;else{for(var c=this.m_Maxima;c.Next!==null&&s>=c.Next.X;)c=c.Next;if(s===c.X)return;a.Next=c.Next,a.Prev=c,c.Next!==null&&(c.Next.Prev=a),c.Next=a}},n.Clipper.prototype.Execute=function(){var s=arguments,a=s.length,c=s[1]instanceof n.PolyTree;if(a===4&&!c){var d=s[0],m=s[1],b=s[2],P=s[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(m),this.m_SubjFillType=b,this.m_ClipFillType=P,this.m_ClipType=d,this.m_UsingPolyTree=!1;try{var V=this.ExecuteInternal();V&&this.BuildResult(m)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return V}else if(a===4&&c){var d=s[0],k=s[1],b=s[2],P=s[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=b,this.m_ClipFillType=P,this.m_ClipType=d,this.m_UsingPolyTree=!0;try{var V=this.ExecuteInternal();V&&this.BuildResult2(k)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return V}else if(a===2&&!c){var d=s[0],m=s[1];return this.Execute(d,m,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(a===2&&c){var d=s[0],k=s[1];return this.Execute(d,k,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(s){if(!(s.FirstLeft===null||s.IsHole!==s.FirstLeft.IsHole&&s.FirstLeft.Pts!==null)){for(var a=s.FirstLeft;a!==null&&(a.IsHole===s.IsHole||a.Pts===null);)a=a.FirstLeft;s.FirstLeft=a}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var s={},a={};if(!this.PopScanbeam(s))return!1;for(this.InsertLocalMinimaIntoAEL(s.v);this.PopScanbeam(a)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(a.v))return!1;this.ProcessEdgesAtTopOfScanbeam(a.v),s.v=a.v,this.InsertLocalMinimaIntoAEL(s.v)}var c,d,m;for(d=0,m=this.m_PolyOuts.length;d<m;d++)c=this.m_PolyOuts[d],!(c.Pts===null||c.IsOpen)&&(c.IsHole^this.ReverseSolution)==this.Area$1(c)>0&&this.ReversePolyPtLinks(c.Pts);for(this.JoinCommonEdges(),d=0,m=this.m_PolyOuts.length;d<m;d++)c=this.m_PolyOuts[d],c.Pts!==null&&(c.IsOpen?this.FixupOutPolyline(c):this.FixupOutPolygon(c));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var s=0,a=this.m_PolyOuts.length;s<a;++s)this.DisposeOutRec(s);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(s,a,c){var d=new n.Join;d.OutPt1=s,d.OutPt2=a,d.OffPt.X=c.X,d.OffPt.Y=c.Y,n.use_xyz&&(d.OffPt.Z=c.Z),this.m_Joins.push(d)},n.Clipper.prototype.AddGhostJoin=function(s,a){var c=new n.Join;c.OutPt1=s,c.OffPt.X=a.X,c.OffPt.Y=a.Y,n.use_xyz&&(c.OffPt.Z=a.Z),this.m_GhostJoins.push(c)},n.Clipper.prototype.SetZ=function(s,a,c){if(this.ZFillFunction!==null){if(s.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(s,a.Bot)?s.Z=a.Bot.Z:n.IntPoint.op_Equality(s,a.Top)?s.Z=a.Top.Z:n.IntPoint.op_Equality(s,c.Bot)?s.Z=c.Bot.Z:n.IntPoint.op_Equality(s,c.Top)?s.Z=c.Top.Z:this.ZFillFunction(a.Bot,a.Top,c.Bot,c.Top,s)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(s){for(var a={},c,d;this.PopLocalMinima(s,a);){c=a.v.LeftBound,d=a.v.RightBound;var m=null;if(c===null?(this.InsertEdgeIntoAEL(d,null),this.SetWindingCount(d),this.IsContributing(d)&&(m=this.AddOutPt(d,d.Bot))):d===null?(this.InsertEdgeIntoAEL(c,null),this.SetWindingCount(c),this.IsContributing(c)&&(m=this.AddOutPt(c,c.Bot)),this.InsertScanbeam(c.Top.Y)):(this.InsertEdgeIntoAEL(c,null),this.InsertEdgeIntoAEL(d,c),this.SetWindingCount(c),d.WindCnt=c.WindCnt,d.WindCnt2=c.WindCnt2,this.IsContributing(c)&&(m=this.AddLocalMinPoly(c,d,c.Bot)),this.InsertScanbeam(c.Top.Y)),d!==null&&(n.ClipperBase.IsHorizontal(d)?(d.NextInLML!==null&&this.InsertScanbeam(d.NextInLML.Top.Y),this.AddEdgeToSEL(d)):this.InsertScanbeam(d.Top.Y)),!(c===null||d===null)){if(m!==null&&n.ClipperBase.IsHorizontal(d)&&this.m_GhostJoins.length>0&&d.WindDelta!==0)for(var b=0,P=this.m_GhostJoins.length;b<P;b++){var V=this.m_GhostJoins[b];this.HorzSegmentsOverlap(V.OutPt1.Pt.X,V.OffPt.X,d.Bot.X,d.Top.X)&&this.AddJoin(V.OutPt1,m,V.OffPt)}if(c.OutIdx>=0&&c.PrevInAEL!==null&&c.PrevInAEL.Curr.X===c.Bot.X&&c.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(c.PrevInAEL.Curr,c.PrevInAEL.Top,c.Curr,c.Top,this.m_UseFullRange)&&c.WindDelta!==0&&c.PrevInAEL.WindDelta!==0){var k=this.AddOutPt(c.PrevInAEL,c.Bot);this.AddJoin(m,k,c.Top)}if(c.NextInAEL!==d){if(d.OutIdx>=0&&d.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(d.PrevInAEL.Curr,d.PrevInAEL.Top,d.Curr,d.Top,this.m_UseFullRange)&&d.WindDelta!==0&&d.PrevInAEL.WindDelta!==0){var k=this.AddOutPt(d.PrevInAEL,d.Bot);this.AddJoin(m,k,d.Top)}var ht=c.NextInAEL;if(ht!==null)for(;ht!==d;)this.IntersectEdges(d,ht,c.Curr),ht=ht.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(s,a){if(this.m_ActiveEdges===null)s.PrevInAEL=null,s.NextInAEL=null,this.m_ActiveEdges=s;else if(a===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,s))s.PrevInAEL=null,s.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=s,this.m_ActiveEdges=s;else{for(a===null&&(a=this.m_ActiveEdges);a.NextInAEL!==null&&!this.E2InsertsBeforeE1(a.NextInAEL,s);)a=a.NextInAEL;s.NextInAEL=a.NextInAEL,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=s),s.PrevInAEL=a,a.NextInAEL=s}},n.Clipper.prototype.E2InsertsBeforeE1=function(s,a){return a.Curr.X===s.Curr.X?a.Top.Y>s.Top.Y?a.Top.X<n.Clipper.TopX(s,a.Top.Y):s.Top.X>n.Clipper.TopX(a,s.Top.Y):a.Curr.X<s.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(s){return s.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(s){return s.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(s){var a,c;switch(s.PolyTyp===n.PolyType.ptSubject?(a=this.m_SubjFillType,c=this.m_ClipFillType):(a=this.m_ClipFillType,c=this.m_SubjFillType),a){case n.PolyFillType.pftEvenOdd:if(s.WindDelta===0&&s.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(s.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(s.WindCnt!==1)return!1;break;default:if(s.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2!==0;case n.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case n.ClipType.ctUnion:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}case n.ClipType.ctDifference:if(s.PolyTyp===n.PolyType.ptSubject)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2!==0;case n.PolyFillType.pftPositive:return s.WindCnt2>0;default:return s.WindCnt2<0}case n.ClipType.ctXor:if(s.WindDelta===0)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return s.WindCnt2===0;case n.PolyFillType.pftPositive:return s.WindCnt2<=0;default:return s.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(s){for(var a=s.PrevInAEL;a!==null&&(a.PolyTyp!==s.PolyTyp||a.WindDelta===0);)a=a.PrevInAEL;if(a===null){var c=s.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;s.WindDelta===0?s.WindCnt=c===n.PolyFillType.pftNegative?-1:1:s.WindCnt=s.WindDelta,s.WindCnt2=0,a=this.m_ActiveEdges}else if(s.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)s.WindCnt=1,s.WindCnt2=a.WindCnt2,a=a.NextInAEL;else if(this.IsEvenOddFillType(s)){if(s.WindDelta===0){for(var d=!0,m=a.PrevInAEL;m!==null;)m.PolyTyp===a.PolyTyp&&m.WindDelta!==0&&(d=!d),m=m.PrevInAEL;s.WindCnt=d?0:1}else s.WindCnt=s.WindDelta;s.WindCnt2=a.WindCnt2,a=a.NextInAEL}else a.WindCnt*a.WindDelta<0?Math.abs(a.WindCnt)>1?a.WindDelta*s.WindDelta<0?s.WindCnt=a.WindCnt:s.WindCnt=a.WindCnt+s.WindDelta:s.WindCnt=s.WindDelta===0?1:s.WindDelta:s.WindDelta===0?s.WindCnt=a.WindCnt<0?a.WindCnt-1:a.WindCnt+1:a.WindDelta*s.WindDelta<0?s.WindCnt=a.WindCnt:s.WindCnt=a.WindCnt+s.WindDelta,s.WindCnt2=a.WindCnt2,a=a.NextInAEL;if(this.IsEvenOddAltFillType(s))for(;a!==s;)a.WindDelta!==0&&(s.WindCnt2=s.WindCnt2===0?1:0),a=a.NextInAEL;else for(;a!==s;)s.WindCnt2+=a.WindDelta,a=a.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(s){this.m_SortedEdges===null?(this.m_SortedEdges=s,s.PrevInSEL=null,s.NextInSEL=null):(s.NextInSEL=this.m_SortedEdges,s.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=s,this.m_SortedEdges=s)},n.Clipper.prototype.PopEdgeFromSEL=function(s){if(s.v=this.m_SortedEdges,s.v===null)return!1;var a=s.v;return this.m_SortedEdges=s.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),a.NextInSEL=null,a.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var s=this.m_ActiveEdges;for(this.m_SortedEdges=s;s!==null;)s.PrevInSEL=s.PrevInAEL,s.NextInSEL=s.NextInAEL,s=s.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(s,a){if(!(s.NextInSEL===null&&s.PrevInSEL===null)&&!(a.NextInSEL===null&&a.PrevInSEL===null)){if(s.NextInSEL===a){var c=a.NextInSEL;c!==null&&(c.PrevInSEL=s);var d=s.PrevInSEL;d!==null&&(d.NextInSEL=a),a.PrevInSEL=d,a.NextInSEL=s,s.PrevInSEL=a,s.NextInSEL=c}else if(a.NextInSEL===s){var c=s.NextInSEL;c!==null&&(c.PrevInSEL=a);var d=a.PrevInSEL;d!==null&&(d.NextInSEL=s),s.PrevInSEL=d,s.NextInSEL=a,a.PrevInSEL=s,a.NextInSEL=c}else{var c=s.NextInSEL,d=s.PrevInSEL;s.NextInSEL=a.NextInSEL,s.NextInSEL!==null&&(s.NextInSEL.PrevInSEL=s),s.PrevInSEL=a.PrevInSEL,s.PrevInSEL!==null&&(s.PrevInSEL.NextInSEL=s),a.NextInSEL=c,a.NextInSEL!==null&&(a.NextInSEL.PrevInSEL=a),a.PrevInSEL=d,a.PrevInSEL!==null&&(a.PrevInSEL.NextInSEL=a)}s.PrevInSEL===null?this.m_SortedEdges=s:a.PrevInSEL===null&&(this.m_SortedEdges=a)}},n.Clipper.prototype.AddLocalMaxPoly=function(s,a,c){this.AddOutPt(s,c),a.WindDelta===0&&this.AddOutPt(a,c),s.OutIdx===a.OutIdx?(s.OutIdx=-1,a.OutIdx=-1):s.OutIdx<a.OutIdx?this.AppendPolygon(s,a):this.AppendPolygon(a,s)},n.Clipper.prototype.AddLocalMinPoly=function(s,a,c){var d,m,b;if(n.ClipperBase.IsHorizontal(a)||s.Dx>a.Dx?(d=this.AddOutPt(s,c),a.OutIdx=s.OutIdx,s.Side=n.EdgeSide.esLeft,a.Side=n.EdgeSide.esRight,m=s,m.PrevInAEL===a?b=a.PrevInAEL:b=m.PrevInAEL):(d=this.AddOutPt(a,c),s.OutIdx=a.OutIdx,s.Side=n.EdgeSide.esRight,a.Side=n.EdgeSide.esLeft,m=a,m.PrevInAEL===s?b=s.PrevInAEL:b=m.PrevInAEL),b!==null&&b.OutIdx>=0&&b.Top.Y<c.Y&&m.Top.Y<c.Y){var P=n.Clipper.TopX(b,c.Y),V=n.Clipper.TopX(m,c.Y);if(P===V&&m.WindDelta!==0&&b.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(P,c.Y),b.Top,new n.IntPoint2(V,c.Y),m.Top,this.m_UseFullRange)){var k=this.AddOutPt(b,c);this.AddJoin(d,k,m.Top)}}return d},n.Clipper.prototype.AddOutPt=function(s,a){if(s.OutIdx<0){var c=this.CreateOutRec();c.IsOpen=s.WindDelta===0;var d=new n.OutPt;return c.Pts=d,d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=d,d.Prev=d,c.IsOpen||this.SetHoleState(s,c),s.OutIdx=c.Idx,d}else{var c=this.m_PolyOuts[s.OutIdx],m=c.Pts,b=s.Side===n.EdgeSide.esLeft;if(b&&n.IntPoint.op_Equality(a,m.Pt))return m;if(!b&&n.IntPoint.op_Equality(a,m.Prev.Pt))return m.Prev;var d=new n.OutPt;return d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=m,d.Prev=m.Prev,d.Prev.Next=d,m.Prev=d,b&&(c.Pts=d),d}},n.Clipper.prototype.GetLastOutPt=function(s){var a=this.m_PolyOuts[s.OutIdx];return s.Side===n.EdgeSide.esLeft?a.Pts:a.Pts.Prev},n.Clipper.prototype.SwapPoints=function(s,a){var c=new n.IntPoint1(s.Value);s.Value.X=a.Value.X,s.Value.Y=a.Value.Y,n.use_xyz&&(s.Value.Z=a.Value.Z),a.Value.X=c.X,a.Value.Y=c.Y,n.use_xyz&&(a.Value.Z=c.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(s,a,c,d){var m;return s>a&&(m=s,s=a,a=m),c>d&&(m=c,c=d,d=m),s<d&&c<a},n.Clipper.prototype.SetHoleState=function(s,a){for(var c=s.PrevInAEL,d=null;c!==null;)c.OutIdx>=0&&c.WindDelta!==0&&(d===null?d=c:d.OutIdx===c.OutIdx&&(d=null)),c=c.PrevInAEL;d===null?(a.FirstLeft=null,a.IsHole=!1):(a.FirstLeft=this.m_PolyOuts[d.OutIdx],a.IsHole=!a.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(s,a){return s.Y===a.Y?n.ClipperBase.horizontal:(a.X-s.X)/(a.Y-s.Y)},n.Clipper.prototype.FirstIsBottomPt=function(s,a){for(var c=s.Prev;n.IntPoint.op_Equality(c.Pt,s.Pt)&&c!==s;)c=c.Prev;var d=Math.abs(this.GetDx(s.Pt,c.Pt));for(c=s.Next;n.IntPoint.op_Equality(c.Pt,s.Pt)&&c!==s;)c=c.Next;var m=Math.abs(this.GetDx(s.Pt,c.Pt));for(c=a.Prev;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Prev;var b=Math.abs(this.GetDx(a.Pt,c.Pt));for(c=a.Next;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Next;var P=Math.abs(this.GetDx(a.Pt,c.Pt));return Math.max(d,m)===Math.max(b,P)&&Math.min(d,m)===Math.min(b,P)?this.Area(s)>0:d>=b&&d>=P||m>=b&&m>=P},n.Clipper.prototype.GetBottomPt=function(s){for(var a=null,c=s.Next;c!==s;)c.Pt.Y>s.Pt.Y?(s=c,a=null):c.Pt.Y===s.Pt.Y&&c.Pt.X<=s.Pt.X&&(c.Pt.X<s.Pt.X?(a=null,s=c):c.Next!==s&&c.Prev!==s&&(a=c)),c=c.Next;if(a!==null)for(;a!==c;)for(this.FirstIsBottomPt(c,a)||(s=a),a=a.Next;n.IntPoint.op_Inequality(a.Pt,s.Pt);)a=a.Next;return s},n.Clipper.prototype.GetLowermostRec=function(s,a){s.BottomPt===null&&(s.BottomPt=this.GetBottomPt(s.Pts)),a.BottomPt===null&&(a.BottomPt=this.GetBottomPt(a.Pts));var c=s.BottomPt,d=a.BottomPt;return c.Pt.Y>d.Pt.Y?s:c.Pt.Y<d.Pt.Y?a:c.Pt.X<d.Pt.X?s:c.Pt.X>d.Pt.X||c.Next===c?a:d.Next===d||this.FirstIsBottomPt(c,d)?s:a},n.Clipper.prototype.OutRec1RightOfOutRec2=function(s,a){do if(s=s.FirstLeft,s===a)return!0;while(s!==null);return!1},n.Clipper.prototype.GetOutRec=function(s){for(var a=this.m_PolyOuts[s];a!==this.m_PolyOuts[a.Idx];)a=this.m_PolyOuts[a.Idx];return a},n.Clipper.prototype.AppendPolygon=function(s,a){var c=this.m_PolyOuts[s.OutIdx],d=this.m_PolyOuts[a.OutIdx],m;this.OutRec1RightOfOutRec2(c,d)?m=d:this.OutRec1RightOfOutRec2(d,c)?m=c:m=this.GetLowermostRec(c,d);var b=c.Pts,P=b.Prev,V=d.Pts,k=V.Prev;s.Side===n.EdgeSide.esLeft?a.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(V),V.Next=b,b.Prev=V,P.Next=k,k.Prev=P,c.Pts=k):(k.Next=b,b.Prev=k,V.Prev=P,P.Next=V,c.Pts=V):a.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(V),P.Next=k,k.Prev=P,V.Next=b,b.Prev=V):(P.Next=V,V.Prev=P,b.Prev=k,k.Next=b),c.BottomPt=null,m===d&&(d.FirstLeft!==c&&(c.FirstLeft=d.FirstLeft),c.IsHole=d.IsHole),d.Pts=null,d.BottomPt=null,d.FirstLeft=c;var ht=s.OutIdx,Dt=a.OutIdx;s.OutIdx=-1,a.OutIdx=-1;for(var bt=this.m_ActiveEdges;bt!==null;){if(bt.OutIdx===Dt){bt.OutIdx=ht,bt.Side=s.Side;break}bt=bt.NextInAEL}d.Idx=c.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(s){if(s!==null){var a,c;a=s;do c=a.Next,a.Next=a.Prev,a.Prev=c,a=c;while(a!==s)}},n.Clipper.SwapSides=function(s,a){var c=s.Side;s.Side=a.Side,a.Side=c},n.Clipper.SwapPolyIndexes=function(s,a){var c=s.OutIdx;s.OutIdx=a.OutIdx,a.OutIdx=c},n.Clipper.prototype.IntersectEdges=function(s,a,c){var d=s.OutIdx>=0,m=a.OutIdx>=0;if(n.use_xyz&&this.SetZ(c,s,a),n.use_lines&&(s.WindDelta===0||a.WindDelta===0)){if(s.WindDelta===0&&a.WindDelta===0)return;s.PolyTyp===a.PolyTyp&&s.WindDelta!==a.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?s.WindDelta===0?m&&(this.AddOutPt(s,c),d&&(s.OutIdx=-1)):d&&(this.AddOutPt(a,c),m&&(a.OutIdx=-1)):s.PolyTyp!==a.PolyTyp&&(s.WindDelta===0&&Math.abs(a.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||a.WindCnt2===0)?(this.AddOutPt(s,c),d&&(s.OutIdx=-1)):a.WindDelta===0&&Math.abs(s.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||s.WindCnt2===0)&&(this.AddOutPt(a,c),m&&(a.OutIdx=-1)));return}if(s.PolyTyp===a.PolyTyp)if(this.IsEvenOddFillType(s)){var b=s.WindCnt;s.WindCnt=a.WindCnt,a.WindCnt=b}else s.WindCnt+a.WindDelta===0?s.WindCnt=-s.WindCnt:s.WindCnt+=a.WindDelta,a.WindCnt-s.WindDelta===0?a.WindCnt=-a.WindCnt:a.WindCnt-=s.WindDelta;else this.IsEvenOddFillType(a)?s.WindCnt2=s.WindCnt2===0?1:0:s.WindCnt2+=a.WindDelta,this.IsEvenOddFillType(s)?a.WindCnt2=a.WindCnt2===0?1:0:a.WindCnt2-=s.WindDelta;var P,V,k,ht;s.PolyTyp===n.PolyType.ptSubject?(P=this.m_SubjFillType,k=this.m_ClipFillType):(P=this.m_ClipFillType,k=this.m_SubjFillType),a.PolyTyp===n.PolyType.ptSubject?(V=this.m_SubjFillType,ht=this.m_ClipFillType):(V=this.m_ClipFillType,ht=this.m_SubjFillType);var Dt,bt;switch(P){case n.PolyFillType.pftPositive:Dt=s.WindCnt;break;case n.PolyFillType.pftNegative:Dt=-s.WindCnt;break;default:Dt=Math.abs(s.WindCnt);break}switch(V){case n.PolyFillType.pftPositive:bt=a.WindCnt;break;case n.PolyFillType.pftNegative:bt=-a.WindCnt;break;default:bt=Math.abs(a.WindCnt);break}if(d&&m)Dt!==0&&Dt!==1||bt!==0&&bt!==1||s.PolyTyp!==a.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(s,a,c):(this.AddOutPt(s,c),this.AddOutPt(a,c),n.Clipper.SwapSides(s,a),n.Clipper.SwapPolyIndexes(s,a));else if(d)(bt===0||bt===1)&&(this.AddOutPt(s,c),n.Clipper.SwapSides(s,a),n.Clipper.SwapPolyIndexes(s,a));else if(m)(Dt===0||Dt===1)&&(this.AddOutPt(a,c),n.Clipper.SwapSides(s,a),n.Clipper.SwapPolyIndexes(s,a));else if((Dt===0||Dt===1)&&(bt===0||bt===1)){var Lt,re;switch(k){case n.PolyFillType.pftPositive:Lt=s.WindCnt2;break;case n.PolyFillType.pftNegative:Lt=-s.WindCnt2;break;default:Lt=Math.abs(s.WindCnt2);break}switch(ht){case n.PolyFillType.pftPositive:re=a.WindCnt2;break;case n.PolyFillType.pftNegative:re=-a.WindCnt2;break;default:re=Math.abs(a.WindCnt2);break}if(s.PolyTyp!==a.PolyTyp)this.AddLocalMinPoly(s,a,c);else if(Dt===1&&bt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Lt>0&&re>0&&this.AddLocalMinPoly(s,a,c);break;case n.ClipType.ctUnion:Lt<=0&&re<=0&&this.AddLocalMinPoly(s,a,c);break;case n.ClipType.ctDifference:(s.PolyTyp===n.PolyType.ptClip&&Lt>0&&re>0||s.PolyTyp===n.PolyType.ptSubject&&Lt<=0&&re<=0)&&this.AddLocalMinPoly(s,a,c);break;case n.ClipType.ctXor:this.AddLocalMinPoly(s,a,c);break}else n.Clipper.SwapSides(s,a)}},n.Clipper.prototype.DeleteFromSEL=function(s){var a=s.PrevInSEL,c=s.NextInSEL;a===null&&c===null&&s!==this.m_SortedEdges||(a!==null?a.NextInSEL=c:this.m_SortedEdges=c,c!==null&&(c.PrevInSEL=a),s.NextInSEL=null,s.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var s={};this.PopEdgeFromSEL(s);)this.ProcessHorizontal(s.v)},n.Clipper.prototype.GetHorzDirection=function(s,a){s.Bot.X<s.Top.X?(a.Left=s.Bot.X,a.Right=s.Top.X,a.Dir=n.Direction.dLeftToRight):(a.Left=s.Top.X,a.Right=s.Bot.X,a.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(s){var a={Dir:null,Left:null,Right:null};this.GetHorzDirection(s,a);for(var c=a.Dir,d=a.Left,m=a.Right,b=s.WindDelta===0,P=s,V=null;P.NextInLML!==null&&n.ClipperBase.IsHorizontal(P.NextInLML);)P=P.NextInLML;P.NextInLML===null&&(V=this.GetMaximaPair(P));var k=this.m_Maxima;if(k!==null)if(c===n.Direction.dLeftToRight){for(;k!==null&&k.X<=s.Bot.X;)k=k.Next;k!==null&&k.X>=P.Top.X&&(k=null)}else{for(;k.Next!==null&&k.Next.X<s.Bot.X;)k=k.Next;k.X<=P.Top.X&&(k=null)}for(var ht=null;;){for(var Dt=s===P,bt=this.GetNextInAEL(s,c);bt!==null;){if(k!==null)if(c===n.Direction.dLeftToRight)for(;k!==null&&k.X<bt.Curr.X;)s.OutIdx>=0&&!b&&this.AddOutPt(s,new n.IntPoint2(k.X,s.Bot.Y)),k=k.Next;else for(;k!==null&&k.X>bt.Curr.X;)s.OutIdx>=0&&!b&&this.AddOutPt(s,new n.IntPoint2(k.X,s.Bot.Y)),k=k.Prev;if(c===n.Direction.dLeftToRight&&bt.Curr.X>m||c===n.Direction.dRightToLeft&&bt.Curr.X<d||bt.Curr.X===s.Top.X&&s.NextInLML!==null&&bt.Dx<s.NextInLML.Dx)break;if(s.OutIdx>=0&&!b){n.use_xyz&&(c===n.Direction.dLeftToRight?this.SetZ(bt.Curr,s,bt):this.SetZ(bt.Curr,bt,s)),ht=this.AddOutPt(s,bt.Curr);for(var Lt=this.m_SortedEdges;Lt!==null;){if(Lt.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,Lt.Bot.X,Lt.Top.X)){var re=this.GetLastOutPt(Lt);this.AddJoin(re,ht,Lt.Top)}Lt=Lt.NextInSEL}this.AddGhostJoin(ht,s.Bot)}if(bt===V&&Dt){s.OutIdx>=0&&this.AddLocalMaxPoly(s,V,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(V);return}if(c===n.Direction.dLeftToRight){var xe=new n.IntPoint2(bt.Curr.X,s.Curr.Y);this.IntersectEdges(s,bt,xe)}else{var xe=new n.IntPoint2(bt.Curr.X,s.Curr.Y);this.IntersectEdges(bt,s,xe)}var ae=this.GetNextInAEL(bt,c);this.SwapPositionsInAEL(s,bt),bt=ae}if(s.NextInLML===null||!n.ClipperBase.IsHorizontal(s.NextInLML))break;s=this.UpdateEdgeIntoAEL(s),s.OutIdx>=0&&this.AddOutPt(s,s.Bot),a={Dir:c,Left:d,Right:m},this.GetHorzDirection(s,a),c=a.Dir,d=a.Left,m=a.Right}if(s.OutIdx>=0&&ht===null){ht=this.GetLastOutPt(s);for(var Lt=this.m_SortedEdges;Lt!==null;){if(Lt.OutIdx>=0&&this.HorzSegmentsOverlap(s.Bot.X,s.Top.X,Lt.Bot.X,Lt.Top.X)){var re=this.GetLastOutPt(Lt);this.AddJoin(re,ht,Lt.Top)}Lt=Lt.NextInSEL}this.AddGhostJoin(ht,s.Top)}if(s.NextInLML!==null)if(s.OutIdx>=0){if(ht=this.AddOutPt(s,s.Top),s=this.UpdateEdgeIntoAEL(s),s.WindDelta===0)return;var be=s.PrevInAEL,ae=s.NextInAEL;if(be!==null&&be.Curr.X===s.Bot.X&&be.Curr.Y===s.Bot.Y&&be.WindDelta===0&&be.OutIdx>=0&&be.Curr.Y>be.Top.Y&&n.ClipperBase.SlopesEqual3(s,be,this.m_UseFullRange)){var re=this.AddOutPt(be,s.Bot);this.AddJoin(ht,re,s.Top)}else if(ae!==null&&ae.Curr.X===s.Bot.X&&ae.Curr.Y===s.Bot.Y&&ae.WindDelta!==0&&ae.OutIdx>=0&&ae.Curr.Y>ae.Top.Y&&n.ClipperBase.SlopesEqual3(s,ae,this.m_UseFullRange)){var re=this.AddOutPt(ae,s.Bot);this.AddJoin(ht,re,s.Top)}}else s=this.UpdateEdgeIntoAEL(s);else s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s)},n.Clipper.prototype.GetNextInAEL=function(s,a){return a===n.Direction.dLeftToRight?s.NextInAEL:s.PrevInAEL},n.Clipper.prototype.IsMinima=function(s){return s!==null&&s.Prev.NextInLML!==s&&s.Next.NextInLML!==s},n.Clipper.prototype.IsMaxima=function(s,a){return s!==null&&s.Top.Y===a&&s.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(s,a){return s.Top.Y===a&&s.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(s){return n.IntPoint.op_Equality(s.Next.Top,s.Top)&&s.Next.NextInLML===null?s.Next:n.IntPoint.op_Equality(s.Prev.Top,s.Top)&&s.Prev.NextInLML===null?s.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(s){var a=this.GetMaximaPair(s);return a===null||a.OutIdx===n.ClipperBase.Skip||a.NextInAEL===a.PrevInAEL&&!n.ClipperBase.IsHorizontal(a)?null:a},n.Clipper.prototype.ProcessIntersections=function(s){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(s),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(s){if(this.m_ActiveEdges!==null){var a=this.m_ActiveEdges;for(this.m_SortedEdges=a;a!==null;)a.PrevInSEL=a.PrevInAEL,a.NextInSEL=a.NextInAEL,a.Curr.X=n.Clipper.TopX(a,s),a=a.NextInAEL;for(var c=!0;c&&this.m_SortedEdges!==null;){for(c=!1,a=this.m_SortedEdges;a.NextInSEL!==null;){var d=a.NextInSEL,m=new n.IntPoint0;if(a.Curr.X>d.Curr.X){this.IntersectPoint(a,d,m),m.Y<s&&(m=new n.IntPoint2(n.Clipper.TopX(a,s),s));var b=new n.IntersectNode;b.Edge1=a,b.Edge2=d,b.Pt.X=m.X,b.Pt.Y=m.Y,n.use_xyz&&(b.Pt.Z=m.Z),this.m_IntersectList.push(b),this.SwapPositionsInSEL(a,d),c=!0}else a=d}if(a.PrevInSEL!==null)a.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(s){return s.Edge1.NextInSEL===s.Edge2||s.Edge1.PrevInSEL===s.Edge2},n.Clipper.IntersectNodeSort=function(s,a){return a.Pt.Y-s.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var s=this.m_IntersectList.length,a=0;a<s;a++){if(!this.EdgesAdjacent(this.m_IntersectList[a])){for(var c=a+1;c<s&&!this.EdgesAdjacent(this.m_IntersectList[c]);)c++;if(c===s)return!1;var d=this.m_IntersectList[a];this.m_IntersectList[a]=this.m_IntersectList[c],this.m_IntersectList[c]=d}this.SwapPositionsInSEL(this.m_IntersectList[a].Edge1,this.m_IntersectList[a].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var s=0,a=this.m_IntersectList.length;s<a;s++){var c=this.m_IntersectList[s];this.IntersectEdges(c.Edge1,c.Edge2,c.Pt),this.SwapPositionsInAEL(c.Edge1,c.Edge2)}this.m_IntersectList.length=0};var _e=function(s){return s<0?Math.ceil(s-.5):Math.round(s)},Re=function(s){return s<0?Math.ceil(s-.5):Math.floor(s+.5)},ce=function(s){return s<0?-Math.round(Math.abs(s)):Math.round(s)},Ae=function(s){return s<0?(s-=.5,s<-2147483648?Math.ceil(s):s|0):(s+=.5,s>2147483647?Math.floor(s):s|0)};r.msie?n.Clipper.Round=_e:r.chromium?n.Clipper.Round=ce:r.safari?n.Clipper.Round=Ae:n.Clipper.Round=Re,n.Clipper.TopX=function(s,a){return a===s.Top.Y?s.Top.X:s.Bot.X+n.Clipper.Round(s.Dx*(a-s.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(s,a,c){c.X=0,c.Y=0;var d,m;if(s.Dx===a.Dx){c.Y=s.Curr.Y,c.X=n.Clipper.TopX(s,c.Y);return}if(s.Delta.X===0)c.X=s.Bot.X,n.ClipperBase.IsHorizontal(a)?c.Y=a.Bot.Y:(m=a.Bot.Y-a.Bot.X/a.Dx,c.Y=n.Clipper.Round(c.X/a.Dx+m));else if(a.Delta.X===0)c.X=a.Bot.X,n.ClipperBase.IsHorizontal(s)?c.Y=s.Bot.Y:(d=s.Bot.Y-s.Bot.X/s.Dx,c.Y=n.Clipper.Round(c.X/s.Dx+d));else{d=s.Bot.X-s.Bot.Y*s.Dx,m=a.Bot.X-a.Bot.Y*a.Dx;var b=(m-d)/(s.Dx-a.Dx);c.Y=n.Clipper.Round(b),Math.abs(s.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.Round(s.Dx*b+d):c.X=n.Clipper.Round(a.Dx*b+m)}if(c.Y<s.Top.Y||c.Y<a.Top.Y){if(s.Top.Y>a.Top.Y)return c.Y=s.Top.Y,c.X=n.Clipper.TopX(a,s.Top.Y),c.X<s.Top.X;c.Y=a.Top.Y,Math.abs(s.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.TopX(s,c.Y):c.X=n.Clipper.TopX(a,c.Y)}c.Y>s.Curr.Y&&(c.Y=s.Curr.Y,Math.abs(s.Dx)>Math.abs(a.Dx)?c.X=n.Clipper.TopX(a,c.Y):c.X=n.Clipper.TopX(s,c.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(s){for(var a=this.m_ActiveEdges;a!==null;){var c=this.IsMaxima(a,s);if(c){var d=this.GetMaximaPairEx(a);c=d===null||!n.ClipperBase.IsHorizontal(d)}if(c){this.StrictlySimple&&this.InsertMaxima(a.Top.X);var m=a.PrevInAEL;this.DoMaxima(a),m===null?a=this.m_ActiveEdges:a=m.NextInAEL}else{if(this.IsIntermediate(a,s)&&n.ClipperBase.IsHorizontal(a.NextInLML)?(a=this.UpdateEdgeIntoAEL(a),a.OutIdx>=0&&this.AddOutPt(a,a.Bot),this.AddEdgeToSEL(a)):(a.Curr.X=n.Clipper.TopX(a,s),a.Curr.Y=s),n.use_xyz&&(a.Top.Y===s?a.Curr.Z=a.Top.Z:a.Bot.Y===s?a.Curr.Z=a.Bot.Z:a.Curr.Z=0),this.StrictlySimple){var m=a.PrevInAEL;if(a.OutIdx>=0&&a.WindDelta!==0&&m!==null&&m.OutIdx>=0&&m.Curr.X===a.Curr.X&&m.WindDelta!==0){var b=new n.IntPoint1(a.Curr);n.use_xyz&&this.SetZ(b,m,a);var P=this.AddOutPt(m,b),V=this.AddOutPt(a,b);this.AddJoin(P,V,b)}}a=a.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,a=this.m_ActiveEdges;a!==null;){if(this.IsIntermediate(a,s)){var P=null;a.OutIdx>=0&&(P=this.AddOutPt(a,a.Top)),a=this.UpdateEdgeIntoAEL(a);var m=a.PrevInAEL,k=a.NextInAEL;if(m!==null&&m.Curr.X===a.Bot.X&&m.Curr.Y===a.Bot.Y&&P!==null&&m.OutIdx>=0&&m.Curr.Y===m.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,m.Curr,m.Top,this.m_UseFullRange)&&a.WindDelta!==0&&m.WindDelta!==0){var V=this.AddOutPt(ePrev2,a.Bot);this.AddJoin(P,V,a.Top)}else if(k!==null&&k.Curr.X===a.Bot.X&&k.Curr.Y===a.Bot.Y&&P!==null&&k.OutIdx>=0&&k.Curr.Y===k.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,k.Curr,k.Top,this.m_UseFullRange)&&a.WindDelta!==0&&k.WindDelta!==0){var V=this.AddOutPt(k,a.Bot);this.AddJoin(P,V,a.Top)}}a=a.NextInAEL}},n.Clipper.prototype.DoMaxima=function(s){var a=this.GetMaximaPairEx(s);if(a===null){s.OutIdx>=0&&this.AddOutPt(s,s.Top),this.DeleteFromAEL(s);return}for(var c=s.NextInAEL;c!==null&&c!==a;)this.IntersectEdges(s,c,s.Top),this.SwapPositionsInAEL(s,c),c=s.NextInAEL;s.OutIdx===-1&&a.OutIdx===-1?(this.DeleteFromAEL(s),this.DeleteFromAEL(a)):s.OutIdx>=0&&a.OutIdx>=0?(s.OutIdx>=0&&this.AddLocalMaxPoly(s,a,s.Top),this.DeleteFromAEL(s),this.DeleteFromAEL(a)):n.use_lines&&s.WindDelta===0?(s.OutIdx>=0&&(this.AddOutPt(s,s.Top),s.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(s),a.OutIdx>=0&&(this.AddOutPt(a,s.Top),a.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(a)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(s){for(var a=0,c=s.length;a<c;a++)s[a].reverse()},n.Clipper.Orientation=function(s){return n.Clipper.Area(s)>=0},n.Clipper.prototype.PointCount=function(s){if(s===null)return 0;var a=0,c=s;do a++,c=c.Next;while(c!==s);return a},n.Clipper.prototype.BuildResult=function(s){n.Clear(s);for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];if(d.Pts!==null){var m=d.Pts.Prev,b=this.PointCount(m);if(!(b<2)){for(var P=new Array(b),V=0;V<b;V++)P[V]=m.Pt,m=m.Prev;s.push(P)}}}},n.Clipper.prototype.BuildResult2=function(s){s.Clear();for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a],m=this.PointCount(d.Pts);if(!(d.IsOpen&&m<2||!d.IsOpen&&m<3)){this.FixHoleLinkage(d);var b=new n.PolyNode;s.m_AllPolys.push(b),d.PolyNode=b,b.m_polygon.length=m;for(var P=d.Pts.Prev,V=0;V<m;V++)b.m_polygon[V]=P.Pt,P=P.Prev}}for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];d.PolyNode!==null&&(d.IsOpen?(d.PolyNode.IsOpen=!0,s.AddChild(d.PolyNode)):d.FirstLeft!==null&&d.FirstLeft.PolyNode!==null?d.FirstLeft.PolyNode.AddChild(d.PolyNode):s.AddChild(d.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(s){for(var a=s.Pts,c=a.Prev;a!==c;)if(a=a.Next,n.IntPoint.op_Equality(a.Pt,a.Prev.Pt)){a===c&&(c=a.Prev);var d=a.Prev;d.Next=a.Next,a.Next.Prev=d,a=d}a===a.Prev&&(s.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(s){var a=null;s.BottomPt=null;for(var c=s.Pts,d=this.PreserveCollinear||this.StrictlySimple;;){if(c.Prev===c||c.Prev===c.Next){s.Pts=null;return}if(n.IntPoint.op_Equality(c.Pt,c.Next.Pt)||n.IntPoint.op_Equality(c.Pt,c.Prev.Pt)||n.ClipperBase.SlopesEqual4(c.Prev.Pt,c.Pt,c.Next.Pt,this.m_UseFullRange)&&(!d||!this.Pt2IsBetweenPt1AndPt3(c.Prev.Pt,c.Pt,c.Next.Pt)))a=null,c.Prev.Next=c.Next,c.Next.Prev=c.Prev,c=c.Prev;else{if(c===a)break;a===null&&(a=c),c=c.Next}}s.Pts=c},n.Clipper.prototype.DupOutPt=function(s,a){var c=new n.OutPt;return c.Pt.X=s.Pt.X,c.Pt.Y=s.Pt.Y,n.use_xyz&&(c.Pt.Z=s.Pt.Z),c.Idx=s.Idx,a?(c.Next=s.Next,c.Prev=s,s.Next.Prev=c,s.Next=c):(c.Prev=s.Prev,c.Next=s,s.Prev.Next=c,s.Prev=c),c},n.Clipper.prototype.GetOverlap=function(s,a,c,d,m){return s<a?c<d?(m.Left=Math.max(s,c),m.Right=Math.min(a,d)):(m.Left=Math.max(s,d),m.Right=Math.min(a,c)):c<d?(m.Left=Math.max(a,c),m.Right=Math.min(s,d)):(m.Left=Math.max(a,d),m.Right=Math.min(s,c)),m.Left<m.Right},n.Clipper.prototype.JoinHorz=function(s,a,c,d,m,b){var P=s.Pt.X>a.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,V=c.Pt.X>d.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(P===V)return!1;if(P===n.Direction.dLeftToRight){for(;s.Next.Pt.X<=m.X&&s.Next.Pt.X>=s.Pt.X&&s.Next.Pt.Y===m.Y;)s=s.Next;b&&s.Pt.X!==m.X&&(s=s.Next),a=this.DupOutPt(s,!b),n.IntPoint.op_Inequality(a.Pt,m)&&(s=a,s.Pt.X=m.X,s.Pt.Y=m.Y,n.use_xyz&&(s.Pt.Z=m.Z),a=this.DupOutPt(s,!b))}else{for(;s.Next.Pt.X>=m.X&&s.Next.Pt.X<=s.Pt.X&&s.Next.Pt.Y===m.Y;)s=s.Next;!b&&s.Pt.X!==m.X&&(s=s.Next),a=this.DupOutPt(s,b),n.IntPoint.op_Inequality(a.Pt,m)&&(s=a,s.Pt.X=m.X,s.Pt.Y=m.Y,n.use_xyz&&(s.Pt.Z=m.Z),a=this.DupOutPt(s,b))}if(V===n.Direction.dLeftToRight){for(;c.Next.Pt.X<=m.X&&c.Next.Pt.X>=c.Pt.X&&c.Next.Pt.Y===m.Y;)c=c.Next;b&&c.Pt.X!==m.X&&(c=c.Next),d=this.DupOutPt(c,!b),n.IntPoint.op_Inequality(d.Pt,m)&&(c=d,c.Pt.X=m.X,c.Pt.Y=m.Y,n.use_xyz&&(c.Pt.Z=m.Z),d=this.DupOutPt(c,!b))}else{for(;c.Next.Pt.X>=m.X&&c.Next.Pt.X<=c.Pt.X&&c.Next.Pt.Y===m.Y;)c=c.Next;!b&&c.Pt.X!==m.X&&(c=c.Next),d=this.DupOutPt(c,b),n.IntPoint.op_Inequality(d.Pt,m)&&(c=d,c.Pt.X=m.X,c.Pt.Y=m.Y,n.use_xyz&&(c.Pt.Z=m.Z),d=this.DupOutPt(c,b))}return P===n.Direction.dLeftToRight===b?(s.Prev=c,c.Next=s,a.Next=d,d.Prev=a):(s.Next=c,c.Prev=s,a.Prev=d,d.Next=a),!0},n.Clipper.prototype.JoinPoints=function(s,a,c){var d=s.OutPt1,m=new n.OutPt,b=s.OutPt2,P=new n.OutPt,V=s.OutPt1.Pt.Y===s.OffPt.Y;if(V&&n.IntPoint.op_Equality(s.OffPt,s.OutPt1.Pt)&&n.IntPoint.op_Equality(s.OffPt,s.OutPt2.Pt)){if(a!==c)return!1;for(m=s.OutPt1.Next;m!==d&&n.IntPoint.op_Equality(m.Pt,s.OffPt);)m=m.Next;var k=m.Pt.Y>s.OffPt.Y;for(P=s.OutPt2.Next;P!==b&&n.IntPoint.op_Equality(P.Pt,s.OffPt);)P=P.Next;var ht=P.Pt.Y>s.OffPt.Y;return k===ht?!1:k?(m=this.DupOutPt(d,!1),P=this.DupOutPt(b,!0),d.Prev=b,b.Next=d,m.Next=P,P.Prev=m,s.OutPt1=d,s.OutPt2=m,!0):(m=this.DupOutPt(d,!0),P=this.DupOutPt(b,!1),d.Next=b,b.Prev=d,m.Prev=P,P.Next=m,s.OutPt1=d,s.OutPt2=m,!0)}else if(V){for(m=d;d.Prev.Pt.Y===d.Pt.Y&&d.Prev!==m&&d.Prev!==b;)d=d.Prev;for(;m.Next.Pt.Y===m.Pt.Y&&m.Next!==d&&m.Next!==b;)m=m.Next;if(m.Next===d||m.Next===b)return!1;for(P=b;b.Prev.Pt.Y===b.Pt.Y&&b.Prev!==P&&b.Prev!==m;)b=b.Prev;for(;P.Next.Pt.Y===P.Pt.Y&&P.Next!==b&&P.Next!==d;)P=P.Next;if(P.Next===b||P.Next===d)return!1;var Dt={Left:null,Right:null};if(!this.GetOverlap(d.Pt.X,m.Pt.X,b.Pt.X,P.Pt.X,Dt))return!1;var bt=Dt.Left,Lt=Dt.Right,re=new n.IntPoint0,xe;return d.Pt.X>=bt&&d.Pt.X<=Lt?(re.X=d.Pt.X,re.Y=d.Pt.Y,n.use_xyz&&(re.Z=d.Pt.Z),xe=d.Pt.X>m.Pt.X):b.Pt.X>=bt&&b.Pt.X<=Lt?(re.X=b.Pt.X,re.Y=b.Pt.Y,n.use_xyz&&(re.Z=b.Pt.Z),xe=b.Pt.X>P.Pt.X):m.Pt.X>=bt&&m.Pt.X<=Lt?(re.X=m.Pt.X,re.Y=m.Pt.Y,n.use_xyz&&(re.Z=m.Pt.Z),xe=m.Pt.X>d.Pt.X):(re.X=P.Pt.X,re.Y=P.Pt.Y,n.use_xyz&&(re.Z=P.Pt.Z),xe=P.Pt.X>b.Pt.X),s.OutPt1=d,s.OutPt2=b,this.JoinHorz(d,m,b,P,re,xe)}else{for(m=d.Next;n.IntPoint.op_Equality(m.Pt,d.Pt)&&m!==d;)m=m.Next;var ae=m.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,m.Pt,s.OffPt,this.m_UseFullRange);if(ae){for(m=d.Prev;n.IntPoint.op_Equality(m.Pt,d.Pt)&&m!==d;)m=m.Prev;if(m.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,m.Pt,s.OffPt,this.m_UseFullRange))return!1}for(P=b.Next;n.IntPoint.op_Equality(P.Pt,b.Pt)&&P!==b;)P=P.Next;var be=P.Pt.Y>b.Pt.Y||!n.ClipperBase.SlopesEqual4(b.Pt,P.Pt,s.OffPt,this.m_UseFullRange);if(be){for(P=b.Prev;n.IntPoint.op_Equality(P.Pt,b.Pt)&&P!==b;)P=P.Prev;if(P.Pt.Y>b.Pt.Y||!n.ClipperBase.SlopesEqual4(b.Pt,P.Pt,s.OffPt,this.m_UseFullRange))return!1}return m===d||P===b||m===P||a===c&&ae===be?!1:ae?(m=this.DupOutPt(d,!1),P=this.DupOutPt(b,!0),d.Prev=b,b.Next=d,m.Next=P,P.Prev=m,s.OutPt1=d,s.OutPt2=m,!0):(m=this.DupOutPt(d,!0),P=this.DupOutPt(b,!1),d.Next=b,b.Prev=d,m.Prev=P,P.Next=m,s.OutPt1=d,s.OutPt2=m,!0)}},n.Clipper.GetBounds=function(s){for(var a=0,c=s.length;a<c&&s[a].length===0;)a++;if(a===c)return new n.IntRect(0,0,0,0);var d=new n.IntRect;for(d.left=s[a][0].X,d.right=d.left,d.top=s[a][0].Y,d.bottom=d.top;a<c;a++)for(var m=0,b=s[a].length;m<b;m++)s[a][m].X<d.left?d.left=s[a][m].X:s[a][m].X>d.right&&(d.right=s[a][m].X),s[a][m].Y<d.top?d.top=s[a][m].Y:s[a][m].Y>d.bottom&&(d.bottom=s[a][m].Y);return d},n.Clipper.prototype.GetBounds2=function(s){var a=s,c=new n.IntRect;for(c.left=s.Pt.X,c.right=s.Pt.X,c.top=s.Pt.Y,c.bottom=s.Pt.Y,s=s.Next;s!==a;)s.Pt.X<c.left&&(c.left=s.Pt.X),s.Pt.X>c.right&&(c.right=s.Pt.X),s.Pt.Y<c.top&&(c.top=s.Pt.Y),s.Pt.Y>c.bottom&&(c.bottom=s.Pt.Y),s=s.Next;return c},n.Clipper.PointInPolygon=function(s,a){var c=0,d=a.length;if(d<3)return 0;for(var m=a[0],b=1;b<=d;++b){var P=b===d?a[0]:a[b];if(P.Y===s.Y&&(P.X===s.X||m.Y===s.Y&&P.X>s.X==m.X<s.X))return-1;if(m.Y<s.Y!=P.Y<s.Y){if(m.X>=s.X)if(P.X>s.X)c=1-c;else{var V=(m.X-s.X)*(P.Y-s.Y)-(P.X-s.X)*(m.Y-s.Y);if(V===0)return-1;V>0==P.Y>m.Y&&(c=1-c)}else if(P.X>s.X){var V=(m.X-s.X)*(P.Y-s.Y)-(P.X-s.X)*(m.Y-s.Y);if(V===0)return-1;V>0==P.Y>m.Y&&(c=1-c)}}m=P}return c},n.Clipper.prototype.PointInPolygon=function(s,a){var c=0,d=a,m=s.X,b=s.Y,P=a.Pt.X,V=a.Pt.Y;do{a=a.Next;var k=a.Pt.X,ht=a.Pt.Y;if(ht===b&&(k===m||V===b&&k>m==P<m))return-1;if(V<b!=ht<b){if(P>=m)if(k>m)c=1-c;else{var Dt=(P-m)*(ht-b)-(k-m)*(V-b);if(Dt===0)return-1;Dt>0==ht>V&&(c=1-c)}else if(k>m){var Dt=(P-m)*(ht-b)-(k-m)*(V-b);if(Dt===0)return-1;Dt>0==ht>V&&(c=1-c)}}P=k,V=ht}while(d!==a);return c},n.Clipper.prototype.Poly2ContainsPoly1=function(s,a){var c=s;do{var d=this.PointInPolygon(c.Pt,a);if(d>=0)return d>0;c=c.Next}while(c!==s);return!0},n.Clipper.prototype.FixupFirstLefts1=function(s,a){for(var c,d,m=0,b=this.m_PolyOuts.length;m<b;m++)c=this.m_PolyOuts[m],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===s&&this.Poly2ContainsPoly1(c.Pts,a.Pts)&&(c.FirstLeft=a)},n.Clipper.prototype.FixupFirstLefts2=function(s,a){for(var c=a.FirstLeft,d,m,b=0,P=this.m_PolyOuts.length;b<P;b++)d=this.m_PolyOuts[b],!(d.Pts===null||d===a||d===s)&&(m=n.Clipper.ParseFirstLeft(d.FirstLeft),!(m!==c&&m!==s&&m!==a)&&(this.Poly2ContainsPoly1(d.Pts,s.Pts)?d.FirstLeft=s:this.Poly2ContainsPoly1(d.Pts,a.Pts)?d.FirstLeft=a:(d.FirstLeft===s||d.FirstLeft===a)&&(d.FirstLeft=c)))},n.Clipper.prototype.FixupFirstLefts3=function(s,a){for(var c,d,m=0,b=this.m_PolyOuts.length;m<b;m++)c=this.m_PolyOuts[m],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===s&&(c.FirstLeft=a)},n.Clipper.ParseFirstLeft=function(s){for(;s!==null&&s.Pts===null;)s=s.FirstLeft;return s},n.Clipper.prototype.JoinCommonEdges=function(){for(var s=0,a=this.m_Joins.length;s<a;s++){var c=this.m_Joins[s],d=this.GetOutRec(c.OutPt1.Idx),m=this.GetOutRec(c.OutPt2.Idx);if(!(d.Pts===null||m.Pts===null)&&!(d.IsOpen||m.IsOpen)){var b;d===m?b=d:this.OutRec1RightOfOutRec2(d,m)?b=m:this.OutRec1RightOfOutRec2(m,d)?b=d:b=this.GetLowermostRec(d,m),this.JoinPoints(c,d,m)&&(d===m?(d.Pts=c.OutPt1,d.BottomPt=null,m=this.CreateOutRec(),m.Pts=c.OutPt2,this.UpdateOutPtIdxs(m),this.Poly2ContainsPoly1(m.Pts,d.Pts)?(m.IsHole=!d.IsHole,m.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts2(m,d),(m.IsHole^this.ReverseSolution)==this.Area$1(m)>0&&this.ReversePolyPtLinks(m.Pts)):this.Poly2ContainsPoly1(d.Pts,m.Pts)?(m.IsHole=d.IsHole,d.IsHole=!m.IsHole,m.FirstLeft=d.FirstLeft,d.FirstLeft=m,this.m_UsingPolyTree&&this.FixupFirstLefts2(d,m),(d.IsHole^this.ReverseSolution)==this.Area$1(d)>0&&this.ReversePolyPtLinks(d.Pts)):(m.IsHole=d.IsHole,m.FirstLeft=d.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(d,m))):(m.Pts=null,m.BottomPt=null,m.Idx=d.Idx,d.IsHole=b.IsHole,b===m&&(d.FirstLeft=m.FirstLeft),m.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts3(m,d)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(s){var a=s.Pts;do a.Idx=s.Idx,a=a.Prev;while(a!==s.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var s=0;s<this.m_PolyOuts.length;){var a=this.m_PolyOuts[s++],c=a.Pts;if(!(c===null||a.IsOpen))do{for(var d=c.Next;d!==a.Pts;){if(n.IntPoint.op_Equality(c.Pt,d.Pt)&&d.Next!==c&&d.Prev!==c){var m=c.Prev,b=d.Prev;c.Prev=b,b.Next=c,d.Prev=m,m.Next=d,a.Pts=c;var P=this.CreateOutRec();P.Pts=d,this.UpdateOutPtIdxs(P),this.Poly2ContainsPoly1(P.Pts,a.Pts)?(P.IsHole=!a.IsHole,P.FirstLeft=a,this.m_UsingPolyTree&&this.FixupFirstLefts2(P,a)):this.Poly2ContainsPoly1(a.Pts,P.Pts)?(P.IsHole=a.IsHole,a.IsHole=!P.IsHole,P.FirstLeft=a.FirstLeft,a.FirstLeft=P,this.m_UsingPolyTree&&this.FixupFirstLefts2(a,P)):(P.IsHole=a.IsHole,P.FirstLeft=a.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(a,P)),d=c}d=d.Next}c=c.Next}while(c!==a.Pts)}},n.Clipper.Area=function(s){if(!Array.isArray(s))return 0;var a=s.length;if(a<3)return 0;for(var c=0,d=0,m=a-1;d<a;++d)c+=(s[m].X+s[d].X)*(s[m].Y-s[d].Y),m=d;return-c*.5},n.Clipper.prototype.Area=function(s){var a=s;if(s===null)return 0;var c=0;do c=c+(s.Prev.Pt.X+s.Pt.X)*(s.Prev.Pt.Y-s.Pt.Y),s=s.Next;while(s!==a);return c*.5},n.Clipper.prototype.Area$1=function(s){return this.Area(s.Pts)},n.Clipper.SimplifyPolygon=function(s,a){var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPath(s,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.SimplifyPolygons=function(s,a){typeof a>"u"&&(a=n.PolyFillType.pftEvenOdd);var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPaths(s,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.DistanceSqrd=function(s,a){var c=s.X-a.X,d=s.Y-a.Y;return c*c+d*d},n.Clipper.DistanceFromLineSqrd=function(s,a,c){var d=a.Y-c.Y,m=c.X-a.X,b=d*a.X+m*a.Y;return b=d*s.X+m*s.Y-b,b*b/(d*d+m*m)},n.Clipper.SlopesNearCollinear=function(s,a,c,d){return Math.abs(s.X-a.X)>Math.abs(s.Y-a.Y)?s.X>a.X==s.X<c.X?n.Clipper.DistanceFromLineSqrd(s,a,c)<d:a.X>s.X==a.X<c.X?n.Clipper.DistanceFromLineSqrd(a,s,c)<d:n.Clipper.DistanceFromLineSqrd(c,s,a)<d:s.Y>a.Y==s.Y<c.Y?n.Clipper.DistanceFromLineSqrd(s,a,c)<d:a.Y>s.Y==a.Y<c.Y?n.Clipper.DistanceFromLineSqrd(a,s,c)<d:n.Clipper.DistanceFromLineSqrd(c,s,a)<d},n.Clipper.PointsAreClose=function(s,a,c){var d=s.X-a.X,m=s.Y-a.Y;return d*d+m*m<=c},n.Clipper.ExcludeOp=function(s){var a=s.Prev;return a.Next=s.Next,s.Next.Prev=a,a.Idx=0,a},n.Clipper.CleanPolygon=function(s,a){typeof a>"u"&&(a=1.415);var c=s.length;if(c===0)return new Array;for(var d=new Array(c),m=0;m<c;++m)d[m]=new n.OutPt;for(var m=0;m<c;++m)d[m].Pt=s[m],d[m].Next=d[(m+1)%c],d[m].Next.Prev=d[m],d[m].Idx=0;for(var b=a*a,P=d[0];P.Idx===0&&P.Next!==P.Prev;)n.Clipper.PointsAreClose(P.Pt,P.Prev.Pt,b)?(P=n.Clipper.ExcludeOp(P),c--):n.Clipper.PointsAreClose(P.Prev.Pt,P.Next.Pt,b)?(n.Clipper.ExcludeOp(P.Next),P=n.Clipper.ExcludeOp(P),c-=2):n.Clipper.SlopesNearCollinear(P.Prev.Pt,P.Pt,P.Next.Pt,b)?(P=n.Clipper.ExcludeOp(P),c--):(P.Idx=1,P=P.Next);c<3&&(c=0);for(var V=new Array(c),m=0;m<c;++m)V[m]=new n.IntPoint1(P.Pt),P=P.Next;return d=null,V},n.Clipper.CleanPolygons=function(s,a){for(var c=new Array(s.length),d=0,m=s.length;d<m;d++)c[d]=n.Clipper.CleanPolygon(s[d],a);return c},n.Clipper.Minkowski=function(s,a,c,d){var m=d?1:0,b=s.length,P=a.length,V=new Array;if(c)for(var k=0;k<P;k++){for(var ht=new Array(b),Dt=0,bt=s.length,Lt=s[Dt];Dt<bt;Dt++,Lt=s[Dt])ht[Dt]=new n.IntPoint2(a[k].X+Lt.X,a[k].Y+Lt.Y);V.push(ht)}else for(var k=0;k<P;k++){for(var ht=new Array(b),Dt=0,bt=s.length,Lt=s[Dt];Dt<bt;Dt++,Lt=s[Dt])ht[Dt]=new n.IntPoint2(a[k].X-Lt.X,a[k].Y-Lt.Y);V.push(ht)}for(var re=new Array,k=0;k<P-1+m;k++)for(var Dt=0;Dt<b;Dt++){var xe=new Array;xe.push(V[k%P][Dt%b]),xe.push(V[(k+1)%P][Dt%b]),xe.push(V[(k+1)%P][(Dt+1)%b]),xe.push(V[k%P][(Dt+1)%b]),n.Clipper.Orientation(xe)||xe.reverse(),re.push(xe)}return re},n.Clipper.MinkowskiSum=function(s,a,c){if(a[0]instanceof Array){for(var m=a,P=new n.Paths,b=new n.Clipper,V=0;V<m.length;++V){var k=n.Clipper.Minkowski(s,m[V],!0,c);if(b.AddPaths(k,n.PolyType.ptSubject,!0),c){var d=n.Clipper.TranslatePath(m[V],s[0]);b.AddPath(d,n.PolyType.ptClip,!0)}}return b.Execute(n.ClipType.ctUnion,P,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),P}else{var d=a,m=n.Clipper.Minkowski(s,d,!0,c),b=new n.Clipper;return b.AddPaths(m,n.PolyType.ptSubject,!0),b.Execute(n.ClipType.ctUnion,m,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),m}},n.Clipper.TranslatePath=function(s,a){for(var c=new n.Path,d=0;d<s.length;d++)c.push(new n.IntPoint2(s[d].X+a.X,s[d].Y+a.Y));return c},n.Clipper.MinkowskiDiff=function(s,a){var c=n.Clipper.Minkowski(s,a,!1,!0),d=new n.Clipper;return d.AddPaths(c,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),c},n.Clipper.PolyTreeToPaths=function(s){var a=new Array;return n.Clipper.AddPolyNodeToPaths(s,n.Clipper.NodeType.ntAny,a),a},n.Clipper.AddPolyNodeToPaths=function(s,a,c){var d=!0;switch(a){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:d=!s.IsOpen;break;default:break}s.m_polygon.length>0&&d&&c.push(s.m_polygon);for(var m=0,b=s.Childs(),P=b.length,V=b[m];m<P;m++,V=b[m])n.Clipper.AddPolyNodeToPaths(V,a,c)},n.Clipper.OpenPathsFromPolyTree=function(s){for(var a=new n.Paths,c=0,d=s.ChildCount();c<d;c++)s.Childs()[c].IsOpen&&a.push(s.Childs()[c].m_polygon);return a},n.Clipper.ClosedPathsFromPolyTree=function(s){var a=new n.Paths;return n.Clipper.AddPolyNodeToPaths(s,n.Clipper.NodeType.ntClosed,a),a},he(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(s,a){typeof s>"u"&&(s=2),typeof a>"u"&&(a=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=s,this.ArcTolerance=a,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(s,a,c){var d=s.length-1;if(!(d<0)){var m=new n.PolyNode;if(m.m_jointype=a,m.m_endtype=c,c===n.EndType.etClosedLine||c===n.EndType.etClosedPolygon)for(;d>0&&n.IntPoint.op_Equality(s[0],s[d]);)d--;m.m_polygon.push(s[0]);for(var b=0,P=0,V=1;V<=d;V++)n.IntPoint.op_Inequality(m.m_polygon[b],s[V])&&(b++,m.m_polygon.push(s[V]),(s[V].Y>m.m_polygon[P].Y||s[V].Y===m.m_polygon[P].Y&&s[V].X<m.m_polygon[P].X)&&(P=b));if(!(c===n.EndType.etClosedPolygon&&b<2)&&(this.m_polyNodes.AddChild(m),c===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,P);else{var k=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(m.m_polygon[P].Y>k.Y||m.m_polygon[P].Y===k.Y&&m.m_polygon[P].X<k.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,P))}}},n.ClipperOffset.prototype.AddPaths=function(s,a,c){for(var d=0,m=s.length;d<m;d++)this.AddPath(s[d],a,c)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var s=0;s<this.m_polyNodes.ChildCount();s++){var a=this.m_polyNodes.Childs()[s];(a.m_endtype===n.EndType.etClosedPolygon||a.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(a.m_polygon))&&a.m_polygon.reverse()}else for(var s=0;s<this.m_polyNodes.ChildCount();s++){var a=this.m_polyNodes.Childs()[s];a.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(a.m_polygon)&&a.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(s,a){var c=a.X-s.X,d=a.Y-s.Y;if(c===0&&d===0)return new n.DoublePoint2(0,0);var m=1/Math.sqrt(c*c+d*d);return c*=m,d*=m,new n.DoublePoint2(d,-c)},n.ClipperOffset.prototype.DoOffset=function(s){if(this.m_destPolys=new Array,this.m_delta=s,n.ClipperBase.near_zero(s)){for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];c.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(c.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var d;this.ArcTolerance<=0?d=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(s)*n.ClipperOffset.def_arc_tolerance?d=Math.abs(s)*n.ClipperOffset.def_arc_tolerance:d=this.ArcTolerance;var m=3.14159265358979/Math.acos(1-d/Math.abs(s));this.m_sin=Math.sin(n.ClipperOffset.two_pi/m),this.m_cos=Math.cos(n.ClipperOffset.two_pi/m),this.m_StepsPerRad=m/n.ClipperOffset.two_pi,s<0&&(this.m_sin=-this.m_sin);for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];this.m_srcPoly=c.m_polygon;var b=this.m_srcPoly.length;if(!(b===0||s<=0&&(b<3||c.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,b===1){if(c.m_jointype===n.JoinType.jtRound)for(var P=1,V=0,k=1;k<=m;k++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+P*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+V*s)));var ht=P;P=P*this.m_cos-this.m_sin*V,V=ht*this.m_sin+V*this.m_cos}else for(var P=-1,V=-1,k=0;k<4;++k)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+P*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+V*s))),P<0?P=1:V<0?V=1:P=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var k=0;k<b-1;k++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[k],this.m_srcPoly[k+1]));if(c.m_endtype===n.EndType.etClosedLine||c.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[b-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[b-2])),c.m_endtype===n.EndType.etClosedPolygon){for(var Dt=b-1,k=0;k<b;k++)Dt=this.OffsetPoint(k,Dt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(c.m_endtype===n.EndType.etClosedLine){for(var Dt=b-1,k=0;k<b;k++)Dt=this.OffsetPoint(k,Dt,c.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var bt=this.m_normals[b-1],k=b-1;k>0;k--)this.m_normals[k]=new n.DoublePoint2(-this.m_normals[k-1].X,-this.m_normals[k-1].Y);this.m_normals[0]=new n.DoublePoint2(-bt.X,-bt.Y),Dt=0;for(var k=b-1;k>=0;k--)Dt=this.OffsetPoint(k,Dt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var Dt=0,k=1;k<b-1;++k)Dt=this.OffsetPoint(k,Dt,c.m_jointype);var Lt;if(c.m_endtype===n.EndType.etOpenButt){var k=b-1;Lt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[k].X+this.m_normals[k].X*s),n.ClipperOffset.Round(this.m_srcPoly[k].Y+this.m_normals[k].Y*s)),this.m_destPoly.push(Lt),Lt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[k].X-this.m_normals[k].X*s),n.ClipperOffset.Round(this.m_srcPoly[k].Y-this.m_normals[k].Y*s)),this.m_destPoly.push(Lt)}else{var k=b-1;Dt=b-2,this.m_sinA=0,this.m_normals[k]=new n.DoublePoint2(-this.m_normals[k].X,-this.m_normals[k].Y),c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(k,Dt):this.DoRound(k,Dt)}for(var k=b-1;k>0;k--)this.m_normals[k]=new n.DoublePoint2(-this.m_normals[k-1].X,-this.m_normals[k-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),Dt=b-1;for(var k=Dt-1;k>0;--k)Dt=this.OffsetPoint(k,Dt,c.m_jointype);c.m_endtype===n.EndType.etOpenButt?(Lt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*s)),this.m_destPoly.push(Lt),Lt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*s),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*s)),this.m_destPoly.push(Lt)):(Dt=1,this.m_sinA=0,c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var s=arguments,a=s[0]instanceof n.PolyTree;if(a){var c=s[0],d=s[1];c.Clear(),this.FixOrientations(),this.DoOffset(d);var m=new n.Clipper(0);if(m.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var b=n.Clipper.GetBounds(this.m_destPolys),P=new n.Path;if(P.push(new n.IntPoint2(b.left-10,b.bottom+10)),P.push(new n.IntPoint2(b.right+10,b.bottom+10)),P.push(new n.IntPoint2(b.right+10,b.top-10)),P.push(new n.IntPoint2(b.left-10,b.top-10)),m.AddPath(P,n.PolyType.ptSubject,!0),m.ReverseSolution=!0,m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.ChildCount()===1&&c.Childs()[0].ChildCount()>0){var V=c.Childs()[0];c.Childs()[0]=V.Childs()[0],c.Childs()[0].m_Parent=c;for(var k=1;k<V.ChildCount();k++)c.AddChild(V.Childs()[k])}else c.Clear()}}else{var c=s[0],d=s[1];n.Clear(c),this.FixOrientations(),this.DoOffset(d);var m=new n.Clipper(0);if(m.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var b=n.Clipper.GetBounds(this.m_destPolys),P=new n.Path;P.push(new n.IntPoint2(b.left-10,b.bottom+10)),P.push(new n.IntPoint2(b.right+10,b.bottom+10)),P.push(new n.IntPoint2(b.right+10,b.top-10)),P.push(new n.IntPoint2(b.left-10,b.top-10)),m.AddPath(P,n.PolyType.ptSubject,!0),m.ReverseSolution=!0,m.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.length>0&&c.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(s,a,c){if(this.m_sinA=this.m_normals[a].X*this.m_normals[s].Y-this.m_normals[s].X*this.m_normals[a].Y,Math.abs(this.m_sinA*this.m_delta)<1){var d=this.m_normals[a].X*this.m_normals[s].X+this.m_normals[s].Y*this.m_normals[a].Y;if(d>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[a].Y*this.m_delta))),a}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[a].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[s])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)));else switch(c){case n.JoinType.jtMiter:{var m=1+(this.m_normals[s].X*this.m_normals[a].X+this.m_normals[s].Y*this.m_normals[a].Y);m>=this.m_miterLim?this.DoMiter(s,a,m):this.DoSquare(s,a);break}case n.JoinType.jtSquare:this.DoSquare(s,a);break;case n.JoinType.jtRound:this.DoRound(s,a);break}return a=s,a},n.ClipperOffset.prototype.DoSquare=function(s,a){var c=Math.tan(Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[s].X+this.m_normals[a].Y*this.m_normals[s].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[a].X-this.m_normals[a].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[a].Y+this.m_normals[a].X*c)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_delta*(this.m_normals[s].X+this.m_normals[s].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_delta*(this.m_normals[s].Y-this.m_normals[s].X*c))))},n.ClipperOffset.prototype.DoMiter=function(s,a,c){var d=this.m_delta/c;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+(this.m_normals[a].X+this.m_normals[s].X)*d),n.ClipperOffset.Round(this.m_srcPoly[s].Y+(this.m_normals[a].Y+this.m_normals[s].Y)*d)))},n.ClipperOffset.prototype.DoRound=function(s,a){for(var c=Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[s].X+this.m_normals[a].Y*this.m_normals[s].Y),d=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(c))),1),m=this.m_normals[a].X,b=this.m_normals[a].Y,P,V=0;V<d;++V)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+m*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+b*this.m_delta))),P=m,m=m*this.m_cos-this.m_sin*b,b=P*this.m_sin+b*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[s].X+this.m_normals[s].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[s].Y+this.m_normals[s].Y*this.m_delta)))},n.Error=function(s){try{throw new Error(s)}catch(a){alert(a.message)}},n.JS={},n.JS.AreaOfPolygon=function(s,a){return a||(a=1),n.Clipper.Area(s)/(a*a)},n.JS.AreaOfPolygons=function(s,a){a||(a=1);for(var c=0,d=0;d<s.length;d++)c+=n.Clipper.Area(s[d]);return c/(a*a)},n.JS.BoundsOfPath=function(s,a){return n.JS.BoundsOfPaths([s],a)},n.JS.BoundsOfPaths=function(s,a){a||(a=1);var c=n.Clipper.GetBounds(s);return c.left/=a,c.bottom/=a,c.right/=a,c.top/=a,c},n.JS.Clean=function(d,a){if(!(d instanceof Array))return[];var c=d[0]instanceof Array,d=n.JS.Clone(d);if(typeof a!="number"||a===null)return n.Error("Delta is not a number in Clean()."),d;if(d.length===0||d.length===1&&d[0].length===0||a<0)return d;c||(d=[d]);for(var m=d.length,b,P,V,k,ht,Dt,bt,Lt=[],re=0;re<m;re++)if(P=d[re],b=P.length,b!==0){if(b<3){V=P,Lt.push(V);continue}for(V=P,k=a*a,ht=P[0],Dt=1,bt=1;bt<b;bt++)(P[bt].X-ht.X)*(P[bt].X-ht.X)+(P[bt].Y-ht.Y)*(P[bt].Y-ht.Y)<=k||(V[Dt]=P[bt],ht=P[bt],Dt++);ht=P[Dt-1],(P[0].X-ht.X)*(P[0].X-ht.X)+(P[0].Y-ht.Y)*(P[0].Y-ht.Y)<=k&&Dt--,Dt<b&&V.splice(Dt,b-Dt),V.length&&Lt.push(V)}return!c&&Lt.length?Lt=Lt[0]:!c&&Lt.length===0?Lt=[]:c&&Lt.length===0&&(Lt=[[]]),Lt},n.JS.Clone=function(s){if(!(s instanceof Array))return[];if(s.length===0)return[];if(s.length===1&&s[0].length===0)return[[]];var a=s[0]instanceof Array;a||(s=[s]);var c=s.length,d,m,b,P,V=new Array(c);for(m=0;m<c;m++){for(d=s[m].length,P=new Array(d),b=0;b<d;b++)P[b]={X:s[m][b].X,Y:s[m][b].Y};V[m]=P}return a||(V=V[0]),V},n.JS.Lighten=function(s,a){if(!(s instanceof Array))return[];if(typeof a!="number"||a===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(s);if(s.length===0||s.length===1&&s[0].length===0||a<0)return n.JS.Clone(s);var c=s[0]instanceof Array;c||(s=[s]);var d,m,b,P,V,k,ht,Dt,bt,Lt,re,xe,ae,be,He,Tn,fs,Kf=s.length,$f=a*a,ds=[];for(d=0;d<Kf;d++)if(b=s[d],k=b.length,k!==0){for(P=0;P<1e6;P++){for(V=[],k=b.length,b[k-1].X!==b[0].X||b[k-1].Y!==b[0].Y?(xe=1,b.push({X:b[0].X,Y:b[0].Y}),k=b.length):xe=0,re=[],m=0;m<k-2;m++)ht=b[m],bt=b[m+1],Dt=b[m+2],Tn=ht.X,fs=ht.Y,ae=Dt.X-Tn,be=Dt.Y-fs,(ae!==0||be!==0)&&(He=((bt.X-Tn)*ae+(bt.Y-fs)*be)/(ae*ae+be*be),He>1?(Tn=Dt.X,fs=Dt.Y):He>0&&(Tn+=ae*He,fs+=be*He)),ae=bt.X-Tn,be=bt.Y-fs,Lt=ae*ae+be*be,Lt<=$f&&(re[m+1]=1,m++);for(V.push({X:b[0].X,Y:b[0].Y}),m=1;m<k-1;m++)re[m]||V.push({X:b[m].X,Y:b[m].Y});if(V.push({X:b[k-1].X,Y:b[k-1].Y}),xe&&b.pop(),re.length)b=V;else break}k=V.length,V[k-1].X===V[0].X&&V[k-1].Y===V[0].Y&&V.pop(),V.length>2&&ds.push(V)}return c||(ds=ds[0]),typeof ds>"u"&&(ds=[]),ds},n.JS.PerimeterOfPath=function(s,a,c){if(typeof s>"u")return 0;var d=Math.sqrt,m=0,b,P,V=0,k=0,ht=0,Dt=0,bt=s.length;if(bt<2)return 0;for(a&&(s[bt]=s[0],bt++);--bt;)b=s[bt],V=b.X,k=b.Y,P=s[bt-1],ht=P.X,Dt=P.Y,m+=d((V-ht)*(V-ht)+(k-Dt)*(k-Dt));return a&&s.pop(),m/c},n.JS.PerimeterOfPaths=function(s,a,c){c||(c=1);for(var d=0,m=0;m<s.length;m++)d+=n.JS.PerimeterOfPath(s[m],a,c);return d},n.JS.ScaleDownPath=function(s,a){var c,d;for(a||(a=1),c=s.length;c--;)d=s[c],d.X=d.X/a,d.Y=d.Y/a},n.JS.ScaleDownPaths=function(s,a){var c,d,m;for(a||(a=1),c=s.length;c--;)for(d=s[c].length;d--;)m=s[c][d],m.X=m.X/a,m.Y=m.Y/a},n.JS.ScaleUpPath=function(s,a){var c,d,m=Math.round;for(a||(a=1),c=s.length;c--;)d=s[c],d.X=m(d.X*a),d.Y=m(d.Y*a)},n.JS.ScaleUpPaths=function(s,a){var c,d,m,b=Math.round;for(a||(a=1),c=s.length;c--;)for(d=s[c].length;d--;)m=s[c][d],m.X=b(m.X*a),m.Y=b(m.Y*a)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(s,a){var c=new n.ExPolygon;c.outer=s.Contour();var d=s.Childs(),m=d.length;c.holes=new Array(m);var b,P,V,k,ht,Dt;for(V=0;V<m;V++)for(b=d[V],c.holes[V]=b.Contour(),k=0,ht=b.Childs(),Dt=ht.length;k<Dt;k++)P=ht[k],n.JS.AddOuterPolyNodeToExPolygons(P,a);a.push(c)},n.JS.ExPolygonsToPaths=function(s){var a,c,d,m,b=new n.Paths;for(a=0,d=s.length;a<d;a++)for(b.push(s[a].outer),c=0,m=s[a].holes.length;c<m;c++)b.push(s[a].holes[c]);return b},n.JS.PolyTreeToExPolygons=function(s){var a=new n.ExPolygons,c,d,m,b;for(d=0,m=s.Childs(),b=m.length;d<b;d++)c=m[d],n.JS.AddOuterPolyNodeToExPolygons(c,a);return a}})()});var Ui={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ou=0,Ac=1,au=2;var Qi=1,lu=2,Ws=3,si=0,rn=1,on=2,vi=0,Ys=1,Ec=2,Pc=3,Cc=4,Aa=5;var ts=100,cu=101,hu=102,uu=103,fu=104,du=200,es=201,pu=202,mu=203,Ic=204,Rc=205,gu=206,_u=207,xu=208,yu=209,vu=210,Mu=211,Su=212,bu=213,Tu=214,qo=0,Zo=1,Jo=2,Cs=3,Ko=4,$o=5,jo=6,Qo=7,Ea=0,wu=1,Au=2,ri=0,Lc=1,Dc=2,Nc=3,Oc=4,Fc=5,Uc=6,Xr=7;var Bc=300,Mi=301,zi=302,Wr=303,Yr=304,Ii=1e3,$n=1001,ta=1002,Ye=1003,Pa=1004;var zc=1005;var dn=1006,Eu=1007;var ns=1008;var vn=1009,kc=1010,Gc=1011,qs=1012,Ca=1013,Wn=1014,Mn=1015,Dn=1016,Ia=1017,Ra=1018,is=1020,Vc=35902,Hc=35899,Xc=1021,Wc=1022,Yn=1023,Qn=1026,oi=1027,La=1028,Da=1029,ki=1030,Na=1031;var Oa=1033,qr=33776,Zr=33777,Jr=33778,Kr=33779,Fa=35840,Ua=35841,Ba=35842,za=35843,ka=36196,Ga=37492,Va=37496,Ha=37488,Xa=37489,$r=37490,Wa=37491,Ya=37808,qa=37809,Za=37810,Ja=37811,Ka=37812,$a=37813,ja=37814,Qa=37815,tl=37816,el=37817,nl=37818,il=37819,sl=37820,rl=37821,ol=36492,al=36494,ll=36495,cl=36283,hl=36284,jr=36285,ul=36286;var pr=2300,ea=2301,Wo=2302,pc=2303,mc=2400,gc=2401,_c=2402;var Pu=3200;var Qr=0,Cu=1,Si="",$e="srgb",mr="srgb-linear",gr="linear",Be="srgb";var Yo=7680;var Iu=519,Ru=512,Lu=513,Du=514,Yc=515,Nu=516,Ou=517,qc=518,Zc=519,Fu=35044;var Jc="300 es",On=2e3,Is=2001;function rd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var od={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(od.Float16Array=Float16Array);function ad(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _r(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uu(){let n=_r("canvas");return n.style.display="block",n}var bh={},Rs=null;function Kc(...n){let t="THREE."+n.shift();Rs?Rs("log",t,...n):console.log(t,...n)}function Bu(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ye(...n){n=Bu(n);let t="THREE."+n.shift();if(Rs)Rs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ge(...n){n=Bu(n);let t="THREE."+n.shift();if(Rs)Rs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function jn(...n){let t=n.join(" ");t in bh||(bh[t]=!0,ye(...n))}function zu(n,t,e){return new Promise(function(i,r){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}var ku={[qo]:qo,[Jo]:jo,[Ko]:Ko,[Cs]:$o,[Zo]:Zo,[jo]:Jo,[Qo]:Qo,[$o]:Cs},Vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let o=r.indexOf(e);o!==-1&&r.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let o=0,l=r.length;o<l;o++)r[o].call(this,t);t.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Th=1234567,hr=Math.PI/180,Ls=180/Math.PI;function ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[t&255]+an[t>>8&255]+"-"+an[t>>16&15|64]+an[t>>24&255]+"-"+an[e&63|128]+an[e>>8&255]+"-"+an[e>>16&255]+an[e>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function $c(n,t){return(n%t+t)%t}function ld(n,t,e,i,r){return i+(n-t)*(r-i)/(e-t)}function cd(n,t,e){return n!==t?(e-n)/(t-n):0}function ur(n,t,e){return(1-e)*n+e*t}function hd(n,t,e,i){return ur(n,t,1-Math.exp(-e*i))}function ud(n,t=1){return t-Math.abs($c(n,t*2)-t)}function fd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function dd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function pd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function md(n,t){return n+Math.random()*(t-n)}function gd(n){return n*(.5-Math.random())}function _d(n){n!==void 0&&(Th=n);let t=Th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xd(n){return n*hr}function yd(n){return n*Ls}function vd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Md(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function to(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Sd(n,t,e,i,r){let o=Math.cos,l=Math.sin,h=o(e/2),u=l(e/2),f=o((t+i)/2),p=l((t+i)/2),g=o((t-i)/2),_=l((t-i)/2),x=o((i-t)/2),y=l((i-t)/2);switch(r){case"XYX":n.set(h*p,u*g,u*_,h*f);break;case"YZY":n.set(u*_,h*p,u*g,h*f);break;case"ZXZ":n.set(u*g,u*_,h*p,h*f);break;case"XZX":n.set(h*p,u*y,u*x,h*f);break;case"YXY":n.set(u*x,h*p,u*y,h*f);break;case"ZYZ":n.set(u*y,u*x,h*p,h*f);break;default:ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function jc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Vu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var fl={DEG2RAD:hr,RAD2DEG:Ls,generateUUID:ss,clamp:we,euclideanModulo:$c,mapLinear:ld,inverseLerp:cd,lerp:ur,damp:hd,pingpong:ud,smoothstep:fd,smootherstep:dd,randInt:pd,randFloat:md,randFloatSpread:gd,seededRandom:_d,degToRad:xd,radToDeg:yd,isPowerOfTwo:vd,ceilPowerOfTwo:Md,floorPowerOfTwo:to,setQuaternionFromProperEuler:Sd,normalize:Vu,denormalize:Gu},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),o=this.x-t.x,l=this.y-t.y;return this.x=o*i-l*r+t.x,this.y=o*r+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,o,l,h){let u=i[r+0],f=i[r+1],p=i[r+2],g=i[r+3],_=o[l+0],x=o[l+1],y=o[l+2],w=o[l+3];if(g!==w||u!==_||f!==x||p!==y){let M=u*_+f*x+p*y+g*w;M<0&&(_=-_,x=-x,y=-y,w=-w,M=-M);let v=1-h;if(M<.9995){let I=Math.acos(M),N=Math.sin(I);v=Math.sin(v*I)/N,h=Math.sin(h*I)/N,u=u*v+_*h,f=f*v+x*h,p=p*v+y*h,g=g*v+w*h}else{u=u*v+_*h,f=f*v+x*h,p=p*v+y*h,g=g*v+w*h;let I=1/Math.sqrt(u*u+f*f+p*p+g*g);u*=I,f*=I,p*=I,g*=I}}t[e]=u,t[e+1]=f,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,r,o,l){let h=i[r],u=i[r+1],f=i[r+2],p=i[r+3],g=o[l],_=o[l+1],x=o[l+2],y=o[l+3];return t[e]=h*y+p*g+u*x-f*_,t[e+1]=u*y+p*_+f*g-h*x,t[e+2]=f*y+p*x+h*_-u*g,t[e+3]=p*y-h*g-u*_-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,o=t._z,l=t._order,h=Math.cos,u=Math.sin,f=h(i/2),p=h(r/2),g=h(o/2),_=u(i/2),x=u(r/2),y=u(o/2);switch(l){case"XYZ":this._x=_*p*g+f*x*y,this._y=f*x*g-_*p*y,this._z=f*p*y+_*x*g,this._w=f*p*g-_*x*y;break;case"YXZ":this._x=_*p*g+f*x*y,this._y=f*x*g-_*p*y,this._z=f*p*y-_*x*g,this._w=f*p*g+_*x*y;break;case"ZXY":this._x=_*p*g-f*x*y,this._y=f*x*g+_*p*y,this._z=f*p*y+_*x*g,this._w=f*p*g-_*x*y;break;case"ZYX":this._x=_*p*g-f*x*y,this._y=f*x*g+_*p*y,this._z=f*p*y-_*x*g,this._w=f*p*g+_*x*y;break;case"YZX":this._x=_*p*g+f*x*y,this._y=f*x*g+_*p*y,this._z=f*p*y-_*x*g,this._w=f*p*g-_*x*y;break;case"XZY":this._x=_*p*g-f*x*y,this._y=f*x*g-_*p*y,this._z=f*p*y+_*x*g,this._w=f*p*g+_*x*y;break;default:ye("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],o=e[8],l=e[1],h=e[5],u=e[9],f=e[2],p=e[6],g=e[10],_=i+h+g;if(_>0){let x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(p-u)*x,this._y=(o-f)*x,this._z=(l-r)*x}else if(i>h&&i>g){let x=2*Math.sqrt(1+i-h-g);this._w=(p-u)/x,this._x=.25*x,this._y=(r+l)/x,this._z=(o+f)/x}else if(h>g){let x=2*Math.sqrt(1+h-i-g);this._w=(o-f)/x,this._x=(r+l)/x,this._y=.25*x,this._z=(u+p)/x}else{let x=2*Math.sqrt(1+g-i-h);this._w=(l-r)/x,this._x=(o+f)/x,this._y=(u+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,h=e._x,u=e._y,f=e._z,p=e._w;return this._x=i*p+l*h+r*f-o*u,this._y=r*p+l*u+o*h-i*f,this._z=o*p+l*f+i*u-r*h,this._w=l*p-i*h-r*u-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,o=t._z,l=t._w,h=this.dot(t);h<0&&(i=-i,r=-r,o=-o,l=-l,h=-h);let u=1-e;if(h<.9995){let f=Math.acos(h),p=Math.sin(f);u=Math.sin(u*f)/p,e=Math.sin(e*f)/p,this._x=this._x*u+i*e,this._y=this._y*u+r*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this._onChangeCallback()}else this._x=this._x*u+i*e,this._y=this._y*u+r*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*r,this.y=o[1]*e+o[4]*i+o[7]*r,this.z=o[2]*e+o[5]*i+o[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=t.elements,l=1/(o[3]*e+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*r+o[12])*l,this.y=(o[1]*e+o[5]*i+o[9]*r+o[13])*l,this.z=(o[2]*e+o[6]*i+o[10]*r+o[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,o=t.x,l=t.y,h=t.z,u=t.w,f=2*(l*r-h*i),p=2*(h*e-o*r),g=2*(o*i-l*e);return this.x=e+u*f+l*g-h*p,this.y=i+u*p+h*f-o*g,this.z=r+u*g+o*p-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*r,this.y=o[1]*e+o[5]*i+o[9]*r,this.z=o[2]*e+o[6]*i+o[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,o=t.z,l=e.x,h=e.y,u=e.z;return this.x=r*u-o*h,this.y=o*l-i*u,this.z=i*h-r*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hl.copy(this).projectOnVector(t),this.sub(Hl)}reflect(t){return this.sub(Hl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hl=new X,wh=new pn,Te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,r,o,l,h,u,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,h,u,f)}set(t,e,i,r,o,l,h,u,f){let p=this.elements;return p[0]=t,p[1]=r,p[2]=h,p[3]=e,p[4]=o,p[5]=u,p[6]=i,p[7]=l,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],h=i[3],u=i[6],f=i[1],p=i[4],g=i[7],_=i[2],x=i[5],y=i[8],w=r[0],M=r[3],v=r[6],I=r[1],N=r[4],R=r[7],D=r[2],A=r[5],S=r[8];return o[0]=l*w+h*I+u*D,o[3]=l*M+h*N+u*A,o[6]=l*v+h*R+u*S,o[1]=f*w+p*I+g*D,o[4]=f*M+p*N+g*A,o[7]=f*v+p*R+g*S,o[2]=_*w+x*I+y*D,o[5]=_*M+x*N+y*A,o[8]=_*v+x*R+y*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],h=t[5],u=t[6],f=t[7],p=t[8];return e*l*p-e*h*f-i*o*p+i*h*u+r*o*f-r*l*u}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],h=t[5],u=t[6],f=t[7],p=t[8],g=p*l-h*f,_=h*u-p*o,x=f*o-l*u,y=e*g+i*_+r*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/y;return t[0]=g*w,t[1]=(r*f-p*i)*w,t[2]=(h*i-r*l)*w,t[3]=_*w,t[4]=(p*e-r*u)*w,t[5]=(r*o-h*e)*w,t[6]=x*w,t[7]=(i*u-f*e)*w,t[8]=(l*e-i*o)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,o,l,h){let u=Math.cos(o),f=Math.sin(o);return this.set(i*u,i*f,-i*(u*l+f*h)+l+t,-r*f,r*u,-r*(-f*l+u*h)+h+e,0,0,1),this}scale(t,e){return jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new Te,Ah=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bd(){let n={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(r,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Be&&(r.r=gi(r.r),r.g=gi(r.g),r.b=gi(r.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Be&&(r.r=Ps(r.r),r.g=Ps(r.g),r.b=Ps(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Si?gr:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,l){return r.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mr]:{primaries:t,whitePoint:i,transfer:gr,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}var Le=bd();function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ps,na=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ps===void 0&&(ps=_r("canvas")),ps.width=t.width,ps.height=t.height;let r=ps.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=ps}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),o=r.data;for(let l=0;l<o.length;l++)o[l]=gi(o[l]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Td=0,Ds=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let l=0,h=r.length;l<h;l++)r[l].isDataTexture?o.push(Wl(r[l].image)):o.push(Wl(r[l]))}else o=Wl(r);i.url=o}return e||(t.images[this.uuid]=i),i}};function Wl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?na.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ye("Texture: Unable to serialize Texture."),{})}var wd=0,Yl=new X,mn=class n extends Vn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$n,r=$n,o=dn,l=ns,h=Yn,u=vn,f=n.DEFAULT_ANISOTROPY,p=Si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ss(),this.name="",this.source=new Ds(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=u,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ye(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ye(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Bc;mn.DEFAULT_ANISOTROPY=1;var ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,o=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*r+l[12]*o,this.y=l[1]*e+l[5]*i+l[9]*r+l[13]*o,this.z=l[2]*e+l[6]*i+l[10]*r+l[14]*o,this.w=l[3]*e+l[7]*i+l[11]*r+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,r,o,u=t.elements,f=u[0],p=u[4],g=u[8],_=u[1],x=u[5],y=u[9],w=u[2],M=u[6],v=u[10];if(Math.abs(p-_)<.01&&Math.abs(g-w)<.01&&Math.abs(y-M)<.01){if(Math.abs(p+_)<.1&&Math.abs(g+w)<.1&&Math.abs(y+M)<.1&&Math.abs(f+x+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(f+1)/2,R=(x+1)/2,D=(v+1)/2,A=(p+_)/4,S=(g+w)/4,C=(y+M)/4;return N>R&&N>D?N<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(N),r=A/i,o=S/i):R>D?R<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(R),i=A/r,o=C/r):D<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(D),i=S/o,r=C/o),this.set(i,r,o,e),this}let I=Math.sqrt((M-y)*(M-y)+(g-w)*(g-w)+(_-p)*(_-p));return Math.abs(I)<.001&&(I=1),this.x=(M-y)/I,this.y=(g-w)/I,this.z=(_-p)/I,this.w=Math.acos((f+x+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends Vn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e),this.textures=[];let r=i.count;for(let o=0;o<r;o++)this.textures[o]=new mn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++){let h=this.textures[o],u=h.images?h.images[0]:h.image;u.width=t,u.height=e,u.depth=i,h.isData3DTexture!==!0&&(h.isArrayTexture=u.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=t,r.image.height=e,r.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ds(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends ia{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xr=class extends mn{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends mn{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ne=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,r,o,l,h,u,f,p,g,_,x,y,w,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,o,l,h,u,f,p,g,_,x,y,w,M)}set(t,e,i,r,o,l,h,u,f,p,g,_,x,y,w,M){let v=this.elements;return v[0]=t,v[4]=e,v[8]=i,v[12]=r,v[1]=o,v[5]=l,v[9]=h,v[13]=u,v[2]=f,v[6]=p,v[10]=g,v[14]=_,v[3]=x,v[7]=y,v[11]=w,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/ms.setFromMatrixColumn(t,0).length(),o=1/ms.setFromMatrixColumn(t,1).length(),l=1/ms.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,o=t.z,l=Math.cos(i),h=Math.sin(i),u=Math.cos(r),f=Math.sin(r),p=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let _=l*p,x=l*g,y=h*p,w=h*g;e[0]=u*p,e[4]=-u*g,e[8]=f,e[1]=x+y*f,e[5]=_-w*f,e[9]=-h*u,e[2]=w-_*f,e[6]=y+x*f,e[10]=l*u}else if(t.order==="YXZ"){let _=u*p,x=u*g,y=f*p,w=f*g;e[0]=_+w*h,e[4]=y*h-x,e[8]=l*f,e[1]=l*g,e[5]=l*p,e[9]=-h,e[2]=x*h-y,e[6]=w+_*h,e[10]=l*u}else if(t.order==="ZXY"){let _=u*p,x=u*g,y=f*p,w=f*g;e[0]=_-w*h,e[4]=-l*g,e[8]=y+x*h,e[1]=x+y*h,e[5]=l*p,e[9]=w-_*h,e[2]=-l*f,e[6]=h,e[10]=l*u}else if(t.order==="ZYX"){let _=l*p,x=l*g,y=h*p,w=h*g;e[0]=u*p,e[4]=y*f-x,e[8]=_*f+w,e[1]=u*g,e[5]=w*f+_,e[9]=x*f-y,e[2]=-f,e[6]=h*u,e[10]=l*u}else if(t.order==="YZX"){let _=l*u,x=l*f,y=h*u,w=h*f;e[0]=u*p,e[4]=w-_*g,e[8]=y*g+x,e[1]=g,e[5]=l*p,e[9]=-h*p,e[2]=-f*p,e[6]=x*g+y,e[10]=_-w*g}else if(t.order==="XZY"){let _=l*u,x=l*f,y=h*u,w=h*f;e[0]=u*p,e[4]=-g,e[8]=f*p,e[1]=_*g+w,e[5]=l*p,e[9]=x*g-y,e[2]=y*g-x,e[6]=h*p,e[10]=w*g+_}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Ed)}lookAt(t,e,i){let r=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ai.crossVectors(i,wn),Ai.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ai.crossVectors(i,wn)),Ai.normalize(),_o.crossVectors(wn,Ai),r[0]=Ai.x,r[4]=_o.x,r[8]=wn.x,r[1]=Ai.y,r[5]=_o.y,r[9]=wn.y,r[2]=Ai.z,r[6]=_o.z,r[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,o=this.elements,l=i[0],h=i[4],u=i[8],f=i[12],p=i[1],g=i[5],_=i[9],x=i[13],y=i[2],w=i[6],M=i[10],v=i[14],I=i[3],N=i[7],R=i[11],D=i[15],A=r[0],S=r[4],C=r[8],G=r[12],F=r[1],W=r[5],j=r[9],B=r[13],Y=r[2],J=r[6],st=r[10],et=r[14],ut=r[3],nt=r[7],ot=r[11],wt=r[15];return o[0]=l*A+h*F+u*Y+f*ut,o[4]=l*S+h*W+u*J+f*nt,o[8]=l*C+h*j+u*st+f*ot,o[12]=l*G+h*B+u*et+f*wt,o[1]=p*A+g*F+_*Y+x*ut,o[5]=p*S+g*W+_*J+x*nt,o[9]=p*C+g*j+_*st+x*ot,o[13]=p*G+g*B+_*et+x*wt,o[2]=y*A+w*F+M*Y+v*ut,o[6]=y*S+w*W+M*J+v*nt,o[10]=y*C+w*j+M*st+v*ot,o[14]=y*G+w*B+M*et+v*wt,o[3]=I*A+N*F+R*Y+D*ut,o[7]=I*S+N*W+R*J+D*nt,o[11]=I*C+N*j+R*st+D*ot,o[15]=I*G+N*B+R*et+D*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[12],l=t[1],h=t[5],u=t[9],f=t[13],p=t[2],g=t[6],_=t[10],x=t[14],y=t[3],w=t[7],M=t[11],v=t[15],I=u*x-f*_,N=h*x-f*g,R=h*_-u*g,D=l*x-f*p,A=l*_-u*p,S=l*g-h*p;return e*(w*I-M*N+v*R)-i*(y*I-M*D+v*A)+r*(y*N-w*D+v*S)-o*(y*R-w*A+M*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],o=t[1],l=t[5],h=t[9],u=t[2],f=t[6],p=t[10];return e*(l*p-h*f)-i*(o*p-h*u)+r*(o*f-l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],o=t[3],l=t[4],h=t[5],u=t[6],f=t[7],p=t[8],g=t[9],_=t[10],x=t[11],y=t[12],w=t[13],M=t[14],v=t[15],I=e*h-i*l,N=e*u-r*l,R=e*f-o*l,D=i*u-r*h,A=i*f-o*h,S=r*f-o*u,C=p*w-g*y,G=p*M-_*y,F=p*v-x*y,W=g*M-_*w,j=g*v-x*w,B=_*v-x*M,Y=I*B-N*j+R*W+D*F-A*G+S*C;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/Y;return t[0]=(h*B-u*j+f*W)*J,t[1]=(r*j-i*B-o*W)*J,t[2]=(w*S-M*A+v*D)*J,t[3]=(_*A-g*S-x*D)*J,t[4]=(u*F-l*B-f*G)*J,t[5]=(e*B-r*F+o*G)*J,t[6]=(M*R-y*S-v*N)*J,t[7]=(p*S-_*R+x*N)*J,t[8]=(l*j-h*F+f*C)*J,t[9]=(i*F-e*j-o*C)*J,t[10]=(y*A-w*R+v*I)*J,t[11]=(g*R-p*A-x*I)*J,t[12]=(h*G-l*W-u*C)*J,t[13]=(e*W-i*G+r*C)*J,t[14]=(w*N-y*D-M*I)*J,t[15]=(p*D-g*N+_*I)*J,this}scale(t){let e=this.elements,i=t.x,r=t.y,o=t.z;return e[0]*=i,e[4]*=r,e[8]*=o,e[1]*=i,e[5]*=r,e[9]*=o,e[2]*=i,e[6]*=r,e[10]*=o,e[3]*=i,e[7]*=r,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),o=1-i,l=t.x,h=t.y,u=t.z,f=o*l,p=o*h;return this.set(f*l+i,f*h-r*u,f*u+r*h,0,f*h+r*u,p*h+i,p*u-r*l,0,f*u-r*h,p*u+r*l,o*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,o,l){return this.set(1,i,o,0,t,1,l,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,o=e._x,l=e._y,h=e._z,u=e._w,f=o+o,p=l+l,g=h+h,_=o*f,x=o*p,y=o*g,w=l*p,M=l*g,v=h*g,I=u*f,N=u*p,R=u*g,D=i.x,A=i.y,S=i.z;return r[0]=(1-(w+v))*D,r[1]=(x+R)*D,r[2]=(y-N)*D,r[3]=0,r[4]=(x-R)*A,r[5]=(1-(_+v))*A,r[6]=(M+I)*A,r[7]=0,r[8]=(y+N)*S,r[9]=(M-I)*S,r[10]=(1-(_+w))*S,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let l=ms.set(r[0],r[1],r[2]).length(),h=ms.set(r[4],r[5],r[6]).length(),u=ms.set(r[8],r[9],r[10]).length();o<0&&(l=-l),Bn.copy(this);let f=1/l,p=1/h,g=1/u;return Bn.elements[0]*=f,Bn.elements[1]*=f,Bn.elements[2]*=f,Bn.elements[4]*=p,Bn.elements[5]*=p,Bn.elements[6]*=p,Bn.elements[8]*=g,Bn.elements[9]*=g,Bn.elements[10]*=g,e.setFromRotationMatrix(Bn),i.x=l,i.y=h,i.z=u,this}makePerspective(t,e,i,r,o,l,h=On,u=!1){let f=this.elements,p=2*o/(e-t),g=2*o/(i-r),_=(e+t)/(e-t),x=(i+r)/(i-r),y,w;if(u)y=o/(l-o),w=l*o/(l-o);else if(h===On)y=-(l+o)/(l-o),w=-2*l*o/(l-o);else if(h===Is)y=-l/(l-o),w=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=_,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=w,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,r,o,l,h=On,u=!1){let f=this.elements,p=2/(e-t),g=2/(i-r),_=-(e+t)/(e-t),x=-(i+r)/(i-r),y,w;if(u)y=1/(l-o),w=l/(l-o);else if(h===On)y=-2/(l-o),w=-(l+o)/(l-o);else if(h===Is)y=-1/(l-o),w=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=0,f[12]=_,f[1]=0,f[5]=g,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=y,f[14]=w,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ms=new X,Bn=new Ne,Ad=new X(0,0,0),Ed=new X(1,1,1),Ai=new X,_o=new X,wn=new X,Ph=new Ne,Ch=new pn,Fn=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,o=r[0],l=r[4],h=r[8],u=r[1],f=r[5],p=r[9],g=r[2],_=r[6],x=r[10];switch(e){case"XYZ":this._y=Math.asin(we(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-we(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(u,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(we(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(u,o));break;case"ZYX":this._y=Math.asin(-we(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(u,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-p,x),this._y=0);break;default:ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Ns=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pd=0,Ih=new X,gs=new pn,ui=new Ne,xo=new X,ir=new X,Cd=new X,Id=new pn,Rh=new X(1,0,0),Lh=new X(0,1,0),Dh=new X(0,0,1),Nh={type:"added"},Rd={type:"removed"},_s={type:"childadded",child:null},ql={type:"childremoved",child:null},Zl=!0,Jl=!0,gn=class n extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new Fn,i=new pn,r=new X(1,1,1);function o(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ne},normalMatrix:{value:new Te}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=Jl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Rh,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Ih.copy(t).applyQuaternion(this.quaternion),this.position.add(Ih.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rh,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xo.copy(t):xo.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(ir,xo,this.up):ui.lookAt(xo,ir,this.up),this.quaternion.setFromRotationMatrix(ui),r&&(ui.extractRotation(r.matrixWorld),gs.setFromRotationMatrix(ui),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),_s.child=t,this.dispatchEvent(_s),_s.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rd),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ui.multiply(t.parent.matrixWorld)),t.applyMatrix4(ui),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ir,Id,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*r,o[13]+=i-o[1]*e-o[5]*i-o[9]*r,o[14]+=r-o[2]*e-o[6]*i-o[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(h=>({...h})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let u=h.shapes;if(Array.isArray(u))for(let f=0,p=u.length;f<p;f++){let g=u[f];o(t.shapes,g)}else o(t.shapes,u)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let u=0,f=this.material.length;u<f;u++)h.push(o(t.materials,this.material[u]));r.material=h}else r.material=o(t.materials,this.material);if(this.children.length>0){r.children=[];for(let h=0;h<this.children.length;h++)r.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let h=0;h<this.animations.length;h++){let u=this.animations[h];r.animations.push(o(t.animations,u))}}if(e){let h=l(t.geometries),u=l(t.materials),f=l(t.textures),p=l(t.images),g=l(t.shapes),_=l(t.skeletons),x=l(t.animations),y=l(t.nodes);h.length>0&&(i.geometries=h),u.length>0&&(i.materials=u),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),g.length>0&&(i.shapes=g),_.length>0&&(i.skeletons=_),x.length>0&&(i.animations=x),y.length>0&&(i.nodes=y)}return i.object=r,i;function l(h){let u=[];for(let f in h){let p=h[f];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl=t}};gn.DEFAULT_UP=new X(0,1,0);var Ue=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ld={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,o=null,l=null,h=this._targetRay,u=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(let w of t.hand.values()){let M=e.getJointPose(w,i),v=this._getHandJoint(f,w);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}let p=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],_=p.position.distanceTo(g.position),x=.02,y=.005;f.inputState.pinching&&_>x+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&_<=x-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Ld)))}return h!==null&&(h.visible=r!==null),u!==null&&(u.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Hi={h:0,s:0,l:0};function Kl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ve=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=Le.workingColorSpace){if(t=$c(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,l=2*i-o;this.r=Kl(l,o,t+1/3),this.g=Kl(l,o,t),this.b=Kl(l,o,t-1/3)}return Le.colorSpaceToWorking(this,r),this}setStyle(t,e=$e){function i(o){o!==void 0&&parseFloat(o)<1&&ye("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=r[1],h=r[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ye("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=r[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(o,16),e);ye("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=Hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ye("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Le.workingToColorSpace(ln.copy(this),t),Math.round(we(ln.r*255,0,255))*65536+Math.round(we(ln.g*255,0,255))*256+Math.round(we(ln.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(ln.copy(this),e);let i=ln.r,r=ln.g,o=ln.b,l=Math.max(i,r,o),h=Math.min(i,r,o),u,f,p=(h+l)/2;if(h===l)u=0,f=0;else{let g=l-h;switch(f=p<=.5?g/(l+h):g/(2-l-h),l){case i:u=(r-o)/g+(r<o?6:0);break;case r:u=(o-i)/g+2;break;case o:u=(i-r)/g+4;break}u/=6}return t.h=u,t.s=f,t.l=p,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=$e){Le.workingToColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,r=ln.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(zn),this.setHSL(zn.h+t,zn.s+e,zn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zn),t.getHSL(Hi),zn.s===0&&(zn.h=Hi.h),Hi.s===0&&(Hi.h=zn.h);let i=ur(zn.h,Hi.h,e),r=ur(zn.s,Hi.s,e),o=ur(zn.l,Hi.l,e);return this.setHSL(i,r,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*r,this.g=o[1]*e+o[4]*i+o[7]*r,this.b=o[2]*e+o[5]*i+o[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ve;ve.NAMES=Hu;var Ri=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},kn=new X,fi=new X,$l=new X,di=new X,xs=new X,ys=new X,Oh=new X,jl=new X,Ql=new X,tc=new X,ec=new ke,nc=new ke,ic=new ke,yr=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),kn.subVectors(t,e),r.cross(kn);let o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(t,e,i,r,o){kn.subVectors(r,e),fi.subVectors(i,e),$l.subVectors(t,e);let l=kn.dot(kn),h=kn.dot(fi),u=kn.dot($l),f=fi.dot(fi),p=fi.dot($l),g=l*f-h*h;if(g===0)return o.set(0,0,0),null;let _=1/g,x=(f*u-h*p)*_,y=(l*p-h*u)*_;return o.set(1-x-y,y,x)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,i,r,o,l,h,u){return this.getBarycoord(t,e,i,r,di)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(o,di.x),u.addScaledVector(l,di.y),u.addScaledVector(h,di.z),u)}static getInterpolatedAttribute(t,e,i,r,o,l){return ec.setScalar(0),nc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(t,e),nc.fromBufferAttribute(t,i),ic.fromBufferAttribute(t,r),l.setScalar(0),l.addScaledVector(ec,o.x),l.addScaledVector(nc,o.y),l.addScaledVector(ic,o.z),l}static isFrontFacing(t,e,i,r){return kn.subVectors(i,e),fi.subVectors(t,e),kn.cross(fi).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),kn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,o=this.c,l,h;xs.subVectors(r,i),ys.subVectors(o,i),jl.subVectors(t,i);let u=xs.dot(jl),f=ys.dot(jl);if(u<=0&&f<=0)return e.copy(i);Ql.subVectors(t,r);let p=xs.dot(Ql),g=ys.dot(Ql);if(p>=0&&g<=p)return e.copy(r);let _=u*g-p*f;if(_<=0&&u>=0&&p<=0&&u-p>0)return l=u/(u-p),e.copy(i).addScaledVector(xs,l);tc.subVectors(t,o);let x=xs.dot(tc),y=ys.dot(tc);if(y>=0&&x<=y)return e.copy(o);let w=x*f-u*y;if(w<=0&&f>=0&&y<=0)return h=f/(f-y),e.copy(i).addScaledVector(ys,h);let M=p*y-x*g;if(M<=0&&g-p>=0&&x-y>=0)return Oh.subVectors(o,r),h=(g-p)/(g-p+(x-y)),e.copy(r).addScaledVector(Oh,h);let v=1/(M+w+_);return l=w*v,h=_*v,e.copy(i).addScaledVector(xs,l).addScaledVector(ys,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ti=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,h=o.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,Gn):Gn.fromBufferAttribute(o,l),Gn.applyMatrix4(t.matrixWorld),this.expandByPoint(Gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yo.copy(i.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let r=t.children;for(let o=0,l=r.length;o<l;o++)this.expandByObject(r[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Gn),Gn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(sr),vo.subVectors(this.max,sr),vs.subVectors(t.a,sr),Ms.subVectors(t.b,sr),Ss.subVectors(t.c,sr),!sc(Dd,vs,Ms,Ss,vo)))return!1;Ei.subVectors(Ms,vs),Pi.subVectors(Ss,Ms),Xi.subVectors(vs,Ss);let e=[0,-Ei.z,Ei.y,0,-Pi.z,Pi.y,0,-Xi.z,Xi.y,Ei.z,0,-Ei.x,Pi.z,0,-Pi.x,Xi.z,0,-Xi.x,-Ei.y,Ei.x,0,-Pi.y,Pi.x,0,-Xi.y,Xi.x,0];return sc(e,vs,Ms,Ss,vo)?(Mo.crossVectors(Ei,Pi),e=[Mo.x,Mo.y,Mo.z],sc(e,vs,Ms,Ss,vo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new X,new X,new X,new X,new X,new X,new X,new X],Gn=new X,yo=new ti,vs=new X,Ms=new X,Ss=new X,Ei=new X,Pi=new X,Xi=new X,sr=new X,vo=new X,Mo=new X,Wi=new X,Dd=[1,0,0,0,1,0,0,0,1];function sc(n,t,e,i,r){for(let o=0,l=n.length-3;o<=l;o+=3){Wi.fromArray(n,o);let h=r.x*Math.abs(Wi.x)+r.y*Math.abs(Wi.y)+r.z*Math.abs(Wi.z),u=t.dot(Wi),f=e.dot(Wi),p=i.dot(Wi);if(Math.max(-Math.max(u,f,p),Math.min(u,f,p))>h)return!1}return!0}var Ke=new X,So=new Pt,Nd=0,fn=class extends Vn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=t!==void 0?jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)So.fromBufferAttribute(this,e),So.applyMatrix3(t),this.setXY(e,So.x,So.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vu(t,this.array)}};var Fs=class extends fn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Us=class extends fn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Me=class extends fn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Od=new ti,rr=new X,rc=new X,Li=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Od.setFromPoints(t).getCenter(i);let r=0;for(let o=0,l=t.length;o<l;o++)r=Math.max(r,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);let e=rr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(rr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(rc)),this.expandByPoint(rr.copy(t.center).sub(rc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fd=0,Nn=new Ne,oc=new gn,bs=new X,An=new ti,or=new ti,Jn=new X,bo=new X,To=new X,qe=class n extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rd(t)?Us:Fs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Te().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,i){return Nn.makeTranslation(t,e,i),this.applyMatrix4(Nn),this}scale(t,e,i){return Nn.makeScale(t,e,i),this.applyMatrix4(Nn),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,o=t.length;r<o;r++){let l=t[r];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Me(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let o=t[r];e.setXYZ(r,o.x,o.y,o.z||0)}t.length>e.count&&ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let o=e[i];An.setFromBufferAttribute(o),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,An.min),To.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(To)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let o=0,l=e.length;o<l;o++){let h=e[o];or.setFromBufferAttribute(h),this.morphTargetsRelative?(bo.addVectors(An.min,or.min),To.addVectors(An.max,or.max),An.expandByPoint(bo),An.expandByPoint(To)):(An.expandByPoint(or.min),An.expandByPoint(or.max))}An.getCenter(i);let r=0;for(let o=0,l=t.count;o<l;o++)Jn.fromBufferAttribute(t,o),r=Math.max(r,i.distanceToSquared(Jn));if(e)for(let o=0,l=e.length;o<l;o++){let h=e[o],u=this.morphTargetsRelative;for(let f=0,p=h.count;f<p;f++)Jn.fromBufferAttribute(h,f),u&&(bs.fromBufferAttribute(t,f),Jn.add(bs)),r=Math.max(r,i.distanceToSquared(Jn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,o=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));let h=[],u=[],f=new Uint8Array(i.count);for(let G=0;G<i.count;G++)h[G]=new X,u[G]=new X;let p=new X,g=new X,_=new X,x=new Pt,y=new Pt,w=new Pt,M=new X,v=new X;function I(G,F,W){f[G]=f[F]=f[W]=1,p.fromBufferAttribute(i,G),g.fromBufferAttribute(i,F),_.fromBufferAttribute(i,W),x.fromBufferAttribute(o,G),y.fromBufferAttribute(o,F),w.fromBufferAttribute(o,W),g.sub(p),_.sub(p),y.sub(x),w.sub(x);let j=1/(y.x*w.y-w.x*y.y);isFinite(j)&&(M.copy(g).multiplyScalar(w.y).addScaledVector(_,-y.y).multiplyScalar(j),v.copy(_).multiplyScalar(y.x).addScaledVector(g,-w.x).multiplyScalar(j),h[G].add(M),h[F].add(M),h[W].add(M),u[G].add(v),u[F].add(v),u[W].add(v))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let G=0,F=N.length;G<F;++G){let W=N[G],j=W.start,B=W.count;for(let Y=j,J=Math.min(t.count,j+B);Y<J;Y+=3)I(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let R=new X,D=new X,A=new X,S=new X;function C(G){A.fromBufferAttribute(r,G),S.copy(A);let F=h[G];R.copy(F),R.sub(A.multiplyScalar(A.dot(F))).normalize(),R.lengthSq()===0&&(Math.abs(S.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(S,R).normalize()),D.crossVectors(S,F);let j=D.dot(u[G])<0?-1:1;l.setXYZW(G,R.x,R.y,R.z,j)}for(let G=0,F=i.count;G<F;++G)f[G]&&C(G);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let _=0,x=i.count;_<x;_++)i.setXYZ(_,0,0,0);let r=new X,o=new X,l=new X,h=new X,u=new X,f=new X,p=new X,g=new X;if(t)for(let _=0,x=t.count;_<x;_+=3){let y=t.getX(_+0),w=t.getX(_+1),M=t.getX(_+2);r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,w),l.fromBufferAttribute(e,M),p.subVectors(l,o),g.subVectors(r,o),p.cross(g),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),h.add(p),u.add(p),f.add(p),i.setXYZ(y,h.x,h.y,h.z),i.setXYZ(w,u.x,u.y,u.z),i.setXYZ(M,f.x,f.y,f.z)}else for(let _=0,x=e.count;_<x;_+=3)r.fromBufferAttribute(e,_+0),o.fromBufferAttribute(e,_+1),l.fromBufferAttribute(e,_+2),p.subVectors(l,o),g.subVectors(r,o),p.cross(g),i.setXYZ(_+0,p.x,p.y,p.z),i.setXYZ(_+1,p.x,p.y,p.z),i.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Jn.fromBufferAttribute(t,e),Jn.normalize(),t.setXYZ(e,Jn.x,Jn.y,Jn.z)}toNonIndexed(){function t(h,u){let f=h.array,p=h.itemSize,g=h.normalized,_=new f.constructor(u.length*p),x=0,y=0;for(let w=0,M=u.length;w<M;w++){h.isInterleavedBufferAttribute?x=u[w]*h.data.stride+h.offset:x=u[w]*p;for(let v=0;v<p;v++)_[y++]=f[x++]}return new fn(_,p,g)}if(this.index===null)return ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let h in r){let u=r[h],f=t(u,i);e.setAttribute(h,f)}let o=this.morphAttributes;for(let h in o){let u=[],f=o[h];for(let p=0,g=f.length;p<g;p++){let _=f[p],x=t(_,i);u.push(x)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,u=l.length;h<u;h++){let f=l[h];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let f in u)u[f]!==void 0&&(t[f]=u[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let u in i){let f=i[u];t.data.attributes[u]=f.toJSON(t.data)}let r={},o=!1;for(let u in this.morphAttributes){let f=this.morphAttributes[u],p=[];for(let g=0,_=f.length;g<_;g++){let x=f[g];p.push(x.toJSON(t.data))}p.length>0&&(r[u]=p,o=!0)}o&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let f in r){let p=r[f];this.setAttribute(f,p.clone(e))}let o=t.morphAttributes;for(let f in o){let p=[],g=o[f];for(let _=0,x=g.length;_<x;_++)p.push(g[_].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let f=0,p=l.length;f<p;f++){let g=l[f];this.addGroup(g.start,g.count,g.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new X,Ud=new X,Bd=new Te,un=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=ac.subVectors(i,e).cross(Ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(ac),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(r,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Bd.getNormalMatrix(t),r=this.coplanarPoint(ac).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zd=0,ei=class extends Vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=Ys,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Rc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ye(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){ye(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}if(e){let o=r(t.textures),l=r(t.images);o.length>0&&(i.textures=o),l.length>0&&(i.images=l)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new un().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var mi=new X,lc=new X,wo=new X,Ao=new X,Ji=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){lc.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Ao.copy(this.origin).sub(lc);let o=t.distanceTo(e)*.5,l=-this.direction.dot(wo),h=Ao.dot(this.direction),u=-Ao.dot(wo),f=Ao.lengthSq(),p=Math.abs(1-l*l),g,_,x,y;if(p>0)if(g=l*u-h,_=l*h-u,y=o*p,g>=0)if(_>=-y)if(_<=y){let w=1/p;g*=w,_*=w,x=g*(g+l*_+2*h)+_*(l*g+_+2*u)+f}else _=o,g=Math.max(0,-(l*_+h)),x=-g*g+_*(_+2*u)+f;else _=-o,g=Math.max(0,-(l*_+h)),x=-g*g+_*(_+2*u)+f;else _<=-y?(g=Math.max(0,-(-l*o+h)),_=g>0?-o:Math.min(Math.max(-o,-u),o),x=-g*g+_*(_+2*u)+f):_<=y?(g=0,_=Math.min(Math.max(-o,-u),o),x=_*(_+2*u)+f):(g=Math.max(0,-(l*o+h)),_=g>0?o:Math.min(Math.max(-o,-u),o),x=-g*g+_*(_+2*u)+f);else _=l>0?-o:o,g=Math.max(0,-(l*_+h)),x=-g*g+_*(_+2*u)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(lc).addScaledVector(wo,_),x}intersectSphere(t,e){if(t.radius<0)return null;mi.subVectors(t.center,this.origin);let i=mi.dot(this.direction),r=mi.dot(mi)-i*i,o=t.radius*t.radius;if(r>o)return null;let l=Math.sqrt(o-r),h=i-l,u=i+l;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,o,l,h,u,f=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,_=this.origin;return f>=0?(i=(t.min.x-_.x)*f,r=(t.max.x-_.x)*f):(i=(t.max.x-_.x)*f,r=(t.min.x-_.x)*f),p>=0?(o=(t.min.y-_.y)*p,l=(t.max.y-_.y)*p):(o=(t.max.y-_.y)*p,l=(t.min.y-_.y)*p),i>l||o>r||((o>i||isNaN(i))&&(i=o),(l<r||isNaN(r))&&(r=l),g>=0?(h=(t.min.z-_.z)*g,u=(t.max.z-_.z)*g):(h=(t.max.z-_.z)*g,u=(t.min.z-_.z)*g),i>u||h>r)||((h>i||i!==i)&&(i=h),(u<r||r!==r)&&(r=u),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,i,r,o){let l=this.origin,h=this.direction,u=h.x,f=h.y,p=h.z,g=t.x-l.x,_=t.y-l.y,x=t.z-l.z,y=e.x-l.x,w=e.y-l.y,M=e.z-l.z,v=i.x-l.x,I=i.y-l.y,N=i.z-l.z,R=Math.abs(u),D=Math.abs(f),A=Math.abs(p),S,C,G,F,W,j,B,Y,J,st,et,ut;if(R>=D&&R>=A?(G=u,j=g,J=y,ut=v,u>=0?(S=f,C=p,F=_,W=x,B=w,Y=M,st=I,et=N):(S=p,C=f,F=x,W=_,B=M,Y=w,st=N,et=I)):D>=A?(G=f,j=_,J=w,ut=I,f>=0?(S=p,C=u,F=x,W=g,B=M,Y=y,st=N,et=v):(S=u,C=p,F=g,W=x,B=y,Y=M,st=v,et=N)):(G=p,j=x,J=M,ut=N,p>=0?(S=u,C=f,F=g,W=_,B=y,Y=w,st=v,et=I):(S=f,C=u,F=_,W=g,B=w,Y=y,st=I,et=v)),G===0)return null;let nt=S/G,ot=C/G,wt=1/G,Nt=F-nt*j,it=W-ot*j,Z=B-nt*J,yt=Y-ot*J,Ct=st-nt*ut,Wt=et-ot*ut,Tt=Ct*yt-Wt*Z,Vt=Nt*Wt-it*Ct,se=Z*it-yt*Nt;if(r){if(Tt<0||Vt<0||se<0)return null}else if((Tt<0||Vt<0||se<0)&&(Tt>0||Vt>0||se>0))return null;let Ut=Tt+Vt+se;if(Ut===0)return null;let Yt=wt*(Tt*j+Vt*J+se*ut);return(Ut>0?Yt<0:Yt>0)?null:this.at(Yt/Ut,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ra=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ea,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Fh=new Ne,Yi=new Ji,Eo=new Li,Uh=new X,Po=new X,Co=new X,Io=new X,Bh=new X,zh=new X,kh=new X,Ro=new Pt,Lo=new Pt,Do=new Pt,cc=new ke,No=new ke,Gh=new X,Oo=new X,De=class extends gn{constructor(t=new qe,e=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=r.length;o<l;o++){let h=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let r=this.geometry,o=r.attributes[t],l=r.morphAttributes[t],h=r.morphTargetsRelative;i.fromBufferAttribute(o,e);let u=this.morphTargetInfluences;if(l&&u){No.setScalar(0);for(let f=0,p=l.length;f<p;f++){let g=u[f];g!==0&&(cc.fromBufferAttribute(l[f],e),h?No.addScaledVector(cc,g):No.addScaledVector(cc.sub(i),g))}i.add(No)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(o),Yi.copy(t.ray).recast(t.near),!(Eo.containsPoint(Yi.origin)===!1&&(Yi.intersectSphere(Eo,Uh)===null||Yi.origin.distanceToSquared(Uh)>(t.far-t.near)**2))&&(Fh.copy(o).invert(),Yi.copy(t.ray).applyMatrix4(Fh),!(i.boundingBox!==null&&Yi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yi)))}_computeIntersections(t,e,i){let r,o=this.geometry,l=this.material,h=o.index,u=o.attributes.position,f=o.attributes.uv,p=o.attributes.uv1,g=o.attributes.normal,_=o.groups,x=o.drawRange;if(h!==null)if(Array.isArray(l))for(let y=0,w=_.length;y<w;y++){let M=_[y],v=l[M.materialIndex],I=Math.max(M.start,x.start),N=Math.min(h.count,Math.min(M.start+M.count,x.start+x.count));for(let R=I,D=N;R<D;R+=3){let A=h.getX(R),S=h.getX(R+1),C=h.getX(R+2);r=Fo(this,v,t,i,f,p,g,A,S,C),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=M.materialIndex,e.push(r))}}else{let y=Math.max(0,x.start),w=Math.min(h.count,x.start+x.count);for(let M=y,v=w;M<v;M+=3){let I=h.getX(M),N=h.getX(M+1),R=h.getX(M+2);r=Fo(this,l,t,i,f,p,g,I,N,R),r&&(r.faceIndex=Math.floor(M/3),e.push(r))}}else if(u!==void 0)if(Array.isArray(l))for(let y=0,w=_.length;y<w;y++){let M=_[y],v=l[M.materialIndex],I=Math.max(M.start,x.start),N=Math.min(u.count,Math.min(M.start+M.count,x.start+x.count));for(let R=I,D=N;R<D;R+=3){let A=R,S=R+1,C=R+2;r=Fo(this,v,t,i,f,p,g,A,S,C),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=M.materialIndex,e.push(r))}}else{let y=Math.max(0,x.start),w=Math.min(u.count,x.start+x.count);for(let M=y,v=w;M<v;M+=3){let I=M,N=M+1,R=M+2;r=Fo(this,l,t,i,f,p,g,I,N,R),r&&(r.faceIndex=Math.floor(M/3),e.push(r))}}}};function kd(n,t,e,i,r,o,l,h){let u;if(t.side===rn?u=i.intersectTriangle(l,o,r,!0,h):u=i.intersectTriangle(r,o,l,t.side===si,h),u===null)return null;Oo.copy(h),Oo.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(Oo);return f<e.near||f>e.far?null:{distance:f,point:Oo.clone(),object:n}}function Fo(n,t,e,i,r,o,l,h,u,f){n.getVertexAttribute("position",h,Po),n.getVertexAttribute("position",u,Co),n.getVertexAttribute("position",f,Io);let p=kd(n,t,e,i,Po,Co,Io,Gh);if(p){let g=new X;yr.getBarycoord(Gh,Po,Co,Io,g),r&&(n.getVertexAttribute("uv",h,Ro),n.getVertexAttribute("uv",u,Lo),n.getVertexAttribute("uv",f,Do),p.uv=new Pt().addScaledVector(Ro,g.x).addScaledVector(Lo,g.y).addScaledVector(Do,g.z)),o&&(n.getVertexAttribute("uv1",h,Ro),n.getVertexAttribute("uv1",u,Lo),n.getVertexAttribute("uv1",f,Do),p.uv1=new Pt().addScaledVector(Ro,g.x).addScaledVector(Lo,g.y).addScaledVector(Do,g.z)),l&&(n.getVertexAttribute("normal",h,Bh),n.getVertexAttribute("normal",u,zh),n.getVertexAttribute("normal",f,kh),p.normal=new X().addScaledVector(Bh,g.x).addScaledVector(zh,g.y).addScaledVector(kh,g.z),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let _={a:h,b:u,c:f,normal:new X,materialIndex:0};yr.getNormal(Po,Co,Io,_.normal),p.face=_,p.barycoord=g}return p}var vr=class extends mn{constructor(t=null,e=1,i=1,r,o,l,h,u,f=Ye,p=Ye,g,_){super(null,l,h,u,f,p,r,o,g,_),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bs=class extends fn{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ts=new Ne,Vh=new Ne,Uo=[],Hh=new ti,Gd=new Ne,ar=new De,lr=new Li,Ki=class extends De{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Gd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ti),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),Hh.copy(t.boundingBox).applyMatrix4(Ts),this.boundingBox.union(Hh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ts),lr.copy(t.boundingSphere).applyMatrix4(Ts),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,l=t*o+1;for(let h=0;h<i.length;h++)i[h]=r[l+h]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(ar.geometry=this.geometry,ar.material=this.material,ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(i),t.ray.intersectsSphere(lr)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Ts),Vh.multiplyMatrices(i,Ts),ar.matrixWorld=Vh,ar.raycast(t,Uo);for(let l=0,h=Uo.length;l<h;l++){let u=Uo[l];u.instanceId=o,u.object=this,e.push(u)}Uo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(r*this.count),r,this.count,La,Mn));let o=this.morphTexture.source.data.data,l=0;for(let f=0;f<i.length;f++)l+=i[f];let h=this.geometry.morphTargetsRelative?1:1-l,u=r*t;return o[u]=h,o.set(i,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qi=new Li,Vd=new Pt(.5,.5),Bo=new X,Di=class{constructor(t=new un,e=new un,i=new un,r=new un,o=new un,l=new un){this.planes=[t,e,i,r,o,l]}set(t,e,i,r,o,l){let h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(i),h[3].copy(r),h[4].copy(o),h[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On,i=!1){let r=this.planes,o=t.elements,l=o[0],h=o[1],u=o[2],f=o[3],p=o[4],g=o[5],_=o[6],x=o[7],y=o[8],w=o[9],M=o[10],v=o[11],I=o[12],N=o[13],R=o[14],D=o[15];if(r[0].setComponents(f-l,x-p,v-y,D-I).normalize(),r[1].setComponents(f+l,x+p,v+y,D+I).normalize(),r[2].setComponents(f+h,x+g,v+w,D+N).normalize(),r[3].setComponents(f-h,x-g,v-w,D-N).normalize(),i)r[4].setComponents(u,_,M,R).normalize(),r[5].setComponents(f-u,x-_,v-M,D-R).normalize();else if(r[4].setComponents(f-u,x-_,v-M,D-R).normalize(),e===On)r[5].setComponents(f+u,x+_,v+M,D+R).normalize();else if(e===Is)r[5].setComponents(u,_,M,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=Vd.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(Bo.x=r.normal.x>0?t.max.x:t.min.x,Bo.y=r.normal.y>0?t.max.y:t.min.y,Bo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Ne,oa=class n{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let o=e[r];Xh.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[r]===void 0&&(i[r]=new Di),i[r].setFromProjectionMatrix(Xh,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Di),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Mr=class extends mn{constructor(t=[],e=Mi,i,r,o,l,h,u,f,p){super(t,e,i,r,o,l,h,u,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_i=class extends mn{constructor(t,e,i,r,o,l,h,u,f){super(t,e,i,r,o,l,h,u,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends mn{constructor(t,e,i=Wn,r,o,l,h=Ye,u=Ye,f,p=Qn,g=1){if(p!==Qn&&p!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let _={width:t,height:e,depth:g};super(_,r,o,l,h,u,p,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ds(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Sr=class extends xi{constructor(t,e=Wn,i=Mi,r,o,l=Ye,h=Ye,u,f=Qn){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,i,r,o,l,h,u,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},br=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Hn=class n extends qe{constructor(t=1,e=1,i=1,r=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:o,depthSegments:l};let h=this;r=Math.floor(r),o=Math.floor(o),l=Math.floor(l);let u=[],f=[],p=[],g=[],_=0,x=0;y("z","y","x",-1,-1,i,e,t,l,o,0),y("z","y","x",1,-1,i,e,-t,l,o,1),y("x","z","y",1,1,t,i,e,r,l,2),y("x","z","y",1,-1,t,i,-e,r,l,3),y("x","y","z",1,-1,t,e,i,r,o,4),y("x","y","z",-1,-1,t,e,-i,r,o,5),this.setIndex(u),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(p,3)),this.setAttribute("uv",new Me(g,2));function y(w,M,v,I,N,R,D,A,S,C,G){let F=R/S,W=D/C,j=R/2,B=D/2,Y=A/2,J=S+1,st=C+1,et=0,ut=0,nt=new X;for(let ot=0;ot<st;ot++){let wt=ot*W-B;for(let Nt=0;Nt<J;Nt++){let it=Nt*F-j;nt[w]=it*I,nt[M]=wt*N,nt[v]=Y,f.push(nt.x,nt.y,nt.z),nt[w]=0,nt[M]=0,nt[v]=A>0?1:-1,p.push(nt.x,nt.y,nt.z),g.push(Nt/S),g.push(1-ot/C),et+=1}}for(let ot=0;ot<C;ot++)for(let wt=0;wt<S;wt++){let Nt=_+wt+J*ot,it=_+wt+J*(ot+1),Z=_+(wt+1)+J*(ot+1),yt=_+(wt+1)+J*ot;u.push(Nt,it,yt),u.push(it,Z,yt),ut+=6}h.addGroup(x,ut,G),x+=ut,_+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Tr=class n extends qe{constructor(t=1,e=1,i=4,r=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:r,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),o=Math.max(1,Math.floor(o));let l=[],h=[],u=[],f=[],p=e/2,g=Math.PI/2*t,_=e,x=2*g+_,y=i*2+o,w=r+1,M=new X,v=new X;for(let I=0;I<=y;I++){let N=0,R=0,D=0,A=0;if(I<=i){let G=I/i,F=G*Math.PI/2;R=-p-t*Math.cos(F),D=t*Math.sin(F),A=-t*Math.cos(F),N=G*g}else if(I<=i+o){let G=(I-i)/o;R=-p+G*e,D=t,A=0,N=g+G*_}else{let G=(I-i-o)/i,F=G*Math.PI/2;R=p+t*Math.sin(F),D=t*Math.cos(F),A=t*Math.sin(F),N=g+_+G*g}let S=Math.max(0,Math.min(1,N/x)),C=0;I===0?C=-.5/r:I===y&&(C=.5/r);for(let G=0;G<=r;G++){let F=G/r,W=F*Math.PI*2,j=Math.sin(W),B=Math.cos(W);v.x=-D*B,v.y=R,v.z=D*j,h.push(v.x,v.y,v.z),M.set(-D*B,A,D*j),M.normalize(),u.push(M.x,M.y,M.z),f.push(F+C,S)}if(I>0){let G=(I-1)*w;for(let F=0;F<r;F++){let W=G+F,j=G+F+1,B=I*w+F,Y=I*w+F+1;l.push(W,j,B),l.push(j,Y,B)}}}this.setIndex(l),this.setAttribute("position",new Me(h,3)),this.setAttribute("normal",new Me(u,3)),this.setAttribute("uv",new Me(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},wr=class n extends qe{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let o=[],l=[],h=[],u=[],f=new X,p=new Pt;l.push(0,0,0),h.push(0,0,1),u.push(.5,.5);for(let g=0,_=3;g<=e;g++,_+=3){let x=i+g/e*r;f.x=t*Math.cos(x),f.y=t*Math.sin(x),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(l[_]/t+1)/2,p.y=(l[_+1]/t+1)/2,u.push(p.x,p.y)}for(let g=1;g<=e;g++)o.push(g,g+1,0);this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},En=class n extends qe{constructor(t=1,e=1,i=1,r=32,o=1,l=!1,h=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:h,thetaLength:u};let f=this;r=Math.floor(r),o=Math.floor(o);let p=[],g=[],_=[],x=[],y=0,w=[],M=i/2,v=0;I(),l===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(p),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(x,2));function I(){let R=new X,D=new X,A=0,S=(e-t)/i;for(let C=0;C<=o;C++){let G=[],F=C/o,W=F*(e-t)+t;for(let j=0;j<=r;j++){let B=j/r,Y=B*u+h,J=Math.sin(Y),st=Math.cos(Y);D.x=W*J,D.y=-F*i+M,D.z=W*st,g.push(D.x,D.y,D.z),R.set(J,S,st).normalize(),_.push(R.x,R.y,R.z),x.push(B,1-F),G.push(y++)}w.push(G)}for(let C=0;C<r;C++)for(let G=0;G<o;G++){let F=w[G][C],W=w[G+1][C],j=w[G+1][C+1],B=w[G][C+1];(t>0||G!==0)&&(p.push(F,W,B),A+=3),(e>0||G!==o-1)&&(p.push(W,j,B),A+=3)}f.addGroup(v,A,0),v+=A}function N(R){let D=y,A=new Pt,S=new X,C=0,G=R===!0?t:e,F=R===!0?1:-1;for(let j=1;j<=r;j++)g.push(0,M*F,0),_.push(0,F,0),x.push(.5,.5),y++;let W=y;for(let j=0;j<=r;j++){let Y=j/r*u+h,J=Math.cos(Y),st=Math.sin(Y);S.x=G*st,S.y=M*F,S.z=G*J,g.push(S.x,S.y,S.z),_.push(0,F,0),A.x=J*.5+.5,A.y=st*.5*F+.5,x.push(A.x,A.y),y++}for(let j=0;j<r;j++){let B=D+j,Y=W+j;R===!0?p.push(Y,Y+1,B):p.push(Y+1,Y,B),C+=3}f.addGroup(v,C,R===!0?1:2),v+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ye("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,r=this.getPoint(0),o=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),o+=i.distanceTo(r),e.push(o),r=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),r=0,o=i.length,l;e?l=e:l=t*i[o-1];let h=0,u=o-1,f;for(;h<=u;)if(r=Math.floor(h+(u-h)/2),f=i[r]-l,f<0)h=r+1;else if(f>0)u=r-1;else{u=r;break}if(r=u,i[r]===l)return r/(o-1);let p=i[r],_=i[r+1]-p,x=(l-p)/_;return(r+x)/(o-1)}getTangent(t,e){let r=t-1e-4,o=t+1e-4;r<0&&(r=0),o>1&&(o=1);let l=this.getPoint(r),h=this.getPoint(o),u=e||(l.isVector2?new Pt:new X);return u.copy(h).sub(l).normalize(),u}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,r=[],o=[],l=[],h=new X,u=new Ne;for(let x=0;x<=t;x++){let y=x/t;r[x]=this.getTangentAt(y,new X)}o[0]=new X,l[0]=new X;let f=Number.MAX_VALUE,p=Math.abs(r[0].x),g=Math.abs(r[0].y),_=Math.abs(r[0].z);p<=f&&(f=p,i.set(1,0,0)),g<=f&&(f=g,i.set(0,1,0)),_<=f&&i.set(0,0,1),h.crossVectors(r[0],i).normalize(),o[0].crossVectors(r[0],h),l[0].crossVectors(r[0],o[0]);for(let x=1;x<=t;x++){if(o[x]=o[x-1].clone(),l[x]=l[x-1].clone(),h.crossVectors(r[x-1],r[x]),h.length()>Number.EPSILON){h.normalize();let y=Math.acos(we(r[x-1].dot(r[x]),-1,1));o[x].applyMatrix4(u.makeRotationAxis(h,y))}l[x].crossVectors(r[x],o[x])}if(e===!0){let x=Math.acos(we(o[0].dot(o[t]),-1,1));x/=t,r[0].dot(h.crossVectors(o[0],o[t]))>0&&(x=-x);for(let y=1;y<=t;y++)o[y].applyMatrix4(u.makeRotationAxis(r[y],x*y)),l[y].crossVectors(r[y],o[y])}return{tangents:r,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},zs=class extends Pn{constructor(t=0,e=0,i=1,r=1,o=0,l=Math.PI*2,h=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=r,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=h,this.aRotation=u}getPoint(t,e=new Pt){let i=e,r=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=r;for(;o>r;)o-=r;o<Number.EPSILON&&(l?o=0:o=r),this.aClockwise===!0&&!l&&(o===r?o=-r:o=o-r);let h=this.aStartAngle+t*o,u=this.aX+this.xRadius*Math.cos(h),f=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),_=u-this.aX,x=f-this.aY;u=_*p-x*g+this.aX,f=_*g+x*p+this.aY}return i.set(u,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},aa=class extends zs{constructor(t,e,i,r,o,l){super(t,e,i,i,r,o,l),this.isArcCurve=!0,this.type="ArcCurve"}};function Qc(){let n=0,t=0,e=0,i=0;function r(o,l,h,u){n=o,t=h,e=-3*o+3*l-2*h-u,i=2*o-2*l+h+u}return{initCatmullRom:function(o,l,h,u,f){r(l,h,f*(h-o),f*(u-l))},initNonuniformCatmullRom:function(o,l,h,u,f,p,g){let _=(l-o)/f-(h-o)/(f+p)+(h-l)/p,x=(h-l)/p-(u-l)/(p+g)+(u-h)/g;_*=p,x*=p,r(l,h,_,x)},calc:function(o){let l=o*o,h=l*o;return n+t*o+e*l+i*h}}}var Wh=new X,Yh=new X,hc=new Qc,uc=new Qc,fc=new Qc,Xn=class extends Pn{constructor(t=[],e=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=r}getPoint(t,e=new X){let i=e,r=this.points,o=r.length,l=(o-(this.closed?0:1))*t,h=Math.floor(l),u=l-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/o)+1)*o:u===0&&h===o-1&&(h=o-2,u=1);let f,p;this.closed||h>0?f=r[(h-1)%o]:(Yh.subVectors(r[0],r[1]).add(r[0]),f=Yh);let g=r[h%o],_=r[(h+1)%o];if(this.closed||h+2<o?p=r[(h+2)%o]:(Wh.subVectors(r[o-1],r[o-2]).add(r[o-1]),p=Wh),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,y=Math.pow(f.distanceToSquared(g),x),w=Math.pow(g.distanceToSquared(_),x),M=Math.pow(_.distanceToSquared(p),x);w<1e-4&&(w=1),y<1e-4&&(y=w),M<1e-4&&(M=w),hc.initNonuniformCatmullRom(f.x,g.x,_.x,p.x,y,w,M),uc.initNonuniformCatmullRom(f.y,g.y,_.y,p.y,y,w,M),fc.initNonuniformCatmullRom(f.z,g.z,_.z,p.z,y,w,M)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(f.x,g.x,_.x,p.x,this.tension),uc.initCatmullRom(f.y,g.y,_.y,p.y,this.tension),fc.initCatmullRom(f.z,g.z,_.z,p.z,this.tension));return i.set(hc.calc(u),uc.calc(u),fc.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new X().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qh(n,t,e,i,r){let o=(i-t)*.5,l=(r-e)*.5,h=n*n,u=n*h;return(2*e-2*i+o+l)*u+(-3*e+3*i-2*o-l)*h+o*n+e}function Hd(n,t){let e=1-n;return e*e*t}function Xd(n,t){return 2*(1-n)*n*t}function Wd(n,t){return n*n*t}function fr(n,t,e,i){return Hd(n,t)+Xd(n,e)+Wd(n,i)}function Yd(n,t){let e=1-n;return e*e*e*t}function qd(n,t){let e=1-n;return 3*e*e*n*t}function Zd(n,t){return 3*(1-n)*n*n*t}function Jd(n,t){return n*n*n*t}function dr(n,t,e,i,r){return Yd(n,t)+qd(n,e)+Zd(n,i)+Jd(n,r)}var Ar=class extends Pn{constructor(t=new Pt,e=new Pt,i=new Pt,r=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new Pt){let i=e,r=this.v0,o=this.v1,l=this.v2,h=this.v3;return i.set(dr(t,r.x,o.x,l.x,h.x),dr(t,r.y,o.y,l.y,h.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Pn{constructor(t=new X,e=new X,i=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=r}getPoint(t,e=new X){let i=e,r=this.v0,o=this.v1,l=this.v2,h=this.v3;return i.set(dr(t,r.x,o.x,l.x,h.x),dr(t,r.y,o.y,l.y,h.y),dr(t,r.z,o.z,l.z,h.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Er=class extends Pn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ca=class extends Pn{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Pn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(fr(t,r.x,o.x,l.x),fr(t,r.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends Pn{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,r=this.v0,o=this.v1,l=this.v2;return i.set(fr(t,r.x,o.x,l.x),fr(t,r.y,o.y,l.y),fr(t,r.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,r=this.points,o=(r.length-1)*t,l=Math.floor(o),h=o-l,u=r[l===0?l:l-1],f=r[l],p=r[l>r.length-2?r.length-1:l+1],g=r[l>r.length-3?r.length-1:l+2];return i.set(qh(h,u.x,f.x,p.x,g.x),qh(h,u.y,f.y,p.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let r=t.points[e];this.points.push(new Pt().fromArray(r))}return this}},ha=Object.freeze({__proto__:null,ArcCurve:aa,CatmullRomCurve3:Xn,CubicBezierCurve:Ar,CubicBezierCurve3:la,EllipseCurve:zs,LineCurve:Er,LineCurve3:ca,QuadraticBezierCurve:Pr,QuadraticBezierCurve3:Cr,SplineCurve:Ir}),ua=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),r=this.getCurveLengths(),o=0;for(;o<r.length;){if(r[o]>=i){let l=r[o]-i,h=this.curves[o],u=h.getLength(),f=u===0?0:1-l/u;return h.getPointAt(f,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,r=this.curves.length;i<r;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let r=0,o=this.curves;r<o.length;r++){let l=o[r],h=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(h);for(let f=0;f<u.length;f++){let p=u[f];i&&i.equals(p)||(e.push(p),i=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let r=t.curves[e];this.curves.push(new ha[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},yi=class extends ua{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Er(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,r){let o=new Pr(this.currentPoint.clone(),new Pt(t,e),new Pt(i,r));return this.curves.push(o),this.currentPoint.set(i,r),this}bezierCurveTo(t,e,i,r,o,l){let h=new Ar(this.currentPoint.clone(),new Pt(t,e),new Pt(i,r),new Pt(o,l));return this.curves.push(h),this.currentPoint.set(o,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ir(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,r,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+h,e+u,i,r,o,l),this}absarc(t,e,i,r,o,l){return this.absellipse(t,e,i,i,r,o,l),this}ellipse(t,e,i,r,o,l,h,u){let f=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+f,e+p,i,r,o,l,h,u),this}absellipse(t,e,i,r,o,l,h,u){let f=new zs(t,e,i,r,o,l,h,u);if(this.curves.length>0){let g=f.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(f);let p=f.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Cn=class extends yi{constructor(t){super(t),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,r=this.holes.length;i<r;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let r=t.holes[e];this.holes.push(new yi().fromJSON(r))}return this}};function Kd(n,t,e=2){let i=t&&t.length,r=i?t[0]*e:n.length,o=Xu(n,0,r,e,!0),l=[];if(!o||o.next===o.prev)return l;let h,u,f;if(i&&(o=ep(n,t,o,e)),n.length>80*e){h=n[0],u=n[1];let p=h,g=u;for(let _=e;_<r;_+=e){let x=n[_],y=n[_+1];x<h&&(h=x),y<u&&(u=y),x>p&&(p=x),y>g&&(g=y)}f=Math.max(p-h,g-u),f=f!==0?32767/f:0}return Rr(o,l,e,h,u,f,0),l}function Xu(n,t,e,i,r){let o;if(r===fp(n,t,e,i)>0)for(let l=t;l<e;l+=i)o=Zh(l/i|0,n[l],n[l+1],o);else for(let l=e-i;l>=t;l-=i)o=Zh(l/i|0,n[l],n[l+1],o);return o&&ks(o,o.next)&&(Dr(o),o=o.next),o}function $i(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ks(e,e.next)||We(e.prev,e,e.next)===0)){if(Dr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Rr(n,t,e,i,r,o,l){if(!n)return;!l&&o&&op(n,i,r,o);let h=n;for(;n.prev!==n.next;){let u=n.prev,f=n.next;if(o?jd(n,i,r,o):$d(n)){t.push(u.i,n.i,f.i),Dr(n),n=f.next,h=f.next;continue}if(n=f,n===h){l?l===1?(n=Qd($i(n),t),Rr(n,t,e,i,r,o,2)):l===2&&tp(n,t,e,i,r,o):Rr($i(n),t,e,i,r,o,1);break}}}function $d(n){let t=n.prev,e=n,i=n.next;if(We(t,e,i)>=0)return!1;let r=t.x,o=e.x,l=i.x,h=t.y,u=e.y,f=i.y,p=Math.min(r,o,l),g=Math.min(h,u,f),_=Math.max(r,o,l),x=Math.max(h,u,f),y=i.next;for(;y!==t;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=x&&cr(r,h,o,u,l,f,y.x,y.y)&&We(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function jd(n,t,e,i){let r=n.prev,o=n,l=n.next;if(We(r,o,l)>=0)return!1;let h=r.x,u=o.x,f=l.x,p=r.y,g=o.y,_=l.y,x=Math.min(h,u,f),y=Math.min(p,g,_),w=Math.max(h,u,f),M=Math.max(p,g,_),v=xc(x,y,t,e,i),I=xc(w,M,t,e,i),N=n.prevZ,R=n.nextZ;for(;N&&N.z>=v&&R&&R.z<=I;){if(N.x>=x&&N.x<=w&&N.y>=y&&N.y<=M&&N!==r&&N!==l&&cr(h,p,u,g,f,_,N.x,N.y)&&We(N.prev,N,N.next)>=0||(N=N.prevZ,R.x>=x&&R.x<=w&&R.y>=y&&R.y<=M&&R!==r&&R!==l&&cr(h,p,u,g,f,_,R.x,R.y)&&We(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;N&&N.z>=v;){if(N.x>=x&&N.x<=w&&N.y>=y&&N.y<=M&&N!==r&&N!==l&&cr(h,p,u,g,f,_,N.x,N.y)&&We(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;R&&R.z<=I;){if(R.x>=x&&R.x<=w&&R.y>=y&&R.y<=M&&R!==r&&R!==l&&cr(h,p,u,g,f,_,R.x,R.y)&&We(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function Qd(n,t){let e=n;do{let i=e.prev,r=e.next.next;!ks(i,r)&&Yu(i,e,e.next,r)&&Lr(i,r)&&Lr(r,i)&&(t.push(i.i,e.i,r.i),Dr(e),Dr(e.next),e=n=r),e=e.next}while(e!==n);return $i(e)}function tp(n,t,e,i,r,o){let l=n;do{let h=l.next.next;for(;h!==l.prev;){if(l.i!==h.i&&cp(l,h)){let u=qu(l,h);l=$i(l,l.next),u=$i(u,u.next),Rr(l,t,e,i,r,o,0),Rr(u,t,e,i,r,o,0);return}h=h.next}l=l.next}while(l!==n)}function ep(n,t,e,i){let r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o]*i,u=o<l-1?t[o+1]*i:n.length,f=Xu(n,h,u,i,!1);f===f.next&&(f.steiner=!0),r.push(lp(f))}r.sort(np);for(let o=0;o<r.length;o++)e=ip(r[o],e);return e}function np(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=i-r}return e}function ip(n,t){let e=sp(n,t);if(!e)return t;let i=qu(e,n);return $i(i,i.next),$i(e,e.next)}function sp(n,t){let e=t,i=n.x,r=n.y,o=-1/0,l;if(ks(n,e))return e;do{if(ks(n,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let g=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,l=e.x<e.next.x?e:e.next,g===i))return l}e=e.next}while(e!==t);if(!l)return null;let h=l,u=l.x,f=l.y,p=1/0;e=l;do{if(i>=e.x&&e.x>=u&&i!==e.x&&Wu(r<f?i:o,r,u,f,r<f?o:i,r,e.x,e.y)){let g=Math.abs(r-e.y)/(i-e.x);Lr(e,n)&&(g<p||g===p&&(e.x>l.x||e.x===l.x&&rp(l,e)))&&(l=e,p=g)}e=e.next}while(e!==h);return l}function rp(n,t){return We(n.prev,n,t.prev)<0&&We(t.next,n,n.next)<0}function op(n,t,e,i){let r=n;do r.z===0&&(r.z=xc(r.x,r.y,t,e,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ap(r)}function ap(n){let t,e=1;do{let i=n,r;n=null;let o=null;for(t=0;i;){t++;let l=i,h=0;for(let f=0;f<e&&(h++,l=l.nextZ,!!l);f++);let u=e;for(;h>0||u>0&&l;)h!==0&&(u===0||!l||i.z<=l.z)?(r=i,i=i.nextZ,h--):(r=l,l=l.nextZ,u--),o?o.nextZ=r:n=r,r.prevZ=o,o=r;i=l}o.nextZ=null,e*=2}while(t>1);return n}function xc(n,t,e,i,r){return n=(n-e)*r|0,t=(t-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function lp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Wu(n,t,e,i,r,o,l,h){return(r-l)*(t-h)>=(n-l)*(o-h)&&(n-l)*(i-h)>=(e-l)*(t-h)&&(e-l)*(o-h)>=(r-l)*(i-h)}function cr(n,t,e,i,r,o,l,h){return!(n===l&&t===h)&&Wu(n,t,e,i,r,o,l,h)}function cp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!hp(n,t)&&(Lr(n,t)&&Lr(t,n)&&up(n,t)&&(We(n.prev,n,t.prev)||We(n,t.prev,t))||ks(n,t)&&We(n.prev,n,n.next)>0&&We(t.prev,t,t.next)>0)}function We(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ks(n,t){return n.x===t.x&&n.y===t.y}function Yu(n,t,e,i){let r=ko(We(n,t,e)),o=ko(We(n,t,i)),l=ko(We(e,i,n)),h=ko(We(e,i,t));return!!(r!==o&&l!==h||r===0&&zo(n,e,t)||o===0&&zo(n,i,t)||l===0&&zo(e,n,i)||h===0&&zo(e,t,i))}function zo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ko(n){return n>0?1:n<0?-1:0}function hp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Yu(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Lr(n,t){return We(n.prev,n,n.next)<0?We(n,t,n.next)>=0&&We(n,n.prev,t)>=0:We(n,t,n.prev)<0||We(n,n.next,t)<0}function up(n,t){let e=n,i=!1,r=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&r<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function qu(n,t){let e=yc(n.i,n.x,n.y),i=yc(t.i,t.x,t.y),r=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=r,r.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Zh(n,t,e,i){let r=yc(n,t,e);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Dr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fp(n,t,e,i){let r=0;for(let o=t,l=e-i;o<e;o+=i)r+=(n[l]-n[o])*(n[o+1]+n[l+1]),l=o;return r}var vc=class{static triangulate(t,e,i=2){return Kd(t,e,i)}},Zi=class n{static area(t){let e=t.length,i=0;for(let r=e-1,o=0;o<e;r=o++)i+=t[r].x*t[o].y-t[o].x*t[r].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],r=[],o=[];Jh(t),Kh(i,t);let l=t.length;e.forEach(Jh);for(let u=0;u<e.length;u++)r.push(l),l+=e[u].length,Kh(i,e[u]);let h=vc.triangulate(i,r);for(let u=0;u<h.length;u+=3)o.push(h.slice(u,u+3));return o}};function Jh(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Kh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var In=class n extends qe{constructor(t=new Cn([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,r=[],o=[];for(let h=0,u=t.length;h<u;h++){let f=t[h];l(f)}this.setAttribute("position",new Me(r,3)),this.setAttribute("uv",new Me(o,2)),this.computeVertexNormals();function l(h){let u=[],f=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,_=e.bevelEnabled!==void 0?e.bevelEnabled:!0,x=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:x-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,M=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,I=e.UVGenerator!==void 0?e.UVGenerator:dp,N,R=!1,D,A,S,C;if(v){N=v.getSpacedPoints(p),R=!0,_=!1;let lt=v.isCatmullRomCurve3?v.closed:!1;D=v.computeFrenetFrames(p,lt),A=new X,S=new X,C=new X}_||(M=0,x=0,y=0,w=0);let G=h.extractPoints(f),F=G.shape,W=G.holes;!Zi.isClockWise(F)&&(F=F.reverse());for(let lt=0,ct=W.length;lt<ct;lt++){let vt=W[lt];Zi.isClockWise(vt)&&(W[lt]=vt.reverse())}function B(lt){let vt=10000000000000001e-36,Ht=lt[0];for(let Et=1;Et<=lt.length;Et++){let ee=Et%lt.length,Zt=lt[ee],fe=Zt.x-Ht.x,de=Zt.y-Ht.y,pe=fe*fe+de*de,O=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Ht.x),Math.abs(Ht.y)),Mt=vt*O*O;if(pe<=Mt){lt.splice(ee,1),Et--;continue}Ht=Zt}}B(F),W.forEach(B);let Y=W.length,J=F;for(let lt=0;lt<Y;lt++){let ct=W[lt];F=F.concat(ct)}function st(lt,ct,vt){return ct||ge("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(ct,vt)}let et=F.length;function ut(lt,ct,vt){let Ht,Et,ee,Zt=lt.x-ct.x,fe=lt.y-ct.y,de=vt.x-lt.x,pe=vt.y-lt.y,O=Zt*Zt+fe*fe,Mt=Zt*pe-fe*de;if(Math.abs(Mt)>Number.EPSILON){let H=Math.sqrt(O),$=Math.sqrt(de*de+pe*pe),tt=ct.x-fe/H,Gt=ct.y+Zt/H,St=vt.x-pe/$,Bt=vt.y+de/$,E=((St-tt)*pe-(Bt-Gt)*de)/(Zt*pe-fe*de);Ht=tt+Zt*E-lt.x,Et=Gt+fe*E-lt.y;let T=Ht*Ht+Et*Et;if(T<=2)return new Pt(Ht,Et);ee=Math.sqrt(T/2)}else{let H=!1;Zt>Number.EPSILON?de>Number.EPSILON&&(H=!0):Zt<-Number.EPSILON?de<-Number.EPSILON&&(H=!0):Math.sign(fe)===Math.sign(pe)&&(H=!0),H?(Ht=-fe,Et=Zt,ee=Math.sqrt(O)):(Ht=Zt,Et=fe,ee=Math.sqrt(O/2))}return new Pt(Ht/ee,Et/ee)}let nt=[];for(let lt=0,ct=J.length,vt=ct-1,Ht=lt+1;lt<ct;lt++,vt++,Ht++)vt===ct&&(vt=0),Ht===ct&&(Ht=0),nt[lt]=ut(J[lt],J[vt],J[Ht]);let ot=[],wt,Nt=nt.concat();for(let lt=0,ct=Y;lt<ct;lt++){let vt=W[lt];wt=[];for(let Ht=0,Et=vt.length,ee=Et-1,Zt=Ht+1;Ht<Et;Ht++,ee++,Zt++)ee===Et&&(ee=0),Zt===Et&&(Zt=0),wt[Ht]=ut(vt[Ht],vt[ee],vt[Zt]);ot.push(wt),Nt=Nt.concat(wt)}let it;if(M===0)it=Zi.triangulateShape(J,W);else{let lt=[],ct=[];for(let vt=0;vt<M;vt++){let Ht=vt/M,Et=x*Math.cos(Ht*Math.PI/2),ee=y*Math.sin(Ht*Math.PI/2)+w;for(let Zt=0,fe=J.length;Zt<fe;Zt++){let de=st(J[Zt],nt[Zt],ee);Vt(de.x,de.y,-Et),Ht===0&&lt.push(de)}for(let Zt=0,fe=Y;Zt<fe;Zt++){let de=W[Zt];wt=ot[Zt];let pe=[];for(let O=0,Mt=de.length;O<Mt;O++){let H=st(de[O],wt[O],ee);Vt(H.x,H.y,-Et),Ht===0&&pe.push(H)}Ht===0&&ct.push(pe)}}it=Zi.triangulateShape(lt,ct)}let Z=it.length,yt=y+w;for(let lt=0;lt<et;lt++){let ct=_?st(F[lt],Nt[lt],yt):F[lt];R?(S.copy(D.normals[0]).multiplyScalar(ct.x),A.copy(D.binormals[0]).multiplyScalar(ct.y),C.copy(N[0]).add(S).add(A),Vt(C.x,C.y,C.z)):Vt(ct.x,ct.y,0)}for(let lt=1;lt<=p;lt++)for(let ct=0;ct<et;ct++){let vt=_?st(F[ct],Nt[ct],yt):F[ct];R?(S.copy(D.normals[lt]).multiplyScalar(vt.x),A.copy(D.binormals[lt]).multiplyScalar(vt.y),C.copy(N[lt]).add(S).add(A),Vt(C.x,C.y,C.z)):Vt(vt.x,vt.y,g/p*lt)}for(let lt=M-1;lt>=0;lt--){let ct=lt/M,vt=x*Math.cos(ct*Math.PI/2),Ht=y*Math.sin(ct*Math.PI/2)+w;for(let Et=0,ee=J.length;Et<ee;Et++){let Zt=st(J[Et],nt[Et],Ht);Vt(Zt.x,Zt.y,g+vt)}for(let Et=0,ee=W.length;Et<ee;Et++){let Zt=W[Et];wt=ot[Et];for(let fe=0,de=Zt.length;fe<de;fe++){let pe=st(Zt[fe],wt[fe],Ht);R?Vt(pe.x,pe.y+N[p-1].y,N[p-1].x+vt):Vt(pe.x,pe.y,g+vt)}}}Ct(),Wt();function Ct(){let lt=r.length/3;if(_){let ct=0,vt=et*ct;for(let Ht=0;Ht<Z;Ht++){let Et=it[Ht];se(Et[2]+vt,Et[1]+vt,Et[0]+vt)}ct=p+M*2,vt=et*ct;for(let Ht=0;Ht<Z;Ht++){let Et=it[Ht];se(Et[0]+vt,Et[1]+vt,Et[2]+vt)}}else{for(let ct=0;ct<Z;ct++){let vt=it[ct];se(vt[2],vt[1],vt[0])}for(let ct=0;ct<Z;ct++){let vt=it[ct];se(vt[0]+et*p,vt[1]+et*p,vt[2]+et*p)}}i.addGroup(lt,r.length/3-lt,0)}function Wt(){let lt=r.length/3,ct=0;Tt(J,ct),ct+=J.length;for(let vt=0,Ht=W.length;vt<Ht;vt++){let Et=W[vt];Tt(Et,ct),ct+=Et.length}i.addGroup(lt,r.length/3-lt,1)}function Tt(lt,ct){let vt=lt.length;for(;--vt>=0;){let Ht=vt,Et=vt-1;Et<0&&(Et=lt.length-1);for(let ee=0,Zt=p+M*2;ee<Zt;ee++){let fe=et*ee,de=et*(ee+1),pe=ct+Ht+fe,O=ct+Et+fe,Mt=ct+Et+de,H=ct+Ht+de;Ut(pe,O,Mt,H)}}}function Vt(lt,ct,vt){u.push(lt),u.push(ct),u.push(vt)}function se(lt,ct,vt){Yt(lt),Yt(ct),Yt(vt);let Ht=r.length/3,Et=I.generateTopUV(i,r,Ht-3,Ht-2,Ht-1);Kt(Et[0]),Kt(Et[1]),Kt(Et[2])}function Ut(lt,ct,vt,Ht){Yt(lt),Yt(ct),Yt(Ht),Yt(ct),Yt(vt),Yt(Ht);let Et=r.length/3,ee=I.generateSideWallUV(i,r,Et-6,Et-3,Et-2,Et-1);Kt(ee[0]),Kt(ee[1]),Kt(ee[3]),Kt(ee[1]),Kt(ee[2]),Kt(ee[3])}function Yt(lt){r.push(u[lt*3+0]),r.push(u[lt*3+1]),r.push(u[lt*3+2])}function Kt(lt){o.push(lt.x),o.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return pp(e,i,t)}static fromJSON(t,e){let i=[];for(let o=0,l=t.shapes.length;o<l;o++){let h=e[t.shapes[o]];i.push(h)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new ha[r.type]().fromJSON(r)),new n(i,t.options)}},dp={generateTopUV:function(n,t,e,i,r){let o=t[e*3],l=t[e*3+1],h=t[i*3],u=t[i*3+1],f=t[r*3],p=t[r*3+1];return[new Pt(o,l),new Pt(h,u),new Pt(f,p)]},generateSideWallUV:function(n,t,e,i,r,o){let l=t[e*3],h=t[e*3+1],u=t[e*3+2],f=t[i*3],p=t[i*3+1],g=t[i*3+2],_=t[r*3],x=t[r*3+1],y=t[r*3+2],w=t[o*3],M=t[o*3+1],v=t[o*3+2];return Math.abs(h-p)<Math.abs(l-f)?[new Pt(l,1-u),new Pt(f,1-g),new Pt(_,1-y),new Pt(w,1-v)]:[new Pt(h,1-u),new Pt(p,1-g),new Pt(x,1-y),new Pt(M,1-v)]}};function pp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nr=class n extends qe{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=we(r,0,Math.PI*2);let o=[],l=[],h=[],u=[],f=[],p=1/e,g=new X,_=new Pt,x=new X,y=new X,w=new X,M=0,v=0;for(let I=0;I<=t.length-1;I++)switch(I){case 0:M=t[I+1].x-t[I].x,v=t[I+1].y-t[I].y,x.x=v*1,x.y=-M,x.z=v*0,w.copy(x),x.normalize(),u.push(x.x,x.y,x.z);break;case t.length-1:w.normalize(),u.push(w.x,w.y,w.z);break;default:M=t[I+1].x-t[I].x,v=t[I+1].y-t[I].y,x.x=v*1,x.y=-M,x.z=v*0,y.copy(x),x.x+=w.x,x.y+=w.y,x.z+=w.z,x.normalize(),u.push(x.x,x.y,x.z),w.copy(y)}for(let I=0;I<=e;I++){let N=i+I*p*r,R=Math.sin(N),D=Math.cos(N);for(let A=0;A<=t.length-1;A++){g.x=t[A].x*R,g.y=t[A].y,g.z=t[A].x*D,l.push(g.x,g.y,g.z),_.x=I/e,_.y=A/(t.length-1),h.push(_.x,_.y);let S=u[3*A+0]*R,C=u[3*A+1],G=u[3*A+0]*D;f.push(S,C,G)}}for(let I=0;I<e;I++)for(let N=0;N<t.length-1;N++){let R=N+I*t.length,D=R,A=R+t.length,S=R+t.length+1,C=R+1;o.push(D,A,C),o.push(S,C,A)}this.setIndex(o),this.setAttribute("position",new Me(l,3)),this.setAttribute("uv",new Me(h,2)),this.setAttribute("normal",new Me(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ni=class n extends qe{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let o=t/2,l=e/2,h=Math.floor(i),u=Math.floor(r),f=h+1,p=u+1,g=t/h,_=e/u,x=[],y=[],w=[],M=[];for(let v=0;v<p;v++){let I=v*_-l;for(let N=0;N<f;N++){let R=N*g-o;y.push(R,-I,0),w.push(0,0,1),M.push(N/h),M.push(1-v/u)}}for(let v=0;v<u;v++)for(let I=0;I<h;I++){let N=I+f*v,R=I+f*(v+1),D=I+1+f*(v+1),A=I+1+f*v;x.push(N,R,A),x.push(R,D,A)}this.setIndex(x),this.setAttribute("position",new Me(y,3)),this.setAttribute("normal",new Me(w,3)),this.setAttribute("uv",new Me(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var yn=class n extends qe{constructor(t=1,e=32,i=16,r=0,o=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:r,phiLength:o,thetaStart:l,thetaLength:h},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let u=Math.min(l+h,Math.PI),f=0,p=[],g=new X,_=new X,x=[],y=[],w=[],M=[];for(let v=0;v<=i;v++){let I=[],N=v/i,R=l+N*h,D=t*Math.cos(R),A=Math.sqrt(t*t-D*D),S=0;v===0&&l===0?S=.5/e:v===i&&u===Math.PI&&(S=-.5/e);for(let C=0;C<=e;C++){let G=C/e,F=r+G*o;g.x=-A*Math.cos(F),g.y=D,g.z=A*Math.sin(F),y.push(g.x,g.y,g.z),_.copy(g).normalize(),w.push(_.x,_.y,_.z),M.push(G+S,1-N),I.push(f++)}p.push(I)}for(let v=0;v<i;v++)for(let I=0;I<e;I++){let N=p[v][I+1],R=p[v][I],D=p[v+1][I],A=p[v+1][I+1];(v!==0||l>0)&&x.push(N,R,A),(v!==i-1||u<Math.PI)&&x.push(R,D,A)}this.setIndex(x),this.setAttribute("position",new Me(y,3)),this.setAttribute("normal",new Me(w,3)),this.setAttribute("uv",new Me(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gs=class n extends qe{constructor(t=1,e=.4,i=12,r=48,o=Math.PI*2,l=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:r,arc:o,thetaStart:l,thetaLength:h},i=Math.floor(i),r=Math.floor(r);let u=[],f=[],p=[],g=[],_=new X,x=new X,y=new X;for(let w=0;w<=i;w++){let M=l+w/i*h;for(let v=0;v<=r;v++){let I=v/r*o;x.x=(t+e*Math.cos(M))*Math.cos(I),x.y=(t+e*Math.cos(M))*Math.sin(I),x.z=e*Math.sin(M),f.push(x.x,x.y,x.z),_.x=t*Math.cos(I),_.y=t*Math.sin(I),y.subVectors(x,_).normalize(),p.push(y.x,y.y,y.z),g.push(v/r),g.push(w/i)}}for(let w=1;w<=i;w++)for(let M=1;M<=r;M++){let v=(r+1)*w+M-1,I=(r+1)*(w-1)+M-1,N=(r+1)*(w-1)+M,R=(r+1)*w+M;u.push(v,I,R),u.push(I,N,R)}this.setIndex(u),this.setAttribute("position",new Me(f,3)),this.setAttribute("normal",new Me(p,3)),this.setAttribute("uv",new Me(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ii=class n extends qe{constructor(t=new Cr(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,i=1,r=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:r,closed:o};let l=t.computeFrenetFrames(e,o);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let h=new X,u=new X,f=new Pt,p=new X,g=[],_=[],x=[],y=[];w(),this.setIndex(y),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(_,3)),this.setAttribute("uv",new Me(x,2));function w(){for(let N=0;N<e;N++)M(N);M(o===!1?e:0),I(),v()}function M(N){p=t.getPointAt(N/e,p);let R=l.normals[N],D=l.binormals[N];for(let A=0;A<=r;A++){let S=A/r*Math.PI*2,C=Math.sin(S),G=-Math.cos(S);u.x=G*R.x+C*D.x,u.y=G*R.y+C*D.y,u.z=G*R.z+C*D.z,u.normalize(),_.push(u.x,u.y,u.z),h.x=p.x+i*u.x,h.y=p.y+i*u.y,h.z=p.z+i*u.z,g.push(h.x,h.y,h.z)}}function v(){for(let N=1;N<=e;N++)for(let R=1;R<=r;R++){let D=(r+1)*(N-1)+(R-1),A=(r+1)*N+(R-1),S=(r+1)*N+R,C=(r+1)*(N-1)+R;y.push(D,A,C),y.push(A,S,C)}}function I(){for(let N=0;N<=e;N++)for(let R=0;R<=r;R++)f.x=N/e,f.y=R/r,x.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new ha[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Or=class extends ei{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ve(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function rs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if($h(r))r.isRenderTargetTexture?(ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if($h(r[0])){let o=[];for(let l=0,h=r.length;l<h;l++)o[l]=r[l].clone();t[e][i]=o}else t[e][i]=r.slice();else t[e][i]=r}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=rs(n[e]);for(let r in i)t[r]=i[r]}return t}function $h(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function th(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Zu={clone:rs,merge:hn},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Rn=class extends ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let l=this.uniforms[r].value;l&&l.isTexture?e.uniforms[r]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[r]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[r]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[r]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[r]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[r]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[r]={type:"m4",value:l.toArray()}:e.uniforms[r]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new ve().setHex(r.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ke().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Te().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends Rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ze=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Fr=class extends ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qr,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Ea,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},da=class extends ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},pa=class extends ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Go(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ni=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],o=e[i-1];n:{t:{let l;e:{i:if(!(t<r)){for(let h=i+2;;){if(r===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===h)break;if(o=r,r=e[++i],t<r)break t}l=e.length;break e}if(!(t>=o)){let h=e[1];t<h&&(i=2,o=h);for(let u=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(r=o,o=e[--i-1],t>=o)break t}l=i,i=0;break e}break n}for(;i<l;){let h=i+l>>>1;t<e[h]?l=h:i=h+1}if(r=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,r)}return this.interpolate_(i,o,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,o=t*r;for(let l=0;l!==r;++l)e[l]=i[o+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ma=class extends Ni{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,i){let r=this.parameterPositions,o=t-2,l=t+1,h=r[o],u=r[l];if(h===void 0)switch(this.getSettings_().endingStart){case gc:o=t,h=2*e-i;break;case _c:o=r.length-2,h=e+r[o]-r[o+1];break;default:o=t,h=i}if(u===void 0)switch(this.getSettings_().endingEnd){case gc:l=t,u=2*i-e;break;case _c:l=1,u=i+r[1]-r[0];break;default:l=t-1,u=e}let f=(i-e)*.5,p=this.valueSize;this._weightPrev=f/(e-h),this._weightNext=f/(u-i),this._offsetPrev=o*p,this._offsetNext=l*p}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,f=u-h,p=this._offsetPrev,g=this._offsetNext,_=this._weightPrev,x=this._weightNext,y=(i-e)/(r-e),w=y*y,M=w*y,v=-_*M+2*_*w-_*y,I=(1+_)*M+(-1.5-2*_)*w+(-.5+_)*y+1,N=(-1-x)*M+(1.5+x)*w+.5*y,R=x*M-x*w;for(let D=0;D!==h;++D)o[D]=v*l[p+D]+I*l[f+D]+N*l[u+D]+R*l[g+D];return o}},ga=class extends Ni{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,f=u-h,p=(i-e)/(r-e),g=1-p;for(let _=0;_!==h;++_)o[_]=l[f+_]*g+l[u+_]*p;return o}},_a=class extends Ni{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},xa=class extends Ni{interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,f=u-h,p=this.inTangents,g=this.outTangents;if(!p||!g){let y=(i-e)/(r-e),w=1-y;for(let M=0;M!==h;++M)o[M]=l[f+M]*w+l[u+M]*y;return o}let _=h*2,x=t-1;for(let y=0;y!==h;++y){let w=l[f+y],M=l[u+y],v=x*_+y*2,I=g[v],N=g[v+1],R=t*_+y*2,D=p[R],A=p[R+1],S=yp(i,e,I,D,r);o[y]=Ju(S,w,N,A,M)}return o}};function Ju(n,t,e,i,r){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*r}function xp(n,t,e,i,r){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(r-i)}function yp(n,t,e,i,r){let o=(n-t)/(r-t);for(let l=0;l<8;l++){let h=Ju(o,t,e,i,r)-n;if(Math.abs(h)<1e-10)break;let u=xp(o,t,e,i,r);if(Math.abs(u)<1e-10)break;o=Math.max(0,Math.min(1,o-h/u))}return o}var Ln=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),Go(t.settings)&&(i.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case ea:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break;case pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ye("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return ea;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;Go(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;Go(this.settings)&&(Qh(this.settings.inTangents,t),Qh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,o=0,l=r-1;for(;o!==r&&i[o]<t;)++o;for(;l!==-1&&i[l]>e;)--l;if(++l,o!==0||l!==r){o>=l&&(l=Math.max(l,1),o=l-1);let h=this.getValueSize();this.times=i.slice(o,l),this.values=this.values.slice(o*h,l*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,o=i.length;o===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let h=0;h!==o;h++){let u=i[h];if(typeof u=="number"&&isNaN(u)){ge("KeyframeTrack: Time is not a valid number.",this,h,u),t=!1;break}if(l!==null&&l>u){ge("KeyframeTrack: Out of order keys.",this,h,u,l),t=!1;break}l=u}if(r!==void 0&&ad(r))for(let h=0,u=r.length;h!==u;++h){let f=r[h];if(isNaN(f)){ge("KeyframeTrack: Value is not a valid number.",this,h,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Wo,o=t.length-1,l=1;for(let h=1;h<o;++h){let u=!1,f=t[h],p=t[h+1];if(f!==p&&(h!==1||f!==t[0]))if(r)u=!0;else{let g=h*i,_=g-i,x=g+i;for(let y=0;y!==i;++y){let w=e[g+y];if(w!==e[_+y]||w!==e[x+y]){u=!0;break}}}if(u){if(h!==l){t[l]=t[h];let g=h*i,_=l*i;for(let x=0;x!==i;++x)e[_+x]=e[g+x]}++l}}if(o>0){t[l]=t[o];for(let h=o*i,u=l*i,f=0;f!==i;++f)e[u+f]=e[h+f];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,Go(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function jh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Qh(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ea;var Oi=class extends Ln{constructor(t,e,i){super(t,e,i)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=pr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends Ln{constructor(t,e,i,r){super(t,e,i,r)}};ya.prototype.ValueTypeName="color";var va=class extends Ln{constructor(t,e,i,r){super(t,e,i,r)}};va.prototype.ValueTypeName="number";var Ma=class extends Ni{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=(i-e)/(r-e),f=t*h;for(let p=f+h;f!==p;f+=4)pn.slerpFlat(o,0,l,f-h,l,f,u);return o}},Ur=class extends Ln{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new Ma(this.times,this.values,this.getValueSize(),t)}};Ur.prototype.ValueTypeName="quaternion";Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends Ln{constructor(t,e,i){super(t,e,i)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=pr;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sa=class extends Ln{constructor(t,e,i,r){super(t,e,i,r)}};Sa.prototype.ValueTypeName="vector";var ba=class{constructor(t,e,i){let r=this,o=!1,l=0,h=0,u,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){h++,o===!1&&r.onStart!==void 0&&r.onStart(p,l,h),o=!0},this.itemEnd=function(p){l++,r.onProgress!==void 0&&r.onProgress(p,l,h),l===h&&(o=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(p){r.onError!==void 0&&r.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,g){return f.push(p,g),this},this.removeHandler=function(p){let g=f.indexOf(p);return g!==-1&&f.splice(g,2),this},this.getHandler=function(p){for(let g=0,_=f.length;g<_;g+=2){let x=f[g],y=f[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new ba,Ta=class{constructor(t){this.manager=t!==void 0?t:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,o){i.load(t,r,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends gn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var dc=new Ne,tu=new X,eu=new X,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(dc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,l=r?r.z/o.x:1,h=r?r.w/o.y:1,u=r?r.x/o.x:0,f=r?r.y/o.y:0;t.coordinateSystem===Is||t.reversedDepth?e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+f,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+f,0,0,.5,.5,0,0,0,1),e.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vo=new X,Ho=new pn,Kn=new X,kr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vo,Ho,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Ho,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let r=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Vo,Ho,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Ho,Kn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ci=new X,nu=new Pt,iu=new Pt,cn=class extends kr{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ls*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ls*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,i,r,o,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hr*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,o=-.5*r,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,f=l.fullHeight;o+=l.offsetX*r/u,e-=l.offsetY*i/f,r*=l.width/u,i*=l.height/f}let h=this.filmOffset;h!==0&&(o+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Mc=class extends zr{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}},Gr=class extends Br{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Mc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ji=class extends kr{constructor(t=-1,e=1,i=1,r=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,o=i-t,l=i+t,h=r+e,u=r-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,h-=p*this.view.offsetY,u=h-p*this.view.height}this.projectionMatrix.makeOrthographic(o,l,h,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sc=class extends zr{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Sc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var As=-90,Es=1,Hs=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(As,Es,t,e);r.layers=this.layers,this.add(r);let o=new cn(As,Es,t,e);o.layers=this.layers,this.add(o);let l=new cn(As,Es,t,e);l.layers=this.layers,this.add(l);let h=new cn(As,Es,t,e);h.layers=this.layers,this.add(h);let u=new cn(As,Es,t,e);u.layers=this.layers,this.add(u);let f=new cn(As,Es,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,o,l,h,u]=e;for(let f of e)this.remove(f);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Is)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,l,h,u,f,p]=this.children,g=t.getRenderTarget(),_=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,2,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,3,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(i,4,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=w,t.setRenderTarget(i,5,r),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,_,x),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},wa=class extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eh="\\[\\]\\.:\\/",vp=new RegExp("["+eh+"]","g"),nh="[^"+eh+"]",Mp="[^"+eh.replace("\\.","")+"]",Sp=/((?:WC+[\/:])*)/.source.replace("WC",nh),bp=/(WCOD+)?/.source.replace("WCOD",Mp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nh),wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nh),Ap=new RegExp("^"+Sp+bp+Tp+wp+"$"),Ep=["material","materials","bones","map"],Xo=["__proto__","constructor","prototype"],bc=class{constructor(t,e,i){let r=i||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,o=i.length;r!==o;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Xe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vp,"")}static parseTrackName(t){let e=Ap.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let o=i.nodeName.substring(r+1);Ep.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let l=0;l<o.length;l++){let h=o[l];if(h.name===e||h.uuid===e)return h;let u=i(h.children);if(u)return u}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,o=i.length;r!==o;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xo.includes(i)||Xo.includes(e.objectIndex)||Xo.includes(r)||Xo.includes(o)){ge("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let l=t[r];if(l===void 0){let f=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+f+"."+r+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(o!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(l[o]===void 0){ge("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=r;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=bc;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var su=new Ne,Vr=class{constructor(t,e,i=0,r=1/0){this.ray=new Ji(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new Ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ge("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(t,e=!0,i=[]){return Tc(t,this,i,e),i.sort(ru),i}intersectObjects(t,e=!0,i=[]){for(let r=0,o=t.length;r<o;r++)Tc(t[r],this,i,e);return i.sort(ru),i}};function ru(n,t){return n.distance-t.distance}function Tc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){let o=n.children;for(let l=0,h=o.length;l<h;l++)Tc(o[l],t,e,!0)}}var Xs=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=we(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(we(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var wc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=r,this}};var Hr=class extends Vn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ih(n,t,e,i){let r=Pp(i);switch(e){case Xc:return n*t;case La:return n*t/r.components*r.byteLength;case Da:return n*t/r.components*r.byteLength;case ki:return n*t*2/r.components*r.byteLength;case Na:return n*t*2/r.components*r.byteLength;case Wc:return n*t*3/r.components*r.byteLength;case Yn:return n*t*4/r.components*r.byteLength;case Oa:return n*t*4/r.components*r.byteLength;case qr:case Zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Jr:case Kr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ua:case za:return Math.max(n,16)*Math.max(t,8)/4;case Fa:case Ba:return Math.max(n,8)*Math.max(t,8)/2;case ka:case Ga:case Ha:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Va:case $r:case Wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ja:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ol:case al:case ll:return Math.ceil(n/4)*Math.ceil(t/4)*16;case cl:case hl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case jr:case ul:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Pp(n){switch(n){case vn:case kc:return{byteLength:1,components:1};case qs:case Gc:case Dn:return{byteLength:2,components:1};case Ia:case Ra:return{byteLength:2,components:4};case Wn:case Ca:case Mn:return{byteLength:4,components:1};case Vc:case Hc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yf(){let n=null,t=!1,e=null,i=null;function r(o,l){i=n.requestAnimationFrame(r),e(o,l)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Op(n){let t=new WeakMap;function e(u,f){let p=u.array,g=u.usage,_=p.byteLength,x=n.createBuffer();n.bindBuffer(f,x),n.bufferData(f,p,g),u.onUploadCallback();let y;if(p instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=n.HALF_FLOAT;else if(p instanceof Uint16Array)y=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=n.SHORT;else if(p instanceof Uint32Array)y=n.UNSIGNED_INT;else if(p instanceof Int32Array)y=n.INT;else if(p instanceof Int8Array)y=n.BYTE;else if(p instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:_}}function i(u,f,p){let g=f.array,_=f.updateRanges;if(n.bindBuffer(p,u),_.length===0)n.bufferSubData(p,0,g);else{_.sort(r);let x=0;for(let y=1;y<_.length;y++){let w=_[x],M=_[y];M.start<=w.start+w.count+1?w.count=Math.max(w.count,M.start+M.count-w.start):(++x,_[x]=M)}_.length=x+1;for(let y=0,w=_.length;y<w;y++){let M=_[y];n.bufferSubData(p,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function r(u,f){return u.start-f.start}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let f=t.get(u);f&&(n.deleteBuffer(f.buffer),t.delete(u))}function h(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let g=t.get(u);(!g||g.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=t.get(u);if(p===void 0)t.set(u,e(u,f));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,u,f),p.version=u.version}}return{get:o,remove:l,update:h}}var Fp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Up=`#ifdef USE_ALPHAHASH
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
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vp=`#ifdef USE_AOMAP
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
#endif`,Hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Em=`#ifdef USE_ANISOTROPY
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lm=`PhysicalMaterial material;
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
#endif`,Dm=`uniform sampler2D dfgLUT;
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
}`,Nm=`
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
#endif`,Om=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sg=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fg=`uniform sampler2D t2D;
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
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform float backgroundBlurriness;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,Vg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,Xg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Kg=`uniform vec3 diffuse;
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
}`,$g=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,e0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,o0=`#define STANDARD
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
}`,a0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,f0=`uniform vec3 color;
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
}`,d0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:Fp,alphahash_pars_fragment:Up,alphamap_fragment:Bp,alphamap_pars_fragment:zp,alphatest_fragment:kp,alphatest_pars_fragment:Gp,aomap_fragment:Vp,aomap_pars_fragment:Hp,batching_pars_vertex:Xp,batching_vertex:Wp,begin_vertex:Yp,beginnormal_vertex:qp,bsdfs:Zp,iridescence_fragment:Jp,bumpmap_pars_fragment:Kp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Qp,clipping_planes_vertex:tm,color_fragment:em,color_pars_fragment:nm,color_pars_vertex:im,color_vertex:sm,common:rm,defaultnormal_vertex:om,displacementmap_pars_vertex:am,displacementmap_vertex:lm,emissivemap_fragment:cm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:fm,envmap_fragment:dm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Em,envmap_vertex:_m,fog_vertex:xm,fog_pars_vertex:ym,fog_fragment:vm,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:bm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:wm,lights_pars_begin:Am,lights_toon_fragment:Pm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Im,lights_phong_pars_fragment:Rm,lights_physical_fragment:Lm,lights_physical_pars_fragment:Dm,lights_fragment_begin:Nm,lights_fragment_maps:Om,lights_fragment_end:Fm,lightprobes_pars_fragment:Um,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:km,logdepthbuf_vertex:Gm,map_fragment:Vm,map_pars_fragment:Hm,map_particle_fragment:Xm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Ym,metalnessmap_pars_fragment:qm,morphinstance_vertex:Zm,morphcolor_vertex:Jm,morphnormal_vertex:Km,morphtarget_pars_vertex:$m,morphtarget_vertex:jm,normal_fragment_begin:Qm,normal_fragment_maps:tg,normal_pars_fragment:eg,normal_pars_vertex:ng,normal_vertex:ig,normalmap_pars_fragment:sg,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:ag,iridescence_pars_fragment:lg,opaque_fragment:cg,packing:hg,premultiplied_alpha_fragment:ug,project_vertex:fg,dithering_fragment:dg,dithering_pars_fragment:pg,roughnessmap_fragment:mg,roughnessmap_pars_fragment:gg,shadowmap_pars_fragment:_g,shadowmap_pars_vertex:xg,shadowmap_vertex:yg,shadowmask_pars_fragment:vg,skinbase_vertex:Mg,skinning_pars_vertex:Sg,skinning_vertex:bg,skinnormal_vertex:Tg,specularmap_fragment:wg,specularmap_pars_fragment:Ag,tonemapping_fragment:Eg,tonemapping_pars_fragment:Pg,transmission_fragment:Cg,transmission_pars_fragment:Ig,uv_pars_fragment:Rg,uv_pars_vertex:Lg,uv_vertex:Dg,worldpos_vertex:Ng,background_vert:Og,background_frag:Fg,backgroundCube_vert:Ug,backgroundCube_frag:Bg,cube_vert:zg,cube_frag:kg,depth_vert:Gg,depth_frag:Vg,distance_vert:Hg,distance_frag:Xg,equirect_vert:Wg,equirect_frag:Yg,linedashed_vert:qg,linedashed_frag:Zg,meshbasic_vert:Jg,meshbasic_frag:Kg,meshlambert_vert:$g,meshlambert_frag:jg,meshmatcap_vert:Qg,meshmatcap_frag:t0,meshnormal_vert:e0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:s0,meshphysical_vert:r0,meshphysical_frag:o0,meshtoon_vert:a0,meshtoon_frag:l0,points_vert:c0,points_frag:h0,shadow_vert:u0,shadow_frag:f0,sprite_vert:d0,sprite_frag:p0},io=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Mr(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Hn(5,5,5),o=new Rn({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:rn,blending:vi});o.uniforms.tEquirect.value=e;let l=new De(r,o),h=e.minFilter;return e.minFilter===ns&&(e.minFilter=dn),new Hs(1,10,this).update(t,l),e.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let o=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,r);t.setRenderTarget(o)}},ml=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new De(new Hn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Mi||t.mapping===zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ju(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let r=this._boxMesh,o=this._cubeCamera;r.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),o.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ju(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function gl(n,t,e){return new io(n,{minFilter:ns,generateMipmaps:t,type:Dn,colorSpace:mr,depthBuffer:e})}function Ks(n,t,e){return new Rn({name:n,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:rn,blending:vi,depthTest:!1,depthWrite:!1})}function $u(n){return Ks(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ju(n){return Ks(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m0=256,Qu=256,g0=512,oh=class{constructor(t){this._cubeMapGenerator=new ml(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let r=e*9-1,o=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,l=Math.min(Math.max(to(6/o),16),m0),h=Math.min(2*l,Qu),u=2/h,f=2/l,p=Math.max(Math.sqrt(Math.max(o*o-f*f/3-u*u/6,0)),.25*f);i!==null&&i.width!==l&&(i.dispose(),i=null),i===null&&(i=gl(l,!1,!1),i.texture.minFilter=dn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=_0());let _=this._blurMaterial.uniforms;return _.envMap.value=g.texture,_.falloff.value=-.5/(p*p),_.level.value=Math.log2(g.width/h),_.sourceSize.value=h,_.radius.value=l>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,r=t.mapping===Mi||t.mapping===zi?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(to(r),Qu),g0);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gl(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function _0(){return Ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ne={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},li={basic:{uniforms:hn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:hn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:hn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:hn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:hn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new ve(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:hn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:hn([ne.points,ne.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:hn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:hn([ne.common,ne.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:hn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:hn([ne.sprite,ne.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:hn([ne.common,ne.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:hn([ne.lights,ne.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};li.physical={uniforms:hn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var dl={r:0,b:0,g:0},x0=new Ne,vf=new Te;vf.set(-1,0,0,0,1,0,0,0,1);function y0(n,t,e,i,r,o){let l=new ve(0),h=r===!0?0:1,u,f,p=null,g=0,_=null,x=new WeakMap,y=null;function w(D){let A=D.isScene===!0?D.background:null;if(A&&A.isTexture){let S=A.mapping;(S===Mi||S===zi||S===Wr||S===Yr)&&D.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=M(D):A=t.get(A)}return A}function M(D){let A=D.background,S=x.get(D);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},x.set(D,S));let C=D.backgroundBlurriness;if(S.texture!==A||S.version!==A.pmremVersion||S.blurriness!==C){let G=A.image;if(!(G&&(A.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;y===null&&(y=new oh(n)),S.renderTarget=y.fromTexture(A,C,S.renderTarget),S.texture!==A&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),A.addEventListener("dispose",S.onTextureDispose),S.texture=A),S.version=A.pmremVersion,S.blurriness=C}return S.renderTarget.texture}function v(D){let A=!1,S=w(D);S===null?N(l,h):S&&S.isColor&&(N(S,1),A=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function I(D,A){let S=w(A);S&&S.isCubeTexture?(f===void 0&&(f=new De(new Hn(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:rs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(C,G,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(A.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(vf),f.material.toneMapped=Le.getTransfer(S.colorSpace)!==Be,(p!==S||g!==S.version||_!==n.toneMapping)&&(f.material.needsUpdate=!0,p=S,g=S.version,_=n.toneMapping),f.layers.enableAll(),D.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new De(new ni(2,2),new Rn({name:"BackgroundMaterial",uniforms:rs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,u.material.toneMapped=Le.getTransfer(S.colorSpace)!==Be,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||g!==S.version||_!==n.toneMapping)&&(u.material.needsUpdate=!0,p=S,g=S.version,_=n.toneMapping),u.layers.enableAll(),D.unshift(u,u.geometry,u.material,0,0,null))}function N(D,A){D.getRGB(dl,th(n)),e.buffers.color.setClear(dl.r,dl.g,dl.b,A,o)}function R(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return l},setClearColor:function(D,A=1){l.set(D),h=A,N(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,N(l,h)},render:v,addToRenderList:I,dispose:R}}function v0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=_(null),o=r,l=!1;function h(W,j,B,Y,J){let st=!1,et=g(W,Y,B,j);o!==et&&(o=et,f(o.object)),st=x(W,Y,B,J),st&&y(W,Y,B,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(st||l)&&(l=!1,R(W,j,B,Y),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function u(){return n.createVertexArray()}function f(W){return n.bindVertexArray(W)}function p(W){return n.deleteVertexArray(W)}function g(W,j,B,Y){let J=Y.wireframe===!0,st=i[j.id];st===void 0&&(st={},i[j.id]=st);let et=W.isInstancedMesh===!0?W.id:0,ut=st[et];ut===void 0&&(ut={},st[et]=ut);let nt=ut[B.id];nt===void 0&&(nt={},ut[B.id]=nt);let ot=nt[J];return ot===void 0&&(ot=_(u()),nt[J]=ot),ot}function _(W){let j=[],B=[],Y=[];for(let J=0;J<e;J++)j[J]=0,B[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:j,enabledAttributes:B,attributeDivisors:Y,object:W,attributes:{},index:null}}function x(W,j,B,Y){let J=o.attributes,st=j.attributes,et=0,ut=B.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let wt=J[nt],Nt=st[nt];if(Nt===void 0&&(nt==="instanceMatrix"&&W.instanceMatrix&&(Nt=W.instanceMatrix),nt==="instanceColor"&&W.instanceColor&&(Nt=W.instanceColor)),wt===void 0||wt.attribute!==Nt||Nt&&wt.data!==Nt.data)return!0;et++}return o.attributesNum!==et||o.index!==Y}function y(W,j,B,Y){let J={},st=j.attributes,et=0,ut=B.getAttributes();for(let nt in ut)if(ut[nt].location>=0){let wt=st[nt];wt===void 0&&(nt==="instanceMatrix"&&W.instanceMatrix&&(wt=W.instanceMatrix),nt==="instanceColor"&&W.instanceColor&&(wt=W.instanceColor));let Nt={};Nt.attribute=wt,wt&&wt.data&&(Nt.data=wt.data),J[nt]=Nt,et++}o.attributes=J,o.attributesNum=et,o.index=Y}function w(){let W=o.newAttributes;for(let j=0,B=W.length;j<B;j++)W[j]=0}function M(W){v(W,0)}function v(W,j){let B=o.newAttributes,Y=o.enabledAttributes,J=o.attributeDivisors;B[W]=1,Y[W]===0&&(n.enableVertexAttribArray(W),Y[W]=1),J[W]!==j&&(n.vertexAttribDivisor(W,j),J[W]=j)}function I(){let W=o.newAttributes,j=o.enabledAttributes;for(let B=0,Y=j.length;B<Y;B++)j[B]!==W[B]&&(n.disableVertexAttribArray(B),j[B]=0)}function N(W,j,B,Y,J,st,et){et===!0?n.vertexAttribIPointer(W,j,B,J,st):n.vertexAttribPointer(W,j,B,Y,J,st)}function R(W,j,B,Y){w();let J=Y.attributes,st=B.getAttributes(),et=j.defaultAttributeValues;for(let ut in st){let nt=st[ut];if(nt.location>=0){let ot=J[ut];if(ot===void 0&&(ut==="instanceMatrix"&&W.instanceMatrix&&(ot=W.instanceMatrix),ut==="instanceColor"&&W.instanceColor&&(ot=W.instanceColor)),ot!==void 0){let wt=ot.normalized,Nt=ot.itemSize,it=t.get(ot);if(it===void 0)continue;let Z=it.buffer,yt=it.type,Ct=it.bytesPerElement,Wt=yt===n.INT||yt===n.UNSIGNED_INT||ot.gpuType===Ca;if(ot.isInterleavedBufferAttribute){let Tt=ot.data,Vt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,se=ot.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Ut=0;Ut<nt.locationSize;Ut++)v(nt.location+Ut,Tt.meshPerAttribute);W.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Ut=0;Ut<nt.locationSize;Ut++)M(nt.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ut=0;Ut<nt.locationSize;Ut++)N(nt.location+Ut,Nt/nt.locationSize,yt,wt,Vt*Ct,(se+Nt/nt.locationSize*Ut)*Ct,Wt)}else{if(ot.isInstancedBufferAttribute){for(let Tt=0;Tt<nt.locationSize;Tt++)v(nt.location+Tt,ot.meshPerAttribute);W.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Tt=0;Tt<nt.locationSize;Tt++)M(nt.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Tt=0;Tt<nt.locationSize;Tt++)N(nt.location+Tt,Nt/nt.locationSize,yt,wt,Nt*Ct,Nt/nt.locationSize*Tt*Ct,Wt)}}else if(et!==void 0){let wt=et[ut];if(wt!==void 0)switch(wt.length){case 2:n.vertexAttrib2fv(nt.location,wt);break;case 3:n.vertexAttrib3fv(nt.location,wt);break;case 4:n.vertexAttrib4fv(nt.location,wt);break;default:n.vertexAttrib1fv(nt.location,wt)}}}}I()}function D(){G();for(let W in i){let j=i[W];for(let B in j){let Y=j[B];for(let J in Y){let st=Y[J];for(let et in st)p(st[et].object),delete st[et];delete Y[J]}}delete i[W]}}function A(W){if(i[W.id]===void 0)return;let j=i[W.id];for(let B in j){let Y=j[B];for(let J in Y){let st=Y[J];for(let et in st)p(st[et].object),delete st[et];delete Y[J]}}delete i[W.id]}function S(W){for(let j in i){let B=i[j];for(let Y in B){let J=B[Y];if(J[W.id]===void 0)continue;let st=J[W.id];for(let et in st)p(st[et].object),delete st[et];delete J[W.id]}}}function C(W){for(let j in i){let B=i[j],Y=W.isInstancedMesh===!0?W.id:0,J=B[Y];if(J!==void 0){for(let st in J){let et=J[st];for(let ut in et)p(et[ut].object),delete et[ut];delete J[st]}delete B[Y],Object.keys(B).length===0&&delete i[j]}}}function G(){F(),l=!0,o!==r&&(o=r,f(o.object))}function F(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:h,reset:G,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfObject:C,releaseStatesOfProgram:S,initAttributes:w,enableAttribute:M,disableUnusedAttributes:I}}function M0(n,t,e){let i;function r(u){i=u}function o(u,f){n.drawArrays(i,u,f),e.update(f,i,1)}function l(u,f,p){p!==0&&(n.drawArraysInstanced(i,u,f,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,p);let _=0;for(let x=0;x<p;x++)_+=f[x];e.update(_,i,1)}this.setMode=r,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function S0(n,t,e,i){let r;function o(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function l(S){return!(S!==Yn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(S){let C=S===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==vn&&S!==Mn&&!C&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function u(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=u(f);p!==f&&(ye("WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),_=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),M=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),I=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),N=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:w,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:I,maxVaryings:N,maxFragmentUniforms:R,maxSamples:D,samples:A}}function b0(n){let t=this,e=null,i=0,r=!1,o=!1,l=new un,h=new Te,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,_){let x=g.length!==0||_||i!==0||r;return r=_,i=g.length,x},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,_){e=p(g,_,0)},this.setState=function(g,_,x){let y=g.clippingPlanes,w=g.clipIntersection,M=g.clipShadows,v=n.get(g);if(!r||y===null||y.length===0||o&&!M)o?p(null):f();else{let I=o?0:i,N=I*4,R=v.clippingState||null;u.value=R,R=p(y,_,N,x);for(let D=0;D!==N;++D)R[D]=e[D];v.clippingState=R,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=I}};function f(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(g,_,x,y){let w=g!==null?g.length:0,M=null;if(w!==0){if(M=u.value,y!==!0||M===null){let v=x+w*4,I=_.matrixWorldInverse;h.getNormalMatrix(I),(M===null||M.length<v)&&(M=new Float32Array(v));for(let N=0,R=x;N!==w;++N,R+=4)l.copy(g[N]).applyMatrix4(I,h),l.normal.toArray(M,R),M[R+3]=l.constant}u.value=M,u.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,M}}var tf=256,T0=3,w0=20,Mf=256,Sf=16,A0=3,E0=new X,P0=new ve,Js=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ml(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,o={}){let{size:l=256,position:h=E0}=o,u=this._renderer;this._setSize(l);let f=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=u.autoClear,_=u.autoClearColor,x=u.autoClearDepth,y=u.autoClearStencil,w=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,w===null&&(t.background=u.getClearColor(P0));let M=new Hs(i,r,p);return M.position.copy(h),M.update(u,t),u.autoClear=g,u.autoClearColor=_,u.autoClearDepth=x,u.autoClearStencil=y,t.background=w,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tf,to(t))}_fromTexture(t,e){t.mapping===Mi||t.mapping===zi?this._setSize(t.image.length===0?tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=gl(t,!1,!1),i=Math.log2(t)-T0;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=gl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=C0(),this._integrationMaterial=I0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/Sf);for(let l=0;l<=i;l++){let h=n.lodToRoughness(l,i);if(l>i-A0)o.roughness.value=h,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let u=h>0?Math.log2(e)+.5*Math.log2(6/(Mf*Math.pow(h,4)))+.5:0;r.roughness.value=h,r.lodBias.value=u,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R0());let i=this._blurMaterial,r=i.uniforms,o=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,i),r.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,i)}};function C0(){return Ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mf}u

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
	`)}function I0(){return Ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sf}},`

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
	`)}function R0(){return Ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w0}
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
	`)}function L0(n){let t=new WeakMap,e=new WeakMap,i=null;function r(_,x=!1){return _==null?null:x?l(_):o(_)}function o(_){if(_&&_.isTexture){let x=_.mapping;if(x===Wr||x===Yr)if(t.has(_)){let y=t.get(_).texture;return h(y,_.mapping)}else{let y=_.image;if(y&&y.height>0){let w=new io(y.height);return w.fromEquirectangularTexture(n,_),t.set(_,w),_.addEventListener("dispose",f),h(w.texture,_.mapping)}else return null}}return _}function l(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){let x=_.mapping,y=x===Wr||x===Yr,w=x===Mi||x===zi;if(y||w){let M=e.get(_),v=M!==void 0?M.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==v)return i===null&&(i=new Js(n)),M=y?i.fromEquirectangular(_,M):i.fromCubemap(_,M),M.texture.pmremVersion=_.pmremVersion,e.set(_,M),M.texture;if(M!==void 0)return M.texture;{let I=_.image;return y&&I&&I.height>0||w&&I&&u(I)?(i===null&&(i=new Js(n)),M=y?i.fromEquirectangular(_):i.fromCubemap(_),M.texture.pmremVersion=_.pmremVersion,e.set(_,M),_.addEventListener("dispose",p),M.texture):null}}}return _}function h(_,x){return x===Wr?_.mapping=Mi:x===Yr&&(_.mapping=zi),_}function u(_){let x=0,y=6;for(let w=0;w<y;w++)_[w]!==void 0&&x++;return x===y}function f(_){let x=_.target;x.removeEventListener("dispose",f);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function p(_){let x=_.target;x.removeEventListener("dispose",p);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function D0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&jn("WebGLRenderer: "+i+" extension not supported."),r}}}function N0(n,t,e,i){let r={},o=new WeakMap,l=new FinalizationRegistry(y=>delete r[y]);function h(y){u(y.target)}function u(y){y.index!==null&&t.remove(y.index);for(let M in y.attributes)t.remove(y.attributes[M]);y.removeEventListener("dispose",h),delete r[y.id],l.unregister(y);let w=o.get(y);w&&(t.remove(w),o.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function f(y,w){return r[w.id]!==void 0||(w.addEventListener("dispose",h),r[w.id]=new WeakRef(w),l.register(w,w.id,w),e.memory.geometries++),w}function p(y){let w=y.attributes;for(let M in w)t.update(w[M],n.ARRAY_BUFFER)}function g(y){let w=y.index,M=y.attributes.position,v=0;if(M===void 0)return;let I=w!==null?w.count:M.count-1,N=M.count>=65535?Us:Fs,R=new N(Math.ceil(I/3)*6,1),D=R.array;if(w!==null){let S=w.array;v=w.version;for(let C=0,G=0;C<I;C+=3){let F=S[C+0],W=S[C+1],j=S[C+2];D[G++]=F,D[G++]=W,D[G++]=W,D[G++]=j,D[G++]=j,D[G++]=F}}else{v=M.version;for(let S=0,C=0;S<I;S+=3){let G=S+0,F=S+1,W=S+2;D[C++]=G,D[C++]=F,D[C++]=F,D[C++]=W,D[C++]=W,D[C++]=G}}R.version=v;let A=o.get(y);A&&t.remove(A),o.set(y,R)}function _(y){let w=o.get(y);if(w){let M=y.index;M!==null&&w.version<M.version&&g(y)}else g(y);return o.get(y)}function x(){for(let y in r){let w=r[y].deref();w!==void 0&&u(w)}}return{get:f,update:p,getWireframeAttribute:_,dispose:x}}function O0(n,t,e){let i;function r(g){i=g}let o,l;function h(g){o=g.type,l=g.bytesPerElement}function u(g,_){n.drawElements(i,_,o,g*l),e.update(_,i,1)}function f(g,_,x){x!==0&&(n.drawElementsInstanced(i,_,o,g*l,x),e.update(_,i,x))}function p(g,_,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,_,0,o,g,0,x);let w=0;for(let M=0;M<x;M++)w+=_[M];e.update(w,i,1)}this.setMode=r,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=p}function F0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,l,h){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=h*(o/3);break;case n.LINES:e.lines+=h*(o/2);break;case n.LINE_STRIP:e.lines+=h*(o-1);break;case n.LINE_LOOP:e.lines+=h*o;break;case n.POINTS:e.points+=h*o;break;default:ge("WebGLInfo: Unknown draw mode:",l);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function U0(n,t,e){let i=new WeakMap,r=new ke;function o(l,h,u){let f=l.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,_=i.get(h);if(_===void 0||_.count!==g){let G=function(){S.dispose(),i.delete(h),h.removeEventListener("dispose",G)};_!==void 0&&_.texture.dispose();let x=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],v=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],N=0;x===!0&&(N=1),y===!0&&(N=2),w===!0&&(N=3);let R=h.attributes.position.count*N,D=1;R>t.maxTextureSize&&(D=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let A=new Float32Array(R*D*4*g),S=new xr(A,R,D,g);S.type=Mn,S.needsUpdate=!0;let C=N*4;for(let F=0;F<g;F++){let W=M[F],j=v[F],B=I[F],Y=R*D*4*F;for(let J=0;J<W.count;J++){let st=J*C;x===!0&&(r.fromBufferAttribute(W,J),A[Y+st+0]=r.x,A[Y+st+1]=r.y,A[Y+st+2]=r.z,A[Y+st+3]=0),y===!0&&(r.fromBufferAttribute(j,J),A[Y+st+4]=r.x,A[Y+st+5]=r.y,A[Y+st+6]=r.z,A[Y+st+7]=0),w===!0&&(r.fromBufferAttribute(B,J),A[Y+st+8]=r.x,A[Y+st+9]=r.y,A[Y+st+10]=r.z,A[Y+st+11]=B.itemSize===4?r.w:1)}}_={count:g,texture:S,size:new Pt(R,D)},i.set(h,_),h.addEventListener("dispose",G)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let x=0;for(let w=0;w<f.length;w++)x+=f[w];let y=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",f)}u.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}return{update:o}}function B0(n,t,e,i,r){let o=new WeakMap;function l(f){let p=r.render.frame,g=f.geometry,_=t.get(f,g);if(o.get(_)!==p&&(t.update(_),o.set(_,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),o.get(f)!==p&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return _}function h(){o=new WeakMap}function u(f){let p=f.target;p.removeEventListener("dispose",u),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:l,dispose:h}}var z0={[Lc]:"LINEAR_TONE_MAPPING",[Dc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Oc]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Xr]:"NEUTRAL_TONE_MAPPING",[Fc]:"CUSTOM_TONE_MAPPING"};function k0(n,t,e,i,r,o){let l=new sn(t,e,{type:n,depthBuffer:r,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,u=null,f=null,p=new qe;p.setAttribute("position",new Me([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Me([0,2,0,0,2,0],2));let g=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new De(p,g),x=new ji(-1,1,1,-1,0,1),y=null,w=null,M=!1,v,I=null,N=[],R=!1,D=performance.now();this.setSize=function(A,S){l.setSize(A,S),h!==null&&h.setSize(A,S),u!==null&&u.setSize(A,S);for(let C=0;C<N.length;C++){let G=N[C];G.setSize&&G.setSize(A,S)}},this.setEffects=function(A){N=A,R=N.length>0&&N[0].isRenderPass===!0;let S=l.width,C=l.height;N.length>0&&h===null&&(h=new sn(S,C,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),u=new sn(S,C,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let G=r===!0&&N.some(F=>F.needsDepthTexture===!0);G!==(l.depthTexture!==null)&&(G===!0&&f===null&&(f=new xi(S,C),o===!0&&(f.format=oi,f.type=is)),l.dispose(),l.depthTexture=G?f:null,l.resolveDepthBuffer=G,l.storeMultisampledDepthBuffer=G);for(let F=0;F<N.length;F++){let W=N[F];W.setSize&&W.setSize(S,C),G&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(f)}},this.begin=function(A,S){if(M||A.toneMapping===ri&&N.length===0)return!1;if(I=S,S!==null){let C=S.width,G=S.height;(l.width!==C||l.height!==G)&&this.setSize(C,G)}return R===!1&&A.setRenderTarget(l),v=A.toneMapping,A.toneMapping=ri,!0},this.hasRenderPass=function(){return R},this.end=function(A){A.toneMapping=v,M=!0;let S=performance.now(),C=(S-D)/1e3;D=S;let G=l,F=h;for(let W=0;W<N.length;W++){let j=N[W];j.enabled!==!1&&(j.render(A,F,G,C),j.needsSwap!==!1&&(G=F,F=F===h?u:h))}if(y!==A.outputColorSpace||w!==A.toneMapping){y=A.outputColorSpace,w=A.toneMapping,g.defines={},Le.getTransfer(y)===Be&&(g.defines.SRGB_TRANSFER="");let W=z0[w];W&&(g.defines[W]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=G.texture,A.setRenderTarget(I),A.render(_,x),I=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),f!==null&&f.dispose(),p.dispose(),g.dispose()}}var bf=new mn,Tf=new xi(1,1),wf=new Sr(1),Af=new xr,Ef=new sa,Pf=new Mr,ef=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),of=new Float32Array(4);function $s(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,o=ef[r];if(o===void 0&&(o=new Float32Array(r),ef[r]=o),t!==0){i.toArray(o,0);for(let l=1,h=0;l!==t;++l)h+=e,n[l].toArray(o,h)}return o}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function xl(n,t){let e=nf[t];e===void 0&&(e=new Int32Array(t),nf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function G0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function V0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function H0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function W0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;of.set(i),n.uniformMatrix2fv(this.addr,!1,of),Qe(e,i)}}function Y0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;rf.set(i),n.uniformMatrix3fv(this.addr,!1,rf),Qe(e,i)}}function q0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;sf.set(i),n.uniformMatrix4fv(this.addr,!1,sf),Qe(e,i)}}function Z0(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function J0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function K0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function j0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function e_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function yl(n){return n.version===0&&(n.compareFunction=Zc,n.needsUpdate=!0),n}function n_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_2D_SHADOW?o=yl(Tf):o=bf,e.setTexture2D(t||o,r)}function i_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||Ef,r)}function s_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=yl(wf):o=Pf,e.setTextureCube(t||o,r)}function r_(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Af,r)}function o_(n){switch(n){case 5126:return G0;case 35664:return V0;case 35665:return H0;case 35666:return X0;case 35674:return W0;case 35675:return Y0;case 35676:return q0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return K0;case 35669:case 35673:return $0;case 5125:return j0;case 36294:return Q0;case 36295:return t_;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}function a_(n,t){n.uniform1fv(this.addr,t)}function l_(n,t){let e=$s(t,this.size,2);n.uniform2fv(this.addr,e)}function c_(n,t){let e=$s(t,this.size,3);n.uniform3fv(this.addr,e)}function h_(n,t){let e=$s(t,this.size,4);n.uniform4fv(this.addr,e)}function u_(n,t){let e=$s(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function f_(n,t){let e=$s(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function d_(n,t){let e=$s(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function p_(n,t){n.uniform1iv(this.addr,t)}function m_(n,t){n.uniform2iv(this.addr,t)}function g_(n,t){n.uniform3iv(this.addr,t)}function __(n,t){n.uniform4iv(this.addr,t)}function x_(n,t){n.uniform1uiv(this.addr,t)}function y_(n,t){n.uniform2uiv(this.addr,t)}function v_(n,t){n.uniform3uiv(this.addr,t)}function M_(n,t){n.uniform4uiv(this.addr,t)}function S_(n,t,e){let i=this.cache,r=t.length,o=xl(e,r);je(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));let l;this.type===n.SAMPLER_2D_SHADOW?l=yl(Tf):l=bf;for(let h=0;h!==r;++h)e.setTexture2D(t[h]||l,o[h])}function b_(n,t,e){let i=this.cache,r=t.length,o=xl(e,r);je(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));for(let l=0;l!==r;++l)e.setTexture3D(t[l]||Ef,o[l])}function T_(n,t,e){let i=this.cache,r=t.length,o=xl(e,r);je(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));let l;this.type===n.SAMPLER_CUBE_SHADOW?l=yl(wf):l=Pf;for(let h=0;h!==r;++h)e.setTextureCube(t[h]||l,o[h])}function w_(n,t,e){let i=this.cache,r=t.length,o=xl(e,r);je(i,o)||(n.uniform1iv(this.addr,o),Qe(i,o));for(let l=0;l!==r;++l)e.setTexture2DArray(t[l]||Af,o[l])}function A_(n){switch(n){case 5126:return a_;case 35664:return l_;case 35665:return c_;case 35666:return h_;case 35674:return u_;case 35675:return f_;case 35676:return d_;case 5124:case 35670:return p_;case 35667:case 35671:return m_;case 35668:case 35672:return g_;case 35669:case 35673:return __;case 5125:return x_;case 36294:return y_;case 36295:return v_;case 36296:return M_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return T_;case 36289:case 36303:case 36311:case 36292:return w_}}var ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=o_(e.type)}},lh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A_(e.type)}},ch=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let o=0,l=r.length;o!==l;++o){let h=r[o];h.setValue(t,e[h.id],i)}}},sh=/(\w+)(\])?(\[|\.)?/g;function af(n,t){n.seq.push(t),n.map[t.id]=t}function E_(n,t,e){let i=n.name,r=i.length;for(sh.lastIndex=0;;){let o=sh.exec(i),l=sh.lastIndex,h=o[1],u=o[2]==="]",f=o[3];if(u&&(h=h|0),f===void 0||f==="["&&l+2===r){af(e,f===void 0?new ah(h,n,t):new lh(h,n,t));break}else{let g=e.map[h];g===void 0&&(g=new ch(h),af(e,g)),e=g}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){let h=t.getActiveUniform(e,l),u=t.getUniformLocation(e,h.name);E_(h,u,this)}let r=[],o=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(l):o.push(l);r.length>0&&(this.seq=r.concat(o))}setValue(t,e,i,r){let o=this.map[e];o!==void 0&&o.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let o=0,l=e.length;o!==l;++o){let h=e[o],u=i[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,o=t.length;r!==o;++r){let l=t[r];l.id in e&&i.push(l)}return i}};function lf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var P_=37297,C_=0;function I_(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let l=r;l<o;l++){let h=l+1;i.push(`${h===t?">":" "} ${h}: ${e[l]}`)}return i.join(`
`)}var cf=new Te;function R_(n){Le._getMatrix(cf,Le.workingColorSpace,n);let t=`mat3( ${cf.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case gr:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return ye("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function hf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let h=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+I_(n.getShaderSource(t),h)}else return o}function L_(n,t){let e=R_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var D_={[Lc]:"Linear",[Dc]:"Reinhard",[Nc]:"Cineon",[Oc]:"ACESFilmic",[Uc]:"AgX",[Xr]:"Neutral",[Fc]:"Custom"};function N_(n,t){let e=D_[t];return e===void 0?(ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pl=new X;function O_(){Le.getLuminanceCoefficients(pl);let n=pl.x.toFixed(4),t=pl.y.toFixed(4),e=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function U_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function B_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let o=n.getActiveAttrib(t,r),l=o.name,h=1;o.type===n.FLOAT_MAT2&&(h=2),o.type===n.FLOAT_MAT3&&(h=3),o.type===n.FLOAT_MAT4&&(h=4),e[l]={type:o.type,location:n.getAttribLocation(t,l),locationSize:h}}return e}function no(n){return n!==""}function uf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ff(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hh(n){return n.replace(z_,k_)}function k_(n,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hh(e)}var G_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(n){return n.replace(G_,V_)}function V_(n,t,e,i){let r="";for(let o=parseInt(t);o<parseInt(e);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function pf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var H_={[Qi]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function X_(n){return H_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W_={[zi]:"ENVMAP_MODE_REFRACTION"};function Y_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q_={[Ea]:"ENVMAP_BLENDING_MULTIPLY",[wu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function Z_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":q_[n.combine]||"ENVMAP_BLENDING_NONE"}function J_(n,t,e,i){let r=n.getContext(),o=e.defines,l=e.vertexShader,h=e.fragmentShader,u=X_(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Y_(e),g=Z_(e),_=F_(e),x=U_(o),y=r.createProgram(),w,M,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(no).join(`
`),w.length>0&&(w+=`
`),M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(no).join(`
`),M.length>0&&(M+=`
`)):(w=[pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),M=[pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Ee.tonemapping_pars_fragment:"",e.toneMapping!==ri?N_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,L_("linearToOutputTexel",e.outputColorSpace),O_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(no).join(`
`)),l=hh(l),l=uf(l,e),l=ff(l,e),h=hh(h),h=uf(h,e),h=ff(h,e),l=df(l),h=df(h),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,w=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,M=["#define varying in",e.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let I=v+w+l,N=v+M+h,R=lf(r,r.VERTEX_SHADER,I),D=lf(r,r.FRAGMENT_SHADER,N);r.attachShader(y,R),r.attachShader(y,D),e.index0AttributeName!==void 0?r.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(F){if(n.debug.checkShaderErrors){let W=r.getProgramInfoLog(y)||"",j=r.getShaderInfoLog(R)||"",B=r.getShaderInfoLog(D)||"",Y=W.trim(),J=j.trim(),st=B.trim(),et=!0,ut=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(et=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,R,D);else{let nt=hf(r,R,"vertex"),ot=hf(r,D,"fragment");ge("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Y+`
`+nt+`
`+ot)}else Y!==""?ye("WebGLProgram: Program Info Log:",Y):(J===""||st==="")&&(ut=!1);ut&&(F.diagnostics={runnable:et,programLog:Y,vertexShader:{log:J,prefix:w},fragmentShader:{log:st,prefix:M}})}r.deleteShader(R),r.deleteShader(D),S=new Zs(r,y),C=B_(r,y)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let G=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=r.getProgramParameter(y,P_)),G},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C_++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=R,this.fragmentShader=D,this}var K_=0,uh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new fh(t),e.set(t,i)),i}},fh=class{constructor(t){this.id=K_++,this.code=t,this.usedTimes=0}};function $_(n){return n===ki||n===$r||n===jr}function j_(n,t,e,i,r,o){let l=new Ns,h=new uh,u=new Set,f=[],p=new Map,g=i.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return u.add(S),S===0?"uv":`uv${S}`}function y(S,C,G,F,W,j){let B=F.fog,Y=W.geometry,J=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,st=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,et=t.get(S.envMap||J,st),ut=_[S.type],nt=i.precision;S.precision!==null&&(nt=i.getMaxPrecision(S.precision),nt!==S.precision&&ye("WebGLProgram.getParameters:",S.precision,"not supported, using",nt,"instead."));let ot=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,wt=ot!==void 0?ot.length:0,Nt=0;Y.morphAttributes.position!==void 0&&(Nt=1),Y.morphAttributes.normal!==void 0&&(Nt=2),Y.morphAttributes.color!==void 0&&(Nt=3);let it,Z,yt,Ct;if(ut){let q=li[ut];it=q.vertexShader,Z=q.fragmentShader}else{it=S.vertexShader,Z=S.fragmentShader;let q=h.getVertexShaderStage(S),mt=h.getFragmentShaderStage(S);h.update(S,q,mt),yt=q.id,Ct=mt.id}let Wt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Vt=W.isInstancedMesh===!0,se=W.isBatchedMesh===!0,Ut=!!S.map,Yt=!!S.matcap,Kt=!!et,lt=Kt&&et.isPMREMTexture===!0,ct=!!S.aoMap,vt=!!S.lightMap,Ht=!!S.bumpMap&&S.wireframe===!1,Et=!!S.normalMap,ee=!!S.displacementMap,Zt=!!S.emissiveMap,fe=!!S.metalnessMap,de=!!S.roughnessMap,pe=S.anisotropy>0,O=S.clearcoat>0,Mt=S.diffuseRoughness>0,H=S.dispersion>0,$=S.retroreflectivity>0,tt=S.iridescence>0,Gt=S.sheen>0,St=S.transmission>0,Bt=pe&&!!S.anisotropyMap,E=O&&!!S.clearcoatMap,T=O&&!!S.clearcoatNormalMap,Q=O&&!!S.clearcoatRoughnessMap,_t=Mt&&!!S.diffuseRoughnessMap,dt=tt&&!!S.iridescenceMap,zt=tt&&!!S.iridescenceThicknessMap,kt=Gt&&!!S.sheenColorMap,gt=Gt&&!!S.sheenRoughnessMap,ft=!!S.specularMap,Xt=!!S.specularColorMap,ie=!!S.specularIntensityMap,z=St&&!!S.transmissionMap,xt=St&&!!S.thicknessMap,It=!!S.gradientMap,qt=!!S.alphaMap,Jt=S.alphaTest>0,Qt=!!S.alphaHash,ue=!!S.extensions,Ot=ri;S.toneMapped&&(Wt===null||Wt.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let Se=lt?et.isCompressedCubeTexture?et.image[0].mipmaps:et.mipmaps:null,U={shaderID:ut,shaderType:S.type,shaderName:S.name,vertexShader:it,fragmentShader:Z,defines:S.defines,customVertexShaderID:yt,customFragmentShaderID:Ct,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:nt,batching:se,batchingColor:se&&W._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&W.instanceColor!==null,instancingMorph:Vt&&W.morphTexture!==null,outputColorSpace:Wt===null?n.outputColorSpace:Wt.isXRRenderTarget===!0?Wt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Ut,matcap:Yt,envMap:Kt,envMapMode:Kt&&et.mapping,envMapPMREM:lt,envMapMaxLod:lt?Se.length-1:null,envMapSize:lt?Se[0].width:null,aoMap:ct,lightMap:vt,bumpMap:Ht,normalMap:Et,displacementMap:ee,emissiveMap:Zt,normalMapObjectSpace:Et&&S.normalMapType===Cu,normalMapTangentSpace:Et&&S.normalMapType===Qr,packedNormalMap:Et&&S.normalMapType===Qr&&$_(S.normalMap.format),metalnessMap:fe,roughnessMap:de,anisotropy:pe,anisotropyMap:Bt,clearcoat:O,clearcoatMap:E,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Mt,diffuseRoughnessMap:_t,dispersion:H,retroreflection:$,iridescence:tt,iridescenceMap:dt,iridescenceThicknessMap:zt,sheen:Gt,sheenColorMap:kt,sheenRoughnessMap:gt,specularMap:ft,specularColorMap:Xt,specularIntensityMap:ie,transmission:St,transmissionMap:z,thicknessMap:xt,gradientMap:It,opaque:S.transparent===!1&&S.blending===Ys&&S.alphaToCoverage===!1,alphaMap:qt,alphaTest:Jt,alphaHash:Qt,combine:S.combine,mapUv:Ut&&x(S.map.channel),aoMapUv:ct&&x(S.aoMap.channel),lightMapUv:vt&&x(S.lightMap.channel),bumpMapUv:Ht&&x(S.bumpMap.channel),normalMapUv:Et&&x(S.normalMap.channel),displacementMapUv:ee&&x(S.displacementMap.channel),emissiveMapUv:Zt&&x(S.emissiveMap.channel),metalnessMapUv:fe&&x(S.metalnessMap.channel),roughnessMapUv:de&&x(S.roughnessMap.channel),anisotropyMapUv:Bt&&x(S.anisotropyMap.channel),clearcoatMapUv:E&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&x(S.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:gt&&x(S.sheenRoughnessMap.channel),specularMapUv:ft&&x(S.specularMap.channel),specularColorMapUv:Xt&&x(S.specularColorMap.channel),specularIntensityMapUv:ie&&x(S.specularIntensityMap.channel),transmissionMapUv:z&&x(S.transmissionMap.channel),thicknessMapUv:xt&&x(S.thicknessMap.channel),alphaMapUv:qt&&x(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Et||pe),vertexNormals:!!Y.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!Y.attributes.uv&&(Ut||qt),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||Y.attributes.normal===void 0&&Et===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Tt,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Nt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:j.filter(q=>q.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Ut&&S.map.isVideoTexture===!0&&Le.getTransfer(S.map.colorSpace)===Be,decodeVideoTextureEmissive:Zt&&S.emissiveMap.isVideoTexture===!0&&Le.getTransfer(S.emissiveMap.colorSpace)===Be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===rn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ue&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&S.extensions.multiDraw===!0||se)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return U.vertexUv1s=u.has(1),U.vertexUv2s=u.has(2),U.vertexUv3s=u.has(3),u.clear(),U}function w(S){let C=[];if(S.shaderID?C.push(S.shaderID):(C.push(S.customVertexShaderID),C.push(S.customFragmentShaderID)),S.defines!==void 0)for(let G in S.defines)C.push(G),C.push(S.defines[G]);return S.isRawShaderMaterial===!1&&(M(C,S),v(C,S)),C.push(S.customProgramCacheKey),C.join()}function M(S,C){S.push(C.precision),S.push(C.outputColorSpace),S.push(C.envMapMode),S.push(C.envMapPMREM),S.push(C.envMapMaxLod),S.push(C.envMapSize),S.push(C.mapUv),S.push(C.alphaMapUv),S.push(C.lightMapUv),S.push(C.aoMapUv),S.push(C.bumpMapUv),S.push(C.normalMapUv),S.push(C.displacementMapUv),S.push(C.emissiveMapUv),S.push(C.metalnessMapUv),S.push(C.roughnessMapUv),S.push(C.anisotropyMapUv),S.push(C.clearcoatMapUv),S.push(C.clearcoatNormalMapUv),S.push(C.clearcoatRoughnessMapUv),S.push(C.diffuseRoughnessMapUv),S.push(C.iridescenceMapUv),S.push(C.iridescenceThicknessMapUv),S.push(C.sheenColorMapUv),S.push(C.sheenRoughnessMapUv),S.push(C.specularMapUv),S.push(C.specularColorMapUv),S.push(C.specularIntensityMapUv),S.push(C.transmissionMapUv),S.push(C.thicknessMapUv),S.push(C.combine),S.push(C.fogExp2),S.push(C.sizeAttenuation),S.push(C.morphTargetsCount),S.push(C.numSunLights),S.push(C.numDirLights),S.push(C.numPointLights),S.push(C.numSpotLights),S.push(C.numSpotLightMaps),S.push(C.numHemiLights),S.push(C.numRectAreaLights),S.push(C.numSunLightShadows),S.push(C.numDirLightShadows),S.push(C.numPointLightShadows),S.push(C.numSpotLightShadows),S.push(C.numSpotLightShadowsWithMaps),S.push(C.numLightProbeGrids),S.push(C.shadowMapType),S.push(C.toneMapping),S.push(C.numClippingPlanes),S.push(C.numClipIntersection),S.push(C.depthPacking)}function v(S,C){l.disableAll(),C.instancing&&l.enable(0),C.instancingColor&&l.enable(1),C.instancingMorph&&l.enable(2),C.matcap&&l.enable(3),C.envMap&&l.enable(4),C.normalMapObjectSpace&&l.enable(5),C.normalMapTangentSpace&&l.enable(6),C.clearcoat&&l.enable(7),C.iridescence&&l.enable(8),C.alphaTest&&l.enable(9),C.vertexColors&&l.enable(10),C.vertexAlphas&&l.enable(11),C.vertexUv1s&&l.enable(12),C.vertexUv2s&&l.enable(13),C.vertexUv3s&&l.enable(14),C.vertexTangents&&l.enable(15),C.anisotropy&&l.enable(16),C.alphaHash&&l.enable(17),C.batching&&l.enable(18),C.dispersion&&l.enable(19),C.retroreflection&&l.enable(24),C.diffuseRoughness&&l.enable(25),C.batchingColor&&l.enable(20),C.gradientMap&&l.enable(21),C.packedNormalMap&&l.enable(22),C.vertexNormals&&l.enable(23),S.push(l.mask),l.disableAll(),C.fog&&l.enable(0),C.useFog&&l.enable(1),C.flatShading&&l.enable(2),C.logarithmicDepthBuffer&&l.enable(3),C.reversedDepthBuffer&&l.enable(4),C.skinning&&l.enable(5),C.morphTargets&&l.enable(6),C.morphNormals&&l.enable(7),C.morphColors&&l.enable(8),C.premultipliedAlpha&&l.enable(9),C.shadowMapEnabled&&l.enable(10),C.doubleSided&&l.enable(11),C.flipSided&&l.enable(12),C.useDepthPacking&&l.enable(13),C.dithering&&l.enable(14),C.transmission&&l.enable(15),C.sheen&&l.enable(16),C.opaque&&l.enable(17),C.pointsUvs&&l.enable(18),C.decodeVideoTexture&&l.enable(19),C.decodeVideoTextureEmissive&&l.enable(20),C.alphaToCoverage&&l.enable(21),C.numLightProbeGrids>0&&l.enable(22),C.hasPositionAttribute&&l.enable(23),S.push(l.mask)}function I(S){let C=_[S.type],G;if(C){let F=li[C];G=Zu.clone(F.uniforms)}else G=S.uniforms;return G}function N(S,C){let G=p.get(C);return G!==void 0?++G.usedTimes:(G=new J_(n,C,S,r),f.push(G),p.set(C,G)),G}function R(S){if(--S.usedTimes===0){let C=f.indexOf(S);f[C]=f[f.length-1],f.pop(),p.delete(S.cacheKey),S.destroy()}}function D(S){h.remove(S)}function A(){h.dispose()}return{getParameters:y,getProgramCacheKey:w,getUniforms:I,acquireProgram:N,releaseProgram:R,releaseShaderCache:D,programs:f,dispose:A}}function Q_(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let h=n.get(l);return h===void 0&&(h={},n.set(l,h)),h}function i(l){n.delete(l)}function r(l,h,u){n.get(l)[h]=u}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:o}}function tx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function mf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gf(){let n=[],t=0,e=[],i=[],r=[];function o(){t=0,e.length=0,i.length=0,r.length=0}function l(_){let x=0;return _.isInstancedMesh&&(x+=2),_.isSkinnedMesh&&(x+=1),x}function h(_,x,y,w,M,v){let I=n[t];return I===void 0?(I={id:_.id,object:_,geometry:x,material:y,materialVariant:l(_),groupOrder:w,renderOrder:_.renderOrder,z:M,group:v},n[t]=I):(I.id=_.id,I.object=_,I.geometry=x,I.material=y,I.materialVariant=l(_),I.groupOrder=w,I.renderOrder=_.renderOrder,I.z=M,I.group=v),t++,I}function u(_,x,y,w,M,v,I){I.reversedDepth===!0&&(M=-M);let N=h(_,x,y,w,M,v);y.transmission>0?i.push(N):y.transparent===!0?r.push(N):e.push(N)}function f(_,x,y,w,M,v){let I=h(_,x,y,w,M,v);y.transmission>0?i.unshift(I):y.transparent===!0?r.unshift(I):e.unshift(I)}function p(_,x){e.length>1&&e.sort(_||tx),i.length>1&&i.sort(x||mf),r.length>1&&r.sort(x||mf)}function g(){for(let _=t,x=n.length;_<x;_++){let y=n[_];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:i,transparent:r,init:o,push:u,unshift:f,finish:g,sort:p}}function ex(){let n=new WeakMap;function t(i,r){let o=n.get(i),l;return o===void 0?(l=new gf,n.set(i,[l])):r>=o.length?(l=new gf,o.push(l)):l=o[r],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function nx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new ve};break;case"SpotLight":e={position:new X,direction:new X,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function ix(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var sx=0;function rx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ox(n){let t=new nx,e=ix(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new X,o=new Ne,l=new Ne;function h(f){let p=0,g=0,_=0,x=0,y=0,w=0,M=0,v=0,I=0,N=0,R=0,D=0,A=0,S=0,C=0,G=0;f.sort(rx);for(let W=0,j=f.length;W<j;W++){let B=f[W],Y=B.color,J=B.intensity,st=B.distance,et=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ki?et=B.shadow.map.texture:et=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)p+=Y.r*J,g+=Y.g*J,_+=Y.b*J;else if(B.isSunLight){let ut=t.get(B);if(ut.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let nt=B.shadow,ot=e.get(B);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[y]=ot,i.sunShadowMap[y]=et;let wt=nt.getViewportCount();for(let Nt=0;Nt<wt;Nt++)i.sunShadowMatrix[w+Nt]=nt.getMatrix(Nt),i.sunShadowCascade[w+Nt]=nt._cascadeData[Nt];w+=wt,y++}i.sun[x]=ut,x++}else if(B.isDirectionalLight){let ut=t.get(B);if(ut.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let nt=B.shadow,ot=e.get(B);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.directionalShadow[M]=ot,i.directionalShadowMap[M]=et,i.directionalShadowMatrix[M]=B.shadow.matrix,D++}i.directional[M]=ut,M++}else if(B.isSpotLight){let ut=t.get(B);ut.position.setFromMatrixPosition(B.matrixWorld),ut.color.copy(Y).multiplyScalar(J),ut.distance=st,ut.coneCos=Math.cos(B.angle),ut.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),ut.decay=B.decay,i.spot[I]=ut;let nt=B.shadow;if(B.map&&(i.spotLightMap[C]=B.map,C++,nt.updateMatrices(B),B.castShadow&&G++),i.spotLightMatrix[I]=nt.matrix,B.castShadow){let ot=e.get(B);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,i.spotShadow[I]=ot,i.spotShadowMap[I]=et,S++}I++}else if(B.isRectAreaLight){let ut=t.get(B);ut.color.copy(Y).multiplyScalar(J),ut.halfWidth.set(B.width*.5,0,0),ut.halfHeight.set(0,B.height*.5,0),i.rectArea[N]=ut,N++}else if(B.isPointLight){let ut=t.get(B);if(ut.color.copy(B.color).multiplyScalar(B.intensity),ut.distance=B.distance,ut.decay=B.decay,B.castShadow){let nt=B.shadow,ot=e.get(B);ot.shadowIntensity=nt.intensity,ot.shadowBias=nt.bias,ot.shadowNormalBias=nt.normalBias,ot.shadowRadius=nt.radius,ot.shadowMapSize=nt.mapSize,ot.shadowCameraNear=nt.camera.near,ot.shadowCameraFar=nt.camera.far,i.pointShadow[v]=ot,i.pointShadowMap[v]=et,i.pointShadowMatrix[v]=B.shadow.matrix,A++}i.point[v]=ut,v++}else if(B.isHemisphereLight){let ut=t.get(B);ut.skyColor.copy(B.color).multiplyScalar(J),ut.groundColor.copy(B.groundColor).multiplyScalar(J),i.hemi[R]=ut,R++}}N>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=g,i.ambient[2]=_;let F=i.hash;(F.sunLength!==x||F.directionalLength!==M||F.pointLength!==v||F.spotLength!==I||F.rectAreaLength!==N||F.hemiLength!==R||F.numSunShadows!==y||F.numDirectionalShadows!==D||F.numPointShadows!==A||F.numSpotShadows!==S||F.numSpotMaps!==C)&&(i.sun.length=x,i.directional.length=M,i.spot.length=I,i.rectArea.length=N,i.point.length=v,i.hemi.length=R,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+C-G,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=G,F.sunLength=x,F.directionalLength=M,F.pointLength=v,F.spotLength=I,F.rectAreaLength=N,F.hemiLength=R,F.numSunShadows=y,F.numDirectionalShadows=D,F.numPointShadows=A,F.numSpotShadows=S,F.numSpotMaps=C,i.version=sx++)}function u(f,p){let g=0,_=0,x=0,y=0,w=0,M=0,v=p.matrixWorldInverse;for(let I=0,N=f.length;I<N;I++){let R=f[I];if(R.isSunLight){let D=i.sun[g];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(v),g++}else if(R.isDirectionalLight){let D=i.directional[_];D.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(v),_++}else if(R.isSpotLight){let D=i.spot[y];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(v),D.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(v),y++}else if(R.isRectAreaLight){let D=i.rectArea[w];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(v),l.identity(),o.copy(R.matrixWorld),o.premultiply(v),l.extractRotation(o),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),D.halfWidth.applyMatrix4(l),D.halfHeight.applyMatrix4(l),w++}else if(R.isPointLight){let D=i.point[x];D.position.setFromMatrixPosition(R.matrixWorld),D.position.applyMatrix4(v),x++}else if(R.isHemisphereLight){let D=i.hemi[M];D.direction.setFromMatrixPosition(R.matrixWorld),D.direction.transformDirection(v),M++}}}return{setup:h,setupView:u,state:i}}function _f(n){let t=new ox(n),e=[],i=[],r=[];function o(g){p.camera=g,e.length=0,i.length=0,r.length=0}function l(g){g.isLightProbeGrid?r.push(g):e.push(g)}function h(g){i.push(g)}function u(){t.setup(e),r.sort((g,_)=>g.priority-_.priority||g.id-_.id)}function f(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:u,setupLightsView:f,pushLight:l,pushShadow:h}}function ax(n){let t=new WeakMap;function e(r,o=0){let l=t.get(r),h;return l===void 0?(h=new _f(n),t.set(r,[h])):o>=l.length?(h=new _f(n),l.push(h)):h=l[o],h}function i(){t=new WeakMap}return{get:e,dispose:i}}var lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`,hx=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],ux=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],xf=new Ne,eo=new X,rh=new X;function fx(n,t,e){let i=new Di,r=new Pt,o=new Pt,l=new ke,h=new da,u=new pa,f={},p=e.maxTextureSize,g={[si]:rn,[rn]:si,[on]:on},_=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),x=_.clone();x.defines.HORIZONTAL_PASS=1;let y=new qe;y.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new De(y,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qi;let v=this.type;this.render=function(A,S,C){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||A.length===0)return;this.type===lu&&(ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qi);let G=n.getRenderTarget(),F=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),j=n.state;j.setBlending(vi),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let B=v!==this.type;B&&S.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(J=>J.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,J=A.length;Y<J;Y++){let st=A[Y],et=st.shadow;if(et===void 0){ye("WebGLShadowMap:",st,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;r.copy(et.mapSize);let ut=et.getFrameExtents();r.multiply(ut),o.copy(et.mapSize),(r.x>p||r.y>p)&&(r.x>p&&(o.x=Math.floor(p/ut.x),r.x=o.x*ut.x,et.mapSize.x=o.x),r.y>p&&(o.y=Math.floor(p/ut.y),r.y=o.y*ut.y,et.mapSize.y=o.y));let nt=n.state.buffers.depth.getReversed();if(et.camera._reversedDepth=nt,et.map===null||B===!0){if(et.map!==null&&(et.map.depthTexture!==null&&(et.map.depthTexture.dispose(),et.map.depthTexture=null),et.map.dispose()),this.type===Ws){if(st.isPointLight){ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}et.map=new sn(r.x,r.y,{format:ki,type:Dn,minFilter:dn,magFilter:dn,generateMipmaps:!1}),et.map.texture.name=st.name+".shadowMap",et.map.depthTexture=new xi(r.x,r.y,Mn),et.map.depthTexture.name=st.name+".shadowMapDepth",et.map.depthTexture.format=Qn,et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=Ye,et.map.depthTexture.magFilter=Ye}else st.isPointLight?(et.map=new io(r.x),et.map.depthTexture=new Sr(r.x,Wn)):(et.map=new sn(r.x,r.y),et.map.depthTexture=new xi(r.x,r.y,Wn)),et.map.depthTexture.name=st.name+".shadowMap",et.map.depthTexture.format=Qn,this.type===Qi?(et.map.depthTexture.compareFunction=nt?qc:Yc,et.map.depthTexture.minFilter=dn,et.map.depthTexture.magFilter=dn):(et.map.depthTexture.compareFunction=null,et.map.depthTexture.minFilter=Ye,et.map.depthTexture.magFilter=Ye);et.camera.updateProjectionMatrix()}et.map.isWebGLCubeRenderTarget!==!0&&(et.map.width!==r.x||et.map.height!==r.y)&&et.map.setSize(r.x,r.y);let ot=et.map.isWebGLCubeRenderTarget?6:et.getViewportCount();st.isPointLight!==!0&&et.updateMatrices(st,C);let wt=(et.camera.layers.mask&4294967294)!==0?et.camera.layers:C.layers;for(let Nt=0;Nt<ot;Nt++){let it=et.getCamera(Nt);if(st.isPointLight){let Z=et.camera,yt=et.matrix,Ct=st.distance||Z.far;Ct!==Z.far&&(Z.far=Ct,Z.updateProjectionMatrix()),eo.setFromMatrixPosition(st.matrixWorld),Z.position.copy(eo),rh.copy(Z.position),rh.add(hx[Nt]),Z.up.copy(ux[Nt]),Z.lookAt(rh),Z.updateMatrixWorld(),yt.makeTranslation(-eo.x,-eo.y,-eo.z),xf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),et._frustum.setFromProjectionMatrix(xf,Z.coordinateSystem,Z.reversedDepth)}if(et.map.isWebGLCubeRenderTarget)n.setRenderTarget(et.map,Nt),n.clear();else{Nt===0&&(n.setRenderTarget(et.map),n.clear());let Z=et.getViewport(Nt);l.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),j.viewport(l)}i=et.getFrustum(Nt),R(S,C,it,st,wt,this.type)}et.isPointLightShadow!==!0&&this.type===Ws&&I(et,C),et.needsUpdate=!1}v=this.type,M.needsUpdate=!1,n.setRenderTarget(G,F,W)};function I(A,S){let C=t.update(w);_.defines.VSM_SAMPLES!==A.blurSamples&&(_.defines.VSM_SAMPLES=A.blurSamples,x.defines.VSM_SAMPLES=A.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),A.mapPass===null?A.mapPass=new sn(r.x,r.y,{format:ki,type:Dn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),_.uniforms.shadow_pass.value=A.map.depthTexture,_.uniforms.resolution.value.set(A.map.width,A.map.height),_.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(S,null,C,_,w,null),x.uniforms.shadow_pass.value=A.mapPass.texture,x.uniforms.resolution.value.set(A.map.width,A.map.height),x.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(S,null,C,x,w,null)}function N(A,S,C,G){let F=null,W=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(W!==void 0)F=W;else if(F=C.isPointLight===!0?u:h,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let j=F.uuid,B=S.uuid,Y=f[j];Y===void 0&&(Y={},f[j]=Y);let J=Y[B];J===void 0&&(J=F.clone(),Y[B]=J,S.addEventListener("dispose",D)),F=J}if(F.visible=S.visible,F.wireframe=S.wireframe,G===Ws?F.side=S.shadowSide!==null?S.shadowSide:S.side:F.side=S.shadowSide!==null?S.shadowSide:g[S.side],F.alphaMap=S.alphaMap,F.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,F.map=S.map,F.clipShadows=S.clipShadows,F.clippingPlanes=S.clippingPlanes,F.clipIntersection=S.clipIntersection,F.displacementMap=S.displacementMap,F.displacementScale=S.displacementScale,F.displacementBias=S.displacementBias,F.wireframeLinewidth=S.wireframeLinewidth,F.linewidth=S.linewidth,C.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let j=n.properties.get(F);j.light=C}return F}function R(A,S,C,G,F,W){if(A.visible===!1)return;if(A.layers.test(F)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&W===Ws)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let Y=t.update(A),J=A.material;if(Array.isArray(J)){let st=Y.groups;for(let et=0,ut=st.length;et<ut;et++){let nt=st[et],ot=J[nt.materialIndex];if(ot&&ot.visible){let wt=N(A,ot,G,W);A.onBeforeShadow(n,A,S,C,Y,wt,nt),n.renderBufferDirect(C,null,Y,wt,A,nt),A.onAfterShadow(n,A,S,C,Y,wt,nt)}}}else if(J.visible){let st=N(A,J,G,W);A.onBeforeShadow(n,A,S,C,Y,st,null),n.renderBufferDirect(C,null,Y,st,A,null),A.onAfterShadow(n,A,S,C,Y,st,null)}}let B=A.children;for(let Y=0,J=B.length;Y<J;Y++)R(B[Y],S,C,G,F,W)}function D(A){A.target.removeEventListener("dispose",D);for(let C in f){let G=f[C],F=A.target.uuid;F in G&&(G[F].dispose(),delete G[F])}}}function dx(n,t){function e(){let z=!1,xt=new ke,It=null,qt=new ke(0,0,0,0);return{setMask:function(Jt){It!==Jt&&!z&&(n.colorMask(Jt,Jt,Jt,Jt),It=Jt)},setLocked:function(Jt){z=Jt},setClear:function(Jt,Qt,ue,Ot,Se){Se===!0&&(Jt*=Ot,Qt*=Ot,ue*=Ot),xt.set(Jt,Qt,ue,Ot),qt.equals(xt)===!1&&(n.clearColor(Jt,Qt,ue,Ot),qt.copy(xt))},reset:function(){z=!1,It=null,qt.set(-1,0,0,0)}}}function i(){let z=!1,xt=!1,It=null,qt=null,Jt=null;return{setReversed:function(Qt){if(xt!==Qt){let ue=t.get("EXT_clip_control");Qt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),xt=Qt;let Ot=Jt;Jt=null,this.setClear(Ot)}},getReversed:function(){return xt},setTest:function(Qt){Qt?Tt(n.DEPTH_TEST):Vt(n.DEPTH_TEST)},setMask:function(Qt){It!==Qt&&!z&&(n.depthMask(Qt),It=Qt)},setFunc:function(Qt){if(xt&&(Qt=ku[Qt]),qt!==Qt){switch(Qt){case qo:n.depthFunc(n.NEVER);break;case Zo:n.depthFunc(n.ALWAYS);break;case Jo:n.depthFunc(n.LESS);break;case Cs:n.depthFunc(n.LEQUAL);break;case Ko:n.depthFunc(n.EQUAL);break;case $o:n.depthFunc(n.GEQUAL);break;case jo:n.depthFunc(n.GREATER);break;case Qo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}qt=Qt}},setLocked:function(Qt){z=Qt},setClear:function(Qt){Jt!==Qt&&(Jt=Qt,xt&&(Qt=1-Qt),n.clearDepth(Qt))},reset:function(){z=!1,It=null,qt=null,Jt=null,xt=!1}}}function r(){let z=!1,xt=null,It=null,qt=null,Jt=null,Qt=null,ue=null,Ot=null,Se=null;return{setTest:function(U){z||(U?Tt(n.STENCIL_TEST):Vt(n.STENCIL_TEST))},setMask:function(U){xt!==U&&!z&&(n.stencilMask(U),xt=U)},setFunc:function(U,q,mt){(It!==U||qt!==q||Jt!==mt)&&(n.stencilFunc(U,q,mt),It=U,qt=q,Jt=mt)},setOp:function(U,q,mt){(Qt!==U||ue!==q||Ot!==mt)&&(n.stencilOp(U,q,mt),Qt=U,ue=q,Ot=mt)},setLocked:function(U){z=U},setClear:function(U){Se!==U&&(n.clearStencil(U),Se=U)},reset:function(){z=!1,xt=null,It=null,qt=null,Jt=null,Qt=null,ue=null,Ot=null,Se=null}}}let o=new e,l=new i,h=new r,u={},f=new WeakMap,p={},g={},_={},x=new WeakMap,y=[],w=null,M=!1,v=null,I=null,N=null,R=null,D=null,A=null,S=null,C=new ve(0,0,0),G=0,F=!1,W=null,j=null,B=null,Y=null,J=null,st=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),et=!1,ut=0,nt=n.getParameter(n.VERSION);nt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(nt)[1]),et=ut>=1):nt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),et=ut>=2);let ot=null,wt={},Nt=n.getParameter(n.SCISSOR_BOX),it=n.getParameter(n.VIEWPORT),Z=new ke().fromArray(Nt),yt=new ke().fromArray(it);function Ct(z,xt,It,qt){let Jt=new Uint8Array(4),Qt=n.createTexture();n.bindTexture(z,Qt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<It;ue++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(xt,0,n.RGBA,1,1,qt,0,n.RGBA,n.UNSIGNED_BYTE,Jt):n.texImage2D(xt+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Jt);return Qt}let Wt={};Wt[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Wt[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Wt[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Wt[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Tt(n.DEPTH_TEST),l.setFunc(Cs),Et(!1),ee(Ac),Tt(n.CULL_FACE),vt(vi);function Tt(z){p[z]!==!0&&(n.enable(z),p[z]=!0)}function Vt(z){p[z]!==!1&&(n.disable(z),p[z]=!1)}function se(z,xt){return z===n.FRAMEBUFFER?_[n.DRAW_FRAMEBUFFER]===xt&&_[n.READ_FRAMEBUFFER]===xt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,xt),_[n.DRAW_FRAMEBUFFER]=xt,_[n.READ_FRAMEBUFFER]=xt,!0):_[z]===xt?!1:(n.bindFramebuffer(z,xt),_[z]=xt,!0)}function Ut(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),_[z]||null}function Yt(z,xt){let It=y,qt=!1;if(z){It=x.get(xt),It===void 0&&(It=[],x.set(xt,It));let Jt=z.textures;if(It.length!==Jt.length||It[0]!==n.COLOR_ATTACHMENT0){for(let Qt=0,ue=Jt.length;Qt<ue;Qt++)It[Qt]=n.COLOR_ATTACHMENT0+Qt;It.length=Jt.length,qt=!0}}else It[0]!==n.BACK&&(It[0]=n.BACK,qt=!0);qt&&n.drawBuffers(It)}function Kt(z){return w!==z?(n.useProgram(z),w=z,!0):!1}let lt={[ts]:n.FUNC_ADD,[cu]:n.FUNC_SUBTRACT,[hu]:n.FUNC_REVERSE_SUBTRACT};lt[uu]=n.MIN,lt[fu]=n.MAX;let ct={[du]:n.ZERO,[es]:n.ONE,[pu]:n.SRC_COLOR,[Ic]:n.SRC_ALPHA,[vu]:n.SRC_ALPHA_SATURATE,[xu]:n.DST_COLOR,[gu]:n.DST_ALPHA,[mu]:n.ONE_MINUS_SRC_COLOR,[Rc]:n.ONE_MINUS_SRC_ALPHA,[yu]:n.ONE_MINUS_DST_COLOR,[_u]:n.ONE_MINUS_DST_ALPHA,[Mu]:n.CONSTANT_COLOR,[Su]:n.ONE_MINUS_CONSTANT_COLOR,[bu]:n.CONSTANT_ALPHA,[Tu]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(z,xt,It,qt,Jt,Qt,ue,Ot,Se,U){if(z===vi){M===!0&&(Vt(n.BLEND),M=!1);return}if(M===!1&&(Tt(n.BLEND),M=!0),z!==Aa){if(z!==v||U!==F){if((I!==ts||D!==ts)&&(n.blendEquation(n.FUNC_ADD),I=ts,D=ts),U)switch(z){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFunc(n.ONE,n.ONE);break;case Pc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Cc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ge("WebGLState: Invalid blending: ",z);break}else switch(z){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ec:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pc:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Cc:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",z);break}N=null,R=null,A=null,S=null,C.set(0,0,0),G=0,v=z,F=U}return}Jt=Jt||xt,Qt=Qt||It,ue=ue||qt,(xt!==I||Jt!==D)&&(n.blendEquationSeparate(lt[xt],lt[Jt]),I=xt,D=Jt),(It!==N||qt!==R||Qt!==A||ue!==S)&&(n.blendFuncSeparate(ct[It],ct[qt],ct[Qt],ct[ue]),N=It,R=qt,A=Qt,S=ue),(Ot.equals(C)===!1||Se!==G)&&(n.blendColor(Ot.r,Ot.g,Ot.b,Se),C.copy(Ot),G=Se),v=z,F=!1}function Ht(z,xt){z.side===on?Vt(n.CULL_FACE):Tt(n.CULL_FACE);let It=z.side===rn;xt&&(It=!It),Et(It),z.blending===Ys&&z.transparent===!1?vt(vi):vt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),o.setMask(z.colorWrite);let qt=z.stencilWrite;h.setTest(qt),qt&&(h.setMask(z.stencilWriteMask),h.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),h.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),fe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):Vt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Et(z){W!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),W=z)}function ee(z){z!==ou?(Tt(n.CULL_FACE),z!==j&&(z===Ac?n.cullFace(n.BACK):z===au?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Vt(n.CULL_FACE),j=z}function Zt(z){z!==B&&(et&&n.lineWidth(z),B=z)}function fe(z,xt,It){z?(Tt(n.POLYGON_OFFSET_FILL),(Y!==xt||J!==It)&&(Y=xt,J=It,l.getReversed()&&(xt=-xt,It=-It),n.polygonOffset(xt,It))):Vt(n.POLYGON_OFFSET_FILL)}function de(z){z?Tt(n.SCISSOR_TEST):Vt(n.SCISSOR_TEST)}function pe(z){z===void 0&&(z=n.TEXTURE0+st-1),ot!==z&&(n.activeTexture(z),ot=z)}function O(z,xt,It){It===void 0&&(ot===null?It=n.TEXTURE0+st-1:It=ot);let qt=wt[It];qt===void 0&&(qt={type:void 0,texture:void 0},wt[It]=qt),(qt.type!==z||qt.texture!==xt)&&(ot!==It&&(n.activeTexture(It),ot=It),n.bindTexture(z,xt||Wt[z]),qt.type=z,qt.texture=xt)}function Mt(){let z=wt[ot];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function H(){try{n.compressedTexImage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function $(){try{n.compressedTexImage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function tt(){try{n.texSubImage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function Gt(){try{n.texSubImage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function St(){try{n.compressedTexSubImage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function Bt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function E(){try{n.texStorage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function T(){try{n.texStorage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function Q(){try{n.texImage2D(...arguments)}catch(z){ge("WebGLState:",z)}}function _t(){try{n.texImage3D(...arguments)}catch(z){ge("WebGLState:",z)}}function dt(z){return g[z]!==void 0?g[z]:n.getParameter(z)}function zt(z,xt){g[z]!==xt&&(n.pixelStorei(z,xt),g[z]=xt)}function kt(z){Z.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Z.copy(z))}function gt(z){yt.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),yt.copy(z))}function ft(z,xt){let It=f.get(xt);It===void 0&&(It=new WeakMap,f.set(xt,It));let qt=It.get(z);qt===void 0&&(qt=n.getUniformBlockIndex(xt,z.name),n.uniformBlockBinding(xt,qt,qt),It.set(z,qt))}function Xt(z,xt,It){let Jt=f.get(xt).get(z);u[Jt]!==It&&(n.bindBufferBase(n.UNIFORM_BUFFER,Jt,It),u[Jt]=It)}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},g={},ot=null,wt={},_={},u={},x=new WeakMap,y=[],w=null,M=!1,v=null,I=null,N=null,R=null,D=null,A=null,S=null,C=new ve(0,0,0),G=0,F=!1,W=null,j=null,B=null,Y=null,J=null,Z.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Tt,disable:Vt,bindFramebuffer:se,getBoundFramebuffer:Ut,drawBuffers:Yt,useProgram:Kt,setBlending:vt,setMaterial:Ht,setFlipSided:Et,setCullFace:ee,setLineWidth:Zt,setPolygonOffset:fe,setScissorTest:de,activeTexture:pe,bindTexture:O,unbindTexture:Mt,compressedTexImage2D:H,compressedTexImage3D:$,texImage2D:Q,texImage3D:_t,pixelStorei:zt,getParameter:dt,updateUBOMapping:ft,uniformBlockBinding:Xt,texStorage2D:E,texStorage3D:T,texSubImage2D:tt,texSubImage3D:Gt,compressedTexSubImage2D:St,compressedTexSubImage3D:Bt,scissor:kt,viewport:gt,reset:ie}}function px(n,t,e,i,r,o,l){let h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Pt,p=new WeakMap,g=new Set,_,x=new WeakMap,y=new Set,w=new FinalizationRegistry(E=>y.delete(E)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(E,T){return M?new OffscreenCanvas(E,T):_r("canvas")}function I(E,T,Q){let _t=1,dt=Bt(E);if((dt.width>Q||dt.height>Q)&&(_t=Q/Math.max(dt.width,dt.height)),_t<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let zt=Math.floor(_t*dt.width),kt=Math.floor(_t*dt.height);_===void 0&&(_=v(zt,kt));let gt=T?v(zt,kt):_;return gt.width=zt,gt.height=kt,gt.getContext("2d").drawImage(E,0,0,zt,kt),ye("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+zt+"x"+kt+")."),gt}else return"data"in E&&ye("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),E;return E}function N(E){return E.type===Mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function R(E){n.generateMipmap(E)}function D(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(E,T,Q,_t,dt,zt=!1){if(E!==null){if(n[E]!==void 0)return n[E];ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let kt;_t&&(kt=t.get("EXT_texture_norm16"),kt||ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=T;if(T===n.RED&&(Q===n.FLOAT&&(gt=n.R32F),Q===n.HALF_FLOAT&&(gt=n.R16F),Q===n.UNSIGNED_BYTE&&(gt=n.R8),Q===n.UNSIGNED_SHORT&&kt&&(gt=kt.R16_EXT),Q===n.SHORT&&kt&&(gt=kt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(gt=n.R8UI),Q===n.UNSIGNED_SHORT&&(gt=n.R16UI),Q===n.UNSIGNED_INT&&(gt=n.R32UI),Q===n.BYTE&&(gt=n.R8I),Q===n.SHORT&&(gt=n.R16I),Q===n.INT&&(gt=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(gt=n.RG32F),Q===n.HALF_FLOAT&&(gt=n.RG16F),Q===n.UNSIGNED_BYTE&&(gt=n.RG8),Q===n.UNSIGNED_SHORT&&kt&&(gt=kt.RG16_EXT),Q===n.SHORT&&kt&&(gt=kt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(gt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(gt=n.RG16UI),Q===n.UNSIGNED_INT&&(gt=n.RG32UI),Q===n.BYTE&&(gt=n.RG8I),Q===n.SHORT&&(gt=n.RG16I),Q===n.INT&&(gt=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(gt=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(gt=n.RGB16UI),Q===n.UNSIGNED_INT&&(gt=n.RGB32UI),Q===n.BYTE&&(gt=n.RGB8I),Q===n.SHORT&&(gt=n.RGB16I),Q===n.INT&&(gt=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(gt=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(gt=n.RGBA16UI),Q===n.UNSIGNED_INT&&(gt=n.RGBA32UI),Q===n.BYTE&&(gt=n.RGBA8I),Q===n.SHORT&&(gt=n.RGBA16I),Q===n.INT&&(gt=n.RGBA32I)),T===n.RGB&&(Q===n.UNSIGNED_SHORT&&kt&&(gt=kt.RGB16_EXT),Q===n.SHORT&&kt&&(gt=kt.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(gt=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(gt=n.R11F_G11F_B10F)),T===n.RGBA){let ft=zt?gr:Le.getTransfer(dt);Q===n.FLOAT&&(gt=n.RGBA32F),Q===n.HALF_FLOAT&&(gt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(gt=ft===Be?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&kt&&(gt=kt.RGBA16_EXT),Q===n.SHORT&&kt&&(gt=kt.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(gt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(gt=n.RGB5_A1)}return(gt===n.R16F||gt===n.R32F||gt===n.RG16F||gt===n.RG32F||gt===n.RGBA16F||gt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function S(E,T){let Q;return E?T===null||T===Wn||T===is?Q=n.DEPTH24_STENCIL8:T===Mn?Q=n.DEPTH32F_STENCIL8:T===qs&&(Q=n.DEPTH24_STENCIL8,ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wn||T===is?Q=n.DEPTH_COMPONENT24:T===Mn?Q=n.DEPTH_COMPONENT32F:T===qs&&(Q=n.DEPTH_COMPONENT16),Q}function C(E,T){return N(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ye&&E.minFilter!==dn?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function G(E){let T=new WeakRef(E);i.get(E).__ref=T,y.add(T),w.register(E,T,T)}function F(E){let T=i.get(E).__ref;T!==void 0&&(y.delete(T),w.unregister(T))}function W(E){B(E.target)}function j(E){Y(E.target)}function B(E){E.removeEventListener("dispose",W),F(E),st(E),E.isVideoTexture&&p.delete(E),E.isHTMLTexture&&g.delete(E)}function Y(E){E.removeEventListener("dispose",j),F(E),ut(E)}function J(){for(let E of y){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?Y(T):B(T))}y.clear(),g.clear()}function st(E){let T=i.get(E);if(T.__webglInit===void 0)return;let Q=E.source,_t=x.get(Q);if(_t){let dt=_t[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&et(E),Object.keys(_t).length===0&&x.delete(Q)}i.remove(E)}function et(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let Q=E.source,_t=x.get(Q);delete _t[T.__cacheKey],l.memory.textures--}function ut(E){let T=i.get(E);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=E.depthTexture;if(Q&&Q.renderTarget===E&&B(Q),E.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let zt=0;zt<T.__webglFramebuffer[dt].length;zt++)n.deleteFramebuffer(T.__webglFramebuffer[dt][zt]);else n.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)n.deleteFramebuffer(T.__webglFramebuffer[dt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let _t=E.textures;for(let dt=0,zt=_t.length;dt<zt;dt++){let kt=i.get(_t[dt]);kt.__webglTexture&&(n.deleteTexture(kt.__webglTexture),l.memory.textures--),i.remove(_t[dt])}i.remove(E)}let nt=0;function ot(){nt=0}function wt(){return nt}function Nt(E){nt=E}function it(){let E=nt;return E>=r.maxTextures&&ye("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+r.maxTextures),nt+=1,E}function Z(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.mipmapsAutoUpdate),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function yt(E,T){let Q=i.get(E);if(E.isVideoTexture&&Gt(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&Q.__version!==E.version){let _t=E.image;if(_t===null)ye("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)ye("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(Q,E,T);return}}else E.isExternalTexture&&(Q.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function Ct(E,T){let Q=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Q.__version!==E.version){vt(Q,E,T);return}else E.isExternalTexture&&(Q.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function Wt(E,T){let Q=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&Q.__version!==E.version){vt(Q,E,T);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function Tt(E,T){let Q=i.get(E);if(E.version>0&&Q.__version!==E.version){Ht(Q,E,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}let Vt={[Ii]:n.REPEAT,[$n]:n.CLAMP_TO_EDGE,[ta]:n.MIRRORED_REPEAT},se={[Ye]:n.NEAREST,[Pa]:n.NEAREST_MIPMAP_NEAREST,[zc]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[Eu]:n.LINEAR_MIPMAP_NEAREST,[ns]:n.LINEAR_MIPMAP_LINEAR},Ut={[Ru]:n.NEVER,[Zc]:n.ALWAYS,[Lu]:n.LESS,[Yc]:n.LEQUAL,[Du]:n.EQUAL,[qc]:n.GEQUAL,[Nu]:n.GREATER,[Ou]:n.NOTEQUAL};function Yt(E,T){let Q=T.magFilter,_t=T.minFilter;if(T.type===Mn&&T.format!==Qn&&T.format!==oi&&t.has("OES_texture_float_linear")===!1&&((Q!==Ye||_t!==Ye&&_t!==Pa)&&jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Ye,_t=_t!==Ye&&_t!==dn&&T.mipmaps.length>0?Pa:Ye),n.texParameteri(E,n.TEXTURE_WRAP_S,Vt[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Vt[T.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Vt[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,se[Q]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,se[_t]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ye||T.minFilter!==zc&&T.minFilter!==ns||T.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Kt(E,T){let Q=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",W),G(T));let _t=T.source,dt=x.get(_t);dt===void 0&&(dt={},x.set(_t,dt));let zt=Z(T);if(zt!==E.__cacheKey){dt[zt]===void 0&&(dt[zt]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,Q=!0),dt[zt].usedTimes++;let kt=dt[E.__cacheKey];kt!==void 0&&(dt[E.__cacheKey].usedTimes--,kt.usedTimes===0&&et(T)),E.__cacheKey=zt,E.__webglTexture=dt[zt].texture}return Q}function lt(E,T,Q){return Math.floor(Math.floor(E/Q)/T)}function ct(E,T,Q,_t){let zt=E.updateRanges;if(zt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Q,_t,T.data);else{zt.sort((ie,z)=>ie.start-z.start);let kt=0;for(let ie=1;ie<zt.length;ie++){let z=zt[kt],xt=zt[ie],It=z.start+z.count,qt=lt(xt.start,T.width,4),Jt=lt(z.start,T.width,4);xt.start<=It+1&&qt===Jt&&lt(xt.start+xt.count-1,T.width,4)===qt?z.count=Math.max(z.count,xt.start+xt.count-z.start):(++kt,zt[kt]=xt)}zt.length=kt+1;let gt=e.getParameter(n.UNPACK_ROW_LENGTH),ft=e.getParameter(n.UNPACK_SKIP_PIXELS),Xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let ie=0,z=zt.length;ie<z;ie++){let xt=zt[ie],It=Math.floor(xt.start/4),qt=Math.ceil(xt.count/4),Jt=It%T.width,Qt=Math.floor(It/T.width),ue=qt,Ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Jt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(n.TEXTURE_2D,0,Jt,Qt,ue,Ot,Q,_t,T.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,gt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Xt)}}function vt(E,T,Q){let _t=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=n.TEXTURE_3D);let dt=Kt(E,T),zt=T.source;e.bindTexture(_t,E.__webglTexture,n.TEXTURE0+Q);let kt=i.get(zt);if(zt.version!==kt.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Ot=Le.getPrimaries(Le.workingColorSpace),Se=T.colorSpace===Si?null:Le.getPrimaries(T.colorSpace),U=T.colorSpace===Si||Ot===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,U)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ft=I(T.image,!1,r.maxTextureSize);ft=St(T,ft);let Xt=o.convert(T.format,T.colorSpace),ie=o.convert(T.type),z=A(T.internalFormat,Xt,ie,T.normalized,T.colorSpace,T.isVideoTexture);Yt(_t,T);let xt,It=T.mipmaps,qt=T.isVideoTexture!==!0,Jt=kt.__version===void 0||dt===!0,Qt=zt.dataReady,ue=C(T,ft);if(T.isDepthTexture)z=S(T.format===oi,T.type),Jt&&(qt?e.texStorage2D(n.TEXTURE_2D,1,z,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,z,ft.width,ft.height,0,Xt,ie,null));else if(T.isDataTexture)if(It.length>0){qt&&Jt&&e.texStorage2D(n.TEXTURE_2D,ue,z,It[0].width,It[0].height);for(let Ot=0,Se=It.length;Ot<Se;Ot++)xt=It[Ot],qt?Qt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,xt.width,xt.height,Xt,ie,xt.data):e.texImage2D(n.TEXTURE_2D,Ot,z,xt.width,xt.height,0,Xt,ie,xt.data);T.generateMipmaps=!1}else qt?(Jt&&e.texStorage2D(n.TEXTURE_2D,ue,z,ft.width,ft.height),Qt&&ct(T,ft,Xt,ie)):e.texImage2D(n.TEXTURE_2D,0,z,ft.width,ft.height,0,Xt,ie,ft.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qt&&Jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ue,z,It[0].width,It[0].height,ft.depth);for(let Ot=0,Se=It.length;Ot<Se;Ot++)if(xt=It[Ot],T.format!==Yn)if(Xt!==null)if(qt){if(Qt)if(T.layerUpdates.size>0){let U=ih(xt.width,xt.height,T.format,T.type);for(let q of T.layerUpdates){let mt=xt.data.subarray(q*U/xt.data.BYTES_PER_ELEMENT,(q+1)*U/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,q,xt.width,xt.height,1,Xt,mt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,xt.width,xt.height,ft.depth,Xt,xt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ot,z,xt.width,xt.height,ft.depth,0,xt.data,0,0);else ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?Qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,xt.width,xt.height,ft.depth,Xt,ie,xt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ot,z,xt.width,xt.height,ft.depth,0,Xt,ie,xt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{qt&&Jt&&e.texStorage2D(n.TEXTURE_2D,ue,z,It[0].width,It[0].height);for(let Ot=0,Se=It.length;Ot<Se;Ot++)xt=It[Ot],T.format!==Yn?Xt!==null?qt?Qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ot,0,0,xt.width,xt.height,Xt,xt.data):e.compressedTexImage2D(n.TEXTURE_2D,Ot,z,xt.width,xt.height,0,xt.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?Qt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,xt.width,xt.height,Xt,ie,xt.data):e.texImage2D(n.TEXTURE_2D,Ot,z,xt.width,xt.height,0,Xt,ie,xt.data)}else if(T.isDataArrayTexture)if(qt){if(Jt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ue,z,ft.width,ft.height,ft.depth),Qt)if(T.layerUpdates.size>0){let Ot=ih(ft.width,ft.height,T.format,T.type);for(let Se of T.layerUpdates){let U=ft.data.subarray(Se*Ot/ft.data.BYTES_PER_ELEMENT,(Se+1)*Ot/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,ft.width,ft.height,1,Xt,ie,U)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Xt,ie,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,z,ft.width,ft.height,ft.depth,0,Xt,ie,ft.data);else if(T.isData3DTexture)qt?(Jt&&e.texStorage3D(n.TEXTURE_3D,ue,z,ft.width,ft.height,ft.depth),Qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Xt,ie,ft.data)):e.texImage3D(n.TEXTURE_3D,0,z,ft.width,ft.height,ft.depth,0,Xt,ie,ft.data);else if(T.isFramebufferTexture){if(Jt)if(qt)e.texStorage2D(n.TEXTURE_2D,ue,z,ft.width,ft.height);else{let Ot=ft.width,Se=ft.height;for(let U=0;U<ue;U++)e.texImage2D(n.TEXTURE_2D,U,z,Ot,Se,0,Xt,ie,null),Ot>>=1,Se>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ot=n.canvas;if(Ot.getAttribute("content")!=="drawable"&&Ot.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==Ot){Ot.appendChild(ft),g.add(T),Ot.onpaint=mt=>{let At=mt.changedElements;for(let Ft of g)At.includes(Ft.image)&&(Ft.needsUpdate=!0)},Ot.requestPaint();return}let Se;try{Se=Ot.getElementImageDefaultSize(ft)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;Ot.requestPaint();return}let U=Math.ceil(Se.width),q=Math.ceil(Se.height);if(U===0||q===0)return;(Jt||E.__width!==U||E.__height!==q)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,U,q,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=U,E.__height=q),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ft,{width:U,height:q}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(It.length>0){if(qt&&Jt){let Ot=Bt(It[0]);e.texStorage2D(n.TEXTURE_2D,ue,z,Ot.width,Ot.height)}for(let Ot=0,Se=It.length;Ot<Se;Ot++)xt=It[Ot],qt?Qt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,Xt,ie,xt):e.texImage2D(n.TEXTURE_2D,Ot,z,Xt,ie,xt);T.generateMipmaps=!1}else if(qt){if(Jt){let Ot=Bt(ft);e.texStorage2D(n.TEXTURE_2D,ue,z,Ot.width,Ot.height)}Qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Xt,ie,ft)}else e.texImage2D(n.TEXTURE_2D,0,z,Xt,ie,ft);N(T)&&T.mipmapsAutoUpdate===!0&&R(_t),kt.__version=zt.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function Ht(E,T,Q){if(T.image.length!==6)return;let _t=Kt(E,T),dt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+Q);let zt=i.get(dt);if(dt.version!==zt.__version||_t===!0){e.activeTexture(n.TEXTURE0+Q);let kt=Le.getPrimaries(Le.workingColorSpace),gt=T.colorSpace===Si?null:Le.getPrimaries(T.colorSpace),ft=T.colorSpace===Si||kt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Xt=T.isCompressedTexture||T.image[0].isCompressedTexture,ie=T.image[0]&&T.image[0].isDataTexture,z=[];for(let q=0;q<6;q++)!Xt&&!ie?z[q]=I(T.image[q],!0,r.maxCubemapSize):z[q]=ie?T.image[q].image:T.image[q],z[q]=St(T,z[q]);let xt=z[0],It=o.convert(T.format,T.colorSpace),qt=o.convert(T.type),Jt=A(T.internalFormat,It,qt,T.normalized,T.colorSpace),Qt=T.isVideoTexture!==!0,ue=zt.__version===void 0||_t===!0,Ot=dt.dataReady,Se=C(T,xt);Yt(n.TEXTURE_CUBE_MAP,T);let U;if(T.isDepthTexture){if(Jt=S(T.format===oi,T.type),ue)if(Qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Jt,xt.width,xt.height);else for(let q=0;q<6;q++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Jt,xt.width,xt.height,0,It,qt,null)}else if(Xt){Qt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Jt,xt.width,xt.height);for(let q=0;q<6;q++){U=z[q].mipmaps;for(let mt=0;mt<U.length;mt++){let At=U[mt];T.format!==Yn?It!==null?Qt?Ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,At.width,At.height,It,At.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,Jt,At.width,At.height,0,At.data):ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,0,0,At.width,At.height,It,qt,At.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt,Jt,At.width,At.height,0,It,qt,At.data)}}}else{if(U=T.mipmaps,Qt&&ue){U.length>0&&Se++;let q=Bt(z[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Jt,q.width,q.height)}for(let q=0;q<6;q++)if(ie){Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,z[q].width,z[q].height,It,qt,z[q].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Jt,z[q].width,z[q].height,0,It,qt,z[q].data);for(let mt=0;mt<U.length;mt++){let Ft=U[mt].image[q].image;Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,Ft.width,Ft.height,It,qt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,Jt,Ft.width,Ft.height,0,It,qt,Ft.data)}}else{Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,It,qt,z[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,Jt,It,qt,z[q]);for(let mt=0;mt<U.length;mt++){let At=U[mt];Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,0,0,It,qt,At.image[q]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,mt+1,Jt,It,qt,At.image[q])}}}N(T)&&T.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),zt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function Et(E,T,Q,_t,dt,zt){let kt=o.convert(Q.format,Q.colorSpace),gt=o.convert(Q.type),ft=A(Q.internalFormat,kt,gt,Q.normalized,Q.colorSpace),Xt=i.get(T),ie=i.get(Q);if(ie.__renderTarget=T,!Xt.__hasExternalTextures){let z=Math.max(1,T.width>>zt),xt=Math.max(1,T.height>>zt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,zt,ft,z,xt,T.depth,0,kt,gt,null):e.texImage2D(dt,zt,ft,z,xt,0,kt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),tt(T)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,dt,ie.__webglTexture,0,$(T)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,dt,ie.__webglTexture,zt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ee(E,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let _t=T.depthTexture,dt=_t&&_t.isDepthTexture?_t.type:null,zt=S(T.stencilBuffer,dt),kt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;tt(T)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$(T),zt,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,$(T),zt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,zt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,kt,n.RENDERBUFFER,E)}else{let _t=T.textures;for(let dt=0;dt<_t.length;dt++){let zt=_t[dt],kt=o.convert(zt.format,zt.colorSpace),gt=o.convert(zt.type),ft=A(zt.internalFormat,kt,gt,zt.normalized,zt.colorSpace);tt(T)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$(T),ft,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,$(T),ft,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ft,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Zt(E,T,Q){let _t=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(T.depthTexture);dt.__renderTarget=T;let zt=_t?T.depthTexture.image[0]:T.depthTexture.image;(!dt.__webglTexture||zt.width!==T.width||zt.height!==T.height)&&(zt.width=T.width,zt.height=T.height,T.depthTexture.needsUpdate=!0),_t?Tt(T.depthTexture,0):yt(T.depthTexture,0);let kt=dt.__webglTexture,gt=$(T),ft=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Xt=T.depthTexture.format===oi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Qn)tt(T)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Xt,ft,kt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,Xt,ft,kt,0);else if(T.depthTexture.format===oi)tt(T)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Xt,ft,kt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,Xt,ft,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(E){let T=i.get(E),Q=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let _t=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){let dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",dt)};_t.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=_t}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let _t=0;_t<6;_t++)Zt(T.__webglFramebuffer[_t],E,_t);else E.texture.mipmaps.length>0?Zt(T.__webglFramebuffer[0],E,0):Zt(T.__webglFramebuffer,E,0);else if(Q){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=n.createRenderbuffer(),ee(T.__webglDepthbuffer[_t],E,!1);else{let dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=T.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,zt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,zt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ee(T.__webglDepthbuffer,E,!1);else{let dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,zt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,zt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,zt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(E,T,Q){let _t=i.get(E);T!==void 0&&Et(_t.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&fe(E)}function pe(E){let T=E.texture,Q=i.get(E),_t=i.get(T);E.addEventListener("dispose",j),G(E);let dt=E.textures,zt=E.isWebGLCubeRenderTarget===!0,kt=dt.length>1;if(kt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=T.version,l.memory.textures++),zt){Q.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps.length>0){Q.__webglFramebuffer[gt]=[];for(let ft=0;ft<T.mipmaps.length;ft++)Q.__webglFramebuffer[gt][ft]=n.createFramebuffer()}else Q.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)Q.__webglFramebuffer[gt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(kt)for(let gt=0,ft=dt.length;gt<ft;gt++){let Xt=i.get(dt[gt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=n.createTexture(),l.memory.textures++)}if(E.samples>0&&tt(E)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let gt=0;gt<dt.length;gt++){let ft=dt[gt];Q.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[gt]);let Xt=o.convert(ft.format,ft.colorSpace),ie=o.convert(ft.type),z=A(ft.internalFormat,Xt,ie,ft.normalized,ft.colorSpace,E.isXRRenderTarget===!0),xt=$(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,z,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ee(Q.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(zt){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)Et(Q.__webglFramebuffer[gt][ft],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,ft);else Et(Q.__webglFramebuffer[gt],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);N(T)?R(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let gt=0,ft=dt.length;gt<ft;gt++){let Xt=dt[gt],ie=i.get(Xt),z=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(z=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(z,ie.__webglTexture),Yt(z,Xt),Et(Q.__webglFramebuffer,E,Xt,n.COLOR_ATTACHMENT0+gt,z,0),N(Xt)&&R(z)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(gt=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,_t.__webglTexture),Yt(gt,T),T.mipmaps.length>0)for(let ft=0;ft<T.mipmaps.length;ft++)Et(Q.__webglFramebuffer[ft],E,T,n.COLOR_ATTACHMENT0,gt,ft);else Et(Q.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,gt,0);N(T)?R(gt):T.mipmaps.length>0&&n.texParameteri(gt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&fe(E)}function O(E){let T=E.textures;for(let Q=0,_t=T.length;Q<_t;Q++){let dt=T[Q];if(N(dt)&&dt.mipmapsAutoUpdate===!0){let zt=D(E),kt=i.get(dt).__webglTexture;e.bindTexture(zt,kt),R(zt),e.unbindTexture()}}}let Mt=[];function H(E){if(E.samples>0){if(tt(E)===!1){let T=E.textures,Q=E.width,_t=E.height,dt=n.COLOR_BUFFER_BIT,zt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(E),gt=T.length>1;if(gt)for(let Xt=0;Xt<T.length;Xt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let Xt=0;Xt<T.length;Xt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Xt]);let ie=i.get(T[Xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,Q,_t,0,0,Q,_t,dt,n.NEAREST),u===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+Xt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&Mt.push(zt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Xt=0;Xt<T.length;Xt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[Xt]);let ie=i.get(T[Xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&u){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function $(E){return Math.min(r.maxSamples,E.samples)}function tt(E){let T=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Gt(E){let T=l.render.frame;p.get(E)!==T&&(p.set(E,T),E.update())}function St(E,T){let Q=E.colorSpace,_t=E.format,dt=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||Q!==mr&&Q!==Si&&(Le.getTransfer(Q)===Be?(_t!==Yn||dt!==vn)&&ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",Q)),T}function Bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(f.width=E.naturalWidth||E.width,f.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(f.width=E.displayWidth,f.height=E.displayHeight):(f.width=E.width,f.height=E.height),f}this.allocateTextureUnit=it,this.resetTextureUnits=ot,this.getTextureUnits=wt,this.setTextureUnits=Nt,this.setTexture2D=yt,this.setTexture2DArray=Ct,this.setTexture3D=Wt,this.setTextureCube=Tt,this.rebindTextures=de,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=tt,this.dispose=J}function mx(n,t){function e(i,r=Si){let o,l=Le.getTransfer(r);if(i===vn)return n.UNSIGNED_BYTE;if(i===Ia)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ra)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===kc)return n.BYTE;if(i===Gc)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===Ca)return n.INT;if(i===Wn)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===Xc)return n.ALPHA;if(i===Wc)return n.RGB;if(i===Yn)return n.RGBA;if(i===Qn)return n.DEPTH_COMPONENT;if(i===oi)return n.DEPTH_STENCIL;if(i===La)return n.RED;if(i===Da)return n.RED_INTEGER;if(i===ki)return n.RG;if(i===Na)return n.RG_INTEGER;if(i===Oa)return n.RGBA_INTEGER;if(i===qr||i===Zr||i===Jr||i===Kr)if(l===Be)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===qr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===qr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fa||i===Ua||i===Ba||i===za)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Fa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ua)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ba)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===za)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ka||i===Ga||i===Va||i===Ha||i===Xa||i===$r||i===Wa)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===ka||i===Ga)return l===Be?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Va)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ha)return o.COMPRESSED_R11_EAC;if(i===Xa)return o.COMPRESSED_SIGNED_R11_EAC;if(i===$r)return o.COMPRESSED_RG11_EAC;if(i===Wa)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ya||i===qa||i===Za||i===Ja||i===Ka||i===$a||i===ja||i===Qa||i===tl||i===el||i===nl||i===il||i===sl||i===rl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Ya)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qa)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Za)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ja)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ka)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$a)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ja)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qa)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tl)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===el)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return l===Be?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===al||i===ll)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===ol)return l===Be?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===al)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ll)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cl||i===hl||i===jr||i===ul)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===cl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===hl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ul)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_x=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Rn({vertexShader:gx,fragmentShader:_x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new ni(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ph=class extends Vn{constructor(t,e){super();let i=this,r=null,o=1,l=null,h="local-floor",u=1,f=null,p=null,g=null,_=null,x=null,y=null,w=typeof XRWebGLBinding<"u",M=new dh,v={},I=e.getContextAttributes(),N=null,R=null,D=[],A=[],S=new Pt,C=null,G=null,F=new cn;F.viewport=new ke;let W=new cn;W.viewport=new ke;let j=[F,W],B=new wa,Y=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let yt=D[Z];return yt===void 0&&(yt=new Os,D[Z]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Z){let yt=D[Z];return yt===void 0&&(yt=new Os,D[Z]=yt),yt.getGripSpace()},this.getHand=function(Z){let yt=D[Z];return yt===void 0&&(yt=new Os,D[Z]=yt),yt.getHandSpace()};function st(Z){let yt=A.indexOf(Z.inputSource);if(yt===-1)return;let Ct=D[yt];Ct!==void 0&&(Ct.update(Z.inputSource,Z.frame,f||l),Ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function et(){r.removeEventListener("select",st),r.removeEventListener("selectstart",st),r.removeEventListener("selectend",st),r.removeEventListener("squeeze",st),r.removeEventListener("squeezestart",st),r.removeEventListener("squeezeend",st),r.removeEventListener("end",et),r.removeEventListener("inputsourceschange",ut);for(let Z=0;Z<D.length;Z++){let yt=A[Z];yt!==null&&(A[Z]=null,D[Z].disconnect(yt))}Y=null,J=null,M.reset();for(let Z in v)delete v[Z];if(t.setRenderTarget(N),x=null,_=null,g=null,r=null,R=null,it.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(S.width,S.height,!1),G!==null){let Z=G.camera;Z.fov=G.fov,Z.zoom=G.zoom,Z.updateProjectionMatrix(),G=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,i.isPresenting===!0&&ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){h=Z,i.isPresenting===!0&&ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return g===null&&w&&(g=new XRWebGLBinding(r,e)),g},this.getFrame=function(){return y},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(N=t.getRenderTarget(),r.addEventListener("select",st),r.addEventListener("selectstart",st),r.addEventListener("selectend",st),r.addEventListener("squeeze",st),r.addEventListener("squeezestart",st),r.addEventListener("squeezeend",st),r.addEventListener("end",et),r.addEventListener("inputsourceschange",ut),I.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(S),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Wt=null,Tt=null;I.depth&&(Tt=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=I.stencil?oi:Qn,Wt=I.stencil?is:Wn);let Vt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:o};g=this.getBinding(),_=g.createProjectionLayer(Vt),r.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),R=new sn(_.textureWidth,_.textureHeight,{format:Yn,type:vn,depthTexture:new xi(_.textureWidth,_.textureHeight,Wt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{let Ct={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(r,e,Ct),r.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),R=new sn(x.framebufferWidth,x.framebufferHeight,{format:Yn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(u),f=null,l=await r.requestReferenceSpace(h),it.setContext(r),it.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ut(Z){for(let yt=0;yt<Z.removed.length;yt++){let Ct=Z.removed[yt],Wt=A.indexOf(Ct);Wt>=0&&(A[Wt]=null,D[Wt].disconnect(Ct))}for(let yt=0;yt<Z.added.length;yt++){let Ct=Z.added[yt],Wt=A.indexOf(Ct);if(Wt===-1){for(let Vt=0;Vt<D.length;Vt++)if(Vt>=A.length){A.push(Ct),Wt=Vt;break}else if(A[Vt]===null){A[Vt]=Ct,Wt=Vt;break}if(Wt===-1)break}let Tt=D[Wt];Tt&&Tt.connect(Ct)}}function nt(Z,yt){yt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(yt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let yt=Z.near,Ct=Z.far;M.texture!==null&&(M.depthNear>0&&(yt=M.depthNear),M.depthFar>0&&(Ct=M.depthFar)),B.near=W.near=F.near=yt,B.far=W.far=F.far=Ct,(Y!==B.near||J!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),Y=B.near,J=B.far),B.layers.mask=Z.layers.mask|6,F.layers.mask=B.layers.mask&-5,W.layers.mask=B.layers.mask&-3;let Wt=Z.parent,Tt=B.cameras;nt(B,Wt);for(let Vt=0;Vt<Tt.length;Vt++)nt(Tt[Vt],Wt);B.projectionMatrix.copy(F.projectionMatrix),B.projectionMatrixInverse.copy(F.projectionMatrixInverse),G===null&&Z.isPerspectiveCamera&&(G={camera:Z,fov:Z.fov,zoom:Z.zoom}),ot(Z,B,Wt)};function ot(Z,yt,Ct){Ct===null?Z.matrix.copy(yt.matrixWorld):(Z.matrix.copy(Ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(yt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(yt.projectionMatrix),Z.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ls*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(_===null&&x===null))return u},this.setFoveation=function(Z){u=Z,_!==null&&(_.fixedFoveation=Z),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Z)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(B)},this.getCameraTexture=function(Z){return v[Z]};let wt=null;function Nt(Z,yt){if(p=yt.getViewerPose(f||l),y=yt,p!==null){let Ct=p.views;x!==null&&(t.setRenderTargetFramebuffer(R,x.framebuffer),t.setRenderTarget(R));let Wt=!1;Ct.length!==B.cameras.length&&(B.cameras.length=0,Wt=!0);for(let Ut=0;Ut<Ct.length;Ut++){let Yt=Ct[Ut],Kt=null;if(x!==null)Kt=x.getViewport(Yt);else{let ct=g.getViewSubImage(_,Yt);Kt=ct.viewport,Ut===0&&(t.setRenderTargetTextures(R,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(R))}let lt=j[Ut];lt===void 0&&(lt=new cn,lt.layers.enable(Ut),lt.viewport=new ke,j[Ut]=lt),lt.matrix.fromArray(Yt.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Yt.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Ut===0&&(B.matrix.copy(lt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Wt===!0&&B.cameras.push(lt)}let Tt=r.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){g=i.getBinding();let Ut=g.getDepthInformation(Ct[0]);Ut&&Ut.isValid&&Ut.texture&&M.init(Ut,r.renderState)}if(Tt&&Tt.includes("camera-access")&&w){t.state.unbindTexture(),g=i.getBinding();for(let Ut=0;Ut<Ct.length;Ut++){let Yt=Ct[Ut].camera;if(Yt){let Kt=v[Yt];Kt||(Kt=new br,v[Yt]=Kt);let lt=g.getCameraImage(Yt);Kt.sourceTexture=lt}}}}for(let Ct=0;Ct<D.length;Ct++){let Wt=A[Ct],Tt=D[Ct];Wt!==null&&Tt!==void 0&&Tt.update(Wt,yt,f||l)}wt&&wt(Z,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),y=null}let it=new yf;it.setAnimationLoop(Nt),this.setAnimationLoop=function(Z){wt=Z},this.dispose=function(){}}},xx=new Ne,Cf=new Te;Cf.set(-1,0,0,0,1,0,0,0,1);function yx(n,t){function e(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function i(M,v){v.color.getRGB(M.fogColor.value,th(n)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function r(M,v,I,N,R){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(M,v):v.isMeshLambertMaterial?(o(M,v),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(M,v),g(M,v)):v.isMeshPhongMaterial?(o(M,v),p(M,v),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(M,v),_(M,v),v.isMeshPhysicalMaterial&&x(M,v,R)):v.isMeshMatcapMaterial?(o(M,v),y(M,v)):v.isMeshDepthMaterial?o(M,v):v.isMeshDistanceMaterial?(o(M,v),w(M,v)):v.isMeshNormalMaterial?o(M,v):v.isLineBasicMaterial?(l(M,v),v.isLineDashedMaterial&&h(M,v)):v.isPointsMaterial?u(M,v,I,N):v.isSpriteMaterial?f(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,e(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,e(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,e(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===rn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,e(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===rn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,e(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,e(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);let I=t.get(v),N=I.envMap,R=I.envMapRotation;N&&(M.envMap.value=N,M.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(R)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(Cf),M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,M.aoMapTransform))}function l(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,e(v.map,M.mapTransform))}function h(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function u(M,v,I,N){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*I,M.scale.value=N*.5,v.map&&(M.map.value=v.map,e(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,e(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function f(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,e(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,e(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function p(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function g(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function _(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function x(M,v,I){M.ior.value=v.ior,v.diffuseRoughness>0&&(M.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===rn&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.retroreflectivity>0&&(M.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=I.texture,M.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,M.specularIntensityMapTransform))}function y(M,v){v.matcap&&(M.matcap.value=v.matcap)}function w(M,v){let I=t.get(v).light;M.referencePosition.value.setFromMatrixPosition(I.matrixWorld),M.nearDistance.value=I.shadow.camera.near,M.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vx(n,t,e,i){let r={},o={};function l(I,N){let R=N.program;i.uniformBlockBinding(I,R,r[I.id])}function h(I,N){let R=r[I.id];R===void 0&&(y(I),R=u(I),r[I.id]=R,I.addEventListener("dispose",M));let D=N.program;i.updateUBOMapping(I,D);let A=t.render.frame;o[I.id]!==A&&(f(I),o[I.id]=A)}function u(I){let N=n.createBuffer(),R=I.__size,D=I.usage;return n.bindBuffer(n.UNIFORM_BUFFER,N),n.bufferData(n.UNIFORM_BUFFER,R,D),n.bindBuffer(n.UNIFORM_BUFFER,null),N}function f(I){let N=r[I.id],R=I.uniforms,D=I.__cache;n.bindBuffer(n.UNIFORM_BUFFER,N);for(let A=0,S=R.length;A<S;A++){let C=R[A];if(Array.isArray(C))for(let G=0,F=C.length;G<F;G++)p(C[G],A,G,D);else p(C,A,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(I,N,R,D){if(_(I,N,R,D)===!0){let A=I.__offset,S=I.value;if(Array.isArray(S)){let C=0;for(let G=0;G<S.length;G++){let F=S[G],W=w(F,!0);g(F,I.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else g(S,I.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,I.__data)}}function g(I,N,R){typeof I=="number"||typeof I=="boolean"?N[R]=I:I.isMatrix3?(N[R]=I.elements[0],N[R+1]=I.elements[1],N[R+2]=I.elements[2],N[R+3]=0,N[R+4]=I.elements[3],N[R+5]=I.elements[4],N[R+6]=I.elements[5],N[R+7]=0,N[R+8]=I.elements[6],N[R+9]=I.elements[7],N[R+10]=I.elements[8],N[R+11]=0):ArrayBuffer.isView(I)?N.set(I.subarray(0,N.length-R),R):I.toArray(N,R)}function _(I,N,R,D){let A=I.value,S=N+"_"+R;if(Array.isArray(A)){D[S]===void 0&&(D[S]=[]);let C=D[S],G=!1;for(let F=0;F<A.length;F++)x(A[F],C,F)===!0&&(G=!0);return G}return x(A,D,S)}function x(I,N,R){if(N[R]===void 0)return typeof I=="number"||typeof I=="boolean"?N[R]=I:ArrayBuffer.isView(I)?N[R]=I.slice():N[R]=I.clone(),!0;{let D=N[R];if(typeof I=="number"||typeof I=="boolean"){if(D!==I)return N[R]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(D.equals(I)===!1)return D.copy(I),!0}}return!1}function y(I){let N=I.uniforms,R=0,D=16;for(let S=0,C=N.length;S<C;S++){let G=Array.isArray(N[S])?N[S]:[N[S]];for(let F=0,W=G.length;F<W;F++){let j=G[F],B=Array.isArray(j.value)?j.value:[j.value],Y=Array.isArray(N[S])||Array.isArray(j.value),J=R;for(let et=0,ut=B.length;et<ut;et++){let nt=B[et],ot=w(nt,Y),wt=R%D,Nt=wt%ot.boundary,it=wt+Nt;R+=Nt,it!==0&&D-it<ot.storage&&(R+=D-it),et===0&&(J=R),R+=ot.storage}let st=j.type==="int"?Int32Array:j.type==="uint"?Uint32Array:Float32Array;j.__data=new st((R-J)/Float32Array.BYTES_PER_ELEMENT),j.__offset=J}}let A=R%D;return A>0&&(R+=D-A),I.__size=R,I.__cache={},this}function w(I,N){let R={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(R.boundary=4,R.storage=4):I.isVector2?(R.boundary=8,R.storage=8):I.isVector3||I.isColor?(R.boundary=16,R.storage=12):I.isVector4?(R.boundary=16,R.storage=16):I.isMatrix3?(R.boundary=16,R.storage=48):I.isMatrix4?(R.boundary=16,R.storage=64):I.isTexture?ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(R.boundary=16,R.storage=I.byteLength):ye("WebGLRenderer: Unsupported uniform value type.",I),N===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function M(I){let N=I.target;N.removeEventListener("dispose",M),n.deleteBuffer(r[N.id]),delete r[N.id],delete o[N.id]}function v(){for(let I in r)n.deleteBuffer(r[I]);r={},o={}}return{bind:l,update:h,dispose:v}}var Mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Sx(){return ai===null&&(ai=new vr(Mx,16,16,ki,Dn),ai.name="DFG_LUT",ai.minFilter=dn,ai.magFilter=dn,ai.wrapS=$n,ai.wrapT=$n,ai.generateMipmaps=!1,ai.needsUpdate=!0),ai}var _l=class{constructor(t={}){let{canvas:e=Uu(),context:i=null,depth:r=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:_=!1,outputBufferType:x=vn}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=l;let w=x,M=new Set([Oa,Na,Da]),v=new Set([vn,Wn,qs,is,Ia,Ra]),I=new Uint32Array(4),N=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,A=null,S=[],C=[],G=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,W=!1,j=null,B=null,Y=null,J=null;this._outputColorSpace=$e;let st=0,et=0,ut=null,nt=-1,ot=null,wt=new ke,Nt=new ke,it=null,Z=new ve(0),yt=0,Ct=e.width,Wt=e.height,Tt=1,Vt=null,se=null,Ut=new ke(0,0,Ct,Wt),Yt=new ke(0,0,Ct,Wt),Kt=!1,lt=new Di,ct=new oa,vt=!1,Ht=!1,Et=new Ne,ee=new X,Zt=new ke,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function pe(){return ut===null?Tt:1}let O=i;function Mt(L,K){return e.getContext(L,K)}let H,$,tt,Gt,St,Bt,E,T,Q,_t,dt,zt,kt,gt,ft,Xt,ie,z,xt,It,qt,Jt,Qt;try{let L={alpha:!0,depth:r,stencil:o,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",q,!1),O===null){let K="webgl2";if(O=Mt(K,L),O===null)throw Mt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(L){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",q,!1),ge("WebGLRenderer: "+L.message),L}function ue(){H=new D0(O),H.init(),qt=new mx(O,H),$=new S0(O,H,t,qt),tt=new dx(O,H),$.reversedDepthBuffer&&_&&tt.buffers.depth.setReversed(!0),B=O.createFramebuffer(),Y=O.createFramebuffer(),J=O.createFramebuffer(),Gt=new F0(O),St=new Q_,Bt=new px(O,H,tt,St,$,qt,Gt),E=new L0(F),T=new Op(O),Jt=new v0(O,T),Q=new N0(O,T,Gt,Jt),_t=new B0(O,Q,T,Jt,Gt),z=new U0(O,$,Bt),ft=new b0(St),dt=new j_(F,E,H,$,Jt,ft),zt=new yx(F,St),kt=new ex,gt=new ax(H),ie=new y0(F,E,tt,_t,y,u),Xt=new fx(F,_t,$),Qt=new vx(O,Gt,$,tt),xt=new M0(O,H,Gt),It=new O0(O,H,Gt),Gt.programs=dt.programs,F.capabilities=$,F.extensions=H,F.properties=St,F.renderLists=kt,F.shadowMap=Xt,F.state=tt,F.info=Gt}w!==vn&&(G=new k0(w,e.width,e.height,h,r,o));let Ot=new ph(F,O);this.xr=Ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let L=H.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=H.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(L){L===void 0||L===Tt||(Tt=L,this.setSize(Ct,Wt,!1))},this.getSize=function(L){return L.set(Ct,Wt)},this.setSize=function(L,K,pt=!0){if(Ot.isPresenting){ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=L,Wt=K,e.width=Math.floor(L*Tt),e.height=Math.floor(K*Tt),pt===!0&&(e.style.width=L+"px",e.style.height=K+"px"),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,L,K)},this.getDrawingBufferSize=function(L){return L.set(Ct*Tt,Wt*Tt).floor()},this.setDrawingBufferSize=function(L,K,pt){Ct=L,Wt=K,Tt=pt,e.width=Math.floor(L*pt),e.height=Math.floor(K*pt),G!==null&&G.setSize(e.width,e.height),this.setViewport(0,0,L,K)},this.setEffects=function(L){if(w===vn){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let K=0;K<L.length;K++)if(L[K].isOutputPass===!0){ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(wt)},this.getViewport=function(L){return L.copy(Ut)},this.setViewport=function(L,K,pt,at){L.isVector4?Ut.set(L.x,L.y,L.z,L.w):Ut.set(L,K,pt,at),tt.viewport(wt.copy(Ut).multiplyScalar(pe()).round())},this.getScissor=function(L){return L.copy(Yt)},this.setScissor=function(L,K,pt,at){L.isVector4?Yt.set(L.x,L.y,L.z,L.w):Yt.set(L,K,pt,at),tt.scissor(Nt.copy(Yt).multiplyScalar(pe()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(L){tt.setScissorTest(Kt=L)},this.setOpaqueSort=function(L){Vt=L},this.setTransparentSort=function(L){se=L},this.getClearColor=function(L){return L.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(L=!0,K=!0,pt=!0){let at=0;if(L){let rt=!1;if(ut!==null){let $t=ut.texture.format;rt=M.has($t)}if(rt){let $t=ut.texture.type,oe=v.has($t),jt=ie.getClearColor(),Rt=ie.getClearAlpha(),he=jt.r,_e=jt.g,Re=jt.b;oe?(I[0]=he,I[1]=_e,I[2]=Re,I[3]=Rt,O.clearBufferuiv(O.COLOR,0,I)):(N[0]=he,N[1]=_e,N[2]=Re,N[3]=Rt,O.clearBufferiv(O.COLOR,0,N))}else at|=O.COLOR_BUFFER_BIT}K&&(at|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(at|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&O.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),j=L},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",q,!1),G!==null&&G.dispose(),ie.dispose(),kt.dispose(),gt.dispose(),Bt.dispose(),St.dispose(),E.dispose(),_t.dispose(),Q.dispose(),Jt.dispose(),Qt.dispose(),dt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Pe),Ot.removeEventListener("sessionend",Fe),Ie.stop()};function Se(L){L.preventDefault(),Kc("WebGLRenderer: Context Lost."),W=!0}function U(){Kc("WebGLRenderer: Context Restored."),W=!1;let L=Gt.autoReset,K=Xt.enabled,pt=Xt.autoUpdate,at=Xt.needsUpdate,rt=Xt.type;ue(),Gt.autoReset=L,Xt.enabled=K,Xt.autoUpdate=pt,Xt.needsUpdate=at,Xt.type=rt}function q(L){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function mt(L){let K=L.target;K.removeEventListener("dispose",mt),At(K)}function At(L){Ft(L),St.remove(L)}function Ft(L){let K=St.get(L).programs;K!==void 0&&(K.forEach(function(pt){dt.releaseProgram(pt)}),(L.isShaderMaterial||L.isNodeMaterial)&&dt.releaseShaderCache(L))}this.renderBufferDirect=function(L,K,pt,at,rt,$t){K===null&&(K=fe);let oe=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,jt=zl(L,K,pt,at,rt);tt.setMaterial(at,oe);let Rt=pt.index,he=1;if(at.wireframe===!0){if(Rt=Q.getWireframeAttribute(pt),Rt===void 0)return;he=2}let _e=pt.drawRange,Re=pt.attributes.position,ce=_e.start*he,Ae=(_e.start+_e.count)*he;$t!==null&&(ce=Math.max(ce,$t.start*he),Ae=Math.min(Ae,($t.start+$t.count)*he)),Rt!==null?(ce=Math.max(ce,0),Ae=Math.min(Ae,Rt.count)):Re!=null&&(ce=Math.max(ce,0),Ae=Math.min(Ae,Re.count));let s=Ae-ce;if(s<0||s===1/0)return;Jt.setup(rt,at,jt,pt,Rt);let a,c=xt;if(Rt!==null&&(a=T.get(Rt),c=It,c.setIndex(a)),rt.isMesh)at.wireframe===!0?(tt.setLineWidth(at.wireframeLinewidth*pe()),c.setMode(O.LINES)):c.setMode(O.TRIANGLES);else if(rt.isLine){let d=at.linewidth;d===void 0&&(d=1),tt.setLineWidth(d*pe()),rt.isLineSegments?c.setMode(O.LINES):rt.isLineLoop?c.setMode(O.LINE_LOOP):c.setMode(O.LINE_STRIP)}else rt.isPoints?c.setMode(O.POINTS):rt.isSprite&&c.setMode(O.TRIANGLES);if(rt.isBatchedMesh)if(H.get("WEBGL_multi_draw"))c.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let d=rt._multiDrawStarts,m=rt._multiDrawCounts,b=rt._multiDrawCount,P=Rt?T.get(Rt).bytesPerElement:1,V=St.get(at).currentProgram.getUniforms();for(let k=0;k<b;k++)V.setValue(O,"_gl_DrawID",k),c.render(d[k]/P,m[k])}else if(rt.isInstancedMesh)c.renderInstances(ce,s,rt.count);else if(pt.isInstancedBufferGeometry){let d=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,m=Math.min(pt.instanceCount,d);c.renderInstances(ce,s,m)}else c.render(ce,s)};function te(L,K,pt,at){j!==null&&L.isNodeMaterial&&j.setObject(at,L),vt===!0&&ft.setState(L,pt,!1),L.transparent===!0&&L.side===on&&L.forceSinglePass===!1?(L.side=rn,L.needsUpdate=!0,Zn(L,K,at),L.side=si,L.needsUpdate=!0,Zn(L,K,at),L.side=on):Zn(L,K,at)}this.compile=function(L,K,pt=null){pt===null&&(pt=L),j!==null&&j.renderStart(L,K,pt),A=gt.get(pt),A.init(K),C.push(A),pt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(A.pushLight(rt),rt.castShadow&&A.pushShadow(rt))}),L!==pt&&L.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(A.pushLight(rt),rt.castShadow&&A.pushShadow(rt))}),A.setupLights(),j!==null&&j.updateLights(A.state.lightsArray),Ht=this.localClippingEnabled,vt=ft.init(this.clippingPlanes,Ht),vt===!0&&ft.setGlobalState(this.clippingPlanes,K),j!==null&&Xt.render(A.state.shadowsArray,pt,K);let at=new Set;return L.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let $t=rt.material;if($t)if(Array.isArray($t))for(let oe=0;oe<$t.length;oe++){let jt=$t[oe];te(jt,pt,K,rt),at.add(jt)}else te($t,pt,K,rt),at.add($t)}),A=C.pop(),j!==null&&j.renderEnd(),at},this.compileAsync=function(L,K,pt=null){let at=this.compile(L,K,pt);return new Promise(rt=>{function $t(){if(at.forEach(function(oe){let Rt=St.get(oe).currentProgram;(Rt===void 0||Rt.isReady())&&at.delete(oe)}),at.size===0){rt(L);return}setTimeout($t,10)}H.get("KHR_parallel_shader_compile")!==null?$t():setTimeout($t,10)})};let le=null;function me(L){le&&le(L)}function Pe(){Ie.stop()}function Fe(){Ie.start()}let Ie=new yf;Ie.setAnimationLoop(me),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(L){le=L,Ot.setAnimationLoop(L),L===null?Ie.stop():Ie.start()},Ot.addEventListener("sessionstart",Pe),Ot.addEventListener("sessionend",Fe),this.render=function(L,K){if(K!==void 0&&K.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;j!==null&&j.renderStart(L,K);let pt=Ot.enabled===!0&&Ot.isPresenting===!0,at=G!==null&&(ut===null||pt)&&G.begin(F,ut);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(K),K=Ot.getCamera()),L.isScene===!0&&L.onBeforeRender(F,L,K,ut),A=gt.get(L,C.length),A.init(K),A.state.textureUnits=Bt.getTextureUnits(),C.push(A),Et.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?ct.setFromArrayCamera(K):lt.setFromProjectionMatrix(Et,On,K.reversedDepth),Ht=this.localClippingEnabled,vt=ft.init(this.clippingPlanes,Ht),D=kt.get(L,S.length),D.init(),S.push(D),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let oe=F.xr.getDepthSensingMesh();oe!==null&&Ze(oe,K,-1/0,F.sortObjects)}Ze(L,K,0,F.sortObjects),D.finish(),j!==null&&j.updateLights(A.state.lightsArray),F.sortObjects===!0&&D.sort(Vt,se),de=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,de&&ie.addToRenderList(D,L),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ft.beginShadows();let rt=A.state.shadowsArray;if(Xt.render(rt,L,K),vt===!0&&ft.endShadows(),(at&&G.hasRenderPass())===!1){let oe=D.opaque,jt=D.transmissive;if(A.setupLights(),K.isArrayCamera){let Rt=K.cameras;if(jt.length>0)for(let he=0,_e=Rt.length;he<_e;he++){let Re=Rt[he];qn(oe,jt,L,Re)}de&&ie.render(L);for(let he=0,_e=Rt.length;he<_e;he++){let Re=Rt[he];_n(D,L,Re,Re.viewport)}}else jt.length>0&&qn(oe,jt,L,K),de&&ie.render(L),_n(D,L,K)}ut!==null&&et===0&&(Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut)),at&&G.end(F),L.isScene===!0&&L.onAfterRender(F,L,K),Jt.resetDefaultState(),nt=-1,ot=null,C.pop(),C.length>0?(A=C[C.length-1],Bt.setTextureUnits(A.state.textureUnits),vt===!0&&ft.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,S.pop(),S.length>0?D=S[S.length-1]:D=null,j!==null&&j.renderEnd()};function Ze(L,K,pt,at){if(L.visible===!1)return;if(L.layers.test(K.layers)){if(L.isGroup)pt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(K);else if(L.isLight)A.pushLight(L),L.castShadow&&A.pushShadow(L);else if(L.isSprite){let oe=K.isArrayCamera?ct:lt;if(!L.frustumCulled||L.intersectsFrustum(oe)){at&&Zt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Et);let jt=_t.update(L),Rt=L.material;Rt.visible&&D.push(L,jt,Rt,pt,Zt.z,null,K)}}else if(L.isMesh||L.isLine||L.isPoints){let oe=K.isArrayCamera?ct:lt;if(!L.frustumCulled||L.intersectsFrustum(oe)){let jt=_t.update(L),Rt=L.material;if(at&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Zt.copy(L.boundingSphere.center)):(jt.boundingSphere===null&&jt.computeBoundingSphere(),Zt.copy(jt.boundingSphere.center)),Zt.applyMatrix4(L.matrixWorld).applyMatrix4(Et)),Array.isArray(Rt)){let he=jt.groups;for(let _e=0,Re=he.length;_e<Re;_e++){let ce=he[_e],Ae=Rt[ce.materialIndex];Ae&&Ae.visible&&D.push(L,jt,Ae,pt,Zt.z,ce,K)}}else Rt.visible&&D.push(L,jt,Rt,pt,Zt.z,null,K)}}}let $t=L.children;for(let oe=0,jt=$t.length;oe<jt;oe++)Ze($t[oe],K,pt,at)}function _n(L,K,pt,at){let{opaque:rt,transmissive:$t,transparent:oe}=L;A.setupLightsView(pt),vt===!0&&ft.setGlobalState(F.clippingPlanes,pt),at&&tt.viewport(wt.copy(at)),rt.length>0&&xn(rt,K,pt),$t.length>0&&xn($t,K,pt),oe.length>0&&xn(oe,K,pt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function qn(L,K,pt,at){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[at.id]===void 0){let ce=H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[at.id]=new sn(1,1,{generateMipmaps:!0,type:ce?Dn:vn,minFilter:ns,samples:Math.max(4,$.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let $t=A.state.transmissionRenderTarget[at.id],oe=at.viewport||wt;$t.setSize(oe.z*F.transmissionResolutionScale,oe.w*F.transmissionResolutionScale);let jt=F.getRenderTarget(),Rt=F.getActiveCubeFace(),he=F.getActiveMipmapLevel();F.setRenderTarget($t),F.getClearColor(Z),yt=F.getClearAlpha(),yt<1&&F.setClearColor(16777215,.5),F.clear(),de&&ie.render(pt);let _e=F.toneMapping;F.toneMapping=ri;let Re=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),A.setupLightsView(at),vt===!0&&ft.setGlobalState(F.clippingPlanes,at),xn(L,pt,at),Bt.updateMultisampleRenderTarget($t),Bt.updateRenderTargetMipmap($t),H.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Ae=0,s=K.length;Ae<s;Ae++){let a=K[Ae],{object:c,geometry:d,material:m,group:b}=a;if(m.side===on&&c.layers.test(at.layers)){let P=m.side;m.side=rn,m.needsUpdate=!0,Ge(c,pt,at,d,m,b),m.side=P,m.needsUpdate=!0,ce=!0}}ce===!0&&(Bt.updateMultisampleRenderTarget($t),Bt.updateRenderTargetMipmap($t))}F.setRenderTarget(jt,Rt,he),F.setClearColor(Z,yt),Re!==void 0&&(at.viewport=Re),F.toneMapping=_e}function xn(L,K,pt){let at=K.isScene===!0?K.overrideMaterial:null;for(let rt=0,$t=L.length;rt<$t;rt++){let oe=L[rt],{object:jt,geometry:Rt,group:he}=oe,_e=oe.material;_e.allowOverride===!0&&at!==null&&(_e=at),jt.layers.test(pt.layers)&&Ge(jt,K,pt,Rt,_e,he)}}function Ge(L,K,pt,at,rt,$t){j!==null&&rt.isNodeMaterial&&j.setObject(L,rt),L.onBeforeRender(F,K,pt,at,rt,$t),L.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),rt.onBeforeRender(F,K,pt,at,L,$t),rt.transparent===!0&&rt.side===on&&rt.forceSinglePass===!1?(rt.side=rn,rt.needsUpdate=!0,F.renderBufferDirect(pt,K,at,rt,L,$t),rt.side=si,rt.needsUpdate=!0,F.renderBufferDirect(pt,K,at,rt,L,$t),rt.side=on):F.renderBufferDirect(pt,K,at,rt,L,$t),L.onAfterRender(F,K,pt,at,rt,$t)}function Je(L){let K=0;for(let pt of L)pt.texture!==null&&K++;return K}function Zn(L,K,pt){K.isScene!==!0&&(K=fe);let at=St.get(L),rt=A.state.lights,$t=A.state.shadowsArray,oe=rt.state.version,jt=dt.getParameters(L,rt.state,$t,K,pt,A.state.lightProbeGridArray),Rt=dt.getProgramCacheKey(jt),he=at.programs;at.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?K.environment:null,at.fog=K.fog;let _e=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;at.envMap=E.get(L.envMap||at.environment,_e),at.envMapRotation=at.environment!==null&&L.envMap===null?K.environmentRotation:L.envMapRotation,he===void 0&&(L.addEventListener("dispose",mt),he=new Map,at.programs=he,at.programVariants=new Map);let Re=he.get(Rt);if(Re!==void 0){if(at.currentProgram===Re&&at.lightsStateVersion===oe)return mo(L,jt),Re}else jt.uniforms=dt.getUniforms(L),j!==null&&L.isNodeMaterial&&j.build(L,pt,jt),L.onBeforeCompile(jt,F),Re=dt.acquireProgram(jt,Rt),he.set(Rt,Re),at.uniforms=jt.uniforms;let ce=at.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(ce.clippingPlanes=ft.uniform),mo(L,jt),at.needsLights=Gl(L),at.lightsStateVersion=oe,at.needsLights&&(ce.ambientLightColor.value=rt.state.ambient,ce.sunLights.value=rt.state.sun,ce.sunLightShadows.value=rt.state.sunShadow,ce.directionalLights.value=rt.state.directional,ce.directionalLightShadows.value=rt.state.directionalShadow,ce.spotLights.value=rt.state.spot,ce.spotLightShadows.value=rt.state.spotShadow,ce.rectAreaLights.value=rt.state.rectArea,ce.ltc_1.value=rt.state.rectAreaLTC1,ce.ltc_2.value=rt.state.rectAreaLTC2,ce.pointLights.value=rt.state.point,ce.pointLightShadows.value=rt.state.pointShadow,ce.hemisphereLights.value=rt.state.hemi,ce.sunShadowMatrix.value=rt.state.sunShadowMatrix,ce.sunShadowCascade.value=rt.state.sunShadowCascade,ce.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ce.spotLightMatrix.value=rt.state.spotLightMatrix,ce.spotLightMap.value=rt.state.spotLightMap,ce.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=Je(A.state.lightProbeGridArray),at.currentProgram=Re,at.uniformsList=null,Re}function Bl(L,K,pt,at,rt){let $t=St.get(L),oe=$t.currentProgram.id+","+at+","+rt,jt=$t.programVariants.get(oe);return jt===void 0?(jt=Zn(L,K,pt),$t.programVariants.set(oe,jt)):($t.currentProgram=jt,$t.uniformsList=null,$t.outputColorSpace=at,$t.toneMapping=rt),jt}function hi(L){if(L.uniformsList===null){let K=L.currentProgram.getUniforms();L.uniformsList=Zs.seqWithValue(K.seq,L.uniforms)}return L.uniformsList}function mo(L,K){let pt=St.get(L);pt.outputColorSpace=K.outputColorSpace,pt.batching=K.batching,pt.batchingColor=K.batchingColor,pt.instancing=K.instancing,pt.instancingColor=K.instancingColor,pt.instancingMorph=K.instancingMorph,pt.skinning=K.skinning,pt.morphTargets=K.morphTargets,pt.morphNormals=K.morphNormals,pt.morphColors=K.morphColors,pt.morphTargetsCount=K.morphTargetsCount,pt.numClippingPlanes=K.numClippingPlanes,pt.numIntersection=K.numClipIntersection,pt.vertexAlphas=K.vertexAlphas,pt.vertexTangents=K.vertexTangents,pt.toneMapping=K.toneMapping}function zl(L,K,pt,at,rt){K.isScene!==!0&&(K=fe),Bt.resetTextureUnits();let $t=K.fog,oe=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?K.environment:null,jt=ut===null?F.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Le.workingColorSpace,Rt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,he=E.get(at.envMap||oe,Rt),_e=at.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Re=!!pt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ce=!!pt.morphAttributes.position,Ae=!!pt.morphAttributes.normal,s=!!pt.morphAttributes.color,a=ri;at.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(a=F.toneMapping);let c=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,d=c!==void 0?c.length:0,m=St.get(at),b=A.state.lights;if(vt===!0&&(Ht===!0||L!==ot)){let ae=L===ot&&at.id===nt;ft.setState(at,L,ae)}let P=!1,V=!1;at.version===m.__version?m.needsLights&&m.lightsStateVersion!==b.state.version||rt.isBatchedMesh&&m.batching===!1||!rt.isBatchedMesh&&m.batching===!0||rt.isBatchedMesh&&m.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&m.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&m.instancing===!1||!rt.isInstancedMesh&&m.instancing===!0||rt.isSkinnedMesh&&m.skinning===!1||!rt.isSkinnedMesh&&m.skinning===!0||rt.isInstancedMesh&&m.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&m.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&m.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&m.instancingMorph===!1&&rt.morphTexture!==null||m.envMap!==he||at.fog===!0&&m.fog!==$t||m.numClippingPlanes!==void 0&&(m.numClippingPlanes!==ft.numPlanes||m.numIntersection!==ft.numIntersection)||m.vertexAlphas!==_e||m.vertexTangents!==Re||m.morphTargets!==ce||m.morphNormals!==Ae||m.morphColors!==s||m.morphTargetsCount!==d||m.numLightProbeGrids!==Je(A.state.lightProbeGridArray)?P=!0:(m.outputColorSpace!==jt||m.toneMapping!==a)&&(V=!0):(P=!0,m.__version=at.version);let k=m.currentProgram;(P===!0||V===!0)&&(k=V===!0?Bl(at,K,rt,jt,a):Zn(at,K,rt),j&&at.isNodeMaterial&&j.onUpdateProgram(at,k,m));let ht=!1,Dt=!1,bt=!1,Lt=k.getUniforms(),re=m.uniforms;if(tt.useProgram(k.program)&&(ht=!0,Dt=!0,bt=!0),at.id!==nt&&(nt=at.id,Dt=!0),ht||ot!==L){tt.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Lt.setValue(O,"projectionMatrix",L.projectionMatrix),Lt.setValue(O,"viewMatrix",L.matrixWorldInverse);let be=Lt.map.cameraPosition;be!==void 0&&be.setValue(O,ee.setFromMatrixPosition(L.matrixWorld)),$.logarithmicDepthBuffer&&Lt.setValue(O,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Lt.setValue(O,"isOrthographic",L.isOrthographicCamera===!0),ot!==L&&(ot=L,Dt=!0,bt=!0)}if(m.needsLights&&(b.state.sunShadowMap.length>0&&Lt.setValue(O,"sunShadowMap",b.state.sunShadowMap,Bt),b.state.directionalShadowMap.length>0&&Lt.setValue(O,"directionalShadowMap",b.state.directionalShadowMap,Bt),b.state.spotShadowMap.length>0&&Lt.setValue(O,"spotShadowMap",b.state.spotShadowMap,Bt),b.state.pointShadowMap.length>0&&Lt.setValue(O,"pointShadowMap",b.state.pointShadowMap,Bt)),rt.isSkinnedMesh){Lt.setOptional(O,rt,"bindMatrix"),Lt.setOptional(O,rt,"bindMatrixInverse");let ae=rt.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Lt.setValue(O,"boneTexture",ae.boneTexture,Bt))}rt.isBatchedMesh&&(Lt.setOptional(O,rt,"batchingTexture"),Lt.setValue(O,"batchingTexture",rt._matricesTexture,Bt),Lt.setOptional(O,rt,"batchingIdTexture"),Lt.setValue(O,"batchingIdTexture",rt._indirectTexture,Bt),Lt.setOptional(O,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Lt.setValue(O,"batchingColorTexture",rt._colorsTexture,Bt));let xe=pt.morphAttributes;if((xe.position!==void 0||xe.normal!==void 0||xe.color!==void 0)&&z.update(rt,pt,k),(Dt||m.receiveShadow!==rt.receiveShadow)&&(m.receiveShadow=rt.receiveShadow,Lt.setValue(O,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&K.environment!==null&&(re.envMapIntensity.value=K.environmentIntensity),re.dfgLUT!==void 0&&(re.dfgLUT.value=Sx()),Dt){if(Lt.setValue(O,"toneMappingExposure",F.toneMappingExposure),m.needsLights&&kl(re,bt),$t&&at.fog===!0&&zt.refreshFogUniforms(re,$t),zt.refreshMaterialUniforms(re,at,Tt,Wt,A.state.transmissionRenderTarget[L.id]),m.needsLights&&m.numLightProbeGrids>0){let ae=R,be=0;for(let He of A.state.lightProbeGridArray)He.texture!==null&&(ae.textures[be]=He.texture,ae.min[be]=He.boundingBox.min,ae.max[be]=He.boundingBox.max,ae.resolution[be]=He.resolution,ae.intensity[be]=He.intensity,be++);for(let He in ae)ae[He].length=be;re.probesSH.value=ae.textures,re.probesMin.value=ae.min,re.probesMax.value=ae.max,re.probesResolution.value=ae.resolution,re.probesIntensity.value=ae.intensity}Zs.upload(O,hi(m),re,Bt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(Zs.upload(O,hi(m),re,Bt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Lt.setValue(O,"center",rt.center),Lt.setValue(O,"modelViewMatrix",rt.modelViewMatrix),Lt.setValue(O,"normalMatrix",rt.normalMatrix),Lt.setValue(O,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){let ae=at.uniformsGroups;for(let be=0,He=ae.length;be<He;be++){let Tn=ae[be];Qt.update(Tn,k),Qt.bind(Tn,k)}}return k}function kl(L,K){L.ambientLightColor.needsUpdate=K,L.sunLights.needsUpdate=K,L.sunLightShadows.needsUpdate=K,L.directionalLights.needsUpdate=K,L.directionalLightShadows.needsUpdate=K,L.pointLights.needsUpdate=K,L.pointLightShadows.needsUpdate=K,L.spotLights.needsUpdate=K,L.spotLightShadows.needsUpdate=K,L.rectAreaLights.needsUpdate=K,L.hemisphereLights.needsUpdate=K}function Gl(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return et},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(L,K,pt){let at=St.get(L);at.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),St.get(L.texture).__webglTexture=K,St.get(L.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:pt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,K){let pt=St.get(L);pt.__webglFramebuffer=K,pt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(L,K=0,pt=0){ut=L,st=K,et=pt;let at=null,rt=!1,$t=!1;if(L){let jt=St.get(L);if(jt.__useDefaultFramebuffer!==void 0){tt.bindFramebuffer(O.FRAMEBUFFER,jt.__webglFramebuffer),wt.copy(L.viewport),Nt.copy(L.scissor),it=L.scissorTest,tt.viewport(wt),tt.scissor(Nt),tt.setScissorTest(it),nt=-1;return}else if(jt.__webglFramebuffer===void 0)Bt.setupRenderTarget(L);else if(jt.__hasExternalTextures)Bt.rebindTextures(L,St.get(L.texture).__webglTexture,St.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let _e=L.depthTexture;if(jt.__boundDepthTexture!==_e){if(_e!==null&&St.has(_e)&&(L.width!==_e.image.width||L.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(L)}}let Rt=L.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&($t=!0);let he=St.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(he[K])?at=he[K][pt]:at=he[K],rt=!0):L.samples>0&&Bt.useMultisampledRTT(L)===!1?at=St.get(L).__webglMultisampledFramebuffer:Array.isArray(he)?at=he[pt]:at=he,wt.copy(L.viewport),Nt.copy(L.scissor),it=L.scissorTest}else wt.copy(Ut).multiplyScalar(Tt).round(),Nt.copy(Yt).multiplyScalar(Tt).round(),it=Kt;if(pt!==0&&(at=B),tt.bindFramebuffer(O.FRAMEBUFFER,at)&&tt.drawBuffers(L,at),tt.viewport(wt),tt.scissor(Nt),tt.setScissorTest(it),rt){let jt=St.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,jt.__webglTexture,pt)}else if($t){let jt=K;for(let Rt=0;Rt<L.textures.length;Rt++){let he=St.get(L.textures[Rt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Rt,he.__webglTexture,pt,jt)}}else if(L!==null&&pt!==0){let jt=St.get(L.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,jt.__webglTexture,pt)}nt=-1};function go(L){let K=St.get(L);return(K.__readFormat!==L.format||K.__readType!==L.type)&&(K.__readFormat=L.format,K.__readType=L.type,K.__formatReadable=$.textureFormatReadable(L.format),K.__typeReadable=$.textureTypeReadable(L.type)),K}this.readRenderTargetPixels=function(L,K,pt,at,rt,$t,oe,jt=0){if(!(L&&L.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=St.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&oe!==void 0&&(Rt=Rt[oe]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let he=tt.getBoundFramebuffer(O.READ_FRAMEBUFFER);tt.bindFramebuffer(O.READ_FRAMEBUFFER,Rt);try{let _e=L.textures[jt],Re=_e.format,ce=_e.type;L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+jt);let Ae=go(_e);if(Ae.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=L.width-at&&pt>=0&&pt<=L.height-rt&&O.readPixels(K,pt,at,rt,qt.convert(Re),qt.convert(ce),$t)}finally{tt.bindFramebuffer(O.READ_FRAMEBUFFER,he)}}},this.readRenderTargetPixelsAsync=async function(L,K,pt,at,rt,$t,oe,jt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=St.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&oe!==void 0&&(Rt=Rt[oe]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(K>=0&&K<=L.width-at&&pt>=0&&pt<=L.height-rt){let he=tt.getBoundFramebuffer(O.READ_FRAMEBUFFER);tt.bindFramebuffer(O.READ_FRAMEBUFFER,Rt);let _e=L.textures[jt],Re=_e.format,ce=_e.type;L.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+jt);let Ae=go(_e);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let s=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,s),O.bufferData(O.PIXEL_PACK_BUFFER,$t.byteLength,O.STREAM_READ),O.readPixels(K,pt,at,rt,qt.convert(Re),qt.convert(ce),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),tt.bindFramebuffer(O.READ_FRAMEBUFFER,he);let a=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await zu(O,a,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,s),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,$t),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(s),O.deleteSync(a),$t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,K=null,pt=0){let at=Math.pow(2,-pt),rt=Math.floor(L.image.width*at),$t=Math.floor(L.image.height*at),oe=K!==null?K.x:0,jt=K!==null?K.y:0;Bt.setTexture2D(L,0),tt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,pt,0,0,oe,jt,rt,$t),tt.unbindTexture()},this.copyTextureToTexture=function(L,K,pt=null,at=null,rt=0,$t=0){let oe,jt,Rt,he,_e,Re,ce,Ae,s,a=L.isCompressedTexture?L.mipmaps[$t]:L.image;if(pt!==null)oe=pt.max.x-pt.min.x,jt=pt.max.y-pt.min.y,Rt=pt.isBox3?pt.max.z-pt.min.z:1,he=pt.min.x,_e=pt.min.y,Re=pt.isBox3?pt.min.z:0;else{let Lt=Math.pow(2,-rt);oe=Math.floor(L.width*Lt),jt=Math.floor(L.height*Lt),L.isDataArrayTexture?Rt=a.depth:L.isData3DTexture?Rt=Math.floor(a.depth*Lt):Rt=1,he=0,_e=0,Re=0}at!==null?(ce=at.x,Ae=at.y,s=at.z):(ce=0,Ae=0,s=0);let c=qt.convert(K.format),d=qt.convert(K.type),m;K.isData3DTexture?(Bt.setTexture3D(K,0),m=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Bt.setTexture2DArray(K,0),m=O.TEXTURE_2D_ARRAY):(Bt.setTexture2D(K,0),m=O.TEXTURE_2D),tt.activeTexture(O.TEXTURE0),tt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),tt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),tt.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);let b=tt.getParameter(O.UNPACK_ROW_LENGTH),P=tt.getParameter(O.UNPACK_IMAGE_HEIGHT),V=tt.getParameter(O.UNPACK_SKIP_PIXELS),k=tt.getParameter(O.UNPACK_SKIP_ROWS),ht=tt.getParameter(O.UNPACK_SKIP_IMAGES);tt.pixelStorei(O.UNPACK_ROW_LENGTH,a.width),tt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,a.height),tt.pixelStorei(O.UNPACK_SKIP_PIXELS,he),tt.pixelStorei(O.UNPACK_SKIP_ROWS,_e),tt.pixelStorei(O.UNPACK_SKIP_IMAGES,Re);let Dt=L.isDataArrayTexture||L.isData3DTexture,bt=K.isDataArrayTexture||K.isData3DTexture;if(L.isDepthTexture){let Lt=St.get(L),re=St.get(K),xe=St.get(Lt.__renderTarget),ae=St.get(re.__renderTarget);tt.bindFramebuffer(O.READ_FRAMEBUFFER,xe.__webglFramebuffer),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let be=0;be<Rt;be++)Dt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(L).__webglTexture,rt,Re+be),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,St.get(K).__webglTexture,$t,s+be)),O.blitFramebuffer(he,_e,he+oe,_e+jt,ce,Ae,ce+oe,Ae+jt,O.DEPTH_BUFFER_BIT,O.NEAREST);tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(rt!==0||L.isRenderTargetTexture||St.has(L)){let Lt=St.get(L),re=St.get(K);tt.bindFramebuffer(O.READ_FRAMEBUFFER,Y),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,J);for(let xe=0;xe<Rt;xe++)Dt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.__webglTexture,rt,Re+xe):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Lt.__webglTexture,rt),bt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,re.__webglTexture,$t,s+xe):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,re.__webglTexture,$t),rt!==0?O.blitFramebuffer(he,_e,he+oe,_e+jt,ce,Ae,ce+oe,Ae+jt,O.COLOR_BUFFER_BIT,O.NEAREST):bt?O.copyTexSubImage3D(m,$t,ce,Ae,s+xe,he,_e,oe,jt):O.copyTexSubImage2D(m,$t,ce,Ae,he,_e,oe,jt);tt.bindFramebuffer(O.READ_FRAMEBUFFER,null),tt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else bt?L.isDataTexture||L.isData3DTexture?O.texSubImage3D(m,$t,ce,Ae,s,oe,jt,Rt,c,d,a.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(m,$t,ce,Ae,s,a.width,a.height,Rt,c,a.data):O.texSubImage3D(m,$t,ce,Ae,s,oe,jt,Rt,c,d,a):L.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,$t,ce,Ae,oe,jt,c,d,a.data):L.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,$t,ce,Ae,a.width,a.height,c,a.data):O.texSubImage2D(O.TEXTURE_2D,$t,ce,Ae,oe,jt,c,d,a);tt.pixelStorei(O.UNPACK_ROW_LENGTH,b),tt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,P),tt.pixelStorei(O.UNPACK_SKIP_PIXELS,V),tt.pixelStorei(O.UNPACK_SKIP_ROWS,k),tt.pixelStorei(O.UNPACK_SKIP_IMAGES,ht),$t===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&O.generateMipmap(m),tt.unbindTexture()},this.initRenderTarget=function(L){St.get(L).__webglFramebuffer===void 0&&Bt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Bt.setTextureCube(L,0):L.isData3DTexture?Bt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Bt.setTexture2DArray(L,0):Bt.setTexture2D(L,0),tt.unbindTexture()},this.resetState=function(){st=0,et=0,ut=null,tt.reset(),Jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var If={type:"change"},gh={type:"start"},Lf={type:"end"},Ml=new Ji,Rf=new un,bx=Math.cos(70*fl.DEG2RAD),tn=new X,Sn=2*Math.PI,Oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},mh=1e-6,Sl=class extends Hr{constructor(t,e=null){super(t,e),this.state=Oe.NONE,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ui.ROTATE,MIDDLE:Ui.DOLLY,RIGHT:Ui.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new pn,this._lastTargetPosition=new X,this._quat=new pn().setFromUnitVectors(t.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Xs,this._sphericalDelta=new Xs,this._scale=1,this._panOffset=new X,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new X,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=wx.bind(this),this._onPointerDown=Tx.bind(this),this._onPointerUp=Ax.bind(this),this._onContextMenu=Dx.bind(this),this._onMouseWheel=Cx.bind(this),this._onKeyDown=Ix.bind(this),this._onTouchStart=Rx.bind(this),this._onTouchMove=Lx.bind(this),this._onMouseDown=Ex.bind(this),this._onMouseMove=Px.bind(this),this._interceptControlDown=Nx.bind(this),this._interceptControlUp=Ox.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Oe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(If),this.update(),this.state=Oe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;tn.copy(e).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Sn:i>Math.PI&&(i-=Sn),r<-Math.PI?r+=Sn:r>Math.PI&&(r-=Sn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=l!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let h=tn.length();l=this._clampDistance(h*this._scale);let u=h-l;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),o=!!u}else if(this.object.isOrthographicCamera){let h=new X(this._mouse.x,this._mouse.y,0);h.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=u!==this.object.zoom;let f=new X(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(h),this.object.updateMatrixWorld(),l=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(Ml.origin.copy(this.object.position),Ml.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ml.direction))<bx?this.object.lookAt(this.target):(Rf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ml.intersectPlane(Rf,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>mh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>mh||this._lastTargetPosition.distanceToSquared(this.target)>mh?(this.dispatchEvent(If),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){tn.setFromMatrixColumn(e,0),tn.multiplyScalar(-t),this._panOffset.add(tn)}_panUp(t,e){this.screenSpacePanning===!0?tn.setFromMatrixColumn(e,1):(tn.setFromMatrixColumn(e,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(t),this._panOffset.add(tn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;tn.copy(r).sub(this.target);let o=tn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=t-i.left,o=e-i.top,l=i.width,h=i.height;this._mouse.x=r/l*2-1,this._mouse.y=-(o/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panStart.set(i,r)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,o=Math.sqrt(i*i+r*r);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),r=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(r,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),r=.5*(t.pageY+e.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,r=t.pageY-e.y,o=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(t.pageX+e.x)*.5,h=(t.pageY+e.y)*.5;this._updateZoomParameters(l,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Tx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function wx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Ax(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lf),this.state=Oe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Ex(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ui.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Oe.DOLLY;break;case Ui.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}break;case Ui.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Oe.PAN}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(gh)}function Px(n){switch(this.state){case Oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function Cx(n){this.enabled===!1||this.enableZoom===!1||this.state!==Oe.NONE||(n.preventDefault(),this.dispatchEvent(gh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Lf))}function Ix(n){this.enabled!==!1&&this._handleKeyDown(n)}function Rx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1){this.state=Oe.NONE;break}this._handleTouchStartRotate(n),this.state=Oe.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1){this.state=Oe.NONE;break}this._handleTouchStartPan(n),this.state=Oe.TOUCH_PAN;break;default:this.state=Oe.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Oe.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Oe.TOUCH_DOLLY_ROTATE;break;default:this.state=Oe.NONE}break;default:this.state=Oe.NONE}this.state!==Oe.NONE&&this.dispatchEvent(gh)}function Lx(n){switch(this._trackPointer(n),this.state){case Oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Oe.NONE}}function Dx(n){this.enabled!==!1&&n.preventDefault()}function Nx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ox(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var bl=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,r=new X,o=new X,l=new X,h=new X,u=[r,o,l,h],f=new X,p=new X,g=new X,_=new X,x=[f,p,g,_],y=new ve,w=new ve,M=new ve,v=new ve,I=[y,w,M,v],N=new Pt,R=new Pt,D=new Pt,A=new Pt,S=[N,R,D,A],C=new Pt,G=new Pt,F=new Pt,W=new Pt,j=[C,G,F,W],B=t.attributes,Y=B.normal!==void 0,J=B.color!==void 0,st=B.uv!==void 0,et=B.uv1!==void 0,ut=B.position.array,nt=Y?B.normal.array:null,ot=J?B.color.array:null,wt=st?B.uv.array:null,Nt=et?B.uv1.array:null,it=ut,Z=nt,yt=ot,Ct=wt,Wt=Nt,Tt=0,Vt=!0;function se(Yt,Kt,lt){let ct=u[Yt],vt=u[Kt],Ht=u[lt];if(it.push(ct.x,ct.y,ct.z),it.push(vt.x,vt.y,vt.z),it.push(Ht.x,Ht.y,Ht.z),Y){let Et=x[Yt],ee=x[Kt],Zt=x[lt];Z.push(Et.x,Et.y,Et.z),Z.push(ee.x,ee.y,ee.z),Z.push(Zt.x,Zt.y,Zt.z)}if(J){let Et=I[Yt],ee=I[Kt],Zt=I[lt];yt.push(Et.r,Et.g,Et.b),yt.push(ee.r,ee.g,ee.b),yt.push(Zt.r,Zt.g,Zt.b)}if(st){let Et=S[Yt],ee=S[Kt],Zt=S[lt];Ct.push(Et.x,Et.y),Ct.push(ee.x,ee.y),Ct.push(Zt.x,Zt.y)}if(et){let Et=j[Yt],ee=j[Kt],Zt=j[lt];Wt.push(Et.x,Et.y),Wt.push(ee.x,ee.y),Wt.push(Zt.x,Zt.y)}}for(;Vt&&Tt<e;){Tt++,Vt=!1,ut=it,it=[],Y&&(nt=Z,Z=[]),J&&(ot=yt,yt=[]),st&&(wt=Ct,Ct=[]),et&&(Nt=Wt,Wt=[]);for(let Yt=0,Kt=0,lt=ut.length;Yt<lt;Yt+=9,Kt+=6){r.fromArray(ut,Yt+0),o.fromArray(ut,Yt+3),l.fromArray(ut,Yt+6),Y&&(f.fromArray(nt,Yt+0),p.fromArray(nt,Yt+3),g.fromArray(nt,Yt+6)),J&&(y.fromArray(ot,Yt+0),w.fromArray(ot,Yt+3),M.fromArray(ot,Yt+6)),st&&(N.fromArray(wt,Kt+0),R.fromArray(wt,Kt+2),D.fromArray(wt,Kt+4)),et&&(C.fromArray(Nt,Kt+0),G.fromArray(Nt,Kt+2),F.fromArray(Nt,Kt+4));let ct=r.distanceToSquared(o),vt=o.distanceToSquared(l),Ht=r.distanceToSquared(l);ct>i||vt>i||Ht>i?(Vt=!0,ct>=vt&&ct>=Ht?(h.lerpVectors(r,o,.5),Y&&_.lerpVectors(f,p,.5),J&&v.lerpColors(y,w,.5),st&&A.lerpVectors(N,R,.5),et&&W.lerpVectors(C,G,.5),se(0,3,2),se(3,1,2)):vt>=ct&&vt>=Ht?(h.lerpVectors(o,l,.5),Y&&_.lerpVectors(p,g,.5),J&&v.lerpColors(w,M,.5),st&&A.lerpVectors(R,D,.5),et&&W.lerpVectors(G,F,.5),se(0,1,3),se(3,2,0)):(h.lerpVectors(r,l,.5),Y&&_.lerpVectors(f,g,.5),J&&v.lerpColors(y,M,.5),st&&A.lerpVectors(N,D,.5),et&&W.lerpVectors(C,F,.5),se(0,1,3),se(3,1,2))):se(0,1,2)}}let Ut=new qe;return Ut.setAttribute("position",new Me(it,3)),Y&&Ut.setAttribute("normal",new Me(Z,3)),J&&Ut.setAttribute("color",new Me(yt,3)),st&&Ut.setAttribute("uv",new Me(Ct,2)),et&&Ut.setAttribute("uv1",new Me(Wt,2)),Ut}};var Fx=new Float64Array(1),gS=new Int32Array(Fx.buffer);function Df(n,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let i=n.index?n.toNonIndexed():n,r=i.attributes.position,o=r.count,l;if(r.isBufferAttribute===!0&&r.itemSize===3&&r.normalized===!1)l=r.array;else{l=new Float64Array(o*3);for(let D=0;D<o;D++)l[3*D+0]=r.getX(D),l[3*D+1]=r.getY(D),l[3*D+2]=r.getZ(D)}let h=Math.cos(t),u=(1+1e-10)/e,f=o/3,p=new Float64Array(f*3);for(let D=0;D<f;D++){let A=9*D,S=l[A+0],C=l[A+1],G=l[A+2],F=l[A+3],W=l[A+4],j=l[A+5],B=l[A+6],Y=l[A+7],J=l[A+8],st=B-F,et=Y-W,ut=J-j,nt=S-F,ot=C-W,wt=G-j,Nt=et*wt-ut*ot,it=ut*nt-st*wt,Z=st*ot-et*nt,yt=1/(Math.sqrt(Nt*Nt+it*it+Z*Z)||1);p[3*D+0]=Nt*yt,p[3*D+1]=it*yt,p[3*D+2]=Z*yt}let g=new Int32Array(o),_=new Float64Array(o*3),x=1;for(;x<o*2;)x<<=1;let y=x-1,w=new Int32Array(x),M=0;for(let D=0;D<o;D++){let A=3*D,S=Math.trunc(l[A+0]*u),C=Math.trunc(l[A+1]*u),G=Math.trunc(l[A+2]*u),F=(Math.imul(S,73856093)^Math.imul(C,19349663)^Math.imul(G,83492791))&y;for(;;){let W=w[F];if(W===0){let B=3*M;_[B+0]=S,_[B+1]=C,_[B+2]=G,w[F]=M+1,g[D]=M++;break}let j=3*(W-1);if(_[j+0]===S&&_[j+1]===C&&_[j+2]===G){g[D]=W-1;break}F=F+1&y}}let v=new Int32Array(M+1);for(let D=0;D<o;D++)v[g[D]+1]++;for(let D=0;D<M;D++)v[D+1]+=v[D];let I=new Int32Array(o),N=v.slice(0,M);for(let D=0;D<f;D++){let A=3*D;I[N[g[A+0]]++]=D,I[N[g[A+1]]++]=D,I[N[g[A+2]]++]=D}let R=new Float32Array(o*3);for(let D=0;D<f;D++){let A=3*D,S=p[A+0],C=p[A+1],G=p[A+2];for(let F=0;F<3;F++){let W=A+F,j=g[W],B=0,Y=0,J=0;for(let et=v[j],ut=v[j+1];et<ut;et++){let nt=3*I[et],ot=p[nt+0],wt=p[nt+1],Nt=p[nt+2];S*ot+C*wt+G*Nt>h&&(B+=ot,Y+=wt,J+=Nt)}let st=1/(Math.sqrt(B*B+Y*Y+J*J)||1);R[3*W+0]=B*st,R[3*W+1]=Y*st,R[3*W+2]=J*st}}return i.setAttribute("normal",new fn(R,3,!1)),i}var en=Vl(wl());function El(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var ro=(n=2048,t=656)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e};function Qs(n,t,e,i,r,o=.35,l=8,h=1,u=1){let f=r()*6.28,p=Array.from({length:l},(_,x)=>{let y=f+x/l*Math.PI*2,w=i*(1-o+r()*o*2);return[t+Math.cos(y)*w*h,e+Math.sin(y)*w*u]});n.beginPath();let g=(_,x)=>[(_[0]+x[0])/2,(_[1]+x[1])/2];n.moveTo(...g(p[l-1],p[0]));for(let _=0;_<l;_++)n.quadraticCurveTo(...p[_],...g(p[_],p[(_+1)%l]));n.closePath()}function so(n,t,e,i,r,o,l,h=1){n.fillStyle=i,n.fillRect(0,0,t,e);for(let p=0;p<9;p++){let g=n.createLinearGradient(0,l()*e,0,l()*e);g.addColorStop(0,"transparent"),g.addColorStop(.5,p%2?o:r),g.addColorStop(1,"transparent"),n.globalAlpha=.16,n.fillStyle=g,n.fillRect(0,0,t,e)}let u=t*(.2+l()*.6),f=e*(.2+l()*.6);for(let p=-20;p<e+20;p+=(3+l()*6)/h){n.globalAlpha=.05+l()*.22,n.strokeStyle=l()>.3?r:o,n.lineWidth=.6+l()*1.8,n.beginPath();let g=.002+l()*.001,_=l()*.5;for(let x=0;x<=t;x+=32){let y=(p-f)/90,w=Math.exp(-((x-u)**2)/9e4)*Math.exp(-y*y)*Math.sign(y||1)*26,M=p+Math.sin(x*g+p*.012+_)*9+w;x?n.lineTo(x,M):n.moveTo(x,M)}n.stroke()}n.globalAlpha=.22,n.fillStyle=r;for(let p=0;p<t*e/5200;p++)n.fillRect(l()*t,l()*e,7+l()*22,1);n.globalAlpha=1}function os(n,t,e,i=.035){n.fillStyle=t,n.fillRect(0,0,2048,656);for(let r=0;r<900;r++)n.globalAlpha=e()*i,n.fillStyle=e()>.5?"#fff":"#6b5a4a",n.fillRect(e()*2048-100,e()*656,80+e()*420,1+e()*2);n.globalAlpha=1}function js(n,t,e,i=2600){let r=[];for(let o=0;o<i;o++){let l=n()*2128-40,h=n()*736-40,u=t*(.82+n()*.36);r.every(f=>Math.hypot(f[0]-l,f[1]-h)>(f[2]+u)/2)&&r.push([l,h,u])}r.forEach((o,l)=>e(...o,l))}function Nf(n,t,e,i){js(n,t,(r,o,l)=>{let h=l*.37,u=n()*6.28,f=2+(n()*2|0);i&&i(r,o,h);for(let p=0;p<f;p++){let g=u+p*6.28/f,_=6.28/f*(.55+n()*.22),x=[];for(let y=0;y<=7;y++){let w=g+_*y/7,M=h*(.93+n()*.16);x.push([r+Math.cos(w)*M*1.12,o+Math.sin(w)*M,h*(.34+.24*Math.sin(Math.PI*y/7)+n()*.08)])}e(x)}})}var Al=n=>t=>t.forEach((e,i)=>{if(!i)return;let r=t[i-1];n.lineWidth=(e[2]+r[2])/2,n.beginPath(),n.moveTo(r[0],r[1]),n.lineTo(e[0],e[1]),n.stroke()});function Bf(n,t,e,i,r,o,l,h="rgba(60,85,66,.35)"){n.save(),n.translate(t,e),n.rotate(i);let u=n.createLinearGradient(0,-o,0,o);u.addColorStop(0,l[0]),u.addColorStop(.5,l[1]),u.addColorStop(.52,l[2]),u.addColorStop(1,l[1]),n.fillStyle=u,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(r*.2,-o*1.25,r*.85,-o*1.1,r,0),n.bezierCurveTo(r*.85,o*1.1,r*.2,o*1.25,0,0),n.fill(),n.strokeStyle=h,n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.lineTo(r*.93,0),n.stroke(),n.lineWidth=1;for(let f=1;f<5;f++)for(let p of[-1,1])n.beginPath(),n.moveTo(r*f*.18,0),n.lineTo(r*(f*.18+.16),p*o*.62),n.stroke();n.restore()}function Ux(n,t,e,i,r,o,l=1){let h=[["#A9C0AE","#8FAC97","#7C9A86"],["#C2D2C4","#A8BEAE","#93AC9B"],["#8CA795","#738F7E","#64806F"]],u=t,f=e,p=i;n.lineCap="round";let g=[];for(let _=0;_<r;_++){let x=u+Math.cos(p)*46*l,y=f+Math.sin(p)*46*l;n.strokeStyle="#7E8B6E",n.lineWidth=(5-3*_/r)*l,n.beginPath(),n.moveTo(u,f),n.lineTo(x,y),n.stroke();for(let w of[-1,1])g.push([x,y,p+w*(.85+o()*.35),(76-_*3)*l*(.85+o()*.3),(30-_)*l,h[o()*3|0]]);u=x,f=y,p+=(o()-.5)*.28}g.push([u,f,p,66*l,25*l,h[1]]),g.forEach(_=>Bf(n,..._))}function Of(n,t,e,i,r,o,l,h,u="rgba(120,60,60,.25)"){let f=h()*6;for(let p=0;p<2;p++)for(let g=0;g<r;g++){n.save(),n.translate(t,e),n.rotate(f+(g+p*.5)*6.283/r);let _=i*(p?.78:1),x=n.createLinearGradient(0,0,_,0);x.addColorStop(0,o[1]),x.addColorStop(1,o[0]),n.fillStyle=x,n.strokeStyle=u,n.lineWidth=1.6,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(_*.3,-_*.42,_*1.05,-_*.34,_,0),n.bezierCurveTo(_*1.05,_*.34,_*.3,_*.42,0,0),n.fill(),n.stroke(),n.restore()}n.fillStyle=l,n.beginPath(),n.arc(t,e,i*.23,0,7),n.fill(),n.fillStyle="rgba(80,45,10,.45)";for(let p=0;p<16;p++){let g=h()*7,_=h()*i*.19;n.beginPath(),n.arc(t+Math.cos(g)*_,e+Math.sin(g)*_,i*.022+.6,0,7),n.fill()}}function Bx(n,t,e,i,r){for(let l=0;l<3;l++)for(let u=0;u<17;u++){n.save(),n.translate(t,e),n.rotate((u+l*.37)*6.283/17+(r()-.5)*.1);let f=i*(1-l*.13)*(.92+r()*.13),p=i*.15,g=n.createLinearGradient(i*.25,0,f,0);g.addColorStop(0,["#C77C10","#DB9214","#E5A11B"][l]),g.addColorStop(1,["#F0B326","#F9C534","#FFD24A"][l]),n.fillStyle=g,n.strokeStyle="#6B3D0B",n.lineWidth=2,n.beginPath(),n.moveTo(i*.2,0),n.quadraticCurveTo(f*.6,-p*1.5,f,0),n.quadraticCurveTo(f*.6,p*1.5,i*.2,0),n.fill(),n.stroke(),n.lineWidth=1,n.beginPath(),n.moveTo(i*.3,0),n.lineTo(f*.82,0),n.stroke(),n.restore()}let o=n.createRadialGradient(t,e,0,t,e,i*.36);o.addColorStop(0,"#2C1A10"),o.addColorStop(.6,"#4B2C16"),o.addColorStop(1,"#6E431D"),n.fillStyle=o,n.beginPath(),n.arc(t,e,i*.35,0,7),n.fill();for(let l=0;l<170;l++){let h=l*2.39996,u=Math.sqrt(l/170)*i*.33;n.fillStyle=l%3?"#8A5A28":"#2A180E",n.beginPath(),n.arc(t+Math.cos(h)*u,e+Math.sin(h)*u,i*.013,0,7),n.fill()}}function Ff(n,t,e){n.fillStyle=e;let i=[];js(t,175,(r,o,l)=>i.push([r,o,l]),900),i.forEach(([r,o,l])=>{Qs(n,r,o,l*.44,t,.34,9,1.18,.82),n.fill(),t()>.55&&(Qs(n,r+l*.56,o+l*.3,l*.1,t,.3,6),n.fill())})}var Uf={leopard(n,t,e){os(n,"#F6EEE2",e),t.strokeStyle="#5a5a5a",t.lineCap=n.lineCap="round",Nf(e,118,i=>{n.strokeStyle="#4C3020",Al(n)(i),Al(t)(i)},(i,r,o)=>{n.fillStyle="#D3AE86",Qs(n,i,r,o*.78,e,.2,8),n.fill()}),js(e,150,(i,r)=>{e()>.62&&(n.fillStyle="#4C3020",Qs(n,i,r,7,e,.3,6),n.fill())},500)},cow(n,t,e){os(n,"#FCFAF6",e,.03),Ff(n,e,"#1D1A19")},eucalyptus(n,t,e){os(n,"#FBFAF6",e,.03),[[-40,600,-.5,7],[640,720,-1.2,6],[1010,-60,.7,6],[2100,60,2.6,7],[1480,720,-.75,6],[330,-60,.95,5],[1650,-50,1.3,4]].forEach(i=>Ux(n,...i,e,1.95))},wildflower(n,t,e){os(n,"#F8DED8",e,.03);for(let r=0;r<46;r++)Bf(n,e()*2048,e()*656,e()*6.3,62+e()*26,17,[["#A9BFAB","#8FAA93","#7D9A83"],["#BFCDB5","#A5B89B","#93A88A"]][r%2]);let i=[[["#FFFFFF","#F3E4DE"],"#E3B04B"],[["#E58E9B","#C96477"],"#F1C75B"],[["#C3A7D3","#9A7BB3"],"#F1C75B"],[["#F6C25B","#E29B2E"],"#7A4A20"],[["#8FB9C4","#6596A5"],"#F4E3B0"]];js(e,170,(r,o,l,h)=>{let[u,f]=i[h%5];Of(n,r,o,l*.5,6+h%3,u,f,e)}),js(e,120,(r,o,l)=>{e()>.72&&Of(n,r,o,21,5,["#fff","#F7D9D3"],"#E3B04B",e)},700)},sunflower(n,t,e){so(n,2048,656,"#E3C79A","#A67C48","#F6E6C8",e),n.globalAlpha=.93,Ff(n,e,"#4A3230"),n.globalAlpha=1,[[120,520,225],[610,110,200],[1010,560,215],[1420,90,210],[1900,500,235],[1690,700,130],[330,-20,130]].forEach(i=>Bx(n,...i,e))},camo(n,t,e){so(n,2048,656,"#B98A4C","#7A5427","#DDB67C",e),t.globalAlpha=.55,["#8B622F","#5E3F1D","#A5773B"].forEach((i,r)=>{n.globalAlpha=.82,n.fillStyle=i,js(e,330-r*30,(o,l,h)=>{let u=e;Qs(n,o,l,h*.4,u,.5,10,1.5,.62),n.fill()},260)}),n.globalAlpha=1},engraved(n,t,e){so(n,2048,656,"#C28D4B","#7C4F20","#E3B777",e),t.strokeStyle="#222",t.lineCap=n.lineCap="round",Nf(e,108,i=>{n.strokeStyle="rgba(74,43,17,.82)",Al(n)(i),Al(t)(i)})},gingham(n,t,e){n.fillStyle="#FCFAF6",n.fillRect(0,0,2048,656);let i=82;n.fillStyle="rgba(126,155,136,.5)";for(let r=0;r<2048;r+=i*2)n.fillRect(r,0,i,656);for(let r=0;r<656;r+=i*2)n.fillRect(0,r,2048,i);n.globalAlpha=.09,n.strokeStyle="#4d6455",n.lineWidth=1;for(let r=-656;r<2048;r+=7)n.beginPath(),n.moveTo(r,0),n.lineTo(r+656,656),n.stroke();n.globalAlpha=1},white(n,t,e){os(n,"#FCF9F5",e,.05)},blush(n,t,e){os(n,"#F2C3BB",e,.05)},sage(n,t,e){os(n,"#ACBEB2",e,.05)},wood(n,t,e){so(n,2048,656,"#DDB47A","#A8783F","#F3D9AE",e)}};function as(n){let t=ro(),e=ro(2048/2,656/2),i=t.getContext("2d"),r=e.getContext("2d");return r.fillStyle="#fff",r.fillRect(0,0,2048,656),r.scale(.5,.5),(Uf[n]||Uf.white)(i,r,El(n.length*97+n.charCodeAt(0)*7)),{color:t,height:e,cut:n==="leopard"||n==="engraved"}}function ls(n){let t={light:["#E0B77D","#A8783F","#F5DDB4"],walnut:["#6A452B","#3B2314","#8D6240"]}[n],e=ro(1024,512);return so(e.getContext("2d"),1024,512,...t,El(n.length*31),1.1),e}function zf(){let n=ro(1024,512),t=n.getContext("2d"),e=El(5);t.fillStyle="#B4681F",t.fillRect(0,0,1024,512);for(let i=0;i<90;i++)t.globalAlpha=.28+e()*.3,t.fillStyle=["#3A1B0A","#5B2B0E","#D98A33"][i%3],Qs(t,e()*1024,e()*512,26+e()*60,e,.45,8,1.3,.8),t.fill();return n}function oo(){let n=ro(512,512),t=n.getContext("2d"),e=El(23);t.fillStyle="#FAFAFA",t.fillRect(0,0,512,512);for(let i=0;i<1500;i++){t.globalAlpha=.05+e()*.1,t.strokeStyle=i%2?"#fff":"#C9C4C0",t.lineWidth=.6+e()*1.6;let r=e()*512,o=e()*512,l=40+e()*120;t.beginPath(),t.moveTo(r,o),t.quadraticCurveTo(r+l/2,o+e()*8-4,r+l,o+e()*6-3),t.stroke()}return n}var Pl=class extends Ri{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Hn;t.deleteAttribute("uv");let e=new ze({side:rn}),i=new ze,r=new Gr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let o=new De(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Ki(t,i,6),h=new gn;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),l.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),l.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),l.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),l.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),l.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),l.setMatrixAt(5,h.matrix),this.add(l);let u=new De(t,tr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new De(t,tr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new De(t,tr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new De(t,tr(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let _=new De(t,tr(20));_.position.set(3.235,11.486,-12.541),_.scale.set(2.5,2,.1),this.add(_);let x=new De(t,tr(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function tr(n){return new Fr({color:0,emissive:16777215,emissiveIntensity:n})}var ao=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,zx=1.55,kx=1.2,Gx=105e4,Vx=16;function er(n,{bg:t="#F3EDE6",fov:e=24,floor:i=0,reach:r=8,shade:o=.3,key:l=[-5,9,6],tick:h,place:u}){let f=new _l({antialias:!1,alpha:!0,stencil:!1,depth:!1,powerPreference:"high-performance"});f.setClearColor(0,0),f.shadowMap.enabled=!0,f.shadowMap.type=Qi,f.shadowMap.autoUpdate=!1,f.toneMapping=Xr;let p=f.domElement;p.setAttribute("aria-hidden","true"),n.replaceChildren(p);let g=new Ri,_=new cn(e,1,.5,120),x=new Js(f);g.environment=x.fromScene(new Pl,.04,.1,100,{size:128}).texture,g.environmentIntensity=.46;let y=new Vs("#FFF7EE",zx),w=new Vs("#FFFFFF",kx),M=new X(...l).setLength(20);y.castShadow=!0,y.shadow.mapSize.set(1536,1536),y.shadow.normalBias=.014,y.shadow.bias=-3e-4,y.shadow.radius=5,Object.assign(y.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:42}),w.position.set(1,12,5),g.add(y,w);let v=new De(new ni(120,120),new Or({color:"#5A3B2E",opacity:o}));v.rotation.x=-Math.PI/2,v.position.y=i-.004,v.receiveShadow=!0,g.add(v);let I=new ji(-1,1,1,-1,0,1),N=new De(new ni(2,2)),R=new Ri;R.add(N),N.frustumCulled=!1;let D="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",A={depthTest:!1,depthWrite:!1,vertexShader:D},S=new Rn({...A,uniforms:{t:{value:null}},fragmentShader:"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=min(texture2D(t,vUv),vec4(4.));}",blending:Aa,blendSrc:es,blendDst:es,blendSrcAlpha:es,blendDstAlpha:es,toneMapped:!1}),C=new Rn({...A,uniforms:{t:{value:null},s:{value:1}},fragmentShader:`uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){vec4 p=texture2D(t,vUv)*s;gl_FragColor=vec4(p.a>.0001?p.rgb/p.a:vec3(0.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*p.a,p.a);}`,blending:vi,transparent:!0}),G={type:Dn},F=new sn(1,1,{...G,samples:4}),W=new sn(1,1,G),j=new sn(1,1,{...G,depthBuffer:!1}),B=new Set,Y=new Pt,J=0,st=!0,et=!1,ut=!0,nt=!0,ot=H=>{f.getDrawingBufferSize(Y),(H.width!==Y.x||H.height!==Y.y)&&H.setSize(Y.x,Y.y)},wt=(H,$)=>{N.material=C,C.uniforms.t.value=H,C.uniforms.s.value=$,f.setRenderTarget(null),f.render(R,I)},Nt=(H,$)=>{let tt=1,Gt=0;for(;H>0;)tt/=$,Gt+=tt*(H%$),H=Math.floor(H/$);return Gt},it=()=>{B.forEach(H=>{H.castShadow=!1}),f.shadowMap.needsUpdate=!0};function Z(){et&&(J&&(J=0,st=!0),st&&(y.position.copy(M),it(),st=!1),ot(F),f.setRenderTarget(F),f.render(g,_),wt(F.texture,1))}function yt(){ot(W),ot(j);let H=Y.x,$=Y.y,tt=J+1,Gt=Nt(tt,2),St=Nt(tt,3);y.position.copy(M),y.position.x+=(Gt-.5)*5,y.position.y+=(St-.5)*3.6,y.position.z+=(Nt(tt,5)-.5)*5,it(),_.setViewOffset(H,$,Gt-.5,St-.5,H,$),f.setRenderTarget(W),f.render(g,_),_.clearViewOffset(),N.material=S,S.uniforms.t.value=W.texture,f.setRenderTarget(j),J||f.clear(),f.autoClear=!1,f.render(R,I),f.autoClear=!0,f.setRenderTarget(null),J++,st=!0}let Ct=0,Wt=0,Tt=0,Vt=0,se=0,Ut=()=>{!Ct&&ut&&nt&&(Ct=requestAnimationFrame(Yt))};function Yt(H){if(Ct=0,!ut)return;Ht(H-Wt);let $=Math.min(.045,(H-Wt)/1e3||.016);Wt=H;let tt=h?.($);tt?(tt!==1&&(st=!0),Z(),Ut(),clearTimeout(Tt),Tt=0):(Z(),clearTimeout(Tt),Tt=setTimeout(Kt,220))}function Kt(){if(!(!ut||!nt||Ct||Vt>1||!et)){if(J||(st=!0),yt(),J>=Vx){wt(j.texture,1/J);return}Tt=setTimeout(()=>requestAnimationFrame(Kt),24)}}let lt=new Uint8Array(4),ct=f.getContext(),vt=()=>{ct.readPixels(0,0,1,1,ct.RGBA,ct.UNSIGNED_BYTE,lt);let H=performance.now();return Z(),ct.readPixels(0,0,1,1,ct.RGBA,ct.UNSIGNED_BYTE,lt),performance.now()-H};function Ht(H){if(!(H>600||document.hidden)){if(H<34){se=Math.max(0,se-.5);return}if(!(++se<6||Vt>2)){if(vt()<18){se=-60;return}se=0,Vt++,Vt===2&&(y.shadow.mapSize.set(768,768),y.shadow.map?.dispose(),y.shadow.map=null,st=!0),Zt()}}}let Et=()=>{clearTimeout(Tt),Ct||(Wt=performance.now(),Ut())},ee=(H,$)=>{_.aspect=H/$,_.updateProjectionMatrix(),u?.(_)};function Zt(){let H=n.clientWidth,$=n.clientHeight;!H||!$||(f.setPixelRatio(Math.min(devicePixelRatio||1,1.5,Math.sqrt(Gx/(H*$)))*[1,.8,.62,.5][Vt]),f.setSize(H,$),ee(H,$),st=!0,Z(),Et())}let fe=0,de=0,pe=new ResizeObserver(()=>{(n.clientWidth!==fe||n.clientHeight!==de)&&(fe=n.clientWidth,de=n.clientHeight,Zt())});pe.observe(n);let O=new IntersectionObserver(([H])=>{nt=H.isIntersecting,nt?Et():(cancelAnimationFrame(Ct),Ct=0,clearTimeout(Tt))});return O.observe(n),{scene:g,cam:_,renderer:f,cv:p,soft:B,wake:Et,size:Zt,begin:()=>{f.setRenderTarget(F);let H=f.compileAsync(g,_);return f.setRenderTarget(null),H.catch(()=>{}).then(()=>{ut&&(et=!0,Zt())})},touch:()=>{st=!0,Et()},quick:Z,photo(H,$,tt=20){let Gt=f.getPixelRatio();f.setPixelRatio(1),f.setSize(H,$,!1),ee(H,$),J=0;for(let E=0;E<tt;E++)yt();wt(j.texture,1/J);let St=document.createElement("canvas");St.width=H,St.height=$;let Bt=St.getContext("2d");return Bt.fillStyle=t,Bt.fillRect(0,0,H,$),Bt.drawImage(p,0,0),f.setPixelRatio(Gt),St},dispose(){ut=!1,cancelAnimationFrame(Ct),clearTimeout(Tt),pe.disconnect(),O.disconnect(),g.traverse(H=>{H.geometry?.dispose(),H.material&&[].concat(H.material).forEach($=>$.dispose())}),[F,W,j].forEach(H=>H.dispose()),x.dispose(),f.dispose(),f.forceContextLoss()}}}var bi=(n,t,e,i=170,r=16)=>(n.v+=((t-n.x)*i-n.v*r)*e,n.x+=n.v*e,Math.abs(t-n.x)+Math.abs(n.v)*.05>.0015);var ci=17,hs=6.2,co=9.7,Ll=3.1,bn=new X,cs=new X;function _h(n){let t=n.y/hs,e=(hs+n.z)*Math.sin(t),i=(hs+n.z)*Math.cos(t)-hs,r=n.x/ci;return n.set((ci+i)*Math.sin(r),e,(ci+i)*Math.cos(r)-ci)}function Cl(n){let t=n.attributes.position,e=n.attributes.normal;for(let i=0;i<t.count;i++){bn.fromBufferAttribute(t,i),cs.fromBufferAttribute(e,i);let r=bn.y/hs,o=bn.x/ci,l=cs.y*Math.cos(r)+cs.z*Math.sin(r),h=-cs.y*Math.sin(r)+cs.z*Math.cos(r);e.setXYZ(i,cs.x*Math.cos(o)+h*Math.sin(o),l,-cs.x*Math.sin(o)+h*Math.cos(o)),_h(bn),t.setXYZ(i,bn.x,bn.y,bn.z)}return n.computeBoundingSphere(),n}var Hx=new bl(.6,18);function lo(n,t,e=.03,i=0,r=2,o=10){let l=new In(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:r,curveSegments:o});return[0,1].map(h=>{let u={position:[],normal:[],uv:[]};l.groups.filter(p=>p.materialIndex===h).forEach(p=>{for(let g in u){let _=l.attributes[g];for(let x=p.start*_.itemSize,y=(p.start+p.count)*_.itemSize;x<y;x++)u[g].push(_.array[x])}});let f=new qe;for(let p in u)f.setAttribute(p,new Me(u[p],p==="uv"?2:3));return f=Hx.modify(f),f.translate(0,0,i),l.dispose(),f})}function Il(n,t,e){let i=n.attributes.position,r=[];for(let o=0;o<i.count;o++)r.push(i.getX(o)/t+.5,i.getY(o)/e+.5);return n.setAttribute("uv",new Me(r,2)),n}function Rl(n,t,e){let i=new Cn,r=-n/2,o=-t/2;return i.moveTo(r+e,o),i.lineTo(r+n-e,o),i.absarc(r+n-e,o+e,e,-Math.PI/2,0),i.lineTo(r+n,o+t-e),i.absarc(r+n-e,o+t-e,e,0,Math.PI/2),i.lineTo(r+e,o+t),i.absarc(r+e,o+t-e,e,Math.PI/2,Math.PI),i.lineTo(r,o+e),i.absarc(r+e,o+e,e,Math.PI,Math.PI*1.5),i}var Ce=1e3;function Dl(n,t){let e=[],i=0;for(let r of t){let o=n[r];if(!o)continue;let l=null,h=0,u=0,f=o.p.split(" ");for(let p=0;p<f.length;){let g=f[p++],_=()=>+f[p++];if(g==="M")l&&e.push(l),h=_(),u=_(),l=[[i+h,u]];else if(g==="L")h=_(),u=_(),l.push([i+h,u]);else if(g==="Q"||g==="C"){let x=_(),y=_(),w=_(),M=_(),v=g==="C",I=v?_():0,N=v?_():0;for(let R=1;R<=7;R++){let D=R/7,A=1-D;l.push(v?[i+A**3*h+3*A*A*D*x+3*A*D*D*w+D**3*I,A**3*u+3*A*A*D*y+3*A*D*D*M+D**3*N]:[i+A*A*h+2*A*D*x+D*D*w,A*A*u+2*A*D*y+D*D*M])}[h,u]=v?[I,N]:[w,M]}else p++}l&&e.push(l),i+=o.a}return e}function uo(n){let t=new en.default.Clipper,e=new en.default.Paths;return t.AddPaths(n,en.default.PolyType.ptSubject,!0),t.Execute(en.default.ClipType.ctUnion,e,en.default.PolyFillType.pftNonZero,en.default.PolyFillType.pftNonZero),en.default.Clipper.CleanPolygons(e,2)}function Un(n,t){let e=new en.default.ClipperOffset(2,4),i=new en.default.Paths;return e.AddPaths(n,en.default.JoinType.jtRound,en.default.EndType.etClosedPolygon),e.Execute(i,t*Ce),i}function ho(n,t){let e=new en.default.Clipper,i=new en.default.PolyTree,r=[];e.AddPaths(n,en.default.PolyType.ptSubject,!0),e.Execute(en.default.ClipType.ctUnion,i,en.default.PolyFillType.pftNonZero,en.default.PolyFillType.pftNonZero);let o=h=>h.map(u=>new Pt(u.X/Ce,u.Y/Ce)),l=h=>h.Childs().forEach(u=>{if(u.Contour().length<3)return;let f=new Cn(o(u.Contour()));u.Childs().forEach(p=>{p.Contour().length>2&&(!t||Math.abs(en.default.Clipper.Area(p.Contour()))/Ce/Ce>t)&&f.holes.push(new yi(o(p.Contour()))),l(p)}),r.push(f)});return l(i),r}function kf(n,t){let e=t.extra!=="none",i=e?6.5:8.9,r=(e?1.08:0)+(t.x||0),o=Dl(n,t.name.trim()),l=o.flatMap(N=>N.map(R=>R[0])),h=o.flatMap(N=>N.map(R=>R[1]));if(!l.length)return null;let u=Math.min(...l),f=Math.max(...l),p=Math.min(...h),g=Math.max(...h),_=(u+f)/2,x=(p+g)/2,y=Math.min(Math.min((i-.3)/(f-u),2.32/(g-p),.0031)*(t.size||1),(i+.3)/(f-u),2.8/(g-p)),w=(f-u)*y/2,M=(g-p)*y/2,v=Math.max(-4.72+w,Math.min(4.72-w,r)),I=Math.max(-1.46+M,Math.min(1.46-M,t.y||0));return uo(o.map(N=>N.map(R=>({X:Math.round(((R[0]-_)*y+v)*Ce),Y:Math.round(((R[1]-x)*y+I)*Ce)}))))}var Gf=n=>{let t=new Cn;return t.moveTo(0,-.62*n),t.bezierCurveTo(-1.15*n,.05*n,-.62*n,.92*n,0,.36*n),t.bezierCurveTo(.62*n,.92*n,1.15*n,.05*n,0,-.62*n),t};function Vf(n,t,e,i){let r=x=>x.map(y=>({X:Math.round(y.x*Ce),Y:Math.round(y.y*Ce)})),o=x=>x.flatMap(y=>[r(y.getPoints(24)),...y.holes.map(w=>r(w.getPoints(24)))]),l=n.name.trim()?kf(t[n.font]||t.brush,n):null,h=(x,y)=>x==="wood"||x==="walnut"?{n:y[x]?.[0]||x,k:"wood",dark:x==="walnut"}:{n:y[x]?.[0]||x,k:"paint",c:y[x]?.[1]||"#fff"},u=l&&n.back!=="none"?o(ho(Un(l,.125),.03)):null,f=l?o(ho(l)):null,p=h(n.color,i.colors),g=u||f,_=[{n:"Front",f:n.front==="wood"?h("wood",i.fronts):{n:i.fronts[n.front]?.[0]||n.front,k:"pattern",p:n.front},tile:[co,Ll],l:o([Rl(co,Ll,.36)]),g:g?Un(g,-.05):[]}];return u&&_.push({n:"Edge",f:h(n.back,i.backs),l:u,g:Un(f,-.05)}),f&&_.push({n:"Letters",f:p,l:f}),n.extra==="heart"&&_.push({n:"Heart",f:p,l:o([Gf(1.02)])}),{k:e/co,parts:_}}function Xx(n,{fonts:t,options:e,design:i,onReady:r,spin:o=!1,interactive:l=!0}){let h=()=>!1,u=()=>{},f=er(n,{shade:e.shade??.3,bg:e.stage||"#F3EDE6",floor:-2.86,reach:9,key:[-7,11,10],tick:H=>h(H),place:()=>u()}),{scene:p,cam:g,renderer:_,cv:x}=f,y=new Ue;y.position.y=.25,p.add(y);let w={},M=_.capabilities.getMaxAnisotropy(),v=(H,$=!0,tt)=>{let Gt=new _i(H);return $&&(Gt.colorSpace=$e),Gt.anisotropy=M,tt&&(Gt.wrapS=Gt.wrapT=Ii),Gt},I=(H,$)=>w[H]||=$(),N=H=>new ze({roughness:.62,metalness:0,envMapIntensity:.8,...H}),R=H=>N({map:I("w"+H,()=>v(ls(H),!0,!0)),roughness:.72}),D=(H,$)=>H==="wood"?R("light"):H==="walnut"?R("walnut"):N({color:$[H]?.[1]||"#fff",map:I("pg",()=>v(oo(),!0,!0)),bumpMap:I("pb",()=>v(oo(),!1,!0)),bumpScale:.5,roughness:.52}),A=N({color:"#4A2C18",roughness:.85}),S=new ze({color:"#D9B25C",metalness:1,roughness:.28}),C=H=>N({color:H,roughness:.78});function G(H){let $={clear:["#EAF1F1",.46,.06],sage:["#8A9E8F",1,.42],blush:["#DFA7A2",1,.4],lavender:["#B79DBB",1,.36],cream:["#EFE4C9",1,.3],tortoise:["#ffffff",1,.1],black:["#171514",1,.16]}[H]||["#fff",1,.3];return new ze({color:$[0],transparent:$[1]<1,opacity:$[1],roughness:$[2],envMapIntensity:H==="clear"?1.9:1.15,map:H==="tortoise"?I("tort",()=>v(zf(),!0,!0)):null,side:H==="clear"?on:si,depthWrite:H!=="clear"})}let F=(H,$,tt=y,Gt={})=>{let St=new De(H,$);return St.castShadow=Gt.cast!==!1,St.receiveShadow=!0,tt.add(St),St},W=new Ue,j=[];y.add(W);let B=H=>{let $=F(H,null,W);return j.push($),$};function Y(H,$){lo(Rl(10.35,3.62,.5),.2,.09,-.34,4).forEach(St=>{Cl(St),Il(St,7,3.5),H.add(B(St))});let tt=new Cn;tt.moveTo(.12,0),tt.bezierCurveTo(.16,-.62,-.18,-1.2,-1.42,-1.36),tt.quadraticCurveTo(-1.62,-1.36,-1.52,-1.2),tt.bezierCurveTo(-.62,-1.02,-.34,-.55,-.3,0),tt.closePath();for(let St=0;St<8;St++){let Bt=(St-3.5)*1.22+$;if(Math.abs(Bt)>4.8)continue;let E=new In(tt,{depth:.34,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:3,curveSegments:14});if(E.translate(0,0,-.17),E.rotateY(-Math.PI/2),E.scale(-1,1,1),!E.index){let dt=E.attributes.position.array,zt=E.attributes.normal.array;for(let kt=0;kt<dt.length;kt+=9)for(let gt of[dt,zt])for(let ft=0;ft<3;ft++){let Xt=gt[kt+3+ft];gt[kt+3+ft]=gt[kt+6+ft],gt[kt+6+ft]=Xt}}let Q=Df(E,.7),_t=B(Q);_h(bn.set(Bt,-1.62,-.24)),_t.position.copy(bn),H.add(_t)}let Gt=new Ue;lo(Rl(3,1.75,.42),.16,.07,0,3).forEach(St=>{Il(St,7,3.5),Gt.add(B(St))}),Gt.position.set(0,2.32,-.72),Gt.rotation.x=.2,H.add(Gt);for(let St of[-.95,.95]){let Bt=new Tr(.15,.5,6,12);Bt.rotateX(Math.PI/2);let E=B(Bt);E.position.set(St,1.62,-.98),H.add(E)}}let J=new Ue,st=new Ue,et=new Ue;et.position.set(0,1.62,-1.375),W.add(J,et),et.add(st),Y(J,0),Y(st,.61),st.rotation.y=Math.PI,st.position.set(0,-1.62,-1.375);{let H=[];for(let tt=0;tt<=220;tt++){let Gt=tt/220;H.push(new X(-.6+1.2*Gt,1.62+.2*Math.sin(Gt*56),-1.375+.2*Math.cos(Gt*56)))}F(new ii(new Xn(H),330,.035,6),S);let $=F(new En(.05,.05,2.3,12),S);$.rotation.z=Math.PI/2,$.position.set(0,1.62,-1.375)}let[ut,nt]=lo(Rl(co,Ll,.36),.1,.025,-.01).map(Cl);Il(ut,1,1);{let H=ut.attributes.position,$=[];for(let tt=0;tt<H.count;tt++){let Gt=Math.atan2(H.getX(tt),ci+H.getZ(tt)),St=Math.hypot(H.getX(tt),ci+H.getZ(tt))-ci,Bt=Math.atan2(H.getY(tt),hs+St);$.push(Gt*ci/co+.5,Bt*hs/Ll+.5)}ut.setAttribute("uv",new Me($,2))}let ot=F(ut,N({})),wt=F(nt,A);wt.castShadow=!1;let Nt=new Ue;y.add(Nt);let it=[];function Z(H,$){let tt=new Ue;if(H==="none")return tt;let Gt=(St,Bt,E)=>new In(St,{depth:Bt,bevelEnabled:!0,bevelThickness:E,bevelSize:E,bevelOffset:-E*.5,bevelSegments:7,curveSegments:20});if(H==="bow"){let St=C("#E09A93");it.push(St);for(let E of[-1,1]){let T=new Cn;T.moveTo(0,0),T.bezierCurveTo(.25*E,.5,.95*E,.78,1.12*E,.5),T.quadraticCurveTo(1.22*E,0,1.12*E,-.5),T.bezierCurveTo(.95*E,-.78,.25*E,-.5,0,0);let Q=F(Gt(T,.06,.15),St,tt);Q.position.z=.14;let _t=new Cn;_t.moveTo(0,0),_t.bezierCurveTo(.1*E,-.5,.32*E,-.9,.5*E,-1.22),_t.lineTo(.66*E,-.98),_t.lineTo(.92*E,-1.02),_t.bezierCurveTo(.66*E,-.6,.4*E,-.25,.1*E,.05);let dt=F(Gt(_t,.03,.08),St,tt);dt.position.z=.06}let Bt=F(new yn(.24,28,20),St,tt);Bt.scale.set(1,1.15,.85),Bt.position.z=.32,tt.scale.setScalar(.92),tt.position.y=.2}else if(H==="flowers"){let St=(E,T,Q,_t,dt,zt)=>{let kt=C(_t),gt=C(dt);it.push(kt,gt);for(let Xt=0;Xt<2;Xt++)for(let ie=0;ie<zt;ie++){let z=(ie+Xt*.5)*6.283/zt,xt=F(new yn(Q*.36,18,12),kt,tt),It=Q*(Xt?.38:.62);xt.scale.set(1.25,.8,.34),xt.rotation.z=z,xt.position.set(E+Math.cos(z)*It,T+Math.sin(z)*It,.08+Xt*.09)}let ft=F(new yn(Q*.24,18,12),gt,tt);ft.position.set(E,T,.22),ft.scale.z=.6},Bt=C("#7E9A7C");it.push(Bt);for(let[E,T,Q]of[[-.78,-.62,3.9],[.82,-.5,-.5],[.1,.98,1.5],[-.88,.5,2.6]]){let _t=F(new yn(.3,16,12),Bt,tt);_t.scale.set(1.35,.55,.22),_t.rotation.z=Q,_t.position.set(E,T,.05)}St(-.36,.3,.62,"#D9707F","#F0C04E",7),St(.48,.22,.48,"#FFF9F0","#E9B23C",8),St(.05,-.6,.5,"#B49CCB","#F6E3A6",7)}else{let[St,Bt]=lo(Gf(1.02),.12,.03,.1),E=N({color:$,roughness:.4});it.push(E),F(St,E,tt),F(Bt,A,tt)}return tt}let yt="",Ct=null;function Wt(H){let $=JSON.stringify(H);if($===yt)return;let tt=Ct||{};if(yt=$,Ct={...H},H.claw!==tt.claw){W.userData.m?.dispose();let E=W.userData.m=G(H.claw);j.forEach(T=>{T.material=E;let Q=H.claw==="clear";T.castShadow=!Q,f.soft[Q?"add":"delete"](T)})}if(H.front!==tt.front||H.own!==tt.own){let E;H.front==="own"?(w.own?.map.dispose(),E=w.own={map:v(e.own()),bump:null}):E=I("f"+H.front,()=>{let T=as(H.front);return{map:v(T.color),bump:T.cut?v(T.height,!1):null}}),ot.material.dispose(),ot.material=N({map:E.map,bumpMap:E.bump,bumpScale:E.bump?2.4:0,roughness:.66})}Nt.traverse(E=>E.geometry?.dispose()),Nt.clear(),it.forEach(E=>E.dispose()),it=[];let Gt=H.extra!=="none",St=H.name.trim(),Bt=t[H.font]||t.brush;if(St){let E=kf(Bt,H);if(E){let T=H.back==="none"?.11:.21,Q=(_t,dt,zt,kt,gt)=>{let[ft,Xt]=lo(ho(_t,gt),dt,.022,zt);Il(ft,6,3),Cl(ft),Cl(Xt),it.push(kt),F(ft,kt,Nt),F(Xt,A,Nt)};H.back!=="none"&&Q(Un(E,.125),.085,.11,D(H.back,e.backs),.03),Q(E,.11,T,D(H.color,e.colors))}}if(Gt){let E=Z(H.extra,e.colors[H.color==="wood"?"red":H.color][1]);_h(bn.set(St?-3.6:0,0,.1)),E.position.x+=bn.x,E.position.y+=bn.y,E.position.z+=bn.z,E.rotation.y=bn.x/ci,Nt.add(E)}Ct&&tt.name!==void 0&&!ao()&&(Et.x=1,Et.v=0),f.touch()}let Tt=new X(0,.1,-.7),Vt=new Sl(g,x);Vt.target.copy(Tt),Vt.enablePan=!1,Vt.enableZoom=!1,Vt.enableDamping=!0,Vt.dampingFactor=.08,Vt.minPolarAngle=.75,Vt.maxPolarAngle=1.75,Vt.rotateSpeed=.75,Vt.enabled=l,x.style.touchAction="pan-y";let se=1,Ut=-.34,Yt=1.4,Kt=null,lt=o,ct=0,vt=null,Ht=0,Et={x:0,v:0},ee={x:0,v:0},Zt=()=>f.wake(),fe=ao(),de=()=>{let H=Math.tan(g.fov*Math.PI/360);return Math.max(12.7/(2*H*g.aspect),7.6/(2*H))/se+1.2};u=()=>{g.position.set(Tt.x+de()*Math.sin(Yt)*Math.sin(Ut),Tt.y+de()*Math.cos(Yt),Tt.z+de()*Math.sin(Yt)*Math.cos(Ut)),g.lookAt(Tt)};let pe={front:[0,1.5],angle:[-.34,1.4],side:[-1.12,1.36],back:[Math.PI-.25,1.32],top:[-.1,.85]};h=H=>{let $=!1;if(Kt){let St=Kt[0]-Ut;St=Math.atan2(Math.sin(St),Math.cos(St));let Bt=1-Math.exp(-H*7),E=Kt[2]-se;Ut+=St*Bt,Yt+=(Kt[1]-Yt)*Bt,se+=E*Bt,Math.abs(St)+Math.abs(Kt[1]-Yt)+Math.abs(E)<.002?Kt=null:$=!0,u()}else if(vt){vt.t=Math.min(1,vt.t+H/1.15);let St=vt.t<.5?4*vt.t**3:1-(2-2*vt.t)**3/2;if(Ut=vt.from+(vt.to-vt.from)*St,vt.d&&St>.45){let Bt=vt.d;vt.d=null,Mt.set(Bt)}vt.t===1&&(Ut=vt.to-2*Math.PI,vt=null,Ht=0),u(),$=!0}else lt==="sway"?(Ht+=H,Ut+=(-.05+.42*Math.sin(Ht*1.1)-Ut)*Math.min(1,H*2.2),u(),$=!0):lt&&(Ut+=H*.6,u(),$=!0);let tt=g.position.clone();Vt.update(),Kt||(Ut=Vt.getAzimuthalAngle(),Yt=Vt.getPolarAngle()),tt.distanceToSquared(g.position)>1e-6&&($=!0);let Gt=!1;return bi(Et,0,H,260,19)&&(Gt=!0),Nt.position.z=Math.max(-.02,Et.x*.9),ct>0&&(ct-=H,Gt=!0),bi(ee,ct>0?.52:0,H,150,13)&&(Gt=!0),et.rotation.x=Math.max(-.02,ee.x),Gt?2:$?1:0},Vt.addEventListener("start",()=>{Kt=null,vt=null,lt=!1,n.dispatchEvent(new CustomEvent("gx-drag")),Zt()}),Vt.addEventListener("change",Zt);let O=H=>{lt=!1,vt=null,Kt=H,fe&&([Ut,Yt,se]=H,Kt=null,u()),Zt()},Mt={set:Wt,view:H=>O([...pe[H],se]),zoom:H=>O([Ut,Yt,Math.min(1.9,Math.max(.8,se*H))]),turn:(H,$)=>O([Ut+H,Math.min(1.7,Math.max(.8,Yt+$)),se]),twirl:H=>{vt={t:0,from:Ut,to:2*Math.PI-.05,d:H},Zt()},spin:H=>{lt=H,Zt()},get spinning(){return lt},squeeze:()=>{ct=.32,Zt()},snapshot(H,$,tt="angle",Gt=20){let St=[Ut,Yt,se],Bt=Kt;Kt=null,Et.x=0,Nt.position.z=0,[Ut,Yt]=pe[tt],se=1;let E=f.photo(H,$,Gt);return[Ut,Yt,se]=St,Kt=Bt,f.size(),E},dispose(){Vt.dispose(),Object.values(w).forEach(H=>H.map?(H.map.dispose(),H.bump?.dispose()):H.dispose()),f.dispose()}};return Wt(i),f.size(),Mt.ready=f.begin(),r?.(Mt),Mt}var Hf=1.72,Nl=1.06,xh=.9,fo=n=>new X((n%3-1)*Hf,0,((n/3|0)-.5)*Hf),po=(n,t,e,i=Cn)=>{let r=new i,o=-n/2,l=-t/2;return r.moveTo(o+e,l),r.lineTo(o+n-e,l),r.absarc(o+n-e,l+e,e,-Math.PI/2,0),r.lineTo(o+n,l+t-e),r.absarc(o+n-e,l+t-e,e,0,Math.PI/2),r.lineTo(o+e,l+t),r.absarc(o+e,l+t-e,e,Math.PI/2,Math.PI),r.lineTo(o,l+e),r.absarc(o+e,l+e,e,Math.PI,Math.PI*1.5),r};function Wx(n,t,e,i=.9,r=.1){let o=new In(po(n,n,e),{depth:t-r*2,bevelEnabled:!0,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:7,curveSegments:12});o.rotateX(-Math.PI/2),o.translate(0,r,0);let l=o.attributes.position;for(let h=0;h<l.count;h++){let u=i+(1-i)*l.getY(h)/t;l.setX(h,l.getX(h)*u),l.setZ(h,l.getZ(h)*u)}return o}function Yx(n,t,e,i=.9){let r=(p,g,_=n)=>po(_*p,_*p,e*p).getPoints(10).map(x=>[x.x,g,x.y]),o=[r(1,t),r(.97,t*.7),r(i+.02,.12),r(i-.03,.03),r(i-.12,0),r(1,0).map(()=>[0,0,0])],l=[],h=[],u=o[0].length;o.forEach(p=>p.forEach(g=>l.push(...g)));for(let p=0;p<o.length-1;p++)for(let g=0;g<u-1;g++){let _=p*u+g;h.push(_,_+u,_+1,_+1,_+u,_+u+1)}let f=new qe;return f.setAttribute("position",new Me(l,3)),f.setIndex(h),f.computeVertexNormals(),f}var qx=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.);}`;function Zx(){let n={uA:{value:new ve("#fff")},uB:{value:new ve("#fff")},uMix:{value:0},uTwist:{value:0},uHeat:{value:0},uRip:{value:0},uTime:{value:0},uSeed:{value:0}},t=new ze({roughness:.5});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vO=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;uniform vec3 uA,uB;uniform float uMix,uTwist,uHeat,uRip,uTime,uSeed;`+qx).replace("#include <color_fragment>",`
        vec2 c=vW.xz;float rr=length(c),an=uTwist*(2.6-rr*1.9);c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;
        vec3 q=vec3(c.x*1.5,vW.y*.55,c.y*1.5)+uSeed;float w=fbm(q+1.6*vec3(fbm(q+4.),0.,fbm(q*1.2+9.)));
        float lim=mix(.86,.5,uMix*2.);float k=uMix<=0.?0.:smoothstep(lim-.045,lim+.045,w+.12*(w-.5));
        vec3 wax=mix(uA,uB,k);wax*=1.+.05*(fbm(vW*7.+uSeed)-.5)*(1.-uHeat);wax=mix(wax,wax*wax*1.04,uHeat*.45);diffuseColor.rgb=wax;`).replace("#include <normal_fragment_maps>",`
        if(vO.y>.6){float d=length(vW.xz);float a=uRip*.32*sin(d*19.-uTime*17.)*exp(-d*1.6);vec2 g=d>.001?vW.xz/d*a:vec2(0.);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
        else normal=normalize(normal+.05*(1.-uHeat)*(vec3(n3(vW*9.),n3(vW*9.+5.),n3(vW*9.+9.))-.5));`)},t.userData.u=n,t}var Xf=()=>new ze({color:"#FFFBF6",roughness:.16,side:on});function Jx(n,{stage:t="#E9EEE8",label:e,onReady:i,sound:r=()=>{}}){let o=ao(),l=o?6:1,h=()=>!1,u=()=>{},f=er(n,{bg:t,fov:26,reach:7.5,key:[-6,11,4],tick:O=>h(O),place:()=>u()}),{scene:p,cam:g}=f,_=new ze({color:"#F2F7F6",transparent:!0,opacity:.13,roughness:.05,envMapIntensity:2.4,side:on,depthWrite:!1}),x=_.clone();x.opacity=.24;let y=(O,Mt,H,$)=>{let tt=new De(O,Mt);return tt.receiveShadow=!$,$?f.soft.add(tt):tt.castShadow=!0,H.add(tt),tt},w=new Ue;p.add(w);let M=Yx(1.5,Nl,.26),v=O=>{let Mt=po(5.56,3.84,.34);if(O)for(let $=0;$<6;$++){let tt=fo($),Gt=new yi;po(1.5,1.5,.26).getPoints(8).reverse().forEach((Bt,E)=>E?Gt.lineTo(Bt.x+tt.x,Bt.y-tt.z):Gt.moveTo(Bt.x+tt.x,Bt.y-tt.z)),Mt.holes.push(Gt)}let H=new In(Mt,{depth:.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3,curveSegments:16});return H.rotateX(-Math.PI/2),H};for(let O=0;O<6;O++)y(M,_,w,!0).position.copy(fo(O));y(v(!0),x,w,!0).position.y=Nl-.01;let I=new Ue;I.position.set(0,Nl+.05,-1.92),w.add(I);{let O=new Ue;O.position.z=1.92,I.add(O),y(v(!1),x,O,!0);let Mt=new In(po(5.1,3.4,.3),{depth:.02,bevelEnabled:!0,bevelThickness:.13,bevelSize:.13,bevelSegments:6,curveSegments:14});Mt.rotateX(-Math.PI/2),y(Mt,_,O,!0).position.y=.14}let N=document.createElement("canvas");N.width=1240,N.height=760;let R=new _i(N);R.colorSpace=$e,R.anisotropy=8;let D=new De(new ni(3.1,1.9),new ze({map:R,roughness:.8,side:on}));D.rotation.x=-Math.PI/2,D.position.set(0,.31,1.92),f.soft.add(D),D.receiveShadow=!0,I.add(D);let A=-1.95,S={x:A,v:0},C=!1,G=!1;I.rotation.x=A,I.visible=!1;let F=Wx(1.4,xh,.22),W=[...Array(6)].map((O,Mt)=>{let H=new Ue,$=Zx(),tt=y(F,$,H);$.userData.u.uSeed.value=Mt*3.7,H.position.copy(fo(Mt)),H.position.y=.06,H.visible=!1,w.add(H);let Gt=new Ue;return H.add(Gt),{g:H,c:tt,m:$,u:$.userData.u,tops:Gt,level:0,mix:0,heat:0,rip:0,grow:0,mixTo:0,lift:{x:0,v:0},fly:-1,bits:[]}}),j=new Ue,B=new Ue;j.add(B),p.add(j);{let O=new Nr([[0,0],[.62,0],[.7,.06],[.72,.2],[.68,1.25],[.66,1.62],[.7,1.68]].map($=>new Pt(...$)),72),Mt=O.attributes.position;for(let $=0;$<Mt.count;$++){let tt=Mt.getX($),Gt=Mt.getY($),St=Mt.getZ($),Bt=Math.atan2(St,-tt),E=Math.exp(-Bt*Bt*9)*Math.max(0,(Gt-1.05)/.63)**1.6;Mt.setX($,tt-E*.42),Mt.setZ($,St*(1-E*.35)),Mt.setY($,Gt+E*.1)}O.computeVertexNormals(),y(O,Xf(),B);let H=new Xn([[.66,1.45,0],[1.05,1.5,0],[1.25,1.1,0],[1.1,.6,0],[.7,.42,0]].map($=>new X(...$)));y(new ii(H,40,.075,10),Xf(),B)}let Y=new ze({color:"#fff",roughness:.1}),J=y(new wr(.655,48),Y,B);J.rotation.x=-Math.PI/2,J.position.y=1.36,J.castShadow=!1;let st=y(new En(1,.72,1,18,1),Y,p);st.visible=!1;let et=new X(-1.1,1.72,0),ut=new X(5.6,0,1.4),nt=ut.clone(),ot=new X,wt=0,Nt=(()=>{let O=new yn(.12,10,8);O.scale(1,.16,.55);let Mt=O.attributes.position;for(let H=0;H<Mt.count;H++)Mt.setY(H,Mt.getY(H)+Mt.getX(H)**2*2.2);return O.computeVertexNormals(),O})(),it=new yn(.045,10,8);it.scale(1.5,.8,.8);let Z=new En(.032,.032,.006,6),yt={petals:[Nt,()=>new ze({roughness:.85,side:on}),15,["#D98C93","#E7B2AE","#C2707C","#F0D3C8"],1],lavender:[it,()=>new ze({roughness:.9}),34,["#8C76A8","#A48FC0","#6F5C8D","#9AA37C"],1],shimmer:[Z,()=>new ze({metalness:1,roughness:.22}),90,["#E5BE6A","#F2DCA0","#D9A548"],.8]},Ct=new Ne,Wt=new pn,Tt=new X,Vt=new X,se=new Fn;function Ut(O,Mt,H){if(Yt(O),!yt[Mt])return;let[$,tt,Gt,St,Bt]=yt[Mt],E=new Ki($,tt(),Gt);E.castShadow=E.receiveShadow=!0,E.frustumCulled=!1,O.tops.add(E),O.bits=[];for(let T=0;T<Gt;T++){let Q=Math.sqrt(Math.random())*.54,_t=Math.random()*6.283;O.bits.push({x:Math.cos(_t)*Q,z:Math.sin(_t)*Q,y:H?0:1.7+Math.random()*1.1+T/Gt*1.3,v:0,rx:(Math.random()-.5)*.5,ry:Math.random()*6.3,rz:(Math.random()-.5)*.5,s:Bt*(.75+Math.random()*.5),b:0}),E.setColorAt(T,new ve(St[T%St.length]))}O.inst=E,Kt(O,0)}function Yt(O){O.inst?.material.dispose(),O.inst?.dispose(),O.tops.clear(),O.inst=null,O.bits=[]}function Kt(O,Mt){if(!O.inst)return!1;let H=!1,$=xh+.012;return O.bits.forEach((tt,Gt)=>{(tt.y>0||tt.v>0)&&(H=!0,tt.v-=15*Mt,tt.y+=tt.v*Mt,tt.ry+=Mt*5,tt.y<=0&&(tt.y=0,tt.b++<2&&tt.v<-1?tt.v*=-.28:tt.v=0));let St=Math.min(1,tt.y);Ct.compose(Tt.set(tt.x,$+tt.y,tt.z),Wt.setFromEuler(se.set(tt.rx*(1+St*5),tt.ry,tt.rz*(1+St*5))),Vt.setScalar(tt.s)),O.inst.setMatrixAt(Gt,Ct)}),O.inst.instanceMatrix.needsUpdate=!0,H}let lt=[],ct=null,vt=0,Ht=-1,Et=new ve;function ee(O){let Mt=W[O.i];ct={...O,t:0,phase:"go",c:Mt,second:Mt.level>.5},Et.set(O.color),ct.second?(Mt.mix>.02&&Mt.u.uA.value.lerp(Mt.u.uB.value,.5),Mt.u.uB.value.copy(Et),Mt.mix=0,Mt.u.uTwist.value=0,Yt(Mt)):(Mt.u.uA.value.copy(Et),Mt.u.uMix.value=0,Mt.mix=0,Mt.u.uTwist.value=0),Y.color.copy(Et).multiply(Et).lerp(Et,.55)}function Zt(O){let Mt=(1+Math.min(lt.length,5)*.3)*l;O*=Mt,!ct&&lt.length&&ee(lt.shift());let H=new X,$=ct?.c,tt=0;if(ct){vt=0;let E=fo(ct.i);H.set(E.x+1.72,1.55,E.z),tt=ct.phase==="pour"?1.02:ct.phase==="go"?.55:.3}else vt+=O,H.copy(vt>.35?ut:nt);let Gt=1-Math.exp(-O*(ct?9:4.5));nt.lerp(H,Gt);let St=ct?0:Math.max(0,Math.sin(Math.min(1,vt)*Math.PI)*.02);j.position.copy(nt),j.position.y+=St,wt+=(tt-wt)*(1-Math.exp(-O*11)),B.rotation.z=wt,J.rotation.y=0;let Bt=nt.distanceTo(H)>.012||Math.abs(tt-wt)>.004;if(ct){Bt=!0,ct.t+=O,j.updateMatrixWorld(!0),ot.copy(et),B.localToWorld(ot);let E=.06+Math.max(.03,$.level*xh),T=ct.second?.7:1.05;if(ct.phase==="go"&&Math.hypot(nt.x-H.x,nt.z-H.z)<.07)ct.phase="pour",ct.t=0;else if(ct.phase==="pour"){let Q=ct.t-.1;if(Q>0){ct.rang||(ct.rang=!0,r("pour",T/Mt));let _t=Math.min(1,Q/.13),dt=Math.max(0,(Q-T)/.13),zt=ot.y-(ot.y-E)*dt,kt=ot.y-(ot.y-E)*_t,gt=.075+.008*Math.sin(ct.t*38);if(st.visible=dt<1,st.position.set(ot.x,(zt+kt)/2,ot.z),st.scale.set(gt,Math.max(.01,zt-kt),gt),_t>=1&&dt<1){$.g.visible=!0,$.heat=1,$.rip=1;let ft=Math.min(1,(Q-.13)/T);ct.second?($.mix=.5*ft,$.u.uTwist.value=ft*1.5):$.level=Math.max($.level,ft)}dt>=1&&($.level=1,ct.second&&($.mix=.5),st.visible=!1,ct.phase="done",ct.t=0,r("plop"),n.dispatchEvent(new CustomEvent("wax-poured",{detail:ct.i})))}}else ct.phase==="done"&&(lt.length||ct.t>.12)&&(ct=null)}return Bt||lt.length>0}h=O=>{let Mt=Zt(O);W.forEach(($,tt)=>{if($.fly>=0){$.fly+=O*l;let Gt=$.fly/.55;$.g.position.y=.06+Math.sin(Math.min(1,Gt)*1.9)*2.3,$.g.rotation.set(Gt*2.2,Gt*1.6,Gt*.8),$.g.scale.setScalar(Math.max(.001,1-Math.max(0,Gt-.45)/.55)),Mt=!0,Gt>=1&&($.fly=-1,$.g.visible=!1,$.level=0,$.mix=0,$.lift.x=$.lift.v=0,$.g.rotation.set(0,0,0),$.g.scale.setScalar(1),$.g.position.y=.06,Yt($));return}if($.level>0){$.c.scale.y=Math.max(.03,$.level),$.heat>0&&ct?.c!==$&&($.heat=Math.max(0,$.heat-O*.5*l),Mt=!0),$.rip>0&&(ct?.c!==$&&($.rip=Math.max(0,$.rip-O*1.1*l)),$.u.uTime.value+=O,$.mix>0&&$.heat>.2&&($.u.uTwist.value+=O*$.heat*.35),Mt=!0);let Gt=$.heat*$.heat*(3-2*$.heat);$.u.uHeat.value=Gt,$.u.uRip.value=$.rip,$.u.uMix.value=$.mix,$.m.roughness=.56-.46*Gt,$.m.clearcoat=.15+.85*Gt,$.m.clearcoatRoughness=.45-.4*Gt}bi($.lift,tt===Ht&&$.level===1&&!C?.1:0,O,240,17)&&(Mt=!0),$.g.position.y=.06+$.lift.x,Kt($,O*l)&&(Mt=!0)});let H=C?0:A;return(Math.abs(S.x-H)>.001||Math.abs(S.v)>.01)&&(Mt=!0,S.v+=(C?1:-1)*15*(C?.6+(S.x-A):1)*O*l,S.x+=S.v*O,(C?S.x>=0:S.x<=A)&&(S.x=H,Math.abs(S.v)>.9?(S.v*=-.16,C&&!G&&(G=!0,r("snap"))):S.v=0),I.rotation.x=S.x,I.visible=C||S.x>A+.02),Mt};let fe=0;u=()=>{let O=g.aspect,Mt=Math.tan(g.fov*Math.PI/360),H=Math.max((O<1.1?6.3:8.2)/(2*Mt*O),5.7/(2*Mt)),$=fe===2?1.25:.9;g.position.set(0,.7+H*Math.sin($),H*Math.cos($)),g.lookAt(0,.55,-.05)};function de(O,Mt){let H=N.getContext("2d");e(H,N.width,N.height,O,Mt),R.needsUpdate=!0,f.touch()}let pe={pour:(O,Mt)=>{lt.push({i:O,color:Mt}),f.touch()},busy:()=>!!ct||lt.length>0,top:(O,Mt)=>{Ut(W[O],Mt),r("sprinkle"),f.touch()},pop:O=>{let Mt=W[O];Mt.level&&Mt.fly<0&&(Mt.fly=0,r("pop"),f.touch())},hover:O=>{O!==Ht&&(Ht=O,f.touch())},lid:O=>{C=O,O&&(I.visible=!0),G=!1,f.touch()},write:de,load(O){lt.length=0,ct=null,st.visible=!1,W.forEach((Mt,H)=>{let $=O[H];Mt.fly=-1,Mt.g.rotation.set(0,0,0),Mt.g.scale.setScalar(1),Yt(Mt),Mt.heat=0,Mt.rip=0,Mt.g.visible=!!$,Mt.level=$?1:0,Mt.c.scale.y=1,Mt.mix=0,$&&(Mt.u.uA.value.set($.colors[0]),$.colors[1]&&(Mt.u.uB.value.set($.colors[1]),Mt.mix=.5,Mt.u.uTwist.value=1.9),$.top&&Ut(Mt,$.top,!0)),Mt.u.uMix.value=Mt.mix,Mt.u.uHeat.value=0,Mt.u.uRip.value=0,Mt.m.roughness=.56,Mt.m.clearcoat=.15,Mt.m.clearcoatRoughness=.45}),f.touch()},spots:()=>W.map((O,Mt)=>{let H=fo(Mt),$=[],tt=[];for(let[Bt,E]of[[-.72,-.72],[.72,-.72],[.72,.72],[-.72,.72]])for(let T of[.3,Nl]){let Q=new X(H.x+Bt,T,H.z+E).project(g);$.push(Q.x/2+.5),tt.push(.5-Q.y/2)}let Gt=Math.min(...$),St=Math.min(...tt);return{x:Gt,y:St,w:Math.max(...$)-Gt,h:Math.max(...tt)-St}}),snapshot(O,Mt,H=20,$=1){let tt=j.visible;j.visible=!1,fe=$;let Gt=f.photo(O,Mt,H);return fe=0,j.visible=tt,f.size(),Gt},size:f.size,dispose:f.dispose};return f.size(),W.forEach(O=>{O.g.visible=!0}),pe.ready=f.begin(),W.forEach(O=>{O.g.visible=O.level>0}),i?.(pe),pe}var nn=Vl(wl());var Ve=.13,us=7,Ti=(n,t=1)=>n.map(([e,i])=>({X:Math.round(e*t*Ce),Y:Math.round(i*t*Ce)}));function Gi(n,t,e){let i=new nn.default.Clipper,r=new nn.default.Paths;return i.AddPaths(t,nn.default.PolyType.ptSubject,!0),e.length&&i.AddPaths(e,nn.default.PolyType.ptClip,!0),i.Execute(nn.default.ClipType[n],r,nn.default.PolyFillType.pftNonZero,nn.default.PolyFillType.pftNonZero),r}var Kx=n=>n.map(t=>nn.default.Clipper.Orientation(t)?t:[...t].reverse()),nr=n=>Gi("ctUnion",Kx(n),[]),Ol=(n,t)=>t.length?Gi("ctDifference",n,nr(t)):n,$x=n=>n.reduce((t,e)=>t+nn.default.Clipper.Area(e),0)/Ce/Ce,wi=n=>{let t=1e9,e=-1e9,i=1e9,r=-1e9;for(let o of n)for(let l of o)t=Math.min(t,l.X),e=Math.max(e,l.X),i=Math.min(i,l.Y),r=Math.max(r,l.Y);return[t/Ce,e/Ce,i/Ce,r/Ce]},yh=(n,t)=>{let e=Math.cos(t.r||0),i=Math.sin(t.r||0);return n.map(r=>r.map(o=>({X:Math.round(o.X*e-o.Y*i+t.x*Ce),Y:Math.round(o.X*i+o.Y*e+t.y*Ce)})))};function vh(n,t){let e;if(n.type==="text"){let r=Dl(t.fonts[n.font]||t.fonts.brush,n.text||" ");if(!r.length)return[];e=uo(r.map(f=>Ti(f,.0017)));let[o,l,h,u]=wi(e);e=e.map(f=>f.map(p=>({X:Math.round(p.X-(o+l)/2*Ce),Y:Math.round(p.Y-(h+u)/2*Ce)})))}else if(n.type==="shape"){let r=t.shapes[n.shape]||t.shapes.heart;e=Ol(nr(r.add.map(o=>Ti(o,.026))),r.cut.map(o=>Ti(o,.026)))}else e=n.paths.map(r=>{let o=[];for(let l=0;l<r.length;l+=2)o.push({X:r[l]*10,Y:r[l+1]*10});return o});let i=n.s||1;return e=e.map(r=>r.map(o=>({X:Math.round(o.X*i*(n.flip?-1:1)),Y:Math.round(o.Y*i)}))),n.flip&&e.forEach(r=>r.reverse()),e}var Wf=n=>{let t=Un(n,.13);return Gi("ctUnion",t,[]).filter(e=>nn.default.Clipper.Orientation(e)||Math.abs(nn.default.Clipper.Area(e))>.06*Ce*Ce)},Yf=(n,t,e)=>{let i=0;for(let r of n)i+=nn.default.Clipper.PointInPolygon({X:Math.round(t*Ce),Y:Math.round(e*Ce)},r)?1:0;return i%2},jx=(n,t,e)=>{let i=Dl(n[t]||n.brush,e);if(!i.length)return 1;let r=i.flat().map(o=>o[0]);return(Math.max(...r)-Math.min(...r))*.0017};function Qx(n,t){let e=t.blanks[n.blank],i=e.mm/us,r=(n.base==="hug"?n.pieces:[]).map(f=>{let p=vh(f,t);return p.length?yh(p,f):null}).filter(Boolean),[o,l,h,u]=wi(Mh(n,t,r).l);return[(l-o)*i,(u-h)*i]}function Mh(n,t,e){let i=t.blanks[n.blank],r;if(n.base==="hug")r=e.length?Un(Gi("ctUnion",Un(nr(e.flat()),.55),[]).filter(w=>nn.default.Clipper.Orientation(w)),-.22):nr([Ti(t.bases.circle[1][0],us/200)]);else{let w=t.bases[n.base]||t.bases.heart,M=v=>Ti(v,us/100);r=Ol(nr(w[1].map(M)),(w[2]||[]).map(M))}if(i.hang==="clock"){let[w,M,v,I]=wi(r),N=(w+M)/2,R=(v+I)/2,D=4.5*us/i.mm,A=[];for(let S=0;S<32;S++)A.push([N+D*Math.cos(S/32*6.2832),R+D*Math.sin(S/32*6.2832)]);return{l:Ol(r,[Ti(A)]),hole:[N,R]}}if(i.hang==="reel"){let[w,M,,v]=wi(r);return{l:r,hole:[(w+M)/2,v]}}if(!i.hang)return{l:r,hole:null};let[o,l,h,u]=wi(r),f=(w,M)=>Yf(r,w,M),p=0,g=u,_=(o+l)/2;for(p={bunny:-1.05,sitbunny:1.54}[n.base]??_;g>h&&!f(p,g);)g-=.03;let x=g;if(g-=.42,n.base==="hug"||!f(p-.3,g)||!f(p+.3,g)){g=x+.08;let w=[];for(let M=0;M<40;M++)w.push([p+.46*Math.cos(M/40*6.2832),g+.46*Math.sin(M/40*6.2832)]);r=Gi("ctUnion",r,[Ti(w)])}let y=[];for(let w=0;w<32;w++)y.push([p+.17*Math.cos(w/32*6.2832),g+.17*Math.sin(w/32*6.2832)]);return{l:Ol(r,[Ti(y)]),hole:[p,g]}}function qf(n,t){let e=t.blanks[n.blank],i=h=>({...t.finish(h),dark:h==="walnut"}),r=[],o=[];n.pieces.forEach((h,u)=>{let f=vh(h,t);if(!f.length)return;let p=h.edge&&h.edge!=="none"?Wf(f):null,g=`${u+1} ${h.type==="text"?h.text:h.type==="shape"?t.shapes[h.shape].name:"drawing"}`;o.push(yh(p||f,h)),p&&r.push({n:`${g} edge, ${i(h.edge).n}`,f:i(h.edge),l:p,g:Un(f,-.05)}),r.push({n:`${g}, ${i(h.fill).n}`,f:i(h.fill),l:f})});let l=Mh(n,t,o);return r.unshift({n:"Board, "+i(n.fill).n,f:i(n.fill),l:l.l,g:o.flatMap(h=>Gi("ctIntersection",Un(nr(h),-.05),l.l))}),{k:e.mm/us,parts:e.pair?[...r,...r.map(h=>({...h,n:h.n+" (second earring)"}))]:r}}function ty(n,{lib:t,stage:e="#F3EDE6",onPick:i=()=>{},onEdit:r=()=>{},onStroke:o=()=>{},sound:l=()=>{},onReady:h}){let u=matchMedia("(prefers-reduced-motion: reduce)").matches,f=()=>!1,p=()=>{},g=er(n,{bg:e,fov:26,reach:8.5,key:[-6,12,5],tick:U=>f(U),place:()=>p()}),{scene:_,cam:x,cv:y}=g,w=g.renderer.capabilities.getMaxAnisotropy();y.style.touchAction="none";let M=new Ue,v=new Ue;[M,v].forEach(U=>{U.rotation.x=-Math.PI/2,_.add(U)});let I={},N=U=>{let q=new _i(U);return q.colorSpace=$e,q.wrapS=q.wrapT=Ii,q.anisotropy=w,q},R={},D=()=>{let U=document.createElement("canvas");U.width=U.height=512;let q=U.getContext("2d");q.fillStyle="#DCDCDC",q.fillRect(0,0,512,512);for(let mt=0;mt<16e3;mt++){let At=150+Math.random()*105|0;q.fillStyle=`rgb(${At},${At},${At})`,q.fillRect(Math.random()*512,Math.random()*512,1.5+Math.random()*3,1.5+Math.random()*3)}return U};function A(U){if(R[U])return R[U];let q=t.finish(U),mt=te=>new ze({roughness:.6,metalness:0,envMapIntensity:.8,...te}),At=(te,le)=>I[te]||=le(),Ft;if(q.k==="wood")Ft=mt({map:At("w"+U,()=>N(ls(U==="walnut"?"walnut":"light"))),roughness:.74});else if(q.k==="pattern")Ft=mt({map:At(U,()=>N(as(q.p).color)),roughness:.66}),Ft.userData.wide=1;else if(q.k==="metal")Ft=mt({color:q.c,metalness:.82,roughness:.2,envMapIntensity:2.6});else if(q.k==="glitter"){let te=At("gl",()=>N(D()));Ft=mt({color:q.c,map:te,metalness:.25,roughness:.45,roughnessMap:te,bumpMap:te,bumpScale:1.2,envMapIntensity:1.7})}else q.k==="acrylic"?Ft=new ze({color:q.c,transparent:!0,opacity:U==="clear"?.3:.62,roughness:.05,envMapIntensity:1.7}):Ft=mt({color:q.c,map:At("pg",()=>N(oo()))});return R[U]=Ft}let S=new ze({color:"#4A2C18",roughness:.85}),C=new ze({color:"#D9B25C",metalness:1,roughness:.25}),G=new ze({color:"#C9CDD0",metalness:1,roughness:.25}),F=new ze({color:"#B58F5E",roughness:.95}),W=new ze({color:"#211E1D",roughness:.5}),j=new ze({color:"#D8DEE0",roughness:.2,transparent:!0,opacity:.75});function B(U,q,mt){let At=new In(ho(U),{depth:Ve-.04,bevelEnabled:!0,bevelThickness:.02,bevelSize:.016,bevelSegments:2,curveSegments:4}),Ft=A(q),te=At.attributes.position,le=new Float32Array(te.count*2),[me,Pe]=Ft.userData.wide?[9.7,3.1]:t.finish(q).k==="wood"?[6,3]:[3,3];for(let Ze=0;Ze<te.count;Ze++)le[Ze*2]=te.getX(Ze)/me+.5,le[Ze*2+1]=te.getY(Ze)/Pe+.5;At.setAttribute("uv",new fn(le,2)),At.translate(0,0,.02);let Fe=t.finish(q).k,Ie=new De(At,[Ft,Fe==="acrylic"||Fe==="metal"?Ft:S]);return Ie.castShadow=Ie.receiveShadow=!0,Ie.position.z=mt,Ie}let Y=null,J=[],st=null,et="",ut=null,nt=null,ot=null,wt=[us,us],Nt=[0,0],it=null,Z=!1,yt=U=>J.find(q=>q.d.id===U),Ct=U=>{U.traverse(q=>q.geometry?.dispose()),U.clear()};function Wt(U){Ct(U.g),U.l=vh(U.d,t),U.box=U.l.length?wi(U.l):[-.5,.5,-.5,.5],U.e=U.l.length&&U.d.edge&&U.d.edge!=="none"?Wf(U.l):null,U.l.length&&(U.e&&U.g.add(B(U.e,U.d.edge,0)),U.g.add(B(U.l,U.d.fill,U.e?Ve:0))),U.h=U.e?Ve*2:Ve,U.made=Tt(U.d)}let Tt=U=>JSON.stringify([U.type,U.text,U.font,U.shape,U.s,U.flip,U.fill,U.edge,U.paths?.length,U.paths?.[0]?.length]);function Vt(){let U=J.map(me=>me.l.length?yh(me.e||me.l,me.d):[]);J.forEach((me,Pe)=>{let Fe=Ve;for(let Ie=0;Ie<Pe;Ie++)U[Pe].length&&U[Ie].length&&Math.abs($x(Gi("ctIntersection",U[Pe],U[Ie])))>.004&&(Fe=Math.max(Fe,J[Ie].z+J[Ie].h));me.z=Fe});let q=JSON.stringify([Y.blank,Y.base,Y.fill,Y.base==="hug"?J.map(me=>[me.made,me.d.x,me.d.y,me.d.r]):0]);if(q===et)return;et=q;let mt=Mh(Y,t,U.filter(me=>me.length));st&&(st.geometry.dispose(),M.remove(st)),st=B(mt.l,Y.fill,0),M.add(st),ut&&(Ct(ut),M.remove(ut)),ut=se(t.blanks[Y.blank],mt),ut&&M.add(ut);let At=wi(mt.l),Ft={hook:1.9,ring:2.3,twine:2.2,chain:2.6,reel:1.9}[t.blanks[Y.blank].hang]||0;wt=[At[1]-At[0],At[3]-At[2]+Ft],Nt=[(At[0]+At[1])/2,(At[2]+At[3]+Ft)/2];let te=t.blanks[Y.blank].pair,le=wt[0]/2+.45;M.position.x=te?-le-Nt[0]:-Nt[0],v.position.x=le-Nt[0],v.visible=!!te,M.position.z=v.position.z=Nt[1],te&&(wt[0]=wt[0]*2+.9),p()}function se({hang:U,pegs:q},{l:mt,hole:At}){if(!At&&!q)return null;let Ft=new Ue,te=(Pe,Fe)=>{let Ie=new De(Pe,Fe);return Ie.castShadow=Ie.receiveShadow=!0,Ft.add(Ie),Ie},le=(Pe,Fe,Ie,Ze=60)=>te(new ii(new Xn(Pe.map(_n=>new X(..._n))),Ze,Fe,8),Ie);if(q){let[Pe,Fe,Ie,Ze]=wi(mt),_n=xn=>{let Ge=Ie;for(;Ge<Ze&&!Yf(mt,xn,Ge);)Ge+=.04;return Ge},qn=(Fe-Pe)*.78;for(let xn=0;xn<q;xn++){let Ge=(Pe+Fe)/2-qn/2+qn*xn/(q-1),Je=_n(Ge)+.42,Zn=te(new En(.12,.12,.05,20),C);Zn.rotation.x=Math.PI/2,Zn.position.set(Ge,Je,Ve+.02),le([[Ge,Je,Ve],[Ge,Je,Ve+.3],[Ge,Je-.16,Ve+.4],[Ge,Je-.36,Ve+.42],[Ge,Je-.46,Ve+.56],[Ge,Je-.36,Ve+.7],[Ge,Je-.24,Ve+.72]],.04,C,30)}}if(!At)return Ft;let me=new Ue;return me.position.set(At[0],At[1],0),Ut(U,me),Ft.add(me),Ft}function Ut(U,q){let mt=(te,le)=>{let me=new De(te,le);return me.castShadow=me.receiveShadow=!0,q.add(me),me},At=(te,le,me,Pe=60)=>mt(new ii(new Xn(te.map(Fe=>new X(...Fe))),Pe,le,8),me),Ft=(te,le,me,Pe,Fe)=>{let Ie=mt(new Gs(le,me,12,48),Pe);Ie.position.set(0,te,Ve*.7),Ie.rotation.x=Fe};if(U==="hook")Ft(.24,.27,.035,C,.55),At([[0,.5,.16],[0,.95,.16],[.12,1.35,.16],[.42,1.5,.16],[.68,1.28,.14],[.72,.8,.1],[.7,.35,.06]],.032,C),mt(new yn(.09,16,12),C).position.set(0,.72,.16);else if(U==="ring")Ft(.26,.3,.05,G,.55),Ft(.72,.26,.045,G,-.5),Ft(1.5,.72,.07,G,.12);else if(U==="chain"){Ft(.2,.24,.035,C,.55);for(let te of[-1,1])for(let le=0;le<17;le++){let me=le/16,Pe=mt(new Gs(.085,.022,8,18),C);Pe.scale.set(1,1.35,1),Pe.position.set(te*(.05+1.5*me+.5*me*me),.5+2*me-.1*me*me,.09),Pe.rotation.set(0,le%2?1.1:.2,-te*(.65+.15*me))}}else if(U==="reel"){let te=mt(new En(1.15,1.15,.12,48),W);te.rotation.x=Math.PI/2,te.position.set(0,.15,-.07);let le=new Hn(.5,.8,.06);mt(le,j).position.set(0,1.5,-.05);let Pe=mt(new En(.09,.09,.06,20),G);Pe.rotation.x=Math.PI/2,Pe.position.set(0,1.65,.01)}else if(U==="clock"){let te=(me,Pe,Fe,Ie)=>{let Ze=mt(new Hn(Pe,me,.035),W);Ze.position.set(Math.sin(Fe)*(me/2-.22),Math.cos(Fe)*(me/2-.22),Ie),Ze.rotation.z=-Fe};te(1.75,.17,-.98,Ve*3.4),te(2.6,.11,1.05,Ve*3.8);let le=mt(new En(.16,.16,Ve*4,24),W);le.rotation.x=Math.PI/2,le.position.z=Ve*2.2}else{for(let te of[-1,1])At([[0,-.02,.02],[.1*te,.25,.2],[.42*te,1,.1],[.3*te,1.75,.07],[0,2.05,.08+te*.02]],.05,F);for(let te=0;te<2;te++)mt(new yn(.17,20,16),A("wood")).position.set(0,.34+te*.3,.2)}return q}function Yt(){v.visible&&((Z||v.children.length!==M.children.length)&&(v.clear(),M.children.forEach(U=>v.add(U.clone(!0))),Z=!1),M.children.forEach((U,q)=>{v.children[q].position.copy(U.position),v.children[q].quaternion.copy(U.quaternion),v.children[q].scale.copy(U.scale)}))}function Kt(U,q){let mt=J;Y=U,J=U.pieces.map(At=>{let Ft=mt.find(le=>le.d.id===At.id),te=!Ft;return Ft||(Ft={g:new Ue,z:Ve,lift:{x:q||u?0:1.6,v:0},wx:{x:0,v:0},wy:{x:0,v:0}}),Ft.d=At,te&&M.add(Ft.g),Ft.made!==Tt(At)&&Wt(Ft),Ft}),mt.filter(At=>!J.includes(At)).forEach(At=>{Ct(At.g),M.remove(At.g)}),nt&&!yt(nt)&&(nt=null),ot&&!J.includes(ot.p)&&(ot=null),Vt(),J.forEach(At=>{At.at||=At.z}),Z=!0,g.touch()}let lt={x:0,y:.36},ct={x:0,y:.36},vt=1;p=()=>{let U=Math.tan(x.fov*Math.PI/360),q=Math.max((wt[0]+1.2)/(2*U*x.aspect),(wt[1]+1.3)/(2*U))/vt+.6,mt=Math.max(.015,lt.y);x.position.set(q*Math.sin(mt)*Math.sin(lt.x),q*Math.cos(mt),q*Math.sin(mt)*Math.cos(lt.x)),x.lookAt(0,0,0)},f=U=>{let q=!1,mt=1-Math.exp(-U*9);for(let Ft of["x","y"]){let te=ct[Ft]-lt[Ft];Math.abs(te)>8e-4&&(lt[Ft]+=te*mt,q=!0)}q&&p();let At=!1;return J.forEach(Ft=>{let te=ot?.p===Ft;bi(Ft.lift,te?.5:0,U,260,te?22:17)&&(At=!0),Ft.lift.x<0&&(Ft.lift.x=0,Ft.lift.v<-1.2&&!Ft.quiet&&l("click"),Ft.lift.v*=-.25);let le=Ft.z-Ft.at;Math.abs(le)>.001&&(Ft.at+=le*mt*1.4,At=!0),bi(Ft.wx,0,U,170,13)&&(At=!0),bi(Ft.wy,0,U,170,13)&&(At=!0),Ft.g.position.set(Ft.d.x,Ft.d.y,Ft.at+Ft.lift.x+.002),Ft.g.rotation.set(Ft.wx.x,Ft.wy.x,Ft.d.r||0,"XYZ")}),(ot||dt||T)&&(At=!0),Yt(),Mt(),At?2:q?1:0};let Ht=document.createElement("div");Ht.className="bd-ov",Ht.innerHTML='<svg aria-hidden="true"><polygon/></svg><button type="button" class="bd-turn" aria-label="Turn and resize. Drag it."><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5"/></svg></button><button type="button" class="bd-del" aria-label="Remove this piece"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><canvas aria-hidden="true"></canvas>',Ht.hidden=!1,n.append(Ht);let Et=Ht.querySelector("polygon"),ee=Ht.querySelector(".bd-turn"),Zt=Ht.querySelector(".bd-del"),fe=Ht.querySelector("canvas"),de=new X,pe=0,O=(U,q,mt)=>(de.set(U,q,mt),(pe?v:M).updateWorldMatrix(!0,!1),de.applyMatrix4((pe?v:M).matrixWorld).project(x),[(de.x/2+.5)*n.clientWidth,(.5-de.y/2)*n.clientHeight]);function Mt(){let U=nt&&yt(nt);if(Ht.classList.toggle("on",!!U),!U)return;let q=.16,[mt,At,Ft,te]=U.box,le=Math.cos(U.d.r||0),me=Math.sin(U.d.r||0),Pe=U.at+U.h+U.lift.x,Fe=[[mt-q,te+q],[At+q,te+q],[At+q,Ft-q],[mt-q,Ft-q]].map(([Ge,Je])=>O(U.d.x+Ge*le-Je*me,U.d.y+Ge*me+Je*le,Pe));Et.setAttribute("points",Fe.map(Ge=>Ge.map(Je=>Je.toFixed(1)).join()).join(" "));let Ie=([Ge,Je])=>[Math.max(20,Math.min(n.clientWidth-20,Ge)),Math.max(20,Math.min(n.clientHeight-20,Je))],[Ze,_n]=Ie(Fe[1]),[qn,xn]=Ie(Fe[0]);ee.style.transform=`translate(${Ze}px,${_n}px)`,Zt.style.transform=`translate(${qn}px,${xn}px)`}let H=new Vr,$=new Pt,tt=new un(new X(0,1,0),0),Gt=new X,St=U=>{let q=y.getBoundingClientRect();$.set((U.clientX-q.left)/q.width*2-1,1-(U.clientY-q.top)/q.height*2),H.setFromCamera($,x)},Bt=(U,q)=>{if(St(U),tt.constant=-q,!H.ray.intersectPlane(tt,Gt))return null;let mt=pe?v:M;return[Gt.x-mt.position.x,-(Gt.z-mt.position.z)]},E=new Map,T=null,Q=null,_t=null,dt=null,zt=!1;function kt(U){St(U);for(let[q,mt]of[[0,M],[1,v]]){if(!mt.visible)continue;let At=[];J.forEach((te,le)=>{(q?mt.children[M.children.indexOf(te.g)]:te.g)?.children.forEach(Pe=>{Pe.userData.p=le,At.push(Pe)})});let Ft=H.intersectObjects(At,!1)[0];if(Ft)return pe=q,J[Ft.object.userData.p]}return null}let gt=U=>{nt=U,Mt(),g.wake()};function ft(U){if(U.button)return;if(y.setPointerCapture?.(U.pointerId),E.set(U.pointerId,U),it){pe=0;let mt=Bt(U,Ve);mt&&(v.visible&&mt[0]>wt[0]/4+.5&&(pe=1),_t=[Bt(U,Ve)],ue());return}if(E.size===2&&nt){let mt=yt(nt),[At,Ft]=[...E.values()];ot=null,T={p:mt,d:Math.hypot(At.clientX-Ft.clientX,At.clientY-Ft.clientY),a:Math.atan2(Ft.clientY-At.clientY,Ft.clientX-At.clientX),s:mt.d.s,r:mt.d.r||0};return}let q=kt(U);if(zt=!1,q){let mt=q.at+q.h,At=Bt(U,mt);ot={p:q,z:mt,dx:q.d.x-At[0],dy:q.d.y-At[1],x:q.d.x,y:q.d.y},nt!==q.d.id&&(nt=q.d.id,i(q.d.id)),y.classList.add("grab"),g.wake()}else Q={x:U.clientX,y:U.clientY,a:ct.x,b:ct.y}}function Xt(U){if(E.has(U.pointerId)&&E.set(U.pointerId,U),_t){let q=Bt(U,Ve),mt=_t[_t.length-1];q&&Math.hypot(q[0]-mt[0],q[1]-mt[1])>.04&&(_t.push(q),ue());return}if(T&&E.size===2){let[q,mt]=[...E.values()],At=Math.hypot(q.clientX-mt.clientX,q.clientY-mt.clientY),Ft=Math.atan2(mt.clientY-q.clientY,mt.clientX-q.clientX);xt(T.p,T.s*At/T.d,T.r-(Ft-T.a));return}if(ot){let q=Bt(U,ot.z);if(!q)return;let mt=q[0]+ot.dx,At=q[1]+ot.dy;if(!zt&&Math.hypot(mt-ot.x,At-ot.y)<.06)return;zt=!0;let Ft=5;mt=Math.max(-Ft,Math.min(Ft,mt)),At=Math.max(-Ft,Math.min(Ft,At));let te=Math.abs(mt)<.09;te&&!ot.snap&&l("tick"),ot.snap=te,te&&(mt=0);let le=ot.p;le.wy.v+=(mt-le.d.x)*5,le.wx.v-=(At-le.d.y)*5,le.wy.v=Math.max(-5,Math.min(5,le.wy.v)),le.wx.v=Math.max(-5,Math.min(5,le.wx.v)),le.d.x=mt,le.d.y=At,g.wake();return}Q&&(!zt&&Math.hypot(U.clientX-Q.x,U.clientY-Q.y)>5&&(zt=!0),ct.x=Math.max(-1.3,Math.min(1.3,Q.a-(U.clientX-Q.x)*.006)),ct.y=Math.max(0,Math.min(1.15,Q.b-(U.clientY-Q.y)*.005)),g.wake())}function ie(U){if(E.delete(U.pointerId),y.classList.remove("grab"),_t){let q=_t;_t=null,ue(),o(q);return}if(T){T=null,It(),z();return}if(ot){let q=ot;ot=null,zt&&(Vt(),z()),g.wake();return}Q&&!zt&&U.type==="pointerup"&&(nt=null,i(null),Mt(),g.wake()),Q=null}let z=()=>{J.forEach(U=>{for(let q of["x","y","r","s"])U.d[q]&&(U.d[q]=Math.round(U.d[q]*1e3)/1e3)}),r(Y)};function xt(U,q,mt){q=Math.max(.25,Math.min(3.4,q));let At=Math.round(mt/(Math.PI/12))*(Math.PI/12);Math.abs(mt-At)<.05&&(mt=At);let Ft=q/(U.cut||=U.d.s);U.g.scale.set(Ft,Ft,1);let te=q/U.d.s;U.box=U.box.map(le=>le*te),U.d.s=q,U.d.r=mt,g.wake()}function It(){J.forEach(U=>{U.cut&&(U.cut=0,U.g.scale.set(1,1,1),Wt(U))}),Z=!0,Vt(),g.wake()}y.addEventListener("pointerdown",ft),y.addEventListener("pointermove",Xt),y.addEventListener("pointerup",ie),y.addEventListener("pointercancel",ie);let qt=U=>{U.pointerType==="mouse"&&!E.size&&(y.style.cursor=it?"crosshair":kt(U)?"move":"grab")},Jt=0;y.addEventListener("pointermove",U=>{Jt||(Jt=setTimeout(()=>{Jt=0,qt(U)},120))}),ee.addEventListener("pointerdown",U=>{let q=yt(nt);if(!q)return;U.preventDefault(),ee.setPointerCapture(U.pointerId);let mt=Bt(U,q.at+q.h),At=mt[0]-q.d.x,Ft=mt[1]-q.d.y;dt={p:q,d:Math.hypot(At,Ft)||.1,a:Math.atan2(Ft,At),s:q.d.s,r:q.d.r||0}}),ee.addEventListener("pointermove",U=>{if(!dt)return;let q=dt.p,mt=Bt(U,q.at+q.h),At=mt[0]-q.d.x,Ft=mt[1]-q.d.y;xt(q,dt.s*Math.hypot(At,Ft)/dt.d,dt.r+Math.atan2(Ft,At)-dt.a)});let Qt=()=>{dt&&(dt=null,It(),z(),l("click"))};ee.addEventListener("pointerup",Qt),ee.addEventListener("pointercancel",Qt),Zt.addEventListener("click",()=>{let U=nt;U&&(Y.pieces=Y.pieces.filter(q=>q.id!==U),nt=null,l("pop"),Kt(Y),r(Y),i(null))});function ue(){let U=n.clientWidth,q=n.clientHeight,mt=Math.min(2,devicePixelRatio||1);fe.width!==U*mt&&(fe.width=U*mt,fe.height=q*mt);let At=fe.getContext("2d");if(At.setTransform(mt,0,0,mt,0,0),At.clearRect(0,0,U,q),!_t)return;let Ft=O(0,0,Ve),te=O(1,0,Ve);if(At.lineWidth=Math.max(2,(te[0]-Ft[0])*it.w),At.lineCap=At.lineJoin="round",At.strokeStyle=it.color,At.beginPath(),_t.forEach((le,me)=>{let Pe=O(le[0],le[1],Ve);me?At.lineTo(...Pe):At.moveTo(Pe[0],Pe[1]+.01)}),_t.length===1){let le=O(_t[0][0],_t[0][1],Ve);At.lineTo(le[0]+.1,le[1])}At.stroke()}let Ot=new ResizeObserver(()=>requestAnimationFrame(Mt));Ot.observe(n);let Se={load:Kt,select:gt,get picked(){return nt},recut:()=>{It()},pen:U=>{it=U,y.style.cursor=U?"crosshair":"",U&&(ct.x=0,ct.y=.02,gt(null))},nudge(U,q){let mt=yt(nt);mt&&(mt.d.x+=U,mt.d.y+=q,Vt(),z(),g.wake())},spin(U,q){let mt=yt(nt);mt&&xt(mt,q??mt.d.s,U??mt.d.r??0)},settle(){It(),z()},view:U=>{[ct.x,ct.y]={top:[0,.02],front:[0,.36],tilt:[-.62,.98]}[U],u&&(Object.assign(lt,ct),p()),g.wake()},zoom:U=>{vt=Math.max(.8,Math.min(2.2,vt*U)),p(),g.wake()},snapshot(U,q,mt=16){let At=[lt.x,lt.y,vt];lt.x=-.12,lt.y=.36,vt=1,J.forEach(te=>{te.lift.x=0,te.at=te.z,te.g.position.set(te.d.x,te.d.y,te.z+.002),te.g.rotation.set(0,0,te.d.r||0)}),Yt();let Ft=g.photo(U,q,mt);return[lt.x,lt.y,vt]=At,g.size(),Ft},dispose(){Ot.disconnect(),clearTimeout(Jt),Object.values(I).forEach(U=>U.dispose()),g.dispose(),Ht.remove()}};return g.size(),Se.ready=g.begin(),h?.(Se),Se}function ey(n,t){let e=new nn.default.ClipperOffset(2,6),i=new nn.default.Paths;n.forEach(g=>e.AddPath(Ti(g.length>1?g:[g[0],[g[0][0]+.01,g[0][1]]]),nn.default.JoinType.jtRound,nn.default.EndType.etOpenRound)),e.Execute(i,t/2*Ce);let r=Gi("ctUnion",i,[]),[o,l,h,u]=wi(r),f=(o+l)/2,p=(h+u)/2;return{x:f,y:p,paths:r.map(g=>g.flatMap(_=>[Math.round((_.X-f*Ce)/10),Math.round((_.Y-p*Ce)/10)]))}}function ny(n,{mode:t="lines",level:e=.14,bold:i=.03}={}){let r=Math.min(1,720/Math.max(n.width,n.height)),o=Math.max(8,Math.round(n.width*r)),l=Math.max(8,Math.round(n.height*r)),h=document.createElement("canvas");h.width=o,h.height=l;let u=h.getContext("2d",{willReadFrequently:!0});u.fillStyle="#fff",u.fillRect(0,0,o,l),u.drawImage(n,0,0,o,l);let f=u.getImageData(0,0,o,l).data,p=o*l,g=new Float32Array(p),_=new Uint32Array(256);for(let it=0;it<p;it++)g[it]=Math.min(f[it*4],f[it*4+1],f[it*4+2]),_[g[it]|0]++;let x=255;for(let it=0;x>0&&it<p*.12;x--)it+=_[x];let y=new Float64Array((o+1)*(l+1));for(let it=0;it<l;it++){let Z=0;for(let yt=0;yt<o;yt++)Z+=g[it*o+yt],y[(it+1)*(o+1)+yt+1]=y[it*(o+1)+yt+1]+Z}let w=Math.round(Math.max(o,l)/9),M=new Uint8Array(p);for(let it=0;it<l;it++)for(let Z=0;Z<o;Z++){let yt=Math.max(0,Z-w),Ct=Math.min(o,Z+w+1),Wt=Math.max(0,it-w),Tt=Math.min(l,it+w+1),Vt=(y[Tt*(o+1)+Ct]-y[Wt*(o+1)+Ct]-y[Tt*(o+1)+yt]+y[Wt*(o+1)+yt])/((Ct-yt)*(Tt-Wt));(g[it*o+Z]<Vt*(1-e)||g[it*o+Z]<x*(.62-e))&&(M[it*o+Z]=1)}let v=new Int32Array(p),I=[];for(let it=0;it<p;it++)if(M[it]&&!v[it]){let Z=I.length+1,yt=[it],Ct=0,Wt=0;for(v[it]=Z;yt.length;){let Tt=yt.pop(),Vt=Tt%o,se=Tt/o|0;Ct++,(!Vt||!se||Vt===o-1||se===l-1)&&Wt++;for(let Ut=-1;Ut<2;Ut++)for(let Yt=-1;Yt<2;Yt++){let Kt=Vt+Ut,lt=se+Yt;if(Kt<0||lt<0||Kt>=o||lt>=l)continue;let ct=lt*o+Kt;M[ct]&&!v[ct]&&(v[ct]=Z,yt.push(ct))}}I.push({n:Ct,rim:Wt})}let N=it=>it.rim>2&&it.rim*it.rim>it.n*1.5,R=Math.max(0,...I.filter(it=>!N(it)).map(it=>it.n)),D=I.map(it=>it.n>Math.max(22,R*.012)&&(!N(it)||!R)),A=(it,Z)=>it>=0&&Z>=0&&it<o&&Z<l&&v[Z*o+it]>0&&D[v[Z*o+it]-1],S=new Map,C=(it,Z)=>Z*(o+1)+it,G=(it,Z)=>{let yt=S.get(it);yt?yt.push(Z):S.set(it,[Z])};for(let it=0;it<l;it++)for(let Z=0;Z<o;Z++)A(Z,it)&&(A(Z,it-1)||G(C(Z,it),C(Z+1,it)),A(Z+1,it)||G(C(Z+1,it),C(Z+1,it+1)),A(Z,it+1)||G(C(Z+1,it+1),C(Z,it+1)),A(Z-1,it)||G(C(Z,it+1),C(Z,it)));let F=[];for(let[it,Z]of S)for(;Z.length;){let yt=[],Ct=it;do{yt.push([Ct%(o+1),Ct/(o+1)|0]);let Wt=S.get(Ct);if(!Wt?.length)break;Ct=Wt.pop()}while(Ct!==it);yt.length>7&&F.push(yt)}let W=it=>{let Z=it.length,yt=Math.min(4,Z/6|0);return it.map((Ct,Wt)=>{let Tt=0,Vt=0,se=0;for(let Ut=-yt;Ut<=yt;Ut++){let Yt=it[(Wt+Ut+Z)%Z],Kt=yt+1-Math.abs(Ut);Tt+=Yt[0]*Kt,Vt+=Yt[1]*Kt,se+=Kt}return[Tt/se,Vt/se]})},j=(it,Z)=>{let yt=new Uint8Array(it.length),Ct=[[0,it.length-1]];for(yt[0]=yt[it.length-1]=1;Ct.length;){let[Wt,Tt]=Ct.pop(),Vt=0,se=0,[Ut,Yt]=it[Wt],Kt=it[Tt][0]-Ut,lt=it[Tt][1]-Yt,ct=Math.hypot(Kt,lt)||1e-6;for(let vt=Wt+1;vt<Tt;vt++){let Ht=ct<.01?Math.hypot(it[vt][0]-Ut,it[vt][1]-Yt):Math.abs(lt*(it[vt][0]-Ut)-Kt*(it[vt][1]-Yt))/ct;Ht>Vt&&(Vt=Ht,se=vt)}Vt>Z&&(yt[se]=1,Ct.push([Wt,se],[se,Tt]))}return it.filter((Wt,Tt)=>yt[Tt])},B=it=>it.reduce((Z,yt,Ct)=>{let Wt=it[(Ct+1)%it.length];return Z+yt[0]*Wt[1]-Wt[0]*yt[1]},0)/2,Y=F.map(it=>j(W(it),.5)).filter(it=>it.length>3);if(t==="solid"&&(Y=Y.filter(it=>B(it)>0)),!Y.length)return null;let J=Y.flat().map(it=>it[0]),st=Y.flat().map(it=>it[1]),et=Math.min(...J),ut=Math.max(...J),nt=Math.min(...st),ot=Math.max(...st),wt=3.6/Math.max(ut-et,ot-nt),Nt=uo(Y.map(it=>it.map(Z=>({X:Math.round((Z[0]-(et+ut)/2)*wt*Ce),Y:Math.round(((nt+ot)/2-Z[1])*wt*Ce)})).reverse()));return i&&(Nt=Un(Nt,i*Math.max(.3,Math.min(1,1.6*Math.min(ut-et,ot-nt)/Math.max(ut-et,ot-nt))))),Nt.map(it=>it.flatMap(Z=>[Math.round(Z.X/10),Math.round(Z.Y/10)]))}var BS=Vl(wl());var Fl=[300,284],Zf=4,iy=.6,Vi=n=>+n.toFixed(2),sy=n=>["metal","glitter","acrylic"].includes(n.k);function ry(n,t){let e=new Map,i=o=>{let l=1e12,h=-1e12,u=1e12,f=-1e12;for(let p of o)for(let g of p)l=Math.min(l,g.X),h=Math.max(h,g.X),u=Math.min(u,g.Y),f=Math.max(f,g.Y);return[l/Ce,h/Ce,u/Ce,f/Ce]};for(let o of n){let l=i(o.l),h={...o,o:l,w:(l[1]-l[0])*t,h:(l[3]-l[2])*t},u=sy(o.f)?o.f.n:"";e.has(u)||e.set(u,[]),e.get(u).push(h)}let r=[];for(let[o,l]of e){let h=Math.max(Fl[0],...l.map(y=>y.w)),u=Math.max(Fl[1],...l.map(y=>y.h)),f=null,p=0,g=0,_=0,x=()=>{f={mat:o,parts:[],w:0,h:0},r.push(f),p=g=_=0};x();for(let y of l)p&&p+y.w>h+.01&&(p=0,g+=_+Zf,_=0),g&&g+y.h>u+.01&&x(),f.parts.push({...y,x:p,y:g}),f.w=Math.max(f.w,p+y.w),f.h=Math.max(f.h,g+y.h),p+=y.w+Zf,_=Math.max(_,y.h)}return r}var Ul=(n,t,e)=>n.map(i=>"M"+i.map(r=>`${Vi((r.X/Ce-t.o[0])*e+t.x)} ${Vi((t.o[3]-r.Y/Ce)*e+t.y)}`).join("L")+"Z").join(""),oy=(n,t,e)=>`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${Vi(n.w)}mm" height="${Vi(n.h)}mm" viewBox="0 0 ${Vi(n.w)} ${Vi(n.h)}">
${n.parts.map(i=>{let r=i.n.replace(/[&<>"]/g,"");return`<g id="${r.replace(/[^\w]+/g,"-")}"><title>${r}</title>${e&&i.g?.length?`<path fill="none" stroke="#0000FF" stroke-width="0.1" d="${Ul(i.g,i,t)}"/>`:""}<path fill="none" stroke="#FF0000" stroke-width="0.1" d="${Ul(i.l,i,t)}"/></g>
`}).join("")}</svg>
`;function ay(n,t){let e=Math.min(11.811023622047244,9e3/Math.max(n.w,n.h),Math.sqrt(4e7/(n.w*n.h))),i=document.createElement("canvas");i.width=Math.round(n.w*e),i.height=Math.round(n.h*e);let r=i.getContext("2d"),o=!1;r.scale(i.width/n.w,i.height/n.h),r.lineJoin="round";for(let l of n.parts){let h=l.f;if(!(h.k==="wood"&&!h.dark)){o=!0;let f=h.c,p=h.k==="pattern"?as(h.p).color:h.k==="wood"?ls("walnut"):null;if(p){let[_,x]=l.tile||(h.k==="wood"?[6,3]:[9.7,3.1]);f=r.createPattern(p,"repeat"),f.setTransform(new DOMMatrix([_*t/p.width,0,0,x*t/p.height,l.x+(-_/2-l.o[0])*t,l.y+(l.o[3]-x/2)*t]))}let g=new Path2D(Ul(l.l,l,t));r.fillStyle=r.strokeStyle=f,r.lineWidth=iy*2,r.fill(g,"evenodd"),r.stroke(g)}l.g?.length&&(o=!0,r.strokeStyle="#8A7A6C",r.lineWidth=.25,r.stroke(new Path2D(Ul(l.g,l,t))))}return o?{canvas:i,dpi:i.width/n.w*25.4}:null}var Jf=(n,t,e)=>ry(n,t).map(i=>({w:Vi(i.w),h:Vi(i.h),mat:i.mat,big:!i.mat&&!e&&(i.w>Fl[0]+1||i.h>Fl[1]+1),svg:oy(i,t,e),print:()=>i.mat||e?null:ay(i,t)})),ly=(n,t)=>{let{parts:e,k:i}=qf(n,t);return Jf(e,i,n.kit)},cy=(n,t,e,i)=>{let{parts:r,k:o}=Vf(n,t,e,i);return Jf(r,o)};export{ly as boardSheets,Qx as boardSize,cy as clipSheets,ty as createBoard,Xx as createStudio,Jx as createWaxBar,as as front,ey as strokePiece,ny as trace,ls as woodTile,jx as wordWidth};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
