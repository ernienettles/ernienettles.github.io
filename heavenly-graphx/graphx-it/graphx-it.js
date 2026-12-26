var kd=Object.create;var jh=Object.defineProperty;var Gd=Object.getOwnPropertyDescriptor;var Vd=Object.getOwnPropertyNames;var Hd=Object.getPrototypeOf,Xd=Object.prototype.hasOwnProperty;var Wd=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Yd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vd(t))!Xd.call(n,s)&&s!==e&&jh(n,s,{get:()=>t[s],enumerable:!(i=Gd(t,s))||i.enumerable});return n};var Uo=(n,t,e)=>(e=n!=null?kd(Hd(n)):{},Yd(t||!n||!n.__esModule?jh(e,"default",{value:n,enumerable:!0}):e,n));var To=Wd((yb,Wl)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof Wl<"u"&&Wl.exports?(Wl.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,l=0xdeadbeefcafe,h=(l&16777215)==15715070;function u(r,a,c){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof a>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,a,c):a==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,a))}function f(){return new u(null,void 0,void 0)}function p(r,a,c,d,x,T){for(;--T>=0;){var L=a*this[r++]+c[d]+x;x=Math.floor(L/67108864),c[d++]=L&67108863}return x}function g(r,a,c,d,x,T){for(var L=a&32767,H=a>>15;--T>=0;){var G=this[r]&32767,ct=this[r++]>>15,Dt=H*G+ct*L;G=L*G+((Dt&32767)<<15)+c[d]+(x&1073741823),x=(G>>>30)+(Dt>>>15)+H*ct+(x>>>30),c[d++]=G&1073741823}return x}function m(r,a,c,d,x,T){for(var L=a&16383,H=a>>14;--T>=0;){var G=this[r]&16383,ct=this[r++]>>14,Dt=H*G+ct*L;G=L*G+((Dt&16383)<<14)+c[d]+x,x=(G>>28)+(Dt>>14)+H*ct,c[d++]=G&268435455}return x}h&&e=="Microsoft Internet Explorer"?(u.prototype.am=g,o=30):h&&e!="Netscape"?(u.prototype.am=p,o=26):(u.prototype.am=m,o=28),u.prototype.DB=o,u.prototype.DM=(1<<o)-1,u.prototype.DV=1<<o;var _=52;u.prototype.FV=Math.pow(2,_),u.prototype.F1=_-o,u.prototype.F2=2*o-_;var y="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,M,S;for(M=48,S=0;S<=9;++S)b[M++]=S;for(M=97,S=10;S<36;++S)b[M++]=S;for(M=65,S=10;S<36;++S)b[M++]=S;function A(r){return y.charAt(r)}function I(r,a){var c=b[r.charCodeAt(a)];return c??-1}function C(r){for(var a=this.t-1;a>=0;--a)r[a]=this[a];r.t=this.t,r.s=this.s}function N(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function P(r){var a=f();return a.fromInt(r),a}function v(r,a){var c;if(a==16)c=4;else if(a==8)c=3;else if(a==256)c=8;else if(a==2)c=1;else if(a==32)c=5;else if(a==4)c=2;else{this.fromRadix(r,a);return}this.t=0,this.s=0;for(var d=r.length,x=!1,T=0;--d>=0;){var L=c==8?r[d]&255:I(r,d);if(L<0){r.charAt(d)=="-"&&(x=!0);continue}x=!1,T==0?this[this.t++]=L:T+c>this.DB?(this[this.t-1]|=(L&(1<<this.DB-T)-1)<<T,this[this.t++]=L>>this.DB-T):this[this.t-1]|=L<<T,T+=c,T>=this.DB&&(T-=this.DB)}c==8&&(r[0]&128)!=0&&(this.s=-1,T>0&&(this[this.t-1]|=(1<<this.DB-T)-1<<T)),this.clamp(),x&&u.ZERO.subTo(this,this)}function w(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function U(r){if(this.s<0)return"-"+this.negate().toString(r);var a;if(r==16)a=4;else if(r==8)a=3;else if(r==2)a=1;else if(r==32)a=5;else if(r==4)a=2;else return this.toRadix(r);var c=(1<<a)-1,d,x=!1,T="",L=this.t,H=this.DB-L*this.DB%a;if(L-- >0)for(H<this.DB&&(d=this[L]>>H)>0&&(x=!0,T=A(d));L>=0;)H<a?(d=(this[L]&(1<<H)-1)<<a-H,d|=this[--L]>>(H+=this.DB-a)):(d=this[L]>>(H-=a)&c,H<=0&&(H+=this.DB,--L)),d>0&&(x=!0),x&&(T+=A(d));return x?T:"0"}function O(){var r=f();return u.ZERO.subTo(this,r),r}function k(){return this.s<0?this.negate():this}function q(r){var a=this.s-r.s;if(a!=0)return a;var c=this.t;if(a=c-r.t,a!=0)return this.s<0?-a:a;for(;--c>=0;)if((a=this[c]-r[c])!=0)return a;return 0}function z(r){var a=1,c;return(c=r>>>16)!=0&&(r=c,a+=16),(c=r>>8)!=0&&(r=c,a+=8),(c=r>>4)!=0&&(r=c,a+=4),(c=r>>2)!=0&&(r=c,a+=2),(c=r>>1)!=0&&(r=c,a+=1),a}function Y(){return this.t<=0?0:this.DB*(this.t-1)+z(this[this.t-1]^this.s&this.DM)}function J(r,a){var c;for(c=this.t-1;c>=0;--c)a[c+r]=this[c];for(c=r-1;c>=0;--c)a[c]=0;a.t=this.t+r,a.s=this.s}function tt(r,a){for(var c=r;c<this.t;++c)a[c-r]=this[c];a.t=Math.max(this.t-r,0),a.s=this.s}function $(r,a){var c=r%this.DB,d=this.DB-c,x=(1<<d)-1,T=Math.floor(r/this.DB),L=this.s<<c&this.DM,H;for(H=this.t-1;H>=0;--H)a[H+T+1]=this[H]>>d|L,L=(this[H]&x)<<c;for(H=T-1;H>=0;--H)a[H]=0;a[T]=L,a.t=this.t+T+1,a.s=this.s,a.clamp()}function ht(r,a){a.s=this.s;var c=Math.floor(r/this.DB);if(c>=this.t){a.t=0;return}var d=r%this.DB,x=this.DB-d,T=(1<<d)-1;a[0]=this[c]>>d;for(var L=c+1;L<this.t;++L)a[L-c-1]|=(this[L]&T)<<x,a[L-c]=this[L]>>d;d>0&&(a[this.t-c-1]|=(this.s&T)<<x),a.t=this.t-c,a.clamp()}function it(r,a){for(var c=0,d=0,x=Math.min(r.t,this.t);c<x;)d+=this[c]-r[c],a[c++]=d&this.DM,d>>=this.DB;if(r.t<this.t){for(d-=r.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<r.t;)d-=r[c],a[c++]=d&this.DM,d>>=this.DB;d-=r.s}a.s=d<0?-1:0,d<-1?a[c++]=this.DV+d:d>0&&(a[c++]=d),a.t=c,a.clamp()}function ot(r,a){var c=this.abs(),d=r.abs(),x=c.t;for(a.t=x+d.t;--x>=0;)a[x]=0;for(x=0;x<d.t;++x)a[x+c.t]=c.am(0,d[x],a,x,0,c.t);a.s=0,a.clamp(),this.s!=r.s&&u.ZERO.subTo(a,a)}function vt(r){for(var a=this.abs(),c=r.t=2*a.t;--c>=0;)r[c]=0;for(c=0;c<a.t-1;++c){var d=a.am(c,a[c],r,2*c,0,1);(r[c+a.t]+=a.am(c+1,2*a[c],r,2*c+1,d,a.t-c-1))>=a.DV&&(r[c+a.t]-=a.DV,r[c+a.t+1]=1)}r.t>0&&(r[r.t-1]+=a.am(c,a[c],r,2*c,0,1)),r.s=0,r.clamp()}function Ct(r,a,c){var d=r.abs();if(!(d.t<=0)){var x=this.abs();if(x.t<d.t){a?.fromInt(0),c!=null&&this.copyTo(c);return}c==null&&(c=f());var T=f(),L=this.s,H=r.s,G=this.DB-z(d[d.t-1]);G>0?(d.lShiftTo(G,T),x.lShiftTo(G,c)):(d.copyTo(T),x.copyTo(c));var ct=T.t,Dt=T[ct-1];if(Dt!=0){var wt=Dt*(1<<this.F1)+(ct>1?T[ct-2]>>this.F2:0),Rt=this.FV/wt,re=(1<<this.F1)/wt,ve=1<<this.F2,le=c.t,we=le-ct,Ye=a??f();for(T.dlShiftTo(we,Ye),c.compareTo(Ye)>=0&&(c[c.t++]=1,c.subTo(Ye,c)),u.ONE.dlShiftTo(ct,Ye),Ye.subTo(T,T);T.t<ct;)T[T.t++]=0;for(;--we>=0;){var En=c[--le]==Dt?this.DM:Math.floor(c[le]*Rt+(c[le-1]+ve)*re);if((c[le]+=T.am(0,En,c,we,0,ct))<En)for(T.dlShiftTo(we,Ye),c.subTo(Ye,c);c[le]<--En;)c.subTo(Ye,c)}a!=null&&(c.drShiftTo(ct,a),L!=H&&u.ZERO.subTo(a,a)),c.t=ct,c.clamp(),G>0&&c.rShiftTo(G,c),L<0&&u.ZERO.subTo(c,c)}}}function nt(r){var a=f();return this.abs().divRemTo(r,null,a),this.s<0&&a.compareTo(u.ZERO)>0&&r.subTo(a,a),a}function Z(r){this.m=r}function xt(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function Et(r){return r}function Xt(r){r.divRemTo(this.m,null,r)}function At(r,a,c){r.multiplyTo(a,c),this.reduce(c)}function kt(r,a){r.squareTo(a),this.reduce(a)}Z.prototype.convert=xt,Z.prototype.revert=Et,Z.prototype.reduce=Xt,Z.prototype.mulTo=At,Z.prototype.sqrTo=kt;function ne(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var a=r&3;return a=a*(2-(r&15)*a)&15,a=a*(2-(r&255)*a)&255,a=a*(2-((r&65535)*a&65535))&65535,a=a*(2-r*a%this.DV)%this.DV,a>0?this.DV-a:-a}function Bt(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function Zt(r){var a=f();return r.abs().dlShiftTo(this.m.t,a),a.divRemTo(this.m,null,a),r.s<0&&a.compareTo(u.ZERO)>0&&this.m.subTo(a,a),a}function Jt(r){var a=f();return r.copyTo(a),this.reduce(a),a}function ut(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var a=0;a<this.m.t;++a){var c=r[a]&32767,d=c*this.mpl+((c*this.mph+(r[a]>>15)*this.mpl&this.um)<<15)&r.DM;for(c=a+this.m.t,r[c]+=this.m.am(0,d,r,a,0,this.m.t);r[c]>=r.DV;)r[c]-=r.DV,r[++c]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function lt(r,a){r.squareTo(a),this.reduce(a)}function gt(r,a,c){r.multiplyTo(a,c),this.reduce(c)}Bt.prototype.convert=Zt,Bt.prototype.revert=Jt,Bt.prototype.reduce=ut,Bt.prototype.mulTo=gt,Bt.prototype.sqrTo=lt;function Wt(){return(this.t>0?this[0]&1:this.s)==0}function Tt(r,a){if(r>4294967295||r<1)return u.ONE;var c=f(),d=f(),x=a.convert(this),T=z(r)-1;for(x.copyTo(c);--T>=0;)if(a.sqrTo(c,d),(r&1<<T)>0)a.mulTo(d,x,c);else{var L=c;c=d,d=L}return a.revert(c)}function se(r,a){var c;return r<256||a.isEven()?c=new Z(a):c=new Bt(a),this.exp(r,c)}u.prototype.copyTo=C,u.prototype.fromInt=N,u.prototype.fromString=v,u.prototype.clamp=w,u.prototype.dlShiftTo=J,u.prototype.drShiftTo=tt,u.prototype.lShiftTo=$,u.prototype.rShiftTo=ht,u.prototype.subTo=it,u.prototype.multiplyTo=ot,u.prototype.squareTo=vt,u.prototype.divRemTo=Ct,u.prototype.invDigit=ne,u.prototype.isEven=Wt,u.prototype.exp=Tt,u.prototype.toString=U,u.prototype.negate=O,u.prototype.abs=k,u.prototype.compareTo=q,u.prototype.bitLength=Y,u.prototype.mod=nt,u.prototype.modPowInt=se,u.ZERO=P(0),u.ONE=P(1);function qt(){var r=f();return this.copyTo(r),r}function pe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function me(){return this.t==0?this.s:this[0]<<24>>24}function Se(){return this.t==0?this.s:this[0]<<16>>16}function F(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function Mt(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function X(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var a=this.chunkSize(r),c=Math.pow(r,a),d=P(c),x=f(),T=f(),L="";for(this.divRemTo(d,x,T);x.signum()>0;)L=(c+T.intValue()).toString(r).substr(1)+L,x.divRemTo(d,x,T);return T.intValue().toString(r)+L}function j(r,a){this.fromInt(0),a==null&&(a=10);for(var c=this.chunkSize(a),d=Math.pow(a,c),x=!1,T=0,L=0,H=0;H<r.length;++H){var G=I(r,H);if(G<0){r.charAt(H)=="-"&&this.signum()==0&&(x=!0);continue}L=a*L+G,++T>=c&&(this.dMultiply(d),this.dAddOffset(L,0),T=0,L=0)}T>0&&(this.dMultiply(Math.pow(a,T)),this.dAddOffset(L,0)),x&&u.ZERO.subTo(this,this)}function et(r,a,c){if(typeof a=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,c),this.testBit(r-1)||this.bitwiseTo(u.ONE.shiftLeft(r-1),ft,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(a);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(u.ONE.shiftLeft(r-1),this);else{var d=new Array,x=r&7;d.length=(r>>3)+1,a.nextBytes(d),x>0?d[0]&=(1<<x)-1:d[0]=0,this.fromString(d,256)}}function zt(){var r=this.t,a=new Array;a[0]=this.s;var c=this.DB-r*this.DB%8,d,x=0;if(r-- >0)for(c<this.DB&&(d=this[r]>>c)!=(this.s&this.DM)>>c&&(a[x++]=d|this.s<<this.DB-c);r>=0;)c<8?(d=(this[r]&(1<<c)-1)<<8-c,d|=this[--r]>>(c+=this.DB-8)):(d=this[r]>>(c-=8)&255,c<=0&&(c+=this.DB,--r)),(d&128)!=0&&(d|=-256),x==0&&(this.s&128)!=(d&128)&&++x,(x>0||d!=this.s)&&(a[x++]=d);return a}function St(r){return this.compareTo(r)==0}function Gt(r){return this.compareTo(r)<0?this:r}function R(r){return this.compareTo(r)>0?this:r}function E(r,a,c){var d,x,T=Math.min(r.t,this.t);for(d=0;d<T;++d)c[d]=a(this[d],r[d]);if(r.t<this.t){for(x=r.s&this.DM,d=T;d<this.t;++d)c[d]=a(this[d],x);c.t=this.t}else{for(x=this.s&this.DM,d=T;d<r.t;++d)c[d]=a(x,r[d]);c.t=r.t}c.s=a(this.s,r.s),c.clamp()}function Q(r,a){return r&a}function yt(r){var a=f();return this.bitwiseTo(r,Q,a),a}function ft(r,a){return r|a}function Ut(r){var a=f();return this.bitwiseTo(r,ft,a),a}function Nt(r,a){return r^a}function mt(r){var a=f();return this.bitwiseTo(r,Nt,a),a}function dt(r,a){return r&~a}function Vt(r){var a=f();return this.bitwiseTo(r,dt,a),a}function ie(){for(var r=f(),a=0;a<this.t;++a)r[a]=this.DM&~this[a];return r.t=this.t,r.s=~this.s,r}function V(r){var a=f();return r<0?this.rShiftTo(-r,a):this.lShiftTo(r,a),a}function _t(r){var a=f();return r<0?this.lShiftTo(-r,a):this.rShiftTo(r,a),a}function Lt(r){if(r==0)return-1;var a=0;return(r&65535)==0&&(r>>=16,a+=16),(r&255)==0&&(r>>=8,a+=8),(r&15)==0&&(r>>=4,a+=4),(r&3)==0&&(r>>=2,a+=2),(r&1)==0&&++a,a}function Yt(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Lt(this[r]);return this.s<0?this.t*this.DB:-1}function $t(r){for(var a=0;r!=0;)r&=r-1,++a;return a}function Kt(){for(var r=0,a=this.s&this.DM,c=0;c<this.t;++c)r+=$t(this[c]^a);return r}function de(r){var a=Math.floor(r/this.DB);return a>=this.t?this.s!=0:(this[a]&1<<r%this.DB)!=0}function Ot(r,a){var c=u.ONE.shiftLeft(r);return this.bitwiseTo(c,a,c),c}function Ae(r){return this.changeBit(r,ft)}function oe(r){return this.changeBit(r,dt)}function B(r){return this.changeBit(r,Nt)}function st(r,a){for(var c=0,d=0,x=Math.min(r.t,this.t);c<x;)d+=this[c]+r[c],a[c++]=d&this.DM,d>>=this.DB;if(r.t<this.t){for(d+=r.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<r.t;)d+=r[c],a[c++]=d&this.DM,d>>=this.DB;d+=r.s}a.s=d<0?-1:0,d>0?a[c++]=d:d<-1&&(a[c++]=this.DV+d),a.t=c,a.clamp()}function bt(r){var a=f();return this.addTo(r,a),a}function Ft(r){var a=f();return this.subTo(r,a),a}function Ht(r){var a=f();return this.multiplyTo(r,a),a}function te(){var r=f();return this.squareTo(r),r}function ue(r){var a=f();return this.divRemTo(r,a,null),a}function ge(r){var a=f();return this.divRemTo(r,null,a),a}function Re(r){var a=f(),c=f();return this.divRemTo(r,a,c),new Array(a,c)}function Ne(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function Fe(r,a){if(r!=0){for(;this.t<=a;)this[this.t++]=0;for(this[a]+=r;this[a]>=this.DV;)this[a]-=this.DV,++a>=this.t&&(this[this.t++]=0),++this[a]}}function Ze(){}function Hn(r){return r}function Xn(r,a,c){r.multiplyTo(a,c)}function Un(r,a){r.squareTo(a)}Ze.prototype.convert=Hn,Ze.prototype.revert=Hn,Ze.prototype.mulTo=Xn,Ze.prototype.sqrTo=Un;function Xe(r){return this.exp(r,new Ze)}function Je(r,a,c){var d=Math.min(this.t+r.t,a);for(c.s=0,c.t=d;d>0;)c[--d]=0;var x;for(x=c.t-this.t;d<x;++d)c[d+this.t]=this.am(0,r[d],c,d,0,this.t);for(x=Math.min(r.t,a);d<x;++d)this.am(0,r[d],c,d,0,a-d);c.clamp()}function Es(r,a,c){--a;var d=c.t=this.t+r.t-a;for(c.s=0;--d>=0;)c[d]=0;for(d=Math.max(a-this.t,0);d<r.t;++d)c[this.t+d-a]=this.am(a-d,r[d],c,0,0,this.t+d-a);c.clamp(),c.drShiftTo(1,c)}function _i(r){this.r2=f(),this.q3=f(),u.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function Oo(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var a=f();return r.copyTo(a),this.reduce(a),a}function cc(r){return r}function hc(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function uc(r,a){r.squareTo(a),this.reduce(a)}function Fo(r,a,c){r.multiplyTo(a,c),this.reduce(c)}_i.prototype.convert=Oo,_i.prototype.revert=cc,_i.prototype.reduce=hc,_i.prototype.mulTo=Fo,_i.prototype.sqrTo=uc;function D(r,a){var c=r.bitLength(),d,x=P(1),T;if(c<=0)return x;c<18?d=1:c<48?d=3:c<144?d=4:c<768?d=5:d=6,c<8?T=new Z(a):a.isEven()?T=new _i(a):T=new Bt(a);var L=new Array,H=3,G=d-1,ct=(1<<d)-1;if(L[1]=T.convert(this),d>1){var Dt=f();for(T.sqrTo(L[1],Dt);H<=ct;)L[H]=f(),T.mulTo(Dt,L[H-2],L[H]),H+=2}var wt=r.t-1,Rt,re=!0,ve=f(),le;for(c=z(r[wt])-1;wt>=0;){for(c>=G?Rt=r[wt]>>c-G&ct:(Rt=(r[wt]&(1<<c+1)-1)<<G-c,wt>0&&(Rt|=r[wt-1]>>this.DB+c-G)),H=d;(Rt&1)==0;)Rt>>=1,--H;if((c-=H)<0&&(c+=this.DB,--wt),re)L[Rt].copyTo(x),re=!1;else{for(;H>1;)T.sqrTo(x,ve),T.sqrTo(ve,x),H-=2;H>0?T.sqrTo(x,ve):(le=x,x=ve,ve=le),T.mulTo(ve,L[Rt],x)}for(;wt>=0&&(r[wt]&1<<c)==0;)T.sqrTo(x,ve),le=x,x=ve,ve=le,--c<0&&(c=this.DB-1,--wt)}return T.revert(x)}function K(r){var a=this.s<0?this.negate():this.clone(),c=r.s<0?r.negate():r.clone();if(a.compareTo(c)<0){var d=a;a=c,c=d}var x=a.getLowestSetBit(),T=c.getLowestSetBit();if(T<0)return a;for(x<T&&(T=x),T>0&&(a.rShiftTo(T,a),c.rShiftTo(T,c));a.signum()>0;)(x=a.getLowestSetBit())>0&&a.rShiftTo(x,a),(x=c.getLowestSetBit())>0&&c.rShiftTo(x,c),a.compareTo(c)>=0?(a.subTo(c,a),a.rShiftTo(1,a)):(c.subTo(a,c),c.rShiftTo(1,c));return T>0&&c.lShiftTo(T,c),c}function pt(r){if(r<=0)return 0;var a=this.DV%r,c=this.s<0?r-1:0;if(this.t>0)if(a==0)c=this[0]%r;else for(var d=this.t-1;d>=0;--d)c=(a*c+this[d])%r;return c}function at(r){var a=r.isEven();if(this.isEven()&&a||r.signum()==0)return u.ZERO;for(var c=r.clone(),d=this.clone(),x=P(1),T=P(0),L=P(0),H=P(1);c.signum()!=0;){for(;c.isEven();)c.rShiftTo(1,c),a?((!x.isEven()||!T.isEven())&&(x.addTo(this,x),T.subTo(r,T)),x.rShiftTo(1,x)):T.isEven()||T.subTo(r,T),T.rShiftTo(1,T);for(;d.isEven();)d.rShiftTo(1,d),a?((!L.isEven()||!H.isEven())&&(L.addTo(this,L),H.subTo(r,H)),L.rShiftTo(1,L)):H.isEven()||H.subTo(r,H),H.rShiftTo(1,H);c.compareTo(d)>=0?(c.subTo(d,c),a&&x.subTo(L,x),T.subTo(H,T)):(d.subTo(c,d),a&&L.subTo(x,L),H.subTo(T,H))}if(d.compareTo(u.ONE)!=0)return u.ZERO;if(H.compareTo(r)>=0)return H.subtract(r);if(H.signum()<0)H.addTo(r,H);else return H;return H.signum()<0?H.add(r):H}var rt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],jt=(1<<26)/rt[rt.length-1];function ae(r){var a,c=this.abs();if(c.t==1&&c[0]<=rt[rt.length-1]){for(a=0;a<rt.length;++a)if(c[0]==rt[a])return!0;return!1}if(c.isEven())return!1;for(a=1;a<rt.length;){for(var d=rt[a],x=a+1;x<rt.length&&d<jt;)d*=rt[x++];for(d=c.modInt(d);a<x;)if(d%rt[a++]==0)return!1}return c.millerRabin(r)}function Qt(r){var a=this.subtract(u.ONE),c=a.getLowestSetBit();if(c<=0)return!1;var d=a.shiftRight(c);r=r+1>>1,r>rt.length&&(r=rt.length);for(var x=f(),T=0;T<r;++T){x.fromInt(rt[Math.floor(Math.random()*rt.length)]);var L=x.modPow(d,this);if(L.compareTo(u.ONE)!=0&&L.compareTo(a)!=0){for(var H=1;H++<c&&L.compareTo(a)!=0;)if(L=L.modPowInt(2,this),L.compareTo(u.ONE)==0)return!1;if(L.compareTo(a)!=0)return!1}}return!0}u.prototype.chunkSize=F,u.prototype.toRadix=X,u.prototype.fromRadix=j,u.prototype.fromNumber=et,u.prototype.bitwiseTo=E,u.prototype.changeBit=Ot,u.prototype.addTo=st,u.prototype.dMultiply=Ne,u.prototype.dAddOffset=Fe,u.prototype.multiplyLowerTo=Je,u.prototype.multiplyUpperTo=Es,u.prototype.modInt=pt,u.prototype.millerRabin=Qt,u.prototype.clone=qt,u.prototype.intValue=pe,u.prototype.byteValue=me,u.prototype.shortValue=Se,u.prototype.signum=Mt,u.prototype.toByteArray=zt,u.prototype.equals=St,u.prototype.min=Gt,u.prototype.max=R,u.prototype.and=yt,u.prototype.or=Ut,u.prototype.xor=mt,u.prototype.andNot=Vt,u.prototype.not=ie,u.prototype.shiftLeft=V,u.prototype.shiftRight=_t,u.prototype.getLowestSetBit=Yt,u.prototype.bitCount=Kt,u.prototype.testBit=de,u.prototype.setBit=Ae,u.prototype.clearBit=oe,u.prototype.flipBit=B,u.prototype.add=bt,u.prototype.subtract=Ft,u.prototype.multiply=Ht,u.prototype.divide=ue,u.prototype.remainder=ge,u.prototype.divideAndRemainder=Re,u.prototype.modPow=D,u.prototype.modInverse=at,u.prototype.pow=Xe,u.prototype.gcd=K,u.prototype.isProbablePrime=ae,u.prototype.square=te;var It=u;It.prototype.IsNegative=function(){return this.compareTo(It.ZERO)==-1},It.op_Equality=function(r,a){return r.compareTo(a)==0},It.op_Inequality=function(r,a){return r.compareTo(a)!=0},It.op_GreaterThan=function(r,a){return r.compareTo(a)>0},It.op_LessThan=function(r,a){return r.compareTo(a)<0},It.op_Addition=function(r,a){return new It(r,void 0,void 0).add(new It(a,void 0,void 0))},It.op_Subtraction=function(r,a){return new It(r,void 0,void 0).subtract(new It(a,void 0,void 0))},It.Int128Mul=function(r,a){return new It(r,void 0,void 0).multiply(new It(a,void 0,void 0))},It.op_Division=function(r,a){return r.divide(a)},It.prototype.ToDouble=function(){return parseFloat(this.toString())};var fe=function(r,a){var c;if(typeof Object.getOwnPropertyNames>"u"){for(c in a.prototype)(typeof r.prototype[c]>"u"||r.prototype[c]===Object.prototype[c])&&(r.prototype[c]=a.prototype[c]);for(c in a)typeof r[c]>"u"&&(r[c]=a[c]);r.$baseCtor=a}else{for(var d=Object.getOwnPropertyNames(a.prototype),x=0;x<d.length;x++)typeof Object.getOwnPropertyDescriptor(r.prototype,d[x])>"u"&&Object.defineProperty(r.prototype,d[x],Object.getOwnPropertyDescriptor(a.prototype,d[x]));for(c in a)typeof r[c]>"u"&&(r[c]=a[c]);r.$baseCtor=a}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,a){this.X=r,this.Y=a},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,a=this.m_Parent;a!==null;)r=!r,a=a.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var a=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=a},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,a=this.m_AllPolys.length;r<a;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},fe(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,a){return Math.max(r,a)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,a=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,a===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(a===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(a===1)if(r[0]instanceof n.DoublePoint){var c=r[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y),this.Z=0}else{var d=r[0];typeof d.Z>"u"&&(d.Z=0),this.X=d.X,this.Y=d.Y,this.Z=d.Z}else this.X=0,this.Y=0,this.Z=0;else if(a===2)this.X=r[0],this.Y=r[1];else if(a===1)if(r[0]instanceof n.DoublePoint){var c=r[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y)}else{var d=r[0];this.X=d.X,this.Y=d.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,a){return r.X===a.X&&r.Y===a.Y},n.IntPoint.op_Inequality=function(r,a){return r.X!==a.X||r.Y!==a.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,a,c){this.X=r,this.Y=a,n.use_xyz&&(typeof c>"u"?this.Z=0:this.Z=c)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,a=r.length;if(a===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(a===1){var c=r[0];this.left=c.left,this.top=c.top,this.right=c.right,this.bottom=c.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,a,c,d){this.left=r,this.top=a,this.right=c,this.bottom=d},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,a){var c=a.Pt.Y-r.Pt.Y;return c>0?1:c<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,a){var c=a;do{if(n.IntPoint.op_Equality(c.Pt,r))return!0;c=c.Next}while(c!==a);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,a,c,d){return d?r.X===a.X&&r.Y===a.Y||r.X===c.X&&r.Y===c.Y||r.X>a.X==r.X<c.X&&r.Y>a.Y==r.Y<c.Y&&It.op_Equality(It.Int128Mul(r.X-a.X,c.Y-a.Y),It.Int128Mul(c.X-a.X,r.Y-a.Y)):r.X===a.X&&r.Y===a.Y||r.X===c.X&&r.Y===c.Y||r.X>a.X==r.X<c.X&&r.Y>a.Y==r.Y<c.Y&&(r.X-a.X)*(c.Y-a.Y)===(c.X-a.X)*(r.Y-a.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,a,c){for(var d=a;;){if(this.PointOnLineSegment(r,d.Pt,d.Next.Pt,c))return!0;if(d=d.Next,d===a)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,a=r.length,c,d,x,T,L,H,G;return a===3?(c=r[0],d=r[1],G=r[2],G?It.op_Equality(It.Int128Mul(c.Delta.Y,d.Delta.X),It.Int128Mul(c.Delta.X,d.Delta.Y)):n.Cast_Int64(c.Delta.Y*d.Delta.X)===n.Cast_Int64(c.Delta.X*d.Delta.Y)):a===4?(x=r[0],T=r[1],L=r[2],G=r[3],G?It.op_Equality(It.Int128Mul(x.Y-T.Y,T.X-L.X),It.Int128Mul(x.X-T.X,T.Y-L.Y)):n.Cast_Int64((x.Y-T.Y)*(T.X-L.X))-n.Cast_Int64((x.X-T.X)*(T.Y-L.Y))===0):(x=r[0],T=r[1],L=r[2],H=r[3],G=r[4],G?It.op_Equality(It.Int128Mul(x.Y-T.Y,L.X-H.X),It.Int128Mul(x.X-T.X,L.Y-H.Y)):n.Cast_Int64((x.Y-T.Y)*(L.X-H.X))-n.Cast_Int64((x.X-T.X)*(L.Y-H.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,a,c){return c?It.op_Equality(It.Int128Mul(r.Delta.Y,a.Delta.X),It.Int128Mul(r.Delta.X,a.Delta.Y)):n.Cast_Int64(r.Delta.Y*a.Delta.X)===n.Cast_Int64(r.Delta.X*a.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,a,c,d){return d?It.op_Equality(It.Int128Mul(r.Y-a.Y,a.X-c.X),It.Int128Mul(r.X-a.X,a.Y-c.Y)):n.Cast_Int64((r.Y-a.Y)*(a.X-c.X))-n.Cast_Int64((r.X-a.X)*(a.Y-c.Y))===0},n.ClipperBase.SlopesEqual5=function(r,a,c,d,x){return x?It.op_Equality(It.Int128Mul(r.Y-a.Y,c.X-d.X),It.Int128Mul(r.X-a.X,c.Y-d.Y)):n.Cast_Int64((r.Y-a.Y)*(c.X-d.X))-n.Cast_Int64((r.X-a.X)*(c.Y-d.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,a=this.m_edges.length;r<a;++r){for(var c=0,d=this.m_edges[r].length;c<d;++c)this.m_edges[r][c]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,a){a.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(a.Value=!0,this.RangeTest(r,a))},n.ClipperBase.prototype.InitEdge=function(r,a,c,d){r.Next=a,r.Prev=c,r.Curr.X=d.X,r.Curr.Y=d.Y,n.use_xyz&&(r.Curr.Z=d.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,a){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=a},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var a;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(a=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){a.Prev.Bot.X<r.Bot.X&&(r=a);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,a){var c,d=r,x;if(d.OutIdx===n.ClipperBase.Skip){if(r=d,a){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==d&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==d&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===d)a?d=r.Next:d=r.Prev;else{a?r=d.Next:r=d.Prev;var T=new n.LocalMinima;T.Next=null,T.Y=r.Bot.Y,T.LeftBound=null,T.RightBound=r,r.WindDelta=0,d=this.ProcessBound(r,a),this.InsertLocalMinima(T)}return d}if(r.Dx===n.ClipperBase.horizontal&&(a?c=r.Prev:c=r.Next,c.Dx===n.ClipperBase.horizontal?c.Bot.X!==r.Bot.X&&c.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):c.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),c=r,a){for(;d.Top.Y===d.Next.Bot.Y&&d.Next.OutIdx!==n.ClipperBase.Skip;)d=d.Next;if(d.Dx===n.ClipperBase.horizontal&&d.Next.OutIdx!==n.ClipperBase.Skip){for(x=d;x.Prev.Dx===n.ClipperBase.horizontal;)x=x.Prev;x.Prev.Top.X>d.Next.Top.X&&(d=x.Prev)}for(;r!==d;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==c&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==c&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),d=d.Next}else{for(;d.Top.Y===d.Prev.Bot.Y&&d.Prev.OutIdx!==n.ClipperBase.Skip;)d=d.Prev;if(d.Dx===n.ClipperBase.horizontal&&d.Prev.OutIdx!==n.ClipperBase.Skip){for(x=d;x.Next.Dx===n.ClipperBase.horizontal;)x=x.Next;(x.Next.Top.X===d.Prev.Top.X||x.Next.Top.X>d.Prev.Top.X)&&(d=x.Next)}for(;r!==d;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==c&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==c&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),d=d.Prev}return d},n.ClipperBase.prototype.AddPath=function(r,a,c){n.use_lines?!c&&a===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):c||n.Error("AddPath: Open paths have been disabled.");var d=r.length-1;if(c)for(;d>0&&n.IntPoint.op_Equality(r[d],r[0]);)--d;for(;d>0&&n.IntPoint.op_Equality(r[d],r[d-1]);)--d;if(c&&d<2||!c&&d<1)return!1;for(var x=new Array,T=0;T<=d;T++)x.push(new n.TEdge);var L=!0;x[1].Curr.X=r[1].X,x[1].Curr.Y=r[1].Y,n.use_xyz&&(x[1].Curr.Z=r[1].Z);var H={Value:this.m_UseFullRange};this.RangeTest(r[0],H),this.m_UseFullRange=H.Value,H.Value=this.m_UseFullRange,this.RangeTest(r[d],H),this.m_UseFullRange=H.Value,this.InitEdge(x[0],x[1],x[d],r[0]),this.InitEdge(x[d],x[0],x[d-1],r[d]);for(var T=d-1;T>=1;--T)H.Value=this.m_UseFullRange,this.RangeTest(r[T],H),this.m_UseFullRange=H.Value,this.InitEdge(x[T],x[T+1],x[T-1],r[T]);for(var G=x[0],ct=G,Dt=G;;){if(ct.Curr===ct.Next.Curr&&(c||ct.Next!==G)){if(ct===ct.Next)break;ct===G&&(G=ct.Next),ct=this.RemoveEdge(ct),Dt=ct;continue}if(ct.Prev===ct.Next)break;if(c&&n.ClipperBase.SlopesEqual4(ct.Prev.Curr,ct.Curr,ct.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(ct.Prev.Curr,ct.Curr,ct.Next.Curr))){ct===G&&(G=ct.Next),ct=this.RemoveEdge(ct),ct=ct.Prev,Dt=ct;continue}if(ct=ct.Next,ct===Dt||!c&&ct.Next===G)break}if(!c&&ct===ct.Next||c&&ct.Prev===ct.Next)return!1;c||(this.m_HasOpenPaths=!0,G.Prev.OutIdx=n.ClipperBase.Skip),ct=G;do this.InitEdge2(ct,a),ct=ct.Next,L&&ct.Curr.Y!==G.Curr.Y&&(L=!1);while(ct!==G);if(L){if(c)return!1;ct.Prev.OutIdx=n.ClipperBase.Skip;var wt=new n.LocalMinima;for(wt.Next=null,wt.Y=ct.Bot.Y,wt.LeftBound=null,wt.RightBound=ct,wt.RightBound.Side=n.EdgeSide.esRight,wt.RightBound.WindDelta=0;ct.Bot.X!==ct.Prev.Top.X&&this.ReverseHorizontal(ct),ct.Next.OutIdx!==n.ClipperBase.Skip;)ct.NextInLML=ct.Next,ct=ct.Next;return this.InsertLocalMinima(wt),this.m_edges.push(x),!0}this.m_edges.push(x);var Rt,re=null;for(n.IntPoint.op_Equality(ct.Prev.Bot,ct.Prev.Top)&&(ct=ct.Next);ct=this.FindNextLocMin(ct),ct!==re;){re===null&&(re=ct);var wt=new n.LocalMinima;wt.Next=null,wt.Y=ct.Bot.Y,ct.Dx<ct.Prev.Dx?(wt.LeftBound=ct.Prev,wt.RightBound=ct,Rt=!1):(wt.LeftBound=ct,wt.RightBound=ct.Prev,Rt=!0),wt.LeftBound.Side=n.EdgeSide.esLeft,wt.RightBound.Side=n.EdgeSide.esRight,c?wt.LeftBound.Next===wt.RightBound?wt.LeftBound.WindDelta=-1:wt.LeftBound.WindDelta=1:wt.LeftBound.WindDelta=0,wt.RightBound.WindDelta=-wt.LeftBound.WindDelta,ct=this.ProcessBound(wt.LeftBound,Rt),ct.OutIdx===n.ClipperBase.Skip&&(ct=this.ProcessBound(ct,Rt));var ve=this.ProcessBound(wt.RightBound,!Rt);ve.OutIdx===n.ClipperBase.Skip&&(ve=this.ProcessBound(ve,!Rt)),wt.LeftBound.OutIdx===n.ClipperBase.Skip?wt.LeftBound=null:wt.RightBound.OutIdx===n.ClipperBase.Skip&&(wt.RightBound=null),this.InsertLocalMinima(wt),Rt||(ct=ve)}return!0},n.ClipperBase.prototype.AddPaths=function(r,a,c){for(var d=!1,x=0,T=r.length;x<T;++x)this.AddPath(r[x],a,c)&&(d=!0);return d},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,a,c){return n.IntPoint.op_Equality(r,c)||n.IntPoint.op_Equality(r,a)||n.IntPoint.op_Equality(c,a)?!1:r.X!==c.X?a.X>r.X==a.X<c.X:a.Y>r.Y==a.Y<c.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var a=r.Next;return r.Prev=null,a},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var a=this.m_MinimaList;a.Next!==null&&r.Y<a.Next.Y;)a=a.Next;r.Next=a.Next,a.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,a){return a.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var a=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=a,n.use_xyz&&(a=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=a)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var a=r.LeftBound;a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),a=r.RightBound,a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var a=new n.Scanbeam;a.Y=r,a.Next=this.m_Scanbeam,this.m_Scanbeam=a}else{for(var c=this.m_Scanbeam;c.Next!==null&&r<=c.Next.Y;)c=c.Next;if(r===c.Y)return;var d=new n.Scanbeam;d.Y=r,d.Next=c.Next,c.Next=d}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var a=this.m_PolyOuts[r];a.Pts=null,a=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var a=r.PrevInAEL,c=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,a!==null?a.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,c!==null&&(c.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=a,r.NextInAEL=c,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,a){if(!(r.NextInAEL===r.PrevInAEL||a.NextInAEL===a.PrevInAEL)){if(r.NextInAEL===a){var c=a.NextInAEL;c!==null&&(c.PrevInAEL=r);var d=r.PrevInAEL;d!==null&&(d.NextInAEL=a),a.PrevInAEL=d,a.NextInAEL=r,r.PrevInAEL=a,r.NextInAEL=c}else if(a.NextInAEL===r){var x=r.NextInAEL;x!==null&&(x.PrevInAEL=a);var T=a.PrevInAEL;T!==null&&(T.NextInAEL=r),r.PrevInAEL=T,r.NextInAEL=a,a.PrevInAEL=r,a.NextInAEL=x}else{var L=r.NextInAEL,H=r.PrevInAEL;r.NextInAEL=a.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=a.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),a.NextInAEL=L,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=a),a.PrevInAEL=H,a.PrevInAEL!==null&&(a.PrevInAEL.NextInAEL=a)}r.PrevInAEL===null?this.m_ActiveEdges=r:a.PrevInAEL===null&&(this.m_ActiveEdges=a)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var a=r.PrevInAEL,c=r.NextInAEL;a===null&&c===null&&r!==this.m_ActiveEdges||(a!==null?a.NextInAEL=c:this.m_ActiveEdges=c,c!==null&&(c.PrevInAEL=a),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var a=new n.Maxima;if(a.X=r,this.m_Maxima===null)this.m_Maxima=a,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)a.Next=this.m_Maxima,a.Prev=null,this.m_Maxima=a;else{for(var c=this.m_Maxima;c.Next!==null&&r>=c.Next.X;)c=c.Next;if(r===c.X)return;a.Next=c.Next,a.Prev=c,c.Next!==null&&(c.Next.Prev=a),c.Next=a}},n.Clipper.prototype.Execute=function(){var r=arguments,a=r.length,c=r[1]instanceof n.PolyTree;if(a===4&&!c){var d=r[0],x=r[1],T=r[2],L=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(x),this.m_SubjFillType=T,this.m_ClipFillType=L,this.m_ClipType=d,this.m_UsingPolyTree=!1;try{var H=this.ExecuteInternal();H&&this.BuildResult(x)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return H}else if(a===4&&c){var d=r[0],G=r[1],T=r[2],L=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=T,this.m_ClipFillType=L,this.m_ClipType=d,this.m_UsingPolyTree=!0;try{var H=this.ExecuteInternal();H&&this.BuildResult2(G)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return H}else if(a===2&&!c){var d=r[0],x=r[1];return this.Execute(d,x,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(a===2&&c){var d=r[0],G=r[1];return this.Execute(d,G,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var a=r.FirstLeft;a!==null&&(a.IsHole===r.IsHole||a.Pts===null);)a=a.FirstLeft;r.FirstLeft=a}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},a={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(a)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(a.v))return!1;this.ProcessEdgesAtTopOfScanbeam(a.v),r.v=a.v,this.InsertLocalMinimaIntoAEL(r.v)}var c,d,x;for(d=0,x=this.m_PolyOuts.length;d<x;d++)c=this.m_PolyOuts[d],!(c.Pts===null||c.IsOpen)&&(c.IsHole^this.ReverseSolution)==this.Area$1(c)>0&&this.ReversePolyPtLinks(c.Pts);for(this.JoinCommonEdges(),d=0,x=this.m_PolyOuts.length;d<x;d++)c=this.m_PolyOuts[d],c.Pts!==null&&(c.IsOpen?this.FixupOutPolyline(c):this.FixupOutPolygon(c));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,a=this.m_PolyOuts.length;r<a;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,a,c){var d=new n.Join;d.OutPt1=r,d.OutPt2=a,d.OffPt.X=c.X,d.OffPt.Y=c.Y,n.use_xyz&&(d.OffPt.Z=c.Z),this.m_Joins.push(d)},n.Clipper.prototype.AddGhostJoin=function(r,a){var c=new n.Join;c.OutPt1=r,c.OffPt.X=a.X,c.OffPt.Y=a.Y,n.use_xyz&&(c.OffPt.Z=a.Z),this.m_GhostJoins.push(c)},n.Clipper.prototype.SetZ=function(r,a,c){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,a.Bot)?r.Z=a.Bot.Z:n.IntPoint.op_Equality(r,a.Top)?r.Z=a.Top.Z:n.IntPoint.op_Equality(r,c.Bot)?r.Z=c.Bot.Z:n.IntPoint.op_Equality(r,c.Top)?r.Z=c.Top.Z:this.ZFillFunction(a.Bot,a.Top,c.Bot,c.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var a={},c,d;this.PopLocalMinima(r,a);){c=a.v.LeftBound,d=a.v.RightBound;var x=null;if(c===null?(this.InsertEdgeIntoAEL(d,null),this.SetWindingCount(d),this.IsContributing(d)&&(x=this.AddOutPt(d,d.Bot))):d===null?(this.InsertEdgeIntoAEL(c,null),this.SetWindingCount(c),this.IsContributing(c)&&(x=this.AddOutPt(c,c.Bot)),this.InsertScanbeam(c.Top.Y)):(this.InsertEdgeIntoAEL(c,null),this.InsertEdgeIntoAEL(d,c),this.SetWindingCount(c),d.WindCnt=c.WindCnt,d.WindCnt2=c.WindCnt2,this.IsContributing(c)&&(x=this.AddLocalMinPoly(c,d,c.Bot)),this.InsertScanbeam(c.Top.Y)),d!==null&&(n.ClipperBase.IsHorizontal(d)?(d.NextInLML!==null&&this.InsertScanbeam(d.NextInLML.Top.Y),this.AddEdgeToSEL(d)):this.InsertScanbeam(d.Top.Y)),!(c===null||d===null)){if(x!==null&&n.ClipperBase.IsHorizontal(d)&&this.m_GhostJoins.length>0&&d.WindDelta!==0)for(var T=0,L=this.m_GhostJoins.length;T<L;T++){var H=this.m_GhostJoins[T];this.HorzSegmentsOverlap(H.OutPt1.Pt.X,H.OffPt.X,d.Bot.X,d.Top.X)&&this.AddJoin(H.OutPt1,x,H.OffPt)}if(c.OutIdx>=0&&c.PrevInAEL!==null&&c.PrevInAEL.Curr.X===c.Bot.X&&c.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(c.PrevInAEL.Curr,c.PrevInAEL.Top,c.Curr,c.Top,this.m_UseFullRange)&&c.WindDelta!==0&&c.PrevInAEL.WindDelta!==0){var G=this.AddOutPt(c.PrevInAEL,c.Bot);this.AddJoin(x,G,c.Top)}if(c.NextInAEL!==d){if(d.OutIdx>=0&&d.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(d.PrevInAEL.Curr,d.PrevInAEL.Top,d.Curr,d.Top,this.m_UseFullRange)&&d.WindDelta!==0&&d.PrevInAEL.WindDelta!==0){var G=this.AddOutPt(d.PrevInAEL,d.Bot);this.AddJoin(x,G,d.Top)}var ct=c.NextInAEL;if(ct!==null)for(;ct!==d;)this.IntersectEdges(d,ct,c.Curr),ct=ct.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,a){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(a===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(a===null&&(a=this.m_ActiveEdges);a.NextInAEL!==null&&!this.E2InsertsBeforeE1(a.NextInAEL,r);)a=a.NextInAEL;r.NextInAEL=a.NextInAEL,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=r),r.PrevInAEL=a,a.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,a){return a.Curr.X===r.Curr.X?a.Top.Y>r.Top.Y?a.Top.X<n.Clipper.TopX(r,a.Top.Y):r.Top.X>n.Clipper.TopX(a,r.Top.Y):a.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var a,c;switch(r.PolyTyp===n.PolyType.ptSubject?(a=this.m_SubjFillType,c=this.m_ClipFillType):(a=this.m_ClipFillType,c=this.m_SubjFillType),a){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var a=r.PrevInAEL;a!==null&&(a.PolyTyp!==r.PolyTyp||a.WindDelta===0);)a=a.PrevInAEL;if(a===null){var c=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=c===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,a=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=a.WindCnt2,a=a.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var d=!0,x=a.PrevInAEL;x!==null;)x.PolyTyp===a.PolyTyp&&x.WindDelta!==0&&(d=!d),x=x.PrevInAEL;r.WindCnt=d?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=a.WindCnt2,a=a.NextInAEL}else a.WindCnt*a.WindDelta<0?Math.abs(a.WindCnt)>1?a.WindDelta*r.WindDelta<0?r.WindCnt=a.WindCnt:r.WindCnt=a.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=a.WindCnt<0?a.WindCnt-1:a.WindCnt+1:a.WindDelta*r.WindDelta<0?r.WindCnt=a.WindCnt:r.WindCnt=a.WindCnt+r.WindDelta,r.WindCnt2=a.WindCnt2,a=a.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;a!==r;)a.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),a=a.NextInAEL;else for(;a!==r;)r.WindCnt2+=a.WindDelta,a=a.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var a=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),a.NextInSEL=null,a.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,a){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(a.NextInSEL===null&&a.PrevInSEL===null)){if(r.NextInSEL===a){var c=a.NextInSEL;c!==null&&(c.PrevInSEL=r);var d=r.PrevInSEL;d!==null&&(d.NextInSEL=a),a.PrevInSEL=d,a.NextInSEL=r,r.PrevInSEL=a,r.NextInSEL=c}else if(a.NextInSEL===r){var c=r.NextInSEL;c!==null&&(c.PrevInSEL=a);var d=a.PrevInSEL;d!==null&&(d.NextInSEL=r),r.PrevInSEL=d,r.NextInSEL=a,a.PrevInSEL=r,a.NextInSEL=c}else{var c=r.NextInSEL,d=r.PrevInSEL;r.NextInSEL=a.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=a.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),a.NextInSEL=c,a.NextInSEL!==null&&(a.NextInSEL.PrevInSEL=a),a.PrevInSEL=d,a.PrevInSEL!==null&&(a.PrevInSEL.NextInSEL=a)}r.PrevInSEL===null?this.m_SortedEdges=r:a.PrevInSEL===null&&(this.m_SortedEdges=a)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,a,c){this.AddOutPt(r,c),a.WindDelta===0&&this.AddOutPt(a,c),r.OutIdx===a.OutIdx?(r.OutIdx=-1,a.OutIdx=-1):r.OutIdx<a.OutIdx?this.AppendPolygon(r,a):this.AppendPolygon(a,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,a,c){var d,x,T;if(n.ClipperBase.IsHorizontal(a)||r.Dx>a.Dx?(d=this.AddOutPt(r,c),a.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,a.Side=n.EdgeSide.esRight,x=r,x.PrevInAEL===a?T=a.PrevInAEL:T=x.PrevInAEL):(d=this.AddOutPt(a,c),r.OutIdx=a.OutIdx,r.Side=n.EdgeSide.esRight,a.Side=n.EdgeSide.esLeft,x=a,x.PrevInAEL===r?T=r.PrevInAEL:T=x.PrevInAEL),T!==null&&T.OutIdx>=0&&T.Top.Y<c.Y&&x.Top.Y<c.Y){var L=n.Clipper.TopX(T,c.Y),H=n.Clipper.TopX(x,c.Y);if(L===H&&x.WindDelta!==0&&T.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(L,c.Y),T.Top,new n.IntPoint2(H,c.Y),x.Top,this.m_UseFullRange)){var G=this.AddOutPt(T,c);this.AddJoin(d,G,x.Top)}}return d},n.Clipper.prototype.AddOutPt=function(r,a){if(r.OutIdx<0){var c=this.CreateOutRec();c.IsOpen=r.WindDelta===0;var d=new n.OutPt;return c.Pts=d,d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=d,d.Prev=d,c.IsOpen||this.SetHoleState(r,c),r.OutIdx=c.Idx,d}else{var c=this.m_PolyOuts[r.OutIdx],x=c.Pts,T=r.Side===n.EdgeSide.esLeft;if(T&&n.IntPoint.op_Equality(a,x.Pt))return x;if(!T&&n.IntPoint.op_Equality(a,x.Prev.Pt))return x.Prev;var d=new n.OutPt;return d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=x,d.Prev=x.Prev,d.Prev.Next=d,x.Prev=d,T&&(c.Pts=d),d}},n.Clipper.prototype.GetLastOutPt=function(r){var a=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?a.Pts:a.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,a){var c=new n.IntPoint1(r.Value);r.Value.X=a.Value.X,r.Value.Y=a.Value.Y,n.use_xyz&&(r.Value.Z=a.Value.Z),a.Value.X=c.X,a.Value.Y=c.Y,n.use_xyz&&(a.Value.Z=c.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,a,c,d){var x;return r>a&&(x=r,r=a,a=x),c>d&&(x=c,c=d,d=x),r<d&&c<a},n.Clipper.prototype.SetHoleState=function(r,a){for(var c=r.PrevInAEL,d=null;c!==null;)c.OutIdx>=0&&c.WindDelta!==0&&(d===null?d=c:d.OutIdx===c.OutIdx&&(d=null)),c=c.PrevInAEL;d===null?(a.FirstLeft=null,a.IsHole=!1):(a.FirstLeft=this.m_PolyOuts[d.OutIdx],a.IsHole=!a.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,a){return r.Y===a.Y?n.ClipperBase.horizontal:(a.X-r.X)/(a.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,a){for(var c=r.Prev;n.IntPoint.op_Equality(c.Pt,r.Pt)&&c!==r;)c=c.Prev;var d=Math.abs(this.GetDx(r.Pt,c.Pt));for(c=r.Next;n.IntPoint.op_Equality(c.Pt,r.Pt)&&c!==r;)c=c.Next;var x=Math.abs(this.GetDx(r.Pt,c.Pt));for(c=a.Prev;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Prev;var T=Math.abs(this.GetDx(a.Pt,c.Pt));for(c=a.Next;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Next;var L=Math.abs(this.GetDx(a.Pt,c.Pt));return Math.max(d,x)===Math.max(T,L)&&Math.min(d,x)===Math.min(T,L)?this.Area(r)>0:d>=T&&d>=L||x>=T&&x>=L},n.Clipper.prototype.GetBottomPt=function(r){for(var a=null,c=r.Next;c!==r;)c.Pt.Y>r.Pt.Y?(r=c,a=null):c.Pt.Y===r.Pt.Y&&c.Pt.X<=r.Pt.X&&(c.Pt.X<r.Pt.X?(a=null,r=c):c.Next!==r&&c.Prev!==r&&(a=c)),c=c.Next;if(a!==null)for(;a!==c;)for(this.FirstIsBottomPt(c,a)||(r=a),a=a.Next;n.IntPoint.op_Inequality(a.Pt,r.Pt);)a=a.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,a){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),a.BottomPt===null&&(a.BottomPt=this.GetBottomPt(a.Pts));var c=r.BottomPt,d=a.BottomPt;return c.Pt.Y>d.Pt.Y?r:c.Pt.Y<d.Pt.Y?a:c.Pt.X<d.Pt.X?r:c.Pt.X>d.Pt.X||c.Next===c?a:d.Next===d||this.FirstIsBottomPt(c,d)?r:a},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,a){do if(r=r.FirstLeft,r===a)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var a=this.m_PolyOuts[r];a!==this.m_PolyOuts[a.Idx];)a=this.m_PolyOuts[a.Idx];return a},n.Clipper.prototype.AppendPolygon=function(r,a){var c=this.m_PolyOuts[r.OutIdx],d=this.m_PolyOuts[a.OutIdx],x;this.OutRec1RightOfOutRec2(c,d)?x=d:this.OutRec1RightOfOutRec2(d,c)?x=c:x=this.GetLowermostRec(c,d);var T=c.Pts,L=T.Prev,H=d.Pts,G=H.Prev;r.Side===n.EdgeSide.esLeft?a.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(H),H.Next=T,T.Prev=H,L.Next=G,G.Prev=L,c.Pts=G):(G.Next=T,T.Prev=G,H.Prev=L,L.Next=H,c.Pts=H):a.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(H),L.Next=G,G.Prev=L,H.Next=T,T.Prev=H):(L.Next=H,H.Prev=L,T.Prev=G,G.Next=T),c.BottomPt=null,x===d&&(d.FirstLeft!==c&&(c.FirstLeft=d.FirstLeft),c.IsHole=d.IsHole),d.Pts=null,d.BottomPt=null,d.FirstLeft=c;var ct=r.OutIdx,Dt=a.OutIdx;r.OutIdx=-1,a.OutIdx=-1;for(var wt=this.m_ActiveEdges;wt!==null;){if(wt.OutIdx===Dt){wt.OutIdx=ct,wt.Side=r.Side;break}wt=wt.NextInAEL}d.Idx=c.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var a,c;a=r;do c=a.Next,a.Next=a.Prev,a.Prev=c,a=c;while(a!==r)}},n.Clipper.SwapSides=function(r,a){var c=r.Side;r.Side=a.Side,a.Side=c},n.Clipper.SwapPolyIndexes=function(r,a){var c=r.OutIdx;r.OutIdx=a.OutIdx,a.OutIdx=c},n.Clipper.prototype.IntersectEdges=function(r,a,c){var d=r.OutIdx>=0,x=a.OutIdx>=0;if(n.use_xyz&&this.SetZ(c,r,a),n.use_lines&&(r.WindDelta===0||a.WindDelta===0)){if(r.WindDelta===0&&a.WindDelta===0)return;r.PolyTyp===a.PolyTyp&&r.WindDelta!==a.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?x&&(this.AddOutPt(r,c),d&&(r.OutIdx=-1)):d&&(this.AddOutPt(a,c),x&&(a.OutIdx=-1)):r.PolyTyp!==a.PolyTyp&&(r.WindDelta===0&&Math.abs(a.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||a.WindCnt2===0)?(this.AddOutPt(r,c),d&&(r.OutIdx=-1)):a.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(a,c),x&&(a.OutIdx=-1)));return}if(r.PolyTyp===a.PolyTyp)if(this.IsEvenOddFillType(r)){var T=r.WindCnt;r.WindCnt=a.WindCnt,a.WindCnt=T}else r.WindCnt+a.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=a.WindDelta,a.WindCnt-r.WindDelta===0?a.WindCnt=-a.WindCnt:a.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(a)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=a.WindDelta,this.IsEvenOddFillType(r)?a.WindCnt2=a.WindCnt2===0?1:0:a.WindCnt2-=r.WindDelta;var L,H,G,ct;r.PolyTyp===n.PolyType.ptSubject?(L=this.m_SubjFillType,G=this.m_ClipFillType):(L=this.m_ClipFillType,G=this.m_SubjFillType),a.PolyTyp===n.PolyType.ptSubject?(H=this.m_SubjFillType,ct=this.m_ClipFillType):(H=this.m_ClipFillType,ct=this.m_SubjFillType);var Dt,wt;switch(L){case n.PolyFillType.pftPositive:Dt=r.WindCnt;break;case n.PolyFillType.pftNegative:Dt=-r.WindCnt;break;default:Dt=Math.abs(r.WindCnt);break}switch(H){case n.PolyFillType.pftPositive:wt=a.WindCnt;break;case n.PolyFillType.pftNegative:wt=-a.WindCnt;break;default:wt=Math.abs(a.WindCnt);break}if(d&&x)Dt!==0&&Dt!==1||wt!==0&&wt!==1||r.PolyTyp!==a.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,a,c):(this.AddOutPt(r,c),this.AddOutPt(a,c),n.Clipper.SwapSides(r,a),n.Clipper.SwapPolyIndexes(r,a));else if(d)(wt===0||wt===1)&&(this.AddOutPt(r,c),n.Clipper.SwapSides(r,a),n.Clipper.SwapPolyIndexes(r,a));else if(x)(Dt===0||Dt===1)&&(this.AddOutPt(a,c),n.Clipper.SwapSides(r,a),n.Clipper.SwapPolyIndexes(r,a));else if((Dt===0||Dt===1)&&(wt===0||wt===1)){var Rt,re;switch(G){case n.PolyFillType.pftPositive:Rt=r.WindCnt2;break;case n.PolyFillType.pftNegative:Rt=-r.WindCnt2;break;default:Rt=Math.abs(r.WindCnt2);break}switch(ct){case n.PolyFillType.pftPositive:re=a.WindCnt2;break;case n.PolyFillType.pftNegative:re=-a.WindCnt2;break;default:re=Math.abs(a.WindCnt2);break}if(r.PolyTyp!==a.PolyTyp)this.AddLocalMinPoly(r,a,c);else if(Dt===1&&wt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:Rt>0&&re>0&&this.AddLocalMinPoly(r,a,c);break;case n.ClipType.ctUnion:Rt<=0&&re<=0&&this.AddLocalMinPoly(r,a,c);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&Rt>0&&re>0||r.PolyTyp===n.PolyType.ptSubject&&Rt<=0&&re<=0)&&this.AddLocalMinPoly(r,a,c);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,a,c);break}else n.Clipper.SwapSides(r,a)}},n.Clipper.prototype.DeleteFromSEL=function(r){var a=r.PrevInSEL,c=r.NextInSEL;a===null&&c===null&&r!==this.m_SortedEdges||(a!==null?a.NextInSEL=c:this.m_SortedEdges=c,c!==null&&(c.PrevInSEL=a),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,a){r.Bot.X<r.Top.X?(a.Left=r.Bot.X,a.Right=r.Top.X,a.Dir=n.Direction.dLeftToRight):(a.Left=r.Top.X,a.Right=r.Bot.X,a.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var a={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,a);for(var c=a.Dir,d=a.Left,x=a.Right,T=r.WindDelta===0,L=r,H=null;L.NextInLML!==null&&n.ClipperBase.IsHorizontal(L.NextInLML);)L=L.NextInLML;L.NextInLML===null&&(H=this.GetMaximaPair(L));var G=this.m_Maxima;if(G!==null)if(c===n.Direction.dLeftToRight){for(;G!==null&&G.X<=r.Bot.X;)G=G.Next;G!==null&&G.X>=L.Top.X&&(G=null)}else{for(;G.Next!==null&&G.Next.X<r.Bot.X;)G=G.Next;G.X<=L.Top.X&&(G=null)}for(var ct=null;;){for(var Dt=r===L,wt=this.GetNextInAEL(r,c);wt!==null;){if(G!==null)if(c===n.Direction.dLeftToRight)for(;G!==null&&G.X<wt.Curr.X;)r.OutIdx>=0&&!T&&this.AddOutPt(r,new n.IntPoint2(G.X,r.Bot.Y)),G=G.Next;else for(;G!==null&&G.X>wt.Curr.X;)r.OutIdx>=0&&!T&&this.AddOutPt(r,new n.IntPoint2(G.X,r.Bot.Y)),G=G.Prev;if(c===n.Direction.dLeftToRight&&wt.Curr.X>x||c===n.Direction.dRightToLeft&&wt.Curr.X<d||wt.Curr.X===r.Top.X&&r.NextInLML!==null&&wt.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!T){n.use_xyz&&(c===n.Direction.dLeftToRight?this.SetZ(wt.Curr,r,wt):this.SetZ(wt.Curr,wt,r)),ct=this.AddOutPt(r,wt.Curr);for(var Rt=this.m_SortedEdges;Rt!==null;){if(Rt.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Rt.Bot.X,Rt.Top.X)){var re=this.GetLastOutPt(Rt);this.AddJoin(re,ct,Rt.Top)}Rt=Rt.NextInSEL}this.AddGhostJoin(ct,r.Bot)}if(wt===H&&Dt){r.OutIdx>=0&&this.AddLocalMaxPoly(r,H,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(H);return}if(c===n.Direction.dLeftToRight){var ve=new n.IntPoint2(wt.Curr.X,r.Curr.Y);this.IntersectEdges(r,wt,ve)}else{var ve=new n.IntPoint2(wt.Curr.X,r.Curr.Y);this.IntersectEdges(wt,r,ve)}var le=this.GetNextInAEL(wt,c);this.SwapPositionsInAEL(r,wt),wt=le}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),a={Dir:c,Left:d,Right:x},this.GetHorzDirection(r,a),c=a.Dir,d=a.Left,x=a.Right}if(r.OutIdx>=0&&ct===null){ct=this.GetLastOutPt(r);for(var Rt=this.m_SortedEdges;Rt!==null;){if(Rt.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,Rt.Bot.X,Rt.Top.X)){var re=this.GetLastOutPt(Rt);this.AddJoin(re,ct,Rt.Top)}Rt=Rt.NextInSEL}this.AddGhostJoin(ct,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(ct=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var we=r.PrevInAEL,le=r.NextInAEL;if(we!==null&&we.Curr.X===r.Bot.X&&we.Curr.Y===r.Bot.Y&&we.WindDelta===0&&we.OutIdx>=0&&we.Curr.Y>we.Top.Y&&n.ClipperBase.SlopesEqual3(r,we,this.m_UseFullRange)){var re=this.AddOutPt(we,r.Bot);this.AddJoin(ct,re,r.Top)}else if(le!==null&&le.Curr.X===r.Bot.X&&le.Curr.Y===r.Bot.Y&&le.WindDelta!==0&&le.OutIdx>=0&&le.Curr.Y>le.Top.Y&&n.ClipperBase.SlopesEqual3(r,le,this.m_UseFullRange)){var re=this.AddOutPt(le,r.Bot);this.AddJoin(ct,re,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,a){return a===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,a){return r!==null&&r.Top.Y===a&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,a){return r.Top.Y===a&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var a=this.GetMaximaPair(r);return a===null||a.OutIdx===n.ClipperBase.Skip||a.NextInAEL===a.PrevInAEL&&!n.ClipperBase.IsHorizontal(a)?null:a},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var a=this.m_ActiveEdges;for(this.m_SortedEdges=a;a!==null;)a.PrevInSEL=a.PrevInAEL,a.NextInSEL=a.NextInAEL,a.Curr.X=n.Clipper.TopX(a,r),a=a.NextInAEL;for(var c=!0;c&&this.m_SortedEdges!==null;){for(c=!1,a=this.m_SortedEdges;a.NextInSEL!==null;){var d=a.NextInSEL,x=new n.IntPoint0;if(a.Curr.X>d.Curr.X){this.IntersectPoint(a,d,x),x.Y<r&&(x=new n.IntPoint2(n.Clipper.TopX(a,r),r));var T=new n.IntersectNode;T.Edge1=a,T.Edge2=d,T.Pt.X=x.X,T.Pt.Y=x.Y,n.use_xyz&&(T.Pt.Z=x.Z),this.m_IntersectList.push(T),this.SwapPositionsInSEL(a,d),c=!0}else a=d}if(a.PrevInSEL!==null)a.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,a){return a.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,a=0;a<r;a++){if(!this.EdgesAdjacent(this.m_IntersectList[a])){for(var c=a+1;c<r&&!this.EdgesAdjacent(this.m_IntersectList[c]);)c++;if(c===r)return!1;var d=this.m_IntersectList[a];this.m_IntersectList[a]=this.m_IntersectList[c],this.m_IntersectList[c]=d}this.SwapPositionsInSEL(this.m_IntersectList[a].Edge1,this.m_IntersectList[a].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,a=this.m_IntersectList.length;r<a;r++){var c=this.m_IntersectList[r];this.IntersectEdges(c.Edge1,c.Edge2,c.Pt),this.SwapPositionsInAEL(c.Edge1,c.Edge2)}this.m_IntersectList.length=0};var ye=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},Le=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},ce=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},Ce=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=ye:s.chromium?n.Clipper.Round=ce:s.safari?n.Clipper.Round=Ce:n.Clipper.Round=Le,n.Clipper.TopX=function(r,a){return a===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(a-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,a,c){c.X=0,c.Y=0;var d,x;if(r.Dx===a.Dx){c.Y=r.Curr.Y,c.X=n.Clipper.TopX(r,c.Y);return}if(r.Delta.X===0)c.X=r.Bot.X,n.ClipperBase.IsHorizontal(a)?c.Y=a.Bot.Y:(x=a.Bot.Y-a.Bot.X/a.Dx,c.Y=n.Clipper.Round(c.X/a.Dx+x));else if(a.Delta.X===0)c.X=a.Bot.X,n.ClipperBase.IsHorizontal(r)?c.Y=r.Bot.Y:(d=r.Bot.Y-r.Bot.X/r.Dx,c.Y=n.Clipper.Round(c.X/r.Dx+d));else{d=r.Bot.X-r.Bot.Y*r.Dx,x=a.Bot.X-a.Bot.Y*a.Dx;var T=(x-d)/(r.Dx-a.Dx);c.Y=n.Clipper.Round(T),Math.abs(r.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.Round(r.Dx*T+d):c.X=n.Clipper.Round(a.Dx*T+x)}if(c.Y<r.Top.Y||c.Y<a.Top.Y){if(r.Top.Y>a.Top.Y)return c.Y=r.Top.Y,c.X=n.Clipper.TopX(a,r.Top.Y),c.X<r.Top.X;c.Y=a.Top.Y,Math.abs(r.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.TopX(r,c.Y):c.X=n.Clipper.TopX(a,c.Y)}c.Y>r.Curr.Y&&(c.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(a.Dx)?c.X=n.Clipper.TopX(a,c.Y):c.X=n.Clipper.TopX(r,c.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var a=this.m_ActiveEdges;a!==null;){var c=this.IsMaxima(a,r);if(c){var d=this.GetMaximaPairEx(a);c=d===null||!n.ClipperBase.IsHorizontal(d)}if(c){this.StrictlySimple&&this.InsertMaxima(a.Top.X);var x=a.PrevInAEL;this.DoMaxima(a),x===null?a=this.m_ActiveEdges:a=x.NextInAEL}else{if(this.IsIntermediate(a,r)&&n.ClipperBase.IsHorizontal(a.NextInLML)?(a=this.UpdateEdgeIntoAEL(a),a.OutIdx>=0&&this.AddOutPt(a,a.Bot),this.AddEdgeToSEL(a)):(a.Curr.X=n.Clipper.TopX(a,r),a.Curr.Y=r),n.use_xyz&&(a.Top.Y===r?a.Curr.Z=a.Top.Z:a.Bot.Y===r?a.Curr.Z=a.Bot.Z:a.Curr.Z=0),this.StrictlySimple){var x=a.PrevInAEL;if(a.OutIdx>=0&&a.WindDelta!==0&&x!==null&&x.OutIdx>=0&&x.Curr.X===a.Curr.X&&x.WindDelta!==0){var T=new n.IntPoint1(a.Curr);n.use_xyz&&this.SetZ(T,x,a);var L=this.AddOutPt(x,T),H=this.AddOutPt(a,T);this.AddJoin(L,H,T)}}a=a.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,a=this.m_ActiveEdges;a!==null;){if(this.IsIntermediate(a,r)){var L=null;a.OutIdx>=0&&(L=this.AddOutPt(a,a.Top)),a=this.UpdateEdgeIntoAEL(a);var x=a.PrevInAEL,G=a.NextInAEL;if(x!==null&&x.Curr.X===a.Bot.X&&x.Curr.Y===a.Bot.Y&&L!==null&&x.OutIdx>=0&&x.Curr.Y===x.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,x.Curr,x.Top,this.m_UseFullRange)&&a.WindDelta!==0&&x.WindDelta!==0){var H=this.AddOutPt(ePrev2,a.Bot);this.AddJoin(L,H,a.Top)}else if(G!==null&&G.Curr.X===a.Bot.X&&G.Curr.Y===a.Bot.Y&&L!==null&&G.OutIdx>=0&&G.Curr.Y===G.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,G.Curr,G.Top,this.m_UseFullRange)&&a.WindDelta!==0&&G.WindDelta!==0){var H=this.AddOutPt(G,a.Bot);this.AddJoin(L,H,a.Top)}}a=a.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var a=this.GetMaximaPairEx(r);if(a===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var c=r.NextInAEL;c!==null&&c!==a;)this.IntersectEdges(r,c,r.Top),this.SwapPositionsInAEL(r,c),c=r.NextInAEL;r.OutIdx===-1&&a.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(a)):r.OutIdx>=0&&a.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,a,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(a)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),a.OutIdx>=0&&(this.AddOutPt(a,r.Top),a.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(a)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var a=0,c=r.length;a<c;a++)r[a].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var a=0,c=r;do a++,c=c.Next;while(c!==r);return a},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];if(d.Pts!==null){var x=d.Pts.Prev,T=this.PointCount(x);if(!(T<2)){for(var L=new Array(T),H=0;H<T;H++)L[H]=x.Pt,x=x.Prev;r.push(L)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a],x=this.PointCount(d.Pts);if(!(d.IsOpen&&x<2||!d.IsOpen&&x<3)){this.FixHoleLinkage(d);var T=new n.PolyNode;r.m_AllPolys.push(T),d.PolyNode=T,T.m_polygon.length=x;for(var L=d.Pts.Prev,H=0;H<x;H++)T.m_polygon[H]=L.Pt,L=L.Prev}}for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];d.PolyNode!==null&&(d.IsOpen?(d.PolyNode.IsOpen=!0,r.AddChild(d.PolyNode)):d.FirstLeft!==null&&d.FirstLeft.PolyNode!==null?d.FirstLeft.PolyNode.AddChild(d.PolyNode):r.AddChild(d.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var a=r.Pts,c=a.Prev;a!==c;)if(a=a.Next,n.IntPoint.op_Equality(a.Pt,a.Prev.Pt)){a===c&&(c=a.Prev);var d=a.Prev;d.Next=a.Next,a.Next.Prev=d,a=d}a===a.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var a=null;r.BottomPt=null;for(var c=r.Pts,d=this.PreserveCollinear||this.StrictlySimple;;){if(c.Prev===c||c.Prev===c.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(c.Pt,c.Next.Pt)||n.IntPoint.op_Equality(c.Pt,c.Prev.Pt)||n.ClipperBase.SlopesEqual4(c.Prev.Pt,c.Pt,c.Next.Pt,this.m_UseFullRange)&&(!d||!this.Pt2IsBetweenPt1AndPt3(c.Prev.Pt,c.Pt,c.Next.Pt)))a=null,c.Prev.Next=c.Next,c.Next.Prev=c.Prev,c=c.Prev;else{if(c===a)break;a===null&&(a=c),c=c.Next}}r.Pts=c},n.Clipper.prototype.DupOutPt=function(r,a){var c=new n.OutPt;return c.Pt.X=r.Pt.X,c.Pt.Y=r.Pt.Y,n.use_xyz&&(c.Pt.Z=r.Pt.Z),c.Idx=r.Idx,a?(c.Next=r.Next,c.Prev=r,r.Next.Prev=c,r.Next=c):(c.Prev=r.Prev,c.Next=r,r.Prev.Next=c,r.Prev=c),c},n.Clipper.prototype.GetOverlap=function(r,a,c,d,x){return r<a?c<d?(x.Left=Math.max(r,c),x.Right=Math.min(a,d)):(x.Left=Math.max(r,d),x.Right=Math.min(a,c)):c<d?(x.Left=Math.max(a,c),x.Right=Math.min(r,d)):(x.Left=Math.max(a,d),x.Right=Math.min(r,c)),x.Left<x.Right},n.Clipper.prototype.JoinHorz=function(r,a,c,d,x,T){var L=r.Pt.X>a.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,H=c.Pt.X>d.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(L===H)return!1;if(L===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=x.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===x.Y;)r=r.Next;T&&r.Pt.X!==x.X&&(r=r.Next),a=this.DupOutPt(r,!T),n.IntPoint.op_Inequality(a.Pt,x)&&(r=a,r.Pt.X=x.X,r.Pt.Y=x.Y,n.use_xyz&&(r.Pt.Z=x.Z),a=this.DupOutPt(r,!T))}else{for(;r.Next.Pt.X>=x.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===x.Y;)r=r.Next;!T&&r.Pt.X!==x.X&&(r=r.Next),a=this.DupOutPt(r,T),n.IntPoint.op_Inequality(a.Pt,x)&&(r=a,r.Pt.X=x.X,r.Pt.Y=x.Y,n.use_xyz&&(r.Pt.Z=x.Z),a=this.DupOutPt(r,T))}if(H===n.Direction.dLeftToRight){for(;c.Next.Pt.X<=x.X&&c.Next.Pt.X>=c.Pt.X&&c.Next.Pt.Y===x.Y;)c=c.Next;T&&c.Pt.X!==x.X&&(c=c.Next),d=this.DupOutPt(c,!T),n.IntPoint.op_Inequality(d.Pt,x)&&(c=d,c.Pt.X=x.X,c.Pt.Y=x.Y,n.use_xyz&&(c.Pt.Z=x.Z),d=this.DupOutPt(c,!T))}else{for(;c.Next.Pt.X>=x.X&&c.Next.Pt.X<=c.Pt.X&&c.Next.Pt.Y===x.Y;)c=c.Next;!T&&c.Pt.X!==x.X&&(c=c.Next),d=this.DupOutPt(c,T),n.IntPoint.op_Inequality(d.Pt,x)&&(c=d,c.Pt.X=x.X,c.Pt.Y=x.Y,n.use_xyz&&(c.Pt.Z=x.Z),d=this.DupOutPt(c,T))}return L===n.Direction.dLeftToRight===T?(r.Prev=c,c.Next=r,a.Next=d,d.Prev=a):(r.Next=c,c.Prev=r,a.Prev=d,d.Next=a),!0},n.Clipper.prototype.JoinPoints=function(r,a,c){var d=r.OutPt1,x=new n.OutPt,T=r.OutPt2,L=new n.OutPt,H=r.OutPt1.Pt.Y===r.OffPt.Y;if(H&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(a!==c)return!1;for(x=r.OutPt1.Next;x!==d&&n.IntPoint.op_Equality(x.Pt,r.OffPt);)x=x.Next;var G=x.Pt.Y>r.OffPt.Y;for(L=r.OutPt2.Next;L!==T&&n.IntPoint.op_Equality(L.Pt,r.OffPt);)L=L.Next;var ct=L.Pt.Y>r.OffPt.Y;return G===ct?!1:G?(x=this.DupOutPt(d,!1),L=this.DupOutPt(T,!0),d.Prev=T,T.Next=d,x.Next=L,L.Prev=x,r.OutPt1=d,r.OutPt2=x,!0):(x=this.DupOutPt(d,!0),L=this.DupOutPt(T,!1),d.Next=T,T.Prev=d,x.Prev=L,L.Next=x,r.OutPt1=d,r.OutPt2=x,!0)}else if(H){for(x=d;d.Prev.Pt.Y===d.Pt.Y&&d.Prev!==x&&d.Prev!==T;)d=d.Prev;for(;x.Next.Pt.Y===x.Pt.Y&&x.Next!==d&&x.Next!==T;)x=x.Next;if(x.Next===d||x.Next===T)return!1;for(L=T;T.Prev.Pt.Y===T.Pt.Y&&T.Prev!==L&&T.Prev!==x;)T=T.Prev;for(;L.Next.Pt.Y===L.Pt.Y&&L.Next!==T&&L.Next!==d;)L=L.Next;if(L.Next===T||L.Next===d)return!1;var Dt={Left:null,Right:null};if(!this.GetOverlap(d.Pt.X,x.Pt.X,T.Pt.X,L.Pt.X,Dt))return!1;var wt=Dt.Left,Rt=Dt.Right,re=new n.IntPoint0,ve;return d.Pt.X>=wt&&d.Pt.X<=Rt?(re.X=d.Pt.X,re.Y=d.Pt.Y,n.use_xyz&&(re.Z=d.Pt.Z),ve=d.Pt.X>x.Pt.X):T.Pt.X>=wt&&T.Pt.X<=Rt?(re.X=T.Pt.X,re.Y=T.Pt.Y,n.use_xyz&&(re.Z=T.Pt.Z),ve=T.Pt.X>L.Pt.X):x.Pt.X>=wt&&x.Pt.X<=Rt?(re.X=x.Pt.X,re.Y=x.Pt.Y,n.use_xyz&&(re.Z=x.Pt.Z),ve=x.Pt.X>d.Pt.X):(re.X=L.Pt.X,re.Y=L.Pt.Y,n.use_xyz&&(re.Z=L.Pt.Z),ve=L.Pt.X>T.Pt.X),r.OutPt1=d,r.OutPt2=T,this.JoinHorz(d,x,T,L,re,ve)}else{for(x=d.Next;n.IntPoint.op_Equality(x.Pt,d.Pt)&&x!==d;)x=x.Next;var le=x.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,x.Pt,r.OffPt,this.m_UseFullRange);if(le){for(x=d.Prev;n.IntPoint.op_Equality(x.Pt,d.Pt)&&x!==d;)x=x.Prev;if(x.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,x.Pt,r.OffPt,this.m_UseFullRange))return!1}for(L=T.Next;n.IntPoint.op_Equality(L.Pt,T.Pt)&&L!==T;)L=L.Next;var we=L.Pt.Y>T.Pt.Y||!n.ClipperBase.SlopesEqual4(T.Pt,L.Pt,r.OffPt,this.m_UseFullRange);if(we){for(L=T.Prev;n.IntPoint.op_Equality(L.Pt,T.Pt)&&L!==T;)L=L.Prev;if(L.Pt.Y>T.Pt.Y||!n.ClipperBase.SlopesEqual4(T.Pt,L.Pt,r.OffPt,this.m_UseFullRange))return!1}return x===d||L===T||x===L||a===c&&le===we?!1:le?(x=this.DupOutPt(d,!1),L=this.DupOutPt(T,!0),d.Prev=T,T.Next=d,x.Next=L,L.Prev=x,r.OutPt1=d,r.OutPt2=x,!0):(x=this.DupOutPt(d,!0),L=this.DupOutPt(T,!1),d.Next=T,T.Prev=d,x.Prev=L,L.Next=x,r.OutPt1=d,r.OutPt2=x,!0)}},n.Clipper.GetBounds=function(r){for(var a=0,c=r.length;a<c&&r[a].length===0;)a++;if(a===c)return new n.IntRect(0,0,0,0);var d=new n.IntRect;for(d.left=r[a][0].X,d.right=d.left,d.top=r[a][0].Y,d.bottom=d.top;a<c;a++)for(var x=0,T=r[a].length;x<T;x++)r[a][x].X<d.left?d.left=r[a][x].X:r[a][x].X>d.right&&(d.right=r[a][x].X),r[a][x].Y<d.top?d.top=r[a][x].Y:r[a][x].Y>d.bottom&&(d.bottom=r[a][x].Y);return d},n.Clipper.prototype.GetBounds2=function(r){var a=r,c=new n.IntRect;for(c.left=r.Pt.X,c.right=r.Pt.X,c.top=r.Pt.Y,c.bottom=r.Pt.Y,r=r.Next;r!==a;)r.Pt.X<c.left&&(c.left=r.Pt.X),r.Pt.X>c.right&&(c.right=r.Pt.X),r.Pt.Y<c.top&&(c.top=r.Pt.Y),r.Pt.Y>c.bottom&&(c.bottom=r.Pt.Y),r=r.Next;return c},n.Clipper.PointInPolygon=function(r,a){var c=0,d=a.length;if(d<3)return 0;for(var x=a[0],T=1;T<=d;++T){var L=T===d?a[0]:a[T];if(L.Y===r.Y&&(L.X===r.X||x.Y===r.Y&&L.X>r.X==x.X<r.X))return-1;if(x.Y<r.Y!=L.Y<r.Y){if(x.X>=r.X)if(L.X>r.X)c=1-c;else{var H=(x.X-r.X)*(L.Y-r.Y)-(L.X-r.X)*(x.Y-r.Y);if(H===0)return-1;H>0==L.Y>x.Y&&(c=1-c)}else if(L.X>r.X){var H=(x.X-r.X)*(L.Y-r.Y)-(L.X-r.X)*(x.Y-r.Y);if(H===0)return-1;H>0==L.Y>x.Y&&(c=1-c)}}x=L}return c},n.Clipper.prototype.PointInPolygon=function(r,a){var c=0,d=a,x=r.X,T=r.Y,L=a.Pt.X,H=a.Pt.Y;do{a=a.Next;var G=a.Pt.X,ct=a.Pt.Y;if(ct===T&&(G===x||H===T&&G>x==L<x))return-1;if(H<T!=ct<T){if(L>=x)if(G>x)c=1-c;else{var Dt=(L-x)*(ct-T)-(G-x)*(H-T);if(Dt===0)return-1;Dt>0==ct>H&&(c=1-c)}else if(G>x){var Dt=(L-x)*(ct-T)-(G-x)*(H-T);if(Dt===0)return-1;Dt>0==ct>H&&(c=1-c)}}L=G,H=ct}while(d!==a);return c},n.Clipper.prototype.Poly2ContainsPoly1=function(r,a){var c=r;do{var d=this.PointInPolygon(c.Pt,a);if(d>=0)return d>0;c=c.Next}while(c!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,a){for(var c,d,x=0,T=this.m_PolyOuts.length;x<T;x++)c=this.m_PolyOuts[x],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===r&&this.Poly2ContainsPoly1(c.Pts,a.Pts)&&(c.FirstLeft=a)},n.Clipper.prototype.FixupFirstLefts2=function(r,a){for(var c=a.FirstLeft,d,x,T=0,L=this.m_PolyOuts.length;T<L;T++)d=this.m_PolyOuts[T],!(d.Pts===null||d===a||d===r)&&(x=n.Clipper.ParseFirstLeft(d.FirstLeft),!(x!==c&&x!==r&&x!==a)&&(this.Poly2ContainsPoly1(d.Pts,r.Pts)?d.FirstLeft=r:this.Poly2ContainsPoly1(d.Pts,a.Pts)?d.FirstLeft=a:(d.FirstLeft===r||d.FirstLeft===a)&&(d.FirstLeft=c)))},n.Clipper.prototype.FixupFirstLefts3=function(r,a){for(var c,d,x=0,T=this.m_PolyOuts.length;x<T;x++)c=this.m_PolyOuts[x],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===r&&(c.FirstLeft=a)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,a=this.m_Joins.length;r<a;r++){var c=this.m_Joins[r],d=this.GetOutRec(c.OutPt1.Idx),x=this.GetOutRec(c.OutPt2.Idx);if(!(d.Pts===null||x.Pts===null)&&!(d.IsOpen||x.IsOpen)){var T;d===x?T=d:this.OutRec1RightOfOutRec2(d,x)?T=x:this.OutRec1RightOfOutRec2(x,d)?T=d:T=this.GetLowermostRec(d,x),this.JoinPoints(c,d,x)&&(d===x?(d.Pts=c.OutPt1,d.BottomPt=null,x=this.CreateOutRec(),x.Pts=c.OutPt2,this.UpdateOutPtIdxs(x),this.Poly2ContainsPoly1(x.Pts,d.Pts)?(x.IsHole=!d.IsHole,x.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts2(x,d),(x.IsHole^this.ReverseSolution)==this.Area$1(x)>0&&this.ReversePolyPtLinks(x.Pts)):this.Poly2ContainsPoly1(d.Pts,x.Pts)?(x.IsHole=d.IsHole,d.IsHole=!x.IsHole,x.FirstLeft=d.FirstLeft,d.FirstLeft=x,this.m_UsingPolyTree&&this.FixupFirstLefts2(d,x),(d.IsHole^this.ReverseSolution)==this.Area$1(d)>0&&this.ReversePolyPtLinks(d.Pts)):(x.IsHole=d.IsHole,x.FirstLeft=d.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(d,x))):(x.Pts=null,x.BottomPt=null,x.Idx=d.Idx,d.IsHole=T.IsHole,T===x&&(d.FirstLeft=x.FirstLeft),x.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts3(x,d)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var a=r.Pts;do a.Idx=r.Idx,a=a.Prev;while(a!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var a=this.m_PolyOuts[r++],c=a.Pts;if(!(c===null||a.IsOpen))do{for(var d=c.Next;d!==a.Pts;){if(n.IntPoint.op_Equality(c.Pt,d.Pt)&&d.Next!==c&&d.Prev!==c){var x=c.Prev,T=d.Prev;c.Prev=T,T.Next=c,d.Prev=x,x.Next=d,a.Pts=c;var L=this.CreateOutRec();L.Pts=d,this.UpdateOutPtIdxs(L),this.Poly2ContainsPoly1(L.Pts,a.Pts)?(L.IsHole=!a.IsHole,L.FirstLeft=a,this.m_UsingPolyTree&&this.FixupFirstLefts2(L,a)):this.Poly2ContainsPoly1(a.Pts,L.Pts)?(L.IsHole=a.IsHole,a.IsHole=!L.IsHole,L.FirstLeft=a.FirstLeft,a.FirstLeft=L,this.m_UsingPolyTree&&this.FixupFirstLefts2(a,L)):(L.IsHole=a.IsHole,L.FirstLeft=a.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(a,L)),d=c}d=d.Next}c=c.Next}while(c!==a.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var a=r.length;if(a<3)return 0;for(var c=0,d=0,x=a-1;d<a;++d)c+=(r[x].X+r[d].X)*(r[x].Y-r[d].Y),x=d;return-c*.5},n.Clipper.prototype.Area=function(r){var a=r;if(r===null)return 0;var c=0;do c=c+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==a);return c*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,a){var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPath(r,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.SimplifyPolygons=function(r,a){typeof a>"u"&&(a=n.PolyFillType.pftEvenOdd);var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPaths(r,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.DistanceSqrd=function(r,a){var c=r.X-a.X,d=r.Y-a.Y;return c*c+d*d},n.Clipper.DistanceFromLineSqrd=function(r,a,c){var d=a.Y-c.Y,x=c.X-a.X,T=d*a.X+x*a.Y;return T=d*r.X+x*r.Y-T,T*T/(d*d+x*x)},n.Clipper.SlopesNearCollinear=function(r,a,c,d){return Math.abs(r.X-a.X)>Math.abs(r.Y-a.Y)?r.X>a.X==r.X<c.X?n.Clipper.DistanceFromLineSqrd(r,a,c)<d:a.X>r.X==a.X<c.X?n.Clipper.DistanceFromLineSqrd(a,r,c)<d:n.Clipper.DistanceFromLineSqrd(c,r,a)<d:r.Y>a.Y==r.Y<c.Y?n.Clipper.DistanceFromLineSqrd(r,a,c)<d:a.Y>r.Y==a.Y<c.Y?n.Clipper.DistanceFromLineSqrd(a,r,c)<d:n.Clipper.DistanceFromLineSqrd(c,r,a)<d},n.Clipper.PointsAreClose=function(r,a,c){var d=r.X-a.X,x=r.Y-a.Y;return d*d+x*x<=c},n.Clipper.ExcludeOp=function(r){var a=r.Prev;return a.Next=r.Next,r.Next.Prev=a,a.Idx=0,a},n.Clipper.CleanPolygon=function(r,a){typeof a>"u"&&(a=1.415);var c=r.length;if(c===0)return new Array;for(var d=new Array(c),x=0;x<c;++x)d[x]=new n.OutPt;for(var x=0;x<c;++x)d[x].Pt=r[x],d[x].Next=d[(x+1)%c],d[x].Next.Prev=d[x],d[x].Idx=0;for(var T=a*a,L=d[0];L.Idx===0&&L.Next!==L.Prev;)n.Clipper.PointsAreClose(L.Pt,L.Prev.Pt,T)?(L=n.Clipper.ExcludeOp(L),c--):n.Clipper.PointsAreClose(L.Prev.Pt,L.Next.Pt,T)?(n.Clipper.ExcludeOp(L.Next),L=n.Clipper.ExcludeOp(L),c-=2):n.Clipper.SlopesNearCollinear(L.Prev.Pt,L.Pt,L.Next.Pt,T)?(L=n.Clipper.ExcludeOp(L),c--):(L.Idx=1,L=L.Next);c<3&&(c=0);for(var H=new Array(c),x=0;x<c;++x)H[x]=new n.IntPoint1(L.Pt),L=L.Next;return d=null,H},n.Clipper.CleanPolygons=function(r,a){for(var c=new Array(r.length),d=0,x=r.length;d<x;d++)c[d]=n.Clipper.CleanPolygon(r[d],a);return c},n.Clipper.Minkowski=function(r,a,c,d){var x=d?1:0,T=r.length,L=a.length,H=new Array;if(c)for(var G=0;G<L;G++){for(var ct=new Array(T),Dt=0,wt=r.length,Rt=r[Dt];Dt<wt;Dt++,Rt=r[Dt])ct[Dt]=new n.IntPoint2(a[G].X+Rt.X,a[G].Y+Rt.Y);H.push(ct)}else for(var G=0;G<L;G++){for(var ct=new Array(T),Dt=0,wt=r.length,Rt=r[Dt];Dt<wt;Dt++,Rt=r[Dt])ct[Dt]=new n.IntPoint2(a[G].X-Rt.X,a[G].Y-Rt.Y);H.push(ct)}for(var re=new Array,G=0;G<L-1+x;G++)for(var Dt=0;Dt<T;Dt++){var ve=new Array;ve.push(H[G%L][Dt%T]),ve.push(H[(G+1)%L][Dt%T]),ve.push(H[(G+1)%L][(Dt+1)%T]),ve.push(H[G%L][(Dt+1)%T]),n.Clipper.Orientation(ve)||ve.reverse(),re.push(ve)}return re},n.Clipper.MinkowskiSum=function(r,a,c){if(a[0]instanceof Array){for(var x=a,L=new n.Paths,T=new n.Clipper,H=0;H<x.length;++H){var G=n.Clipper.Minkowski(r,x[H],!0,c);if(T.AddPaths(G,n.PolyType.ptSubject,!0),c){var d=n.Clipper.TranslatePath(x[H],r[0]);T.AddPath(d,n.PolyType.ptClip,!0)}}return T.Execute(n.ClipType.ctUnion,L,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),L}else{var d=a,x=n.Clipper.Minkowski(r,d,!0,c),T=new n.Clipper;return T.AddPaths(x,n.PolyType.ptSubject,!0),T.Execute(n.ClipType.ctUnion,x,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),x}},n.Clipper.TranslatePath=function(r,a){for(var c=new n.Path,d=0;d<r.length;d++)c.push(new n.IntPoint2(r[d].X+a.X,r[d].Y+a.Y));return c},n.Clipper.MinkowskiDiff=function(r,a){var c=n.Clipper.Minkowski(r,a,!1,!0),d=new n.Clipper;return d.AddPaths(c,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),c},n.Clipper.PolyTreeToPaths=function(r){var a=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,a),a},n.Clipper.AddPolyNodeToPaths=function(r,a,c){var d=!0;switch(a){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:d=!r.IsOpen;break;default:break}r.m_polygon.length>0&&d&&c.push(r.m_polygon);for(var x=0,T=r.Childs(),L=T.length,H=T[x];x<L;x++,H=T[x])n.Clipper.AddPolyNodeToPaths(H,a,c)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var a=new n.Paths,c=0,d=r.ChildCount();c<d;c++)r.Childs()[c].IsOpen&&a.push(r.Childs()[c].m_polygon);return a},n.Clipper.ClosedPathsFromPolyTree=function(r){var a=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,a),a},fe(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,a){typeof r>"u"&&(r=2),typeof a>"u"&&(a=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=a,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,a,c){var d=r.length-1;if(!(d<0)){var x=new n.PolyNode;if(x.m_jointype=a,x.m_endtype=c,c===n.EndType.etClosedLine||c===n.EndType.etClosedPolygon)for(;d>0&&n.IntPoint.op_Equality(r[0],r[d]);)d--;x.m_polygon.push(r[0]);for(var T=0,L=0,H=1;H<=d;H++)n.IntPoint.op_Inequality(x.m_polygon[T],r[H])&&(T++,x.m_polygon.push(r[H]),(r[H].Y>x.m_polygon[L].Y||r[H].Y===x.m_polygon[L].Y&&r[H].X<x.m_polygon[L].X)&&(L=T));if(!(c===n.EndType.etClosedPolygon&&T<2)&&(this.m_polyNodes.AddChild(x),c===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,L);else{var G=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(x.m_polygon[L].Y>G.Y||x.m_polygon[L].Y===G.Y&&x.m_polygon[L].X<G.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,L))}}},n.ClipperOffset.prototype.AddPaths=function(r,a,c){for(var d=0,x=r.length;d<x;d++)this.AddPath(r[d],a,c)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var a=this.m_polyNodes.Childs()[r];(a.m_endtype===n.EndType.etClosedPolygon||a.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(a.m_polygon))&&a.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var a=this.m_polyNodes.Childs()[r];a.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(a.m_polygon)&&a.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,a){var c=a.X-r.X,d=a.Y-r.Y;if(c===0&&d===0)return new n.DoublePoint2(0,0);var x=1/Math.sqrt(c*c+d*d);return c*=x,d*=x,new n.DoublePoint2(d,-c)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];c.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(c.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var d;this.ArcTolerance<=0?d=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?d=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:d=this.ArcTolerance;var x=3.14159265358979/Math.acos(1-d/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/x),this.m_cos=Math.cos(n.ClipperOffset.two_pi/x),this.m_StepsPerRad=x/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];this.m_srcPoly=c.m_polygon;var T=this.m_srcPoly.length;if(!(T===0||r<=0&&(T<3||c.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,T===1){if(c.m_jointype===n.JoinType.jtRound)for(var L=1,H=0,G=1;G<=x;G++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+L*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+H*r)));var ct=L;L=L*this.m_cos-this.m_sin*H,H=ct*this.m_sin+H*this.m_cos}else for(var L=-1,H=-1,G=0;G<4;++G)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+L*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+H*r))),L<0?L=1:H<0?H=1:L=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var G=0;G<T-1;G++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[G],this.m_srcPoly[G+1]));if(c.m_endtype===n.EndType.etClosedLine||c.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[T-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[T-2])),c.m_endtype===n.EndType.etClosedPolygon){for(var Dt=T-1,G=0;G<T;G++)Dt=this.OffsetPoint(G,Dt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(c.m_endtype===n.EndType.etClosedLine){for(var Dt=T-1,G=0;G<T;G++)Dt=this.OffsetPoint(G,Dt,c.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var wt=this.m_normals[T-1],G=T-1;G>0;G--)this.m_normals[G]=new n.DoublePoint2(-this.m_normals[G-1].X,-this.m_normals[G-1].Y);this.m_normals[0]=new n.DoublePoint2(-wt.X,-wt.Y),Dt=0;for(var G=T-1;G>=0;G--)Dt=this.OffsetPoint(G,Dt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var Dt=0,G=1;G<T-1;++G)Dt=this.OffsetPoint(G,Dt,c.m_jointype);var Rt;if(c.m_endtype===n.EndType.etOpenButt){var G=T-1;Rt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[G].X+this.m_normals[G].X*r),n.ClipperOffset.Round(this.m_srcPoly[G].Y+this.m_normals[G].Y*r)),this.m_destPoly.push(Rt),Rt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[G].X-this.m_normals[G].X*r),n.ClipperOffset.Round(this.m_srcPoly[G].Y-this.m_normals[G].Y*r)),this.m_destPoly.push(Rt)}else{var G=T-1;Dt=T-2,this.m_sinA=0,this.m_normals[G]=new n.DoublePoint2(-this.m_normals[G].X,-this.m_normals[G].Y),c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(G,Dt):this.DoRound(G,Dt)}for(var G=T-1;G>0;G--)this.m_normals[G]=new n.DoublePoint2(-this.m_normals[G-1].X,-this.m_normals[G-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),Dt=T-1;for(var G=Dt-1;G>0;--G)Dt=this.OffsetPoint(G,Dt,c.m_jointype);c.m_endtype===n.EndType.etOpenButt?(Rt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(Rt),Rt=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(Rt)):(Dt=1,this.m_sinA=0,c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,a=r[0]instanceof n.PolyTree;if(a){var c=r[0],d=r[1];c.Clear(),this.FixOrientations(),this.DoOffset(d);var x=new n.Clipper(0);if(x.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)x.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var T=n.Clipper.GetBounds(this.m_destPolys),L=new n.Path;if(L.push(new n.IntPoint2(T.left-10,T.bottom+10)),L.push(new n.IntPoint2(T.right+10,T.bottom+10)),L.push(new n.IntPoint2(T.right+10,T.top-10)),L.push(new n.IntPoint2(T.left-10,T.top-10)),x.AddPath(L,n.PolyType.ptSubject,!0),x.ReverseSolution=!0,x.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.ChildCount()===1&&c.Childs()[0].ChildCount()>0){var H=c.Childs()[0];c.Childs()[0]=H.Childs()[0],c.Childs()[0].m_Parent=c;for(var G=1;G<H.ChildCount();G++)c.AddChild(H.Childs()[G])}else c.Clear()}}else{var c=r[0],d=r[1];n.Clear(c),this.FixOrientations(),this.DoOffset(d);var x=new n.Clipper(0);if(x.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)x.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var T=n.Clipper.GetBounds(this.m_destPolys),L=new n.Path;L.push(new n.IntPoint2(T.left-10,T.bottom+10)),L.push(new n.IntPoint2(T.right+10,T.bottom+10)),L.push(new n.IntPoint2(T.right+10,T.top-10)),L.push(new n.IntPoint2(T.left-10,T.top-10)),x.AddPath(L,n.PolyType.ptSubject,!0),x.ReverseSolution=!0,x.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.length>0&&c.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,a,c){if(this.m_sinA=this.m_normals[a].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[a].Y,Math.abs(this.m_sinA*this.m_delta)<1){var d=this.m_normals[a].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[a].Y;if(d>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[a].Y*this.m_delta))),a}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[a].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(c){case n.JoinType.jtMiter:{var x=1+(this.m_normals[r].X*this.m_normals[a].X+this.m_normals[r].Y*this.m_normals[a].Y);x>=this.m_miterLim?this.DoMiter(r,a,x):this.DoSquare(r,a);break}case n.JoinType.jtSquare:this.DoSquare(r,a);break;case n.JoinType.jtRound:this.DoRound(r,a);break}return a=r,a},n.ClipperOffset.prototype.DoSquare=function(r,a){var c=Math.tan(Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[r].X+this.m_normals[a].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[a].X-this.m_normals[a].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[a].Y+this.m_normals[a].X*c)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*c))))},n.ClipperOffset.prototype.DoMiter=function(r,a,c){var d=this.m_delta/c;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[a].X+this.m_normals[r].X)*d),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[a].Y+this.m_normals[r].Y)*d)))},n.ClipperOffset.prototype.DoRound=function(r,a){for(var c=Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[r].X+this.m_normals[a].Y*this.m_normals[r].Y),d=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(c))),1),x=this.m_normals[a].X,T=this.m_normals[a].Y,L,H=0;H<d;++H)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+x*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+T*this.m_delta))),L=x,x=x*this.m_cos-this.m_sin*T,T=L*this.m_sin+T*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(a){alert(a.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,a){return a||(a=1),n.Clipper.Area(r)/(a*a)},n.JS.AreaOfPolygons=function(r,a){a||(a=1);for(var c=0,d=0;d<r.length;d++)c+=n.Clipper.Area(r[d]);return c/(a*a)},n.JS.BoundsOfPath=function(r,a){return n.JS.BoundsOfPaths([r],a)},n.JS.BoundsOfPaths=function(r,a){a||(a=1);var c=n.Clipper.GetBounds(r);return c.left/=a,c.bottom/=a,c.right/=a,c.top/=a,c},n.JS.Clean=function(d,a){if(!(d instanceof Array))return[];var c=d[0]instanceof Array,d=n.JS.Clone(d);if(typeof a!="number"||a===null)return n.Error("Delta is not a number in Clean()."),d;if(d.length===0||d.length===1&&d[0].length===0||a<0)return d;c||(d=[d]);for(var x=d.length,T,L,H,G,ct,Dt,wt,Rt=[],re=0;re<x;re++)if(L=d[re],T=L.length,T!==0){if(T<3){H=L,Rt.push(H);continue}for(H=L,G=a*a,ct=L[0],Dt=1,wt=1;wt<T;wt++)(L[wt].X-ct.X)*(L[wt].X-ct.X)+(L[wt].Y-ct.Y)*(L[wt].Y-ct.Y)<=G||(H[Dt]=L[wt],ct=L[wt],Dt++);ct=L[Dt-1],(L[0].X-ct.X)*(L[0].X-ct.X)+(L[0].Y-ct.Y)*(L[0].Y-ct.Y)<=G&&Dt--,Dt<T&&H.splice(Dt,T-Dt),H.length&&Rt.push(H)}return!c&&Rt.length?Rt=Rt[0]:!c&&Rt.length===0?Rt=[]:c&&Rt.length===0&&(Rt=[[]]),Rt},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var a=r[0]instanceof Array;a||(r=[r]);var c=r.length,d,x,T,L,H=new Array(c);for(x=0;x<c;x++){for(d=r[x].length,L=new Array(d),T=0;T<d;T++)L[T]={X:r[x][T].X,Y:r[x][T].Y};H[x]=L}return a||(H=H[0]),H},n.JS.Lighten=function(r,a){if(!(r instanceof Array))return[];if(typeof a!="number"||a===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||a<0)return n.JS.Clone(r);var c=r[0]instanceof Array;c||(r=[r]);var d,x,T,L,H,G,ct,Dt,wt,Rt,re,ve,le,we,Ye,En,Ps,Bd=r.length,zd=a*a,Cs=[];for(d=0;d<Bd;d++)if(T=r[d],G=T.length,G!==0){for(L=0;L<1e6;L++){for(H=[],G=T.length,T[G-1].X!==T[0].X||T[G-1].Y!==T[0].Y?(ve=1,T.push({X:T[0].X,Y:T[0].Y}),G=T.length):ve=0,re=[],x=0;x<G-2;x++)ct=T[x],wt=T[x+1],Dt=T[x+2],En=ct.X,Ps=ct.Y,le=Dt.X-En,we=Dt.Y-Ps,(le!==0||we!==0)&&(Ye=((wt.X-En)*le+(wt.Y-Ps)*we)/(le*le+we*we),Ye>1?(En=Dt.X,Ps=Dt.Y):Ye>0&&(En+=le*Ye,Ps+=we*Ye)),le=wt.X-En,we=wt.Y-Ps,Rt=le*le+we*we,Rt<=zd&&(re[x+1]=1,x++);for(H.push({X:T[0].X,Y:T[0].Y}),x=1;x<G-1;x++)re[x]||H.push({X:T[x].X,Y:T[x].Y});if(H.push({X:T[G-1].X,Y:T[G-1].Y}),ve&&T.pop(),re.length)T=H;else break}G=H.length,H[G-1].X===H[0].X&&H[G-1].Y===H[0].Y&&H.pop(),H.length>2&&Cs.push(H)}return c||(Cs=Cs[0]),typeof Cs>"u"&&(Cs=[]),Cs},n.JS.PerimeterOfPath=function(r,a,c){if(typeof r>"u")return 0;var d=Math.sqrt,x=0,T,L,H=0,G=0,ct=0,Dt=0,wt=r.length;if(wt<2)return 0;for(a&&(r[wt]=r[0],wt++);--wt;)T=r[wt],H=T.X,G=T.Y,L=r[wt-1],ct=L.X,Dt=L.Y,x+=d((H-ct)*(H-ct)+(G-Dt)*(G-Dt));return a&&r.pop(),x/c},n.JS.PerimeterOfPaths=function(r,a,c){c||(c=1);for(var d=0,x=0;x<r.length;x++)d+=n.JS.PerimeterOfPath(r[x],a,c);return d},n.JS.ScaleDownPath=function(r,a){var c,d;for(a||(a=1),c=r.length;c--;)d=r[c],d.X=d.X/a,d.Y=d.Y/a},n.JS.ScaleDownPaths=function(r,a){var c,d,x;for(a||(a=1),c=r.length;c--;)for(d=r[c].length;d--;)x=r[c][d],x.X=x.X/a,x.Y=x.Y/a},n.JS.ScaleUpPath=function(r,a){var c,d,x=Math.round;for(a||(a=1),c=r.length;c--;)d=r[c],d.X=x(d.X*a),d.Y=x(d.Y*a)},n.JS.ScaleUpPaths=function(r,a){var c,d,x,T=Math.round;for(a||(a=1),c=r.length;c--;)for(d=r[c].length;d--;)x=r[c][d],x.X=T(x.X*a),x.Y=T(x.Y*a)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,a){var c=new n.ExPolygon;c.outer=r.Contour();var d=r.Childs(),x=d.length;c.holes=new Array(x);var T,L,H,G,ct,Dt;for(H=0;H<x;H++)for(T=d[H],c.holes[H]=T.Contour(),G=0,ct=T.Childs(),Dt=ct.length;G<Dt;G++)L=ct[G],n.JS.AddOuterPolyNodeToExPolygons(L,a);a.push(c)},n.JS.ExPolygonsToPaths=function(r){var a,c,d,x,T=new n.Paths;for(a=0,d=r.length;a<d;a++)for(T.push(r[a].outer),c=0,x=r[a].holes.length;c<x;c++)T.push(r[a].holes[c]);return T},n.JS.PolyTreeToExPolygons=function(r){var a=new n.ExPolygons,c,d,x,T;for(d=0,x=r.Childs(),T=x.length;d<T;d++)c=x[d],n.JS.AddOuterPolyNodeToExPolygons(c,a);return a}})()});var Yi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},qi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fu=0,Jc=1,Uu=2;var fs=1,Bu=2,ar=3,ci=0,ln=1,cn=2,Ei=0,lr=1,$c=2,Kc=3,jc=4,qa=5;var ds=100,zu=101,ku=102,Gu=103,Vu=104,Hu=200,ps=201,Xu=202,Wu=203,Qc=204,th=205,Yu=206,qu=207,Zu=208,Ju=209,$u=210,Ku=211,ju=212,Qu=213,tf=214,pa=0,ma=1,ga=2,Ws=3,_a=4,xa=5,ya=6,va=7,Za=0,ef=1,nf=2,hi=0,eh=1,nh=2,ih=3,sh=4,rh=5,oh=6,co=7;var ah=300,Pi=301,Zi=302,ho=303,uo=304,zi=1e3,ni=1001,Ma=1002,Ke=1003,Ja=1004;var lh=1005;var _n=1006,sf=1007;var ms=1008;var bn=1009,ch=1010,hh=1011,cr=1012,$a=1013,jn=1014,Tn=1015,Fn=1016,Ka=1017,ja=1018,gs=1020,uh=35902,fh=35899,dh=1021,ph=1022,Qn=1023,si=1026,ui=1027,Qa=1028,tl=1029,Ji=1030,el=1031;var nl=1033,fo=33776,po=33777,mo=33778,go=33779,il=35840,sl=35841,rl=35842,ol=35843,al=36196,ll=37492,cl=37496,hl=37488,ul=37489,_o=37490,fl=37491,dl=37808,pl=37809,ml=37810,gl=37811,_l=37812,xl=37813,yl=37814,vl=37815,Ml=37816,Sl=37817,bl=37818,Tl=37819,wl=37820,Al=37821,El=36492,Pl=36494,Cl=36495,Il=36283,Rl=36284,xo=36285,Ll=36286;var Dr=2300,Sa=2301,fa=2302,Uc=2303,Bc=2400,zc=2401,kc=2402;var rf=3200;var yo=0,of=1,Ci="",tn="srgb",Nr="srgb-linear",Or="linear",Ge="srgb";var da=7680;var af=519,lf=512,cf=513,hf=514,mh=515,uf=516,ff=517,gh=518,_h=519,df=35044;var xh="300 es",zn=2e3,Ys=2001;function qd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Zd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zd.Float16Array=Float16Array);function Jd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pf(){let n=Fr("canvas");return n.style.display="block",n}var Qh={},qs=null;function yh(...n){let t="THREE."+n.shift();qs?qs("log",t,...n):console.log(t,...n)}function mf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Me(...n){n=mf(n);let t="THREE."+n.shift();if(qs)qs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function xe(...n){n=mf(n);let t="THREE."+n.shift();if(qs)qs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ii(...n){let t=n.join(" ");t in Qh||(Qh[t]=!0,Me(...n))}function gf(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}var _f={[pa]:pa,[ga]:ya,[_a]:_a,[Ws]:xa,[ma]:ma,[ya]:ga,[va]:va,[xa]:Ws},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,l=s.length;o<l;o++)s[o].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tu=1234567,Cr=Math.PI/180,Zs=180/Math.PI;function _s(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function Pe(n,t,e){return Math.max(t,Math.min(e,n))}function vh(n,t){return(n%t+t)%t}function $d(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Kd(n,t,e){return n!==t?(e-n)/(t-n):0}function Ir(n,t,e){return(1-e)*n+e*t}function jd(n,t,e,i){return Ir(n,t,1-Math.exp(-e*i))}function Qd(n,t=1){return t-Math.abs(vh(n,t*2)-t)}function tp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ep(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function np(n,t){return n+Math.floor(Math.random()*(t-n+1))}function ip(n,t){return n+Math.random()*(t-n)}function sp(n){return n*(.5-Math.random())}function rp(n){n!==void 0&&(tu=n);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function op(n){return n*Cr}function ap(n){return n*Zs}function lp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cp(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function vo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hp(n,t,e,i,s){let o=Math.cos,l=Math.sin,h=o(e/2),u=l(e/2),f=o((t+i)/2),p=l((t+i)/2),g=o((t-i)/2),m=l((t-i)/2),_=o((i-t)/2),y=l((i-t)/2);switch(s){case"XYX":n.set(h*p,u*g,u*m,h*f);break;case"YZY":n.set(u*m,h*p,u*g,h*f);break;case"ZXZ":n.set(u*g,u*m,h*p,h*f);break;case"XZX":n.set(h*p,u*y,u*_,h*f);break;case"YXY":n.set(u*_,h*p,u*y,h*f);break;case"ZYZ":n.set(u*y,u*_,h*p,h*f);break;default:Me("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function yf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Dl={DEG2RAD:Cr,RAD2DEG:Zs,generateUUID:_s,clamp:Pe,euclideanModulo:vh,mapLinear:$d,inverseLerp:Kd,lerp:Ir,damp:jd,pingpong:Qd,smoothstep:tp,smootherstep:ep,randInt:np,randFloat:ip,randFloatSpread:sp,seededRandom:rp,degToRad:op,radToDeg:ap,isPowerOfTwo:lp,ceilPowerOfTwo:cp,floorPowerOfTwo:vo,setQuaternionFromProperEuler:hp,normalize:yf,denormalize:xf},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,l=this.y-t.y;return this.x=o*i-l*s+t.x,this.y=o*s+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,l,h){let u=i[s+0],f=i[s+1],p=i[s+2],g=i[s+3],m=o[l+0],_=o[l+1],y=o[l+2],b=o[l+3];if(g!==b||u!==m||f!==_||p!==y){let M=u*m+f*_+p*y+g*b;M<0&&(m=-m,_=-_,y=-y,b=-b,M=-M);let S=1-h;if(M<.9995){let A=Math.acos(M),I=Math.sin(A);S=Math.sin(S*A)/I,h=Math.sin(h*A)/I,u=u*S+m*h,f=f*S+_*h,p=p*S+y*h,g=g*S+b*h}else{u=u*S+m*h,f=f*S+_*h,p=p*S+y*h,g=g*S+b*h;let A=1/Math.sqrt(u*u+f*f+p*p+g*g);u*=A,f*=A,p*=A,g*=A}}t[e]=u,t[e+1]=f,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,o,l){let h=i[s],u=i[s+1],f=i[s+2],p=i[s+3],g=o[l],m=o[l+1],_=o[l+2],y=o[l+3];return t[e]=h*y+p*g+u*_-f*m,t[e+1]=u*y+p*m+f*g-h*_,t[e+2]=f*y+p*_+h*m-u*g,t[e+3]=p*y-h*g-u*m-f*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,l=t._order,h=Math.cos,u=Math.sin,f=h(i/2),p=h(s/2),g=h(o/2),m=u(i/2),_=u(s/2),y=u(o/2);switch(l){case"XYZ":this._x=m*p*g+f*_*y,this._y=f*_*g-m*p*y,this._z=f*p*y+m*_*g,this._w=f*p*g-m*_*y;break;case"YXZ":this._x=m*p*g+f*_*y,this._y=f*_*g-m*p*y,this._z=f*p*y-m*_*g,this._w=f*p*g+m*_*y;break;case"ZXY":this._x=m*p*g-f*_*y,this._y=f*_*g+m*p*y,this._z=f*p*y+m*_*g,this._w=f*p*g-m*_*y;break;case"ZYX":this._x=m*p*g-f*_*y,this._y=f*_*g+m*p*y,this._z=f*p*y-m*_*g,this._w=f*p*g+m*_*y;break;case"YZX":this._x=m*p*g+f*_*y,this._y=f*_*g+m*p*y,this._z=f*p*y-m*_*g,this._w=f*p*g-m*_*y;break;case"XZY":this._x=m*p*g-f*_*y,this._y=f*_*g-m*p*y,this._z=f*p*y+m*_*g,this._w=f*p*g+m*_*y;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],l=e[1],h=e[5],u=e[9],f=e[2],p=e[6],g=e[10],m=i+h+g;if(m>0){let _=.5/Math.sqrt(m+1);this._w=.25/_,this._x=(p-u)*_,this._y=(o-f)*_,this._z=(l-s)*_}else if(i>h&&i>g){let _=2*Math.sqrt(1+i-h-g);this._w=(p-u)/_,this._x=.25*_,this._y=(s+l)/_,this._z=(o+f)/_}else if(h>g){let _=2*Math.sqrt(1+h-i-g);this._w=(o-f)/_,this._x=(s+l)/_,this._y=.25*_,this._z=(u+p)/_}else{let _=2*Math.sqrt(1+g-i-h);this._w=(l-s)/_,this._x=(o+f)/_,this._y=(u+p)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,l=t._w,h=e._x,u=e._y,f=e._z,p=e._w;return this._x=i*p+l*h+s*f-o*u,this._y=s*p+l*u+o*h-i*f,this._z=o*p+l*f+i*u-s*h,this._w=l*p-i*h-s*u-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,l=t._w,h=this.dot(t);h<0&&(i=-i,s=-s,o=-o,l=-l,h=-h);let u=1-e;if(h<.9995){let f=Math.acos(h),p=Math.sin(f);u=Math.sin(u*f)/p,e=Math.sin(e*f)/p,this._x=this._x*u+i*e,this._y=this._y*u+s*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this._onChangeCallback()}else this._x=this._x*u+i*e,this._y=this._y*u+s*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,l=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*l,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*l,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,l=t.y,h=t.z,u=t.w,f=2*(l*s-h*i),p=2*(h*e-o*s),g=2*(o*i-l*e);return this.x=e+u*f+l*g-h*p,this.y=i+u*p+h*f-o*g,this.z=s+u*g+o*p-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,l=e.x,h=e.y,u=e.z;return this.x=s*u-o*h,this.y=o*l-i*u,this.z=i*h-s*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fc=new W,eu=new xn,Ee=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,o,l,h,u,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,l,h,u,f)}set(t,e,i,s,o,l,h,u,f){let p=this.elements;return p[0]=t,p[1]=s,p[2]=h,p[3]=e,p[4]=o,p[5]=u,p[6]=i,p[7]=l,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,l=i[0],h=i[3],u=i[6],f=i[1],p=i[4],g=i[7],m=i[2],_=i[5],y=i[8],b=s[0],M=s[3],S=s[6],A=s[1],I=s[4],C=s[7],N=s[2],P=s[5],v=s[8];return o[0]=l*b+h*A+u*N,o[3]=l*M+h*I+u*P,o[6]=l*S+h*C+u*v,o[1]=f*b+p*A+g*N,o[4]=f*M+p*I+g*P,o[7]=f*S+p*C+g*v,o[2]=m*b+_*A+y*N,o[5]=m*M+_*I+y*P,o[8]=m*S+_*C+y*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],l=t[4],h=t[5],u=t[6],f=t[7],p=t[8];return e*l*p-e*h*f-i*o*p+i*h*u+s*o*f-s*l*u}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],l=t[4],h=t[5],u=t[6],f=t[7],p=t[8],g=p*l-h*f,m=h*u-p*o,_=f*o-l*u,y=e*g+i*m+s*_;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=g*b,t[1]=(s*f-p*i)*b,t[2]=(h*i-s*l)*b,t[3]=m*b,t[4]=(p*e-s*u)*b,t[5]=(s*o-h*e)*b,t[6]=_*b,t[7]=(i*u-f*e)*b,t[8]=(l*e-i*o)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,l,h){let u=Math.cos(o),f=Math.sin(o);return this.set(i*u,i*f,-i*(u*l+f*h)+l+t,-s*f,s*u,-s*(-f*l+u*h)+h+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dc.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dc.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dc=new Ee,nu=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function up(){let n={enabled:!0,workingColorSpace:Nr,spaces:{},convert:function(s,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Ge&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Ge&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,l){return s.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nr]:{primaries:t,whitePoint:i,transfer:Or,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:i,transfer:Ge,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var De=up();function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Is===void 0&&(Is=Fr("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Is}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let l=0;l<o.length;l++)o[l]=bi(o[l]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(bi(e[i]/255)*255):e[i]=bi(e[i]);return{data:e,width:t.width,height:t.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fp=0,Js=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let l=0,h=s.length;l<h;l++)s[l].isDataTexture?o.push(pc(s[l].image)):o.push(pc(s[l]))}else o=pc(s);i.url=o}return e||(t.images[this.uuid]=i),i}};function pc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ba.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}var dp=0,mc=new W,yn=class n extends Jn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ni,s=ni,o=_n,l=ms,h=Qn,u=bn,f=n.DEFAULT_ANISOTROPY,p=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=_s(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=u,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mc).x}get height(){return this.source.getSize(mc).y}get depth(){return this.source.getSize(mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=ah;yn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*s+l[12]*o,this.y=l[1]*e+l[5]*i+l[9]*s+l[13]*o,this.z=l[2]*e+l[6]*i+l[10]*s+l[14]*o,this.w=l[3]*e+l[7]*i+l[11]*s+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Pe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,u=t.elements,f=u[0],p=u[4],g=u[8],m=u[1],_=u[5],y=u[9],b=u[2],M=u[6],S=u[10];if(Math.abs(p-m)<.01&&Math.abs(g-b)<.01&&Math.abs(y-M)<.01){if(Math.abs(p+m)<.1&&Math.abs(g+b)<.1&&Math.abs(y+M)<.1&&Math.abs(f+_+S-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(f+1)/2,C=(_+1)/2,N=(S+1)/2,P=(p+m)/4,v=(g+b)/4,w=(y+M)/4;return I>C&&I>N?I<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(I),s=P/i,o=v/i):C>N?C<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(C),i=P/s,o=w/s):N<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),i=v/o,s=w/o),this.set(i,s,o,e),this}let A=Math.sqrt((M-y)*(M-y)+(g-b)*(g-b)+(m-p)*(m-p));return Math.abs(A)<.001&&(A=1),this.x=(M-y)/A,this.y=(g-b)/A,this.z=(m-p)/A,this.w=Math.acos((f+_+S-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Jn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=new yn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++){let h=this.textures[o],u=h.images?h.images[0]:h.image;u.width=t,u.height=e,u.depth=i,h.isData3DTexture!==!0&&(h.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Js(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},an=class extends Ta{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ur=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,o,l,h,u,f,p,g,m,_,y,b,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,l,h,u,f,p,g,m,_,y,b,M)}set(t,e,i,s,o,l,h,u,f,p,g,m,_,y,b,M){let S=this.elements;return S[0]=t,S[4]=e,S[8]=i,S[12]=s,S[1]=o,S[5]=l,S[9]=h,S[13]=u,S[2]=f,S[6]=p,S[10]=g,S[14]=m,S[3]=_,S[7]=y,S[11]=b,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),o=1/Rs.setFromMatrixColumn(t,1).length(),l=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,l=Math.cos(i),h=Math.sin(i),u=Math.cos(s),f=Math.sin(s),p=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let m=l*p,_=l*g,y=h*p,b=h*g;e[0]=u*p,e[4]=-u*g,e[8]=f,e[1]=_+y*f,e[5]=m-b*f,e[9]=-h*u,e[2]=b-m*f,e[6]=y+_*f,e[10]=l*u}else if(t.order==="YXZ"){let m=u*p,_=u*g,y=f*p,b=f*g;e[0]=m+b*h,e[4]=y*h-_,e[8]=l*f,e[1]=l*g,e[5]=l*p,e[9]=-h,e[2]=_*h-y,e[6]=b+m*h,e[10]=l*u}else if(t.order==="ZXY"){let m=u*p,_=u*g,y=f*p,b=f*g;e[0]=m-b*h,e[4]=-l*g,e[8]=y+_*h,e[1]=_+y*h,e[5]=l*p,e[9]=b-m*h,e[2]=-l*f,e[6]=h,e[10]=l*u}else if(t.order==="ZYX"){let m=l*p,_=l*g,y=h*p,b=h*g;e[0]=u*p,e[4]=y*f-_,e[8]=m*f+b,e[1]=u*g,e[5]=b*f+m,e[9]=_*f-y,e[2]=-f,e[6]=h*u,e[10]=l*u}else if(t.order==="YZX"){let m=l*u,_=l*f,y=h*u,b=h*f;e[0]=u*p,e[4]=b-m*g,e[8]=y*g+_,e[1]=g,e[5]=l*p,e[9]=-h*p,e[2]=-f*p,e[6]=_*g+y,e[10]=m-b*g}else if(t.order==="XZY"){let m=l*u,_=l*f,y=h*u,b=h*f;e[0]=u*p,e[4]=-g,e[8]=f*p,e[1]=m*g+b,e[5]=l*p,e[9]=_*g-y,e[2]=y*g-_,e[6]=h*p,e[10]=b*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,i){let s=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Oi.crossVectors(i,Pn),Oi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Oi.crossVectors(i,Pn)),Oi.normalize(),Bo.crossVectors(Pn,Oi),s[0]=Oi.x,s[4]=Bo.x,s[8]=Pn.x,s[1]=Oi.y,s[5]=Bo.y,s[9]=Pn.y,s[2]=Oi.z,s[6]=Bo.z,s[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,l=i[0],h=i[4],u=i[8],f=i[12],p=i[1],g=i[5],m=i[9],_=i[13],y=i[2],b=i[6],M=i[10],S=i[14],A=i[3],I=i[7],C=i[11],N=i[15],P=s[0],v=s[4],w=s[8],U=s[12],O=s[1],k=s[5],q=s[9],z=s[13],Y=s[2],J=s[6],tt=s[10],$=s[14],ht=s[3],it=s[7],ot=s[11],vt=s[15];return o[0]=l*P+h*O+u*Y+f*ht,o[4]=l*v+h*k+u*J+f*it,o[8]=l*w+h*q+u*tt+f*ot,o[12]=l*U+h*z+u*$+f*vt,o[1]=p*P+g*O+m*Y+_*ht,o[5]=p*v+g*k+m*J+_*it,o[9]=p*w+g*q+m*tt+_*ot,o[13]=p*U+g*z+m*$+_*vt,o[2]=y*P+b*O+M*Y+S*ht,o[6]=y*v+b*k+M*J+S*it,o[10]=y*w+b*q+M*tt+S*ot,o[14]=y*U+b*z+M*$+S*vt,o[3]=A*P+I*O+C*Y+N*ht,o[7]=A*v+I*k+C*J+N*it,o[11]=A*w+I*q+C*tt+N*ot,o[15]=A*U+I*z+C*$+N*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],l=t[1],h=t[5],u=t[9],f=t[13],p=t[2],g=t[6],m=t[10],_=t[14],y=t[3],b=t[7],M=t[11],S=t[15],A=u*_-f*m,I=h*_-f*g,C=h*m-u*g,N=l*_-f*p,P=l*m-u*p,v=l*g-h*p;return e*(b*A-M*I+S*C)-i*(y*A-M*N+S*P)+s*(y*I-b*N+S*v)-o*(y*C-b*P+M*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],l=t[5],h=t[9],u=t[2],f=t[6],p=t[10];return e*(l*p-h*f)-i*(o*p-h*u)+s*(o*f-l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],l=t[4],h=t[5],u=t[6],f=t[7],p=t[8],g=t[9],m=t[10],_=t[11],y=t[12],b=t[13],M=t[14],S=t[15],A=e*h-i*l,I=e*u-s*l,C=e*f-o*l,N=i*u-s*h,P=i*f-o*h,v=s*f-o*u,w=p*b-g*y,U=p*M-m*y,O=p*S-_*y,k=g*M-m*b,q=g*S-_*b,z=m*S-_*M,Y=A*z-I*q+C*k+N*O-P*U+v*w;if(Y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/Y;return t[0]=(h*z-u*q+f*k)*J,t[1]=(s*q-i*z-o*k)*J,t[2]=(b*v-M*P+S*N)*J,t[3]=(m*P-g*v-_*N)*J,t[4]=(u*O-l*z-f*U)*J,t[5]=(e*z-s*O+o*U)*J,t[6]=(M*C-y*v-S*I)*J,t[7]=(p*v-m*C+_*I)*J,t[8]=(l*q-h*O+f*w)*J,t[9]=(i*O-e*q-o*w)*J,t[10]=(y*P-b*C+S*A)*J,t[11]=(g*C-p*P-_*A)*J,t[12]=(h*U-l*k-u*w)*J,t[13]=(e*k-i*U+s*w)*J,t[14]=(b*I-y*N-M*A)*J,t[15]=(p*N-g*I+m*A)*J,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,l=t.x,h=t.y,u=t.z,f=o*l,p=o*h;return this.set(f*l+i,f*h-s*u,f*u+s*h,0,f*h+s*u,p*h+i,p*u-s*l,0,f*u-s*h,p*u+s*l,o*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,l){return this.set(1,i,o,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,l=e._y,h=e._z,u=e._w,f=o+o,p=l+l,g=h+h,m=o*f,_=o*p,y=o*g,b=l*p,M=l*g,S=h*g,A=u*f,I=u*p,C=u*g,N=i.x,P=i.y,v=i.z;return s[0]=(1-(b+S))*N,s[1]=(_+C)*N,s[2]=(y-I)*N,s[3]=0,s[4]=(_-C)*P,s[5]=(1-(m+S))*P,s[6]=(M+A)*P,s[7]=0,s[8]=(y+I)*v,s[9]=(M-A)*v,s[10]=(1-(m+b))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let l=Rs.set(s[0],s[1],s[2]).length(),h=Rs.set(s[4],s[5],s[6]).length(),u=Rs.set(s[8],s[9],s[10]).length();o<0&&(l=-l),Wn.copy(this);let f=1/l,p=1/h,g=1/u;return Wn.elements[0]*=f,Wn.elements[1]*=f,Wn.elements[2]*=f,Wn.elements[4]*=p,Wn.elements[5]*=p,Wn.elements[6]*=p,Wn.elements[8]*=g,Wn.elements[9]*=g,Wn.elements[10]*=g,e.setFromRotationMatrix(Wn),i.x=l,i.y=h,i.z=u,this}makePerspective(t,e,i,s,o,l,h=zn,u=!1){let f=this.elements,p=2*o/(e-t),g=2*o/(i-s),m=(e+t)/(e-t),_=(i+s)/(i-s),y,b;if(u)y=o/(l-o),b=l*o/(l-o);else if(h===zn)y=-(l+o)/(l-o),b=-2*l*o/(l-o);else if(h===Ys)y=-l/(l-o),b=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=m,f[12]=0,f[1]=0,f[5]=g,f[9]=_,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,l,h=zn,u=!1){let f=this.elements,p=2/(e-t),g=2/(i-s),m=-(e+t)/(e-t),_=-(i+s)/(i-s),y,b;if(u)y=1/(l-o),b=l/(l-o);else if(h===zn)y=-2/(l-o),b=-(l+o)/(l-o);else if(h===Ys)y=-1/(l-o),b=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=0,f[12]=m,f[1]=0,f[5]=g,f[9]=0,f[13]=_,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Rs=new W,Wn=new Be,pp=new W(0,0,0),mp=new W(1,1,1),Oi=new W,Bo=new W,Pn=new W,su=new Be,ru=new xn,kn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],l=s[4],h=s[8],u=s[1],f=s[5],p=s[9],g=s[2],m=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,_),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(m,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,_),this._z=Math.atan2(u,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,_),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(u,o));break;case"ZYX":this._y=Math.asin(-Pe(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,_),this._z=Math.atan2(u,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(h,_));break;case"XZY":this._z=Math.asin(-Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,f),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-p,_),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return su.makeRotationFromQuaternion(t),this.setFromRotationMatrix(su,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ru.setFromEuler(this),this.setFromQuaternion(ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gp=0,ou=new W,Ls=new xn,xi=new Be,zo=new W,Sr=new W,_p=new W,xp=new xn,au=new W(1,0,0),lu=new W(0,1,0),cu=new W(0,0,1),hu={type:"added"},yp={type:"removed"},Ds={type:"childadded",child:null},gc={type:"childremoved",child:null},_c=!0,xc=!0,vn=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new kn,i=new xn,s=new W(1,1,1);function o(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new Ee}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=_c,this.matrixWorldAutoUpdate=xc,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(t,e){return Ls.setFromAxisAngle(t,e),this.quaternion.premultiply(Ls),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(cu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(cu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zo.copy(t):zo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Sr,zo,this.up):xi.lookAt(zo,Sr,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(xi),this.quaternion.premultiply(Ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),gc.child=t,this.dispatchEvent(gc),gc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),Ds.child=t,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,t,_p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let u=h.shapes;if(Array.isArray(u))for(let f=0,p=u.length;f<p;f++){let g=u[f];o(t.shapes,g)}else o(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let u=0,f=this.material.length;u<f;u++)h.push(o(t.materials,this.material[u]));s.material=h}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){let u=this.animations[h];s.animations.push(o(t.animations,u))}}if(e){let h=l(t.geometries),u=l(t.materials),f=l(t.textures),p=l(t.images),g=l(t.shapes),m=l(t.skeletons),_=l(t.animations),y=l(t.nodes);h.length>0&&(i.geometries=h),u.length>0&&(i.materials=u),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),g.length>0&&(i.shapes=g),m.length>0&&(i.skeletons=m),_.length>0&&(i.animations=_),y.length>0&&(i.nodes=y)}return i.object=s,i;function l(h){let u=[];for(let f in h){let p=h[f];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),_c=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xc=t}};vn.DEFAULT_UP=new W(0,1,0);var ke=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,l=null,h=this._targetRay,u=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(let b of t.hand.values()){let M=e.getJointPose(b,i),S=this._getHandJoint(f,b);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}let p=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],m=p.position.distanceTo(g.position),_=.02,y=.005;f.inputState.pinching&&m>_+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&m<=_-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return h!==null&&(h.visible=s!==null),u!==null&&(u.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ke;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function yc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var be=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=vh(t,1),e=Pe(e,0,1),i=Pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,l=2*i-o;this.r=yc(l,o,t+1/3),this.g=yc(l,o,t),this.b=yc(l,o,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function i(o){o!==void 0&&parseFloat(o)<1&&Me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=s[1],h=s[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:Me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(o,16),e);Me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let i=vf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return De.workingToColorSpace(un.copy(this),t),Math.round(Pe(un.r*255,0,255))*65536+Math.round(Pe(un.g*255,0,255))*256+Math.round(Pe(un.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(un.copy(this),e);let i=un.r,s=un.g,o=un.b,l=Math.max(i,s,o),h=Math.min(i,s,o),u,f,p=(h+l)/2;if(h===l)u=0,f=0;else{let g=l-h;switch(f=p<=.5?g/(l+h):g/(2-l-h),l){case i:u=(s-o)/g+(s<o?6:0);break;case s:u=(o-i)/g+2;break;case o:u=(i-s)/g+4;break}u/=6}return t.h=u,t.s=f,t.l=p,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=tn){De.workingToColorSpace(un.copy(this),t);let e=un.r,i=un.g,s=un.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(ns),Yn.s===0&&(Yn.h=ns.h),ns.s===0&&(ns.h=Yn.h);let i=Ir(Yn.h,ns.h,e),s=Ir(Yn.s,ns.s,e),o=Ir(Yn.l,ns.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new be;be.NAMES=vf;var ki=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new W,yi=new W,vc=new W,vi=new W,Ns=new W,Os=new W,uu=new W,Mc=new W,Sc=new W,bc=new W,Tc=new He,wc=new He,Ac=new He,Br=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){qn.subVectors(s,e),yi.subVectors(i,e),vc.subVectors(t,e);let l=qn.dot(qn),h=qn.dot(yi),u=qn.dot(vc),f=yi.dot(yi),p=yi.dot(vc),g=l*f-h*h;if(g===0)return o.set(0,0,0),null;let m=1/g,_=(f*u-h*p)*m,y=(l*p-h*u)*m;return o.set(1-_-y,y,_)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,e,i,s,o,l,h,u){return this.getBarycoord(t,e,i,s,vi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(o,vi.x),u.addScaledVector(l,vi.y),u.addScaledVector(h,vi.z),u)}static getInterpolatedAttribute(t,e,i,s,o,l){return Tc.setScalar(0),wc.setScalar(0),Ac.setScalar(0),Tc.fromBufferAttribute(t,e),wc.fromBufferAttribute(t,i),Ac.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(Tc,o.x),l.addScaledVector(wc,o.y),l.addScaledVector(Ac,o.z),l}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),yi.subVectors(t,e),qn.cross(yi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),qn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,l,h;Ns.subVectors(s,i),Os.subVectors(o,i),Mc.subVectors(t,i);let u=Ns.dot(Mc),f=Os.dot(Mc);if(u<=0&&f<=0)return e.copy(i);Sc.subVectors(t,s);let p=Ns.dot(Sc),g=Os.dot(Sc);if(p>=0&&g<=p)return e.copy(s);let m=u*g-p*f;if(m<=0&&u>=0&&p<=0&&u-p>0)return l=u/(u-p),e.copy(i).addScaledVector(Ns,l);bc.subVectors(t,o);let _=Ns.dot(bc),y=Os.dot(bc);if(y>=0&&_<=y)return e.copy(o);let b=_*f-u*y;if(b<=0&&f>=0&&y<=0)return h=f/(f-y),e.copy(i).addScaledVector(Os,h);let M=p*y-_*g;if(M<=0&&g-p>=0&&_-y>=0)return uu.subVectors(o,s),h=(g-p)/(g-p+(_-y)),e.copy(s).addScaledVector(uu,h);let S=1/(M+b+m);return l=b*S,h=m*S,e.copy(i).addScaledVector(Ns,l).addScaledVector(Os,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,h=o.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,Zn):Zn.fromBufferAttribute(o,l),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ko.copy(i.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let o=0,l=s.length;o<l;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(br),Go.subVectors(this.max,br),Fs.subVectors(t.a,br),Us.subVectors(t.b,br),Bs.subVectors(t.c,br),!Ec(Mp,Fs,Us,Bs,Go)))return!1;Fi.subVectors(Us,Fs),Ui.subVectors(Bs,Us),is.subVectors(Fs,Bs);let e=[0,-Fi.z,Fi.y,0,-Ui.z,Ui.y,0,-is.z,is.y,Fi.z,0,-Fi.x,Ui.z,0,-Ui.x,is.z,0,-is.x,-Fi.y,Fi.x,0,-Ui.y,Ui.x,0,-is.y,is.x,0];return Ec(e,Fs,Us,Bs,Go)?(Vo.crossVectors(Fi,Ui),e=[Vo.x,Vo.y,Vo.z],Ec(e,Fs,Us,Bs,Go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new W,new W,new W,new W,new W,new W,new W,new W],Zn=new W,ko=new ri,Fs=new W,Us=new W,Bs=new W,Fi=new W,Ui=new W,is=new W,br=new W,Go=new W,Vo=new W,ss=new W,Mp=[1,0,0,0,1,0,0,0,1];function Ec(n,t,e,i,s){for(let o=0,l=n.length-3;o<=l;o+=3){ss.fromArray(n,o);let h=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),u=t.dot(ss),f=e.dot(ss),p=i.dot(ss);if(Math.max(-Math.max(u,f,p),Math.min(u,f,p))>h)return!1}return!0}var Qe=new W,Ho=new Pt,Sp=0,gn=class extends Jn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=df,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?Mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var js=class extends gn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Qs=class extends gn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Te=class extends gn{constructor(t,e,i){super(new Float32Array(t),e,i)}},bp=new ri,Tr=new W,Pc=new W,Gi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bp.setFromPoints(t).getCenter(i);let s=0;for(let o=0,l=t.length;o<l;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Pc)),this.expandByPoint(Tr.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tp=0,Bn=new Be,Cc=new vn,zs=new W,Cn=new ri,wr=new ri,ti=new W,Xo=new W,Wo=new W,je=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qd(t)?Qs:js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Ee().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return Cc.lookAt(t),Cc.updateMatrix(),this.applyMatrix4(Cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let l=t[s];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Te(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Cn.setFromBufferAttribute(o),this.morphTargetsRelative?(Xo.addVectors(this.boundingBox.min,Cn.min),Wo.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint(Wo)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let o=0,l=e.length;o<l;o++){let h=e[o];wr.setFromBufferAttribute(h),this.morphTargetsRelative?(Xo.addVectors(Cn.min,wr.min),Wo.addVectors(Cn.max,wr.max),Cn.expandByPoint(Xo),Cn.expandByPoint(Wo)):(Cn.expandByPoint(wr.min),Cn.expandByPoint(wr.max))}Cn.getCenter(i);let s=0;for(let o=0,l=t.count;o<l;o++)ti.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(ti));if(e)for(let o=0,l=e.length;o<l;o++){let h=e[o],u=this.morphTargetsRelative;for(let f=0,p=h.count;f<p;f++)ti.fromBufferAttribute(h,f),u&&(zs.fromBufferAttribute(t,f),ti.add(zs)),s=Math.max(s,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));let h=[],u=[],f=new Uint8Array(i.count);for(let U=0;U<i.count;U++)h[U]=new W,u[U]=new W;let p=new W,g=new W,m=new W,_=new Pt,y=new Pt,b=new Pt,M=new W,S=new W;function A(U,O,k){f[U]=f[O]=f[k]=1,p.fromBufferAttribute(i,U),g.fromBufferAttribute(i,O),m.fromBufferAttribute(i,k),_.fromBufferAttribute(o,U),y.fromBufferAttribute(o,O),b.fromBufferAttribute(o,k),g.sub(p),m.sub(p),y.sub(_),b.sub(_);let q=1/(y.x*b.y-b.x*y.y);isFinite(q)&&(M.copy(g).multiplyScalar(b.y).addScaledVector(m,-y.y).multiplyScalar(q),S.copy(m).multiplyScalar(y.x).addScaledVector(g,-b.x).multiplyScalar(q),h[U].add(M),h[O].add(M),h[k].add(M),u[U].add(S),u[O].add(S),u[k].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let U=0,O=I.length;U<O;++U){let k=I[U],q=k.start,z=k.count;for(let Y=q,J=Math.min(t.count,q+z);Y<J;Y+=3)A(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let C=new W,N=new W,P=new W,v=new W;function w(U){P.fromBufferAttribute(s,U),v.copy(P);let O=h[U];C.copy(O),C.sub(P.multiplyScalar(P.dot(O))).normalize(),C.lengthSq()===0&&(Math.abs(v.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(v,C).normalize()),N.crossVectors(v,O);let q=N.dot(u[U])<0?-1:1;l.setXYZW(U,C.x,C.y,C.z,q)}for(let U=0,O=i.count;U<O;++U)f[U]&&w(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,_=i.count;m<_;m++)i.setXYZ(m,0,0,0);let s=new W,o=new W,l=new W,h=new W,u=new W,f=new W,p=new W,g=new W;if(t)for(let m=0,_=t.count;m<_;m+=3){let y=t.getX(m+0),b=t.getX(m+1),M=t.getX(m+2);s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,b),l.fromBufferAttribute(e,M),p.subVectors(l,o),g.subVectors(s,o),p.cross(g),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,M),h.add(p),u.add(p),f.add(p),i.setXYZ(y,h.x,h.y,h.z),i.setXYZ(b,u.x,u.y,u.z),i.setXYZ(M,f.x,f.y,f.z)}else for(let m=0,_=e.count;m<_;m+=3)s.fromBufferAttribute(e,m+0),o.fromBufferAttribute(e,m+1),l.fromBufferAttribute(e,m+2),p.subVectors(l,o),g.subVectors(s,o),p.cross(g),i.setXYZ(m+0,p.x,p.y,p.z),i.setXYZ(m+1,p.x,p.y,p.z),i.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(h,u){let f=h.array,p=h.itemSize,g=h.normalized,m=new f.constructor(u.length*p),_=0,y=0;for(let b=0,M=u.length;b<M;b++){h.isInterleavedBufferAttribute?_=u[b]*h.data.stride+h.offset:_=u[b]*p;for(let S=0;S<p;S++)m[y++]=f[_++]}return new gn(m,p,g)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let h in s){let u=s[h],f=t(u,i);e.setAttribute(h,f)}let o=this.morphAttributes;for(let h in o){let u=[],f=o[h];for(let p=0,g=f.length;p<g;p++){let m=f[p],_=t(m,i);u.push(_)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,u=l.length;h<u;h++){let f=l[h];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let f in u)u[f]!==void 0&&(t[f]=u[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let u in i){let f=i[u];t.data.attributes[u]=f.toJSON(t.data)}let s={},o=!1;for(let u in this.morphAttributes){let f=this.morphAttributes[u],p=[];for(let g=0,m=f.length;g<m;g++){let _=f[g];p.push(_.toJSON(t.data))}p.length>0&&(s[u]=p,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let p=s[f];this.setAttribute(f,p.clone(e))}let o=t.morphAttributes;for(let f in o){let p=[],g=o[f];for(let m=0,_=g.length;m<_;m++)p.push(g[m].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let f=0,p=l.length;f<p;f++){let g=l[f];this.addGroup(g.start,g.count,g.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ic=new W,wp=new W,Ap=new Ee,mn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ic.subVectors(i,e).cross(wp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Ic),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(s,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ap.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ep=0,oi=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=lr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=th,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}if(e){let o=s(t.textures),l=s(t.images);o.length>0&&(i.textures=o),l.length>0&&(i.images=l)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Si=new W,Rc=new W,Yo=new W,qo=new W,ls=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Rc.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),qo.copy(this.origin).sub(Rc);let o=t.distanceTo(e)*.5,l=-this.direction.dot(Yo),h=qo.dot(this.direction),u=-qo.dot(Yo),f=qo.lengthSq(),p=Math.abs(1-l*l),g,m,_,y;if(p>0)if(g=l*u-h,m=l*h-u,y=o*p,g>=0)if(m>=-y)if(m<=y){let b=1/p;g*=b,m*=b,_=g*(g+l*m+2*h)+m*(l*g+m+2*u)+f}else m=o,g=Math.max(0,-(l*m+h)),_=-g*g+m*(m+2*u)+f;else m=-o,g=Math.max(0,-(l*m+h)),_=-g*g+m*(m+2*u)+f;else m<=-y?(g=Math.max(0,-(-l*o+h)),m=g>0?-o:Math.min(Math.max(-o,-u),o),_=-g*g+m*(m+2*u)+f):m<=y?(g=0,m=Math.min(Math.max(-o,-u),o),_=m*(m+2*u)+f):(g=Math.max(0,-(l*o+h)),m=g>0?o:Math.min(Math.max(-o,-u),o),_=-g*g+m*(m+2*u)+f);else m=l>0?-o:o,g=Math.max(0,-(l*m+h)),_=-g*g+m*(m+2*u)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Rc).addScaledVector(Yo,m),_}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let i=Si.dot(this.direction),s=Si.dot(Si)-i*i,o=t.radius*t.radius;if(s>o)return null;let l=Math.sqrt(o-s),h=i-l,u=i+l;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,l,h,u,f=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,m=this.origin;return f>=0?(i=(t.min.x-m.x)*f,s=(t.max.x-m.x)*f):(i=(t.max.x-m.x)*f,s=(t.min.x-m.x)*f),p>=0?(o=(t.min.y-m.y)*p,l=(t.max.y-m.y)*p):(o=(t.max.y-m.y)*p,l=(t.min.y-m.y)*p),i>l||o>s||((o>i||isNaN(i))&&(i=o),(l<s||isNaN(s))&&(s=l),g>=0?(h=(t.min.z-m.z)*g,u=(t.max.z-m.z)*g):(h=(t.max.z-m.z)*g,u=(t.min.z-m.z)*g),i>u||h>s)||((h>i||i!==i)&&(i=h),(u<s||s!==s)&&(s=u),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,i,s,o){let l=this.origin,h=this.direction,u=h.x,f=h.y,p=h.z,g=t.x-l.x,m=t.y-l.y,_=t.z-l.z,y=e.x-l.x,b=e.y-l.y,M=e.z-l.z,S=i.x-l.x,A=i.y-l.y,I=i.z-l.z,C=Math.abs(u),N=Math.abs(f),P=Math.abs(p),v,w,U,O,k,q,z,Y,J,tt,$,ht;if(C>=N&&C>=P?(U=u,q=g,J=y,ht=S,u>=0?(v=f,w=p,O=m,k=_,z=b,Y=M,tt=A,$=I):(v=p,w=f,O=_,k=m,z=M,Y=b,tt=I,$=A)):N>=P?(U=f,q=m,J=b,ht=A,f>=0?(v=p,w=u,O=_,k=g,z=M,Y=y,tt=I,$=S):(v=u,w=p,O=g,k=_,z=y,Y=M,tt=S,$=I)):(U=p,q=_,J=M,ht=I,p>=0?(v=u,w=f,O=g,k=m,z=y,Y=b,tt=S,$=A):(v=f,w=u,O=m,k=g,z=b,Y=y,tt=A,$=S)),U===0)return null;let it=v/U,ot=w/U,vt=1/U,Ct=O-it*q,nt=k-ot*q,Z=z-it*J,xt=Y-ot*J,Et=tt-it*ht,Xt=$-ot*ht,At=Et*xt-Xt*Z,kt=Ct*Xt-nt*Et,ne=Z*nt-xt*Ct;if(s){if(At<0||kt<0||ne<0)return null}else if((At<0||kt<0||ne<0)&&(At>0||kt>0||ne>0))return null;let Bt=At+kt+ne;if(Bt===0)return null;let Zt=vt*(At*q+kt*J+ne*ht);return(Bt>0?Zt<0:Zt>0)?null:this.at(Zt/Bt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Aa=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},fu=new Be,rs=new ls,Zo=new Gi,du=new W,Jo=new W,$o=new W,Ko=new W,pu=new W,mu=new W,gu=new W,jo=new Pt,Qo=new Pt,ta=new Pt,Lc=new He,ea=new He,_u=new W,na=new W,Ue=class extends vn{constructor(t=new je,e=new Aa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,o=s.attributes[t],l=s.morphAttributes[t],h=s.morphTargetsRelative;i.fromBufferAttribute(o,e);let u=this.morphTargetInfluences;if(l&&u){ea.setScalar(0);for(let f=0,p=l.length;f<p;f++){let g=u[f];g!==0&&(Lc.fromBufferAttribute(l[f],e),h?ea.addScaledVector(Lc,g):ea.addScaledVector(Lc.sub(i),g))}i.add(ea)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Zo.copy(i.boundingSphere),Zo.applyMatrix4(o),rs.copy(t.ray).recast(t.near),!(Zo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Zo,du)===null||rs.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(fu.copy(o).invert(),rs.copy(t.ray).applyMatrix4(fu),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let s,o=this.geometry,l=this.material,h=o.index,u=o.attributes.position,f=o.attributes.uv,p=o.attributes.uv1,g=o.attributes.normal,m=o.groups,_=o.drawRange;if(h!==null)if(Array.isArray(l))for(let y=0,b=m.length;y<b;y++){let M=m[y],S=l[M.materialIndex],A=Math.max(M.start,_.start),I=Math.min(h.count,Math.min(M.start+M.count,_.start+_.count));for(let C=A,N=I;C<N;C+=3){let P=h.getX(C),v=h.getX(C+1),w=h.getX(C+2);s=ia(this,S,t,i,f,p,g,P,v,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{let y=Math.max(0,_.start),b=Math.min(h.count,_.start+_.count);for(let M=y,S=b;M<S;M+=3){let A=h.getX(M),I=h.getX(M+1),C=h.getX(M+2);s=ia(this,l,t,i,f,p,g,A,I,C),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(l))for(let y=0,b=m.length;y<b;y++){let M=m[y],S=l[M.materialIndex],A=Math.max(M.start,_.start),I=Math.min(u.count,Math.min(M.start+M.count,_.start+_.count));for(let C=A,N=I;C<N;C+=3){let P=C,v=C+1,w=C+2;s=ia(this,S,t,i,f,p,g,P,v,w),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{let y=Math.max(0,_.start),b=Math.min(u.count,_.start+_.count);for(let M=y,S=b;M<S;M+=3){let A=M,I=M+1,C=M+2;s=ia(this,l,t,i,f,p,g,A,I,C),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}}};function Pp(n,t,e,i,s,o,l,h){let u;if(t.side===ln?u=i.intersectTriangle(l,o,s,!0,h):u=i.intersectTriangle(s,o,l,t.side===ci,h),u===null)return null;na.copy(h),na.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(na);return f<e.near||f>e.far?null:{distance:f,point:na.clone(),object:n}}function ia(n,t,e,i,s,o,l,h,u,f){n.getVertexAttribute("position",h,Jo),n.getVertexAttribute("position",u,$o),n.getVertexAttribute("position",f,Ko);let p=Pp(n,t,e,i,Jo,$o,Ko,_u);if(p){let g=new W;Br.getBarycoord(_u,Jo,$o,Ko,g),s&&(n.getVertexAttribute("uv",h,jo),n.getVertexAttribute("uv",u,Qo),n.getVertexAttribute("uv",f,ta),p.uv=new Pt().addScaledVector(jo,g.x).addScaledVector(Qo,g.y).addScaledVector(ta,g.z)),o&&(n.getVertexAttribute("uv1",h,jo),n.getVertexAttribute("uv1",u,Qo),n.getVertexAttribute("uv1",f,ta),p.uv1=new Pt().addScaledVector(jo,g.x).addScaledVector(Qo,g.y).addScaledVector(ta,g.z)),l&&(n.getVertexAttribute("normal",h,pu),n.getVertexAttribute("normal",u,mu),n.getVertexAttribute("normal",f,gu),p.normal=new W().addScaledVector(pu,g.x).addScaledVector(mu,g.y).addScaledVector(gu,g.z),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let m={a:h,b:u,c:f,normal:new W,materialIndex:0};Br.getNormal(Jo,$o,Ko,m.normal),p.face=m,p.barycoord=g}return p}var zr=class extends yn{constructor(t=null,e=1,i=1,s,o,l,h,u,f=Ke,p=Ke,g,m){super(null,l,h,u,f,p,s,o,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=class extends gn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ks=new Be,xu=new Be,sa=[],yu=new ri,Cp=new Be,Ar=new Ue,Er=new Gi,cs=class extends Ue{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),yu.copy(t.boundingBox).applyMatrix4(ks),this.boundingBox.union(yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ks),Er.copy(t.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,l=t*o+1;for(let h=0;h<i.length;h++)i[h]=s[l+h]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ar.geometry=this.geometry,Ar.material=this.material,Ar.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(i),t.ray.intersectsSphere(Er)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ks),xu.multiplyMatrices(i,ks),Ar.matrixWorld=xu,Ar.raycast(t,sa);for(let l=0,h=sa.length;l<h;l++){let u=sa[l];u.instanceId=o,u.object=this,e.push(u)}sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(s*this.count),s,this.count,Qa,Tn));let o=this.morphTexture.source.data.data,l=0;for(let f=0;f<i.length;f++)l+=i[f];let h=this.geometry.morphTargetsRelative?1:1-l,u=s*t;return o[u]=h,o.set(i,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},os=new Gi,Ip=new Pt(.5,.5),ra=new W,Vi=class{constructor(t=new mn,e=new mn,i=new mn,s=new mn,o=new mn,l=new mn){this.planes=[t,e,i,s,o,l]}set(t,e,i,s,o,l){let h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(i),h[3].copy(s),h[4].copy(o),h[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zn,i=!1){let s=this.planes,o=t.elements,l=o[0],h=o[1],u=o[2],f=o[3],p=o[4],g=o[5],m=o[6],_=o[7],y=o[8],b=o[9],M=o[10],S=o[11],A=o[12],I=o[13],C=o[14],N=o[15];if(s[0].setComponents(f-l,_-p,S-y,N-A).normalize(),s[1].setComponents(f+l,_+p,S+y,N+A).normalize(),s[2].setComponents(f+h,_+g,S+b,N+I).normalize(),s[3].setComponents(f-h,_-g,S-b,N-I).normalize(),i)s[4].setComponents(u,m,M,C).normalize(),s[5].setComponents(f-u,_-m,S-M,N-C).normalize();else if(s[4].setComponents(f-u,_-m,S-M,N-C).normalize(),e===zn)s[5].setComponents(f+u,_+m,S+M,N+C).normalize();else if(e===Ys)s[5].setComponents(u,m,M,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){os.center.set(0,0,0);let e=Ip.distanceTo(t.center);return os.radius=.7071067811865476+e,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ra.x=s.normal.x>0?t.max.x:t.min.x,ra.y=s.normal.y>0?t.max.y:t.min.y,ra.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new Be,Ea=class n{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let o=e[s];vu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new Vi),i[s].setFromProjectionMatrix(vu,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var kr=class extends yn{constructor(t=[],e=Pi,i,s,o,l,h,u,f,p){super(t,e,i,s,o,l,h,u,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ti=class extends yn{constructor(t,e,i,s,o,l,h,u,f){super(t,e,i,s,o,l,h,u,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends yn{constructor(t,e,i=jn,s,o,l,h=Ke,u=Ke,f,p=si,g=1){if(p!==si&&p!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,s,o,l,h,u,p,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Js(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends wi{constructor(t,e=jn,i=Pi,s,o,l=Ke,h=Ke,u,f=si){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,i,s,o,l,h,u,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$n=class n extends je{constructor(t=1,e=1,i=1,s=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:l};let h=this;s=Math.floor(s),o=Math.floor(o),l=Math.floor(l);let u=[],f=[],p=[],g=[],m=0,_=0;y("z","y","x",-1,-1,i,e,t,l,o,0),y("z","y","x",1,-1,i,e,-t,l,o,1),y("x","z","y",1,1,t,i,e,s,l,2),y("x","z","y",1,-1,t,i,-e,s,l,3),y("x","y","z",1,-1,t,e,i,s,o,4),y("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(u),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(p,3)),this.setAttribute("uv",new Te(g,2));function y(b,M,S,A,I,C,N,P,v,w,U){let O=C/v,k=N/w,q=C/2,z=N/2,Y=P/2,J=v+1,tt=w+1,$=0,ht=0,it=new W;for(let ot=0;ot<tt;ot++){let vt=ot*k-z;for(let Ct=0;Ct<J;Ct++){let nt=Ct*O-q;it[b]=nt*A,it[M]=vt*I,it[S]=Y,f.push(it.x,it.y,it.z),it[b]=0,it[M]=0,it[S]=P>0?1:-1,p.push(it.x,it.y,it.z),g.push(Ct/v),g.push(1-ot/w),$+=1}}for(let ot=0;ot<w;ot++)for(let vt=0;vt<v;vt++){let Ct=m+vt+J*ot,nt=m+vt+J*(ot+1),Z=m+(vt+1)+J*(ot+1),xt=m+(vt+1)+J*ot;u.push(Ct,nt,xt),u.push(nt,Z,xt),ht+=6}h.addGroup(_,ht,U),_+=ht,m+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Hr=class n extends je{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));let l=[],h=[],u=[],f=[],p=e/2,g=Math.PI/2*t,m=e,_=2*g+m,y=i*2+o,b=s+1,M=new W,S=new W;for(let A=0;A<=y;A++){let I=0,C=0,N=0,P=0;if(A<=i){let U=A/i,O=U*Math.PI/2;C=-p-t*Math.cos(O),N=t*Math.sin(O),P=-t*Math.cos(O),I=U*g}else if(A<=i+o){let U=(A-i)/o;C=-p+U*e,N=t,P=0,I=g+U*m}else{let U=(A-i-o)/i,O=U*Math.PI/2;C=p+t*Math.sin(O),N=t*Math.cos(O),P=t*Math.sin(O),I=g+m+U*g}let v=Math.max(0,Math.min(1,I/_)),w=0;A===0?w=-.5/s:A===y&&(w=.5/s);for(let U=0;U<=s;U++){let O=U/s,k=O*Math.PI*2,q=Math.sin(k),z=Math.cos(k);S.x=-N*z,S.y=C,S.z=N*q,h.push(S.x,S.y,S.z),M.set(-N*z,P,N*q),M.normalize(),u.push(M.x,M.y,M.z),f.push(O+w,v)}if(A>0){let U=(A-1)*b;for(let O=0;O<s;O++){let k=U+O,q=U+O+1,z=A*b+O,Y=A*b+O+1;l.push(k,q,z),l.push(q,Y,z)}}}this.setIndex(l),this.setAttribute("position",new Te(h,3)),this.setAttribute("normal",new Te(u,3)),this.setAttribute("uv",new Te(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xr=class n extends je{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let o=[],l=[],h=[],u=[],f=new W,p=new Pt;l.push(0,0,0),h.push(0,0,1),u.push(.5,.5);for(let g=0,m=3;g<=e;g++,m+=3){let _=i+g/e*s;f.x=t*Math.cos(_),f.y=t*Math.sin(_),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(l[m]/t+1)/2,p.y=(l[m+1]/t+1)/2,u.push(p.x,p.y)}for(let g=1;g<=e;g++)o.push(g,g+1,0);this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("normal",new Te(h,3)),this.setAttribute("uv",new Te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class n extends je{constructor(t=1,e=1,i=1,s=32,o=1,l=!1,h=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:h,thetaLength:u};let f=this;s=Math.floor(s),o=Math.floor(o);let p=[],g=[],m=[],_=[],y=0,b=[],M=i/2,S=0;A(),l===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(p),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(m,3)),this.setAttribute("uv",new Te(_,2));function A(){let C=new W,N=new W,P=0,v=(e-t)/i;for(let w=0;w<=o;w++){let U=[],O=w/o,k=O*(e-t)+t;for(let q=0;q<=s;q++){let z=q/s,Y=z*u+h,J=Math.sin(Y),tt=Math.cos(Y);N.x=k*J,N.y=-O*i+M,N.z=k*tt,g.push(N.x,N.y,N.z),C.set(J,v,tt).normalize(),m.push(C.x,C.y,C.z),_.push(z,1-O),U.push(y++)}b.push(U)}for(let w=0;w<s;w++)for(let U=0;U<o;U++){let O=b[U][w],k=b[U+1][w],q=b[U+1][w+1],z=b[U][w+1];(t>0||U!==0)&&(p.push(O,k,z),P+=3),(e>0||U!==o-1)&&(p.push(k,q,z),P+=3)}f.addGroup(S,P,0),S+=P}function I(C){let N=y,P=new Pt,v=new W,w=0,U=C===!0?t:e,O=C===!0?1:-1;for(let q=1;q<=s;q++)g.push(0,M*O,0),m.push(0,O,0),_.push(.5,.5),y++;let k=y;for(let q=0;q<=s;q++){let Y=q/s*u+h,J=Math.cos(Y),tt=Math.sin(Y);v.x=U*tt,v.y=M*O,v.z=U*J,g.push(v.x,v.y,v.z),m.push(0,O,0),P.x=J*.5+.5,P.y=tt*.5*O+.5,_.push(P.x,P.y),y++}for(let q=0;q<s;q++){let z=N+q,Y=k+q;C===!0?p.push(Y,Y+1,z):p.push(Y+1,Y,z),w+=3}f.addGroup(S,w,C===!0?1:2),S+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),o=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,o=i.length,l;e?l=e:l=t*i[o-1];let h=0,u=o-1,f;for(;h<=u;)if(s=Math.floor(h+(u-h)/2),f=i[s]-l,f<0)h=s+1;else if(f>0)u=s-1;else{u=s;break}if(s=u,i[s]===l)return s/(o-1);let p=i[s],m=i[s+1]-p,_=(l-p)/m;return(s+_)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);let l=this.getPoint(s),h=this.getPoint(o),u=e||(l.isVector2?new Pt:new W);return u.copy(h).sub(l).normalize(),u}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],o=[],l=[],h=new W,u=new Be;for(let _=0;_<=t;_++){let y=_/t;s[_]=this.getTangentAt(y,new W)}o[0]=new W,l[0]=new W;let f=Number.MAX_VALUE,p=Math.abs(s[0].x),g=Math.abs(s[0].y),m=Math.abs(s[0].z);p<=f&&(f=p,i.set(1,0,0)),g<=f&&(f=g,i.set(0,1,0)),m<=f&&i.set(0,0,1),h.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],h),l[0].crossVectors(s[0],o[0]);for(let _=1;_<=t;_++){if(o[_]=o[_-1].clone(),l[_]=l[_-1].clone(),h.crossVectors(s[_-1],s[_]),h.length()>Number.EPSILON){h.normalize();let y=Math.acos(Pe(s[_-1].dot(s[_]),-1,1));o[_].applyMatrix4(u.makeRotationAxis(h,y))}l[_].crossVectors(s[_],o[_])}if(e===!0){let _=Math.acos(Pe(o[0].dot(o[t]),-1,1));_/=t,s[0].dot(h.crossVectors(o[0],o[t]))>0&&(_=-_);for(let y=1;y<=t;y++)o[y].applyMatrix4(u.makeRotationAxis(s[y],_*y)),l[y].crossVectors(s[y],o[y])}return{tangents:s,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends Rn{constructor(t=0,e=0,i=1,s=1,o=0,l=Math.PI*2,h=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=h,this.aRotation=u}getPoint(t,e=new Pt){let i=e,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(l?o=0:o=s),this.aClockwise===!0&&!l&&(o===s?o=-s:o=o-s);let h=this.aStartAngle+t*o,u=this.aX+this.xRadius*Math.cos(h),f=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=u-this.aX,_=f-this.aY;u=m*p-_*g+this.aX,f=m*g+_*p+this.aY}return i.set(u,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pa=class extends er{constructor(t,e,i,s,o,l){super(t,e,i,i,s,o,l),this.isArcCurve=!0,this.type="ArcCurve"}};function Sh(){let n=0,t=0,e=0,i=0;function s(o,l,h,u){n=o,t=h,e=-3*o+3*l-2*h-u,i=2*o-2*l+h+u}return{initCatmullRom:function(o,l,h,u,f){s(l,h,f*(h-o),f*(u-l))},initNonuniformCatmullRom:function(o,l,h,u,f,p,g){let m=(l-o)/f-(h-o)/(f+p)+(h-l)/p,_=(h-l)/p-(u-l)/(p+g)+(u-h)/g;m*=p,_*=p,s(l,h,m,_)},calc:function(o){let l=o*o,h=l*o;return n+t*o+e*l+i*h}}}var Mu=new W,Su=new W,Dc=new Sh,Nc=new Sh,Oc=new Sh,Kn=class extends Rn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,o=s.length,l=(o-(this.closed?0:1))*t,h=Math.floor(l),u=l-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/o)+1)*o:u===0&&h===o-1&&(h=o-2,u=1);let f,p;this.closed||h>0?f=s[(h-1)%o]:(Su.subVectors(s[0],s[1]).add(s[0]),f=Su);let g=s[h%o],m=s[(h+1)%o];if(this.closed||h+2<o?p=s[(h+2)%o]:(Mu.subVectors(s[o-1],s[o-2]).add(s[o-1]),p=Mu),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,y=Math.pow(f.distanceToSquared(g),_),b=Math.pow(g.distanceToSquared(m),_),M=Math.pow(m.distanceToSquared(p),_);b<1e-4&&(b=1),y<1e-4&&(y=b),M<1e-4&&(M=b),Dc.initNonuniformCatmullRom(f.x,g.x,m.x,p.x,y,b,M),Nc.initNonuniformCatmullRom(f.y,g.y,m.y,p.y,y,b,M),Oc.initNonuniformCatmullRom(f.z,g.z,m.z,p.z,y,b,M)}else this.curveType==="catmullrom"&&(Dc.initCatmullRom(f.x,g.x,m.x,p.x,this.tension),Nc.initCatmullRom(f.y,g.y,m.y,p.y,this.tension),Oc.initCatmullRom(f.z,g.z,m.z,p.z,this.tension));return i.set(Dc.calc(u),Nc.calc(u),Oc.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function bu(n,t,e,i,s){let o=(i-t)*.5,l=(s-e)*.5,h=n*n,u=n*h;return(2*e-2*i+o+l)*u+(-3*e+3*i-2*o-l)*h+o*n+e}function Rp(n,t){let e=1-n;return e*e*t}function Lp(n,t){return 2*(1-n)*n*t}function Dp(n,t){return n*n*t}function Rr(n,t,e,i){return Rp(n,t)+Lp(n,e)+Dp(n,i)}function Np(n,t){let e=1-n;return e*e*e*t}function Op(n,t){let e=1-n;return 3*e*e*n*t}function Fp(n,t){return 3*(1-n)*n*n*t}function Up(n,t){return n*n*n*t}function Lr(n,t,e,i,s){return Np(n,t)+Op(n,e)+Fp(n,i)+Up(n,s)}var Wr=class extends Rn{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){let i=e,s=this.v0,o=this.v1,l=this.v2,h=this.v3;return i.set(Lr(t,s.x,o.x,l.x,h.x),Lr(t,s.y,o.y,l.y,h.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ca=class extends Rn{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,o=this.v1,l=this.v2,h=this.v3;return i.set(Lr(t,s.x,o.x,l.x,h.x),Lr(t,s.y,o.y,l.y,h.y),Lr(t,s.z,o.z,l.z,h.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yr=class extends Rn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ia=class extends Rn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Rn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,s=this.v0,o=this.v1,l=this.v2;return i.set(Rr(t,s.x,o.x,l.x),Rr(t,s.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Rn{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,o=this.v1,l=this.v2;return i.set(Rr(t,s.x,o.x,l.x),Rr(t,s.y,o.y,l.y),Rr(t,s.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,s=this.points,o=(s.length-1)*t,l=Math.floor(o),h=o-l,u=s[l===0?l:l-1],f=s[l],p=s[l>s.length-2?s.length-1:l+1],g=s[l>s.length-3?s.length-1:l+2];return i.set(bu(h,u.x,f.x,p.x,g.x),bu(h,u.y,f.y,p.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Ra=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:Kn,CubicBezierCurve:Wr,CubicBezierCurve3:Ca,EllipseCurve:er,LineCurve:Yr,LineCurve3:Ia,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Zr,SplineCurve:Jr}),La=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let l=s[o]-i,h=this.curves[o],u=h.getLength(),f=u===0?0:1-l/u;return h.getPointAt(f,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,o=this.curves;s<o.length;s++){let l=o[s],h=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(h);for(let f=0;f<u.length;f++){let p=u[f];i&&i.equals(p)||(e.push(p),i=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ra[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ai=class extends La{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Yr(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let o=new qr(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,l){let h=new Wr(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(o,l));return this.curves.push(h),this.currentPoint.set(o,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Jr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+h,e+u,i,s,o,l),this}absarc(t,e,i,s,o,l){return this.absellipse(t,e,i,i,s,o,l),this}ellipse(t,e,i,s,o,l,h,u){let f=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+f,e+p,i,s,o,l,h,u),this}absellipse(t,e,i,s,o,l,h,u){let f=new er(t,e,i,s,o,l,h,u);if(this.curves.length>0){let g=f.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(f);let p=f.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ln=class extends Ai{constructor(t){super(t),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ai().fromJSON(s))}return this}};function Bp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=Mf(n,0,s,e,!0),l=[];if(!o||o.next===o.prev)return l;let h,u,f;if(i&&(o=Hp(n,t,o,e)),n.length>80*e){h=n[0],u=n[1];let p=h,g=u;for(let m=e;m<s;m+=e){let _=n[m],y=n[m+1];_<h&&(h=_),y<u&&(u=y),_>p&&(p=_),y>g&&(g=y)}f=Math.max(p-h,g-u),f=f!==0?32767/f:0}return $r(o,l,e,h,u,f,0),l}function Mf(n,t,e,i,s){let o;if(s===tm(n,t,e,i)>0)for(let l=t;l<e;l+=i)o=Tu(l/i|0,n[l],n[l+1],o);else for(let l=e-i;l>=t;l-=i)o=Tu(l/i|0,n[l],n[l+1],o);return o&&nr(o,o.next)&&(jr(o),o=o.next),o}function hs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(nr(e,e.next)||$e(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $r(n,t,e,i,s,o,l){if(!n)return;!l&&o&&Zp(n,i,s,o);let h=n;for(;n.prev!==n.next;){let u=n.prev,f=n.next;if(o?kp(n,i,s,o):zp(n)){t.push(u.i,n.i,f.i),jr(n),n=f.next,h=f.next;continue}if(n=f,n===h){l?l===1?(n=Gp(hs(n),t),$r(n,t,e,i,s,o,2)):l===2&&Vp(n,t,e,i,s,o):$r(hs(n),t,e,i,s,o,1);break}}}function zp(n){let t=n.prev,e=n,i=n.next;if($e(t,e,i)>=0)return!1;let s=t.x,o=e.x,l=i.x,h=t.y,u=e.y,f=i.y,p=Math.min(s,o,l),g=Math.min(h,u,f),m=Math.max(s,o,l),_=Math.max(h,u,f),y=i.next;for(;y!==t;){if(y.x>=p&&y.x<=m&&y.y>=g&&y.y<=_&&Pr(s,h,o,u,l,f,y.x,y.y)&&$e(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function kp(n,t,e,i){let s=n.prev,o=n,l=n.next;if($e(s,o,l)>=0)return!1;let h=s.x,u=o.x,f=l.x,p=s.y,g=o.y,m=l.y,_=Math.min(h,u,f),y=Math.min(p,g,m),b=Math.max(h,u,f),M=Math.max(p,g,m),S=Gc(_,y,t,e,i),A=Gc(b,M,t,e,i),I=n.prevZ,C=n.nextZ;for(;I&&I.z>=S&&C&&C.z<=A;){if(I.x>=_&&I.x<=b&&I.y>=y&&I.y<=M&&I!==s&&I!==l&&Pr(h,p,u,g,f,m,I.x,I.y)&&$e(I.prev,I,I.next)>=0||(I=I.prevZ,C.x>=_&&C.x<=b&&C.y>=y&&C.y<=M&&C!==s&&C!==l&&Pr(h,p,u,g,f,m,C.x,C.y)&&$e(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;I&&I.z>=S;){if(I.x>=_&&I.x<=b&&I.y>=y&&I.y<=M&&I!==s&&I!==l&&Pr(h,p,u,g,f,m,I.x,I.y)&&$e(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;C&&C.z<=A;){if(C.x>=_&&C.x<=b&&C.y>=y&&C.y<=M&&C!==s&&C!==l&&Pr(h,p,u,g,f,m,C.x,C.y)&&$e(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function Gp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!nr(i,s)&&bf(i,e,e.next,s)&&Kr(i,s)&&Kr(s,i)&&(t.push(i.i,e.i,s.i),jr(e),jr(e.next),e=n=s),e=e.next}while(e!==n);return hs(e)}function Vp(n,t,e,i,s,o){let l=n;do{let h=l.next.next;for(;h!==l.prev;){if(l.i!==h.i&&Kp(l,h)){let u=Tf(l,h);l=hs(l,l.next),u=hs(u,u.next),$r(l,t,e,i,s,o,0),$r(u,t,e,i,s,o,0);return}h=h.next}l=l.next}while(l!==n)}function Hp(n,t,e,i){let s=[];for(let o=0,l=t.length;o<l;o++){let h=t[o]*i,u=o<l-1?t[o+1]*i:n.length,f=Mf(n,h,u,i,!1);f===f.next&&(f.steiner=!0),s.push($p(f))}s.sort(Xp);for(let o=0;o<s.length;o++)e=Wp(s[o],e);return e}function Xp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Wp(n,t){let e=Yp(n,t);if(!e)return t;let i=Tf(e,n);return hs(i,i.next),hs(e,e.next)}function Yp(n,t){let e=t,i=n.x,s=n.y,o=-1/0,l;if(nr(n,e))return e;do{if(nr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,l=e.x<e.next.x?e:e.next,g===i))return l}e=e.next}while(e!==t);if(!l)return null;let h=l,u=l.x,f=l.y,p=1/0;e=l;do{if(i>=e.x&&e.x>=u&&i!==e.x&&Sf(s<f?i:o,s,u,f,s<f?o:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);Kr(e,n)&&(g<p||g===p&&(e.x>l.x||e.x===l.x&&qp(l,e)))&&(l=e,p=g)}e=e.next}while(e!==h);return l}function qp(n,t){return $e(n.prev,n,t.prev)<0&&$e(t.next,n,n.next)<0}function Zp(n,t,e,i){let s=n;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Jp(s)}function Jp(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let l=i,h=0;for(let f=0;f<e&&(h++,l=l.nextZ,!!l);f++);let u=e;for(;h>0||u>0&&l;)h!==0&&(u===0||!l||i.z<=l.z)?(s=i,i=i.nextZ,h--):(s=l,l=l.nextZ,u--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=l}o.nextZ=null,e*=2}while(t>1);return n}function Gc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function $p(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Sf(n,t,e,i,s,o,l,h){return(s-l)*(t-h)>=(n-l)*(o-h)&&(n-l)*(i-h)>=(e-l)*(t-h)&&(e-l)*(o-h)>=(s-l)*(i-h)}function Pr(n,t,e,i,s,o,l,h){return!(n===l&&t===h)&&Sf(n,t,e,i,s,o,l,h)}function Kp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!jp(n,t)&&(Kr(n,t)&&Kr(t,n)&&Qp(n,t)&&($e(n.prev,n,t.prev)||$e(n,t.prev,t))||nr(n,t)&&$e(n.prev,n,n.next)>0&&$e(t.prev,t,t.next)>0)}function $e(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function nr(n,t){return n.x===t.x&&n.y===t.y}function bf(n,t,e,i){let s=aa($e(n,t,e)),o=aa($e(n,t,i)),l=aa($e(e,i,n)),h=aa($e(e,i,t));return!!(s!==o&&l!==h||s===0&&oa(n,e,t)||o===0&&oa(n,i,t)||l===0&&oa(e,n,i)||h===0&&oa(e,t,i))}function oa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function aa(n){return n>0?1:n<0?-1:0}function jp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&bf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Kr(n,t){return $e(n.prev,n,n.next)<0?$e(n,t,n.next)>=0&&$e(n,n.prev,t)>=0:$e(n,t,n.prev)<0||$e(n,n.next,t)<0}function Qp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Tf(n,t){let e=Vc(n.i,n.x,n.y),i=Vc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function Tu(n,t,e,i){let s=Vc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tm(n,t,e,i){let s=0;for(let o=t,l=e-i;o<e;o+=i)s+=(n[l]-n[o])*(n[o+1]+n[l+1]),l=o;return s}var Hc=class{static triangulate(t,e,i=2){return Bp(t,e,i)}},as=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];wu(t),Au(i,t);let l=t.length;e.forEach(wu);for(let u=0;u<e.length;u++)s.push(l),l+=e[u].length,Au(i,e[u]);let h=Hc.triangulate(i,s);for(let u=0;u<h.length;u+=3)o.push(h.slice(u,u+3));return o}};function wu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Au(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Dn=class n extends je{constructor(t=new Ln([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],o=[];for(let h=0,u=t.length;h<u;h++){let f=t[h];l(f)}this.setAttribute("position",new Te(s,3)),this.setAttribute("uv",new Te(o,2)),this.computeVertexNormals();function l(h){let u=[],f=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,_=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:_-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,M=e.bevelSegments!==void 0?e.bevelSegments:3,S=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:em,I,C=!1,N,P,v,w;if(S){I=S.getSpacedPoints(p),C=!0,m=!1;let ut=S.isCatmullRomCurve3?S.closed:!1;N=S.computeFrenetFrames(p,ut),P=new W,v=new W,w=new W}m||(M=0,_=0,y=0,b=0);let U=h.extractPoints(f),O=U.shape,k=U.holes;!as.isClockWise(O)&&(O=O.reverse());for(let ut=0,lt=k.length;ut<lt;ut++){let gt=k[ut];as.isClockWise(gt)&&(k[ut]=gt.reverse())}function z(ut){let gt=10000000000000001e-36,Wt=ut[0];for(let Tt=1;Tt<=ut.length;Tt++){let se=Tt%ut.length,qt=ut[se],pe=qt.x-Wt.x,me=qt.y-Wt.y,Se=pe*pe+me*me,F=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Wt.x),Math.abs(Wt.y)),Mt=gt*F*F;if(Se<=Mt){ut.splice(se,1),Tt--;continue}Wt=qt}}z(O),k.forEach(z);let Y=k.length,J=O;for(let ut=0;ut<Y;ut++){let lt=k[ut];O=O.concat(lt)}function tt(ut,lt,gt){return lt||xe("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(lt,gt)}let $=O.length;function ht(ut,lt,gt){let Wt,Tt,se,qt=ut.x-lt.x,pe=ut.y-lt.y,me=gt.x-ut.x,Se=gt.y-ut.y,F=qt*qt+pe*pe,Mt=qt*Se-pe*me;if(Math.abs(Mt)>Number.EPSILON){let X=Math.sqrt(F),j=Math.sqrt(me*me+Se*Se),et=lt.x-pe/X,zt=lt.y+qt/X,St=gt.x-Se/j,Gt=gt.y+me/j,R=((St-et)*Se-(Gt-zt)*me)/(qt*Se-pe*me);Wt=et+qt*R-ut.x,Tt=zt+pe*R-ut.y;let E=Wt*Wt+Tt*Tt;if(E<=2)return new Pt(Wt,Tt);se=Math.sqrt(E/2)}else{let X=!1;qt>Number.EPSILON?me>Number.EPSILON&&(X=!0):qt<-Number.EPSILON?me<-Number.EPSILON&&(X=!0):Math.sign(pe)===Math.sign(Se)&&(X=!0),X?(Wt=-pe,Tt=qt,se=Math.sqrt(F)):(Wt=qt,Tt=pe,se=Math.sqrt(F/2))}return new Pt(Wt/se,Tt/se)}let it=[];for(let ut=0,lt=J.length,gt=lt-1,Wt=ut+1;ut<lt;ut++,gt++,Wt++)gt===lt&&(gt=0),Wt===lt&&(Wt=0),it[ut]=ht(J[ut],J[gt],J[Wt]);let ot=[],vt,Ct=it.concat();for(let ut=0,lt=Y;ut<lt;ut++){let gt=k[ut];vt=[];for(let Wt=0,Tt=gt.length,se=Tt-1,qt=Wt+1;Wt<Tt;Wt++,se++,qt++)se===Tt&&(se=0),qt===Tt&&(qt=0),vt[Wt]=ht(gt[Wt],gt[se],gt[qt]);ot.push(vt),Ct=Ct.concat(vt)}let nt;if(M===0)nt=as.triangulateShape(J,k);else{let ut=[],lt=[];for(let gt=0;gt<M;gt++){let Wt=gt/M,Tt=_*Math.cos(Wt*Math.PI/2),se=y*Math.sin(Wt*Math.PI/2)+b;for(let qt=0,pe=J.length;qt<pe;qt++){let me=tt(J[qt],it[qt],se);kt(me.x,me.y,-Tt),Wt===0&&ut.push(me)}for(let qt=0,pe=Y;qt<pe;qt++){let me=k[qt];vt=ot[qt];let Se=[];for(let F=0,Mt=me.length;F<Mt;F++){let X=tt(me[F],vt[F],se);kt(X.x,X.y,-Tt),Wt===0&&Se.push(X)}Wt===0&&lt.push(Se)}}nt=as.triangulateShape(ut,lt)}let Z=nt.length,xt=y+b;for(let ut=0;ut<$;ut++){let lt=m?tt(O[ut],Ct[ut],xt):O[ut];C?(v.copy(N.normals[0]).multiplyScalar(lt.x),P.copy(N.binormals[0]).multiplyScalar(lt.y),w.copy(I[0]).add(v).add(P),kt(w.x,w.y,w.z)):kt(lt.x,lt.y,0)}for(let ut=1;ut<=p;ut++)for(let lt=0;lt<$;lt++){let gt=m?tt(O[lt],Ct[lt],xt):O[lt];C?(v.copy(N.normals[ut]).multiplyScalar(gt.x),P.copy(N.binormals[ut]).multiplyScalar(gt.y),w.copy(I[ut]).add(v).add(P),kt(w.x,w.y,w.z)):kt(gt.x,gt.y,g/p*ut)}for(let ut=M-1;ut>=0;ut--){let lt=ut/M,gt=_*Math.cos(lt*Math.PI/2),Wt=y*Math.sin(lt*Math.PI/2)+b;for(let Tt=0,se=J.length;Tt<se;Tt++){let qt=tt(J[Tt],it[Tt],Wt);kt(qt.x,qt.y,g+gt)}for(let Tt=0,se=k.length;Tt<se;Tt++){let qt=k[Tt];vt=ot[Tt];for(let pe=0,me=qt.length;pe<me;pe++){let Se=tt(qt[pe],vt[pe],Wt);C?kt(Se.x,Se.y+I[p-1].y,I[p-1].x+gt):kt(Se.x,Se.y,g+gt)}}}Et(),Xt();function Et(){let ut=s.length/3;if(m){let lt=0,gt=$*lt;for(let Wt=0;Wt<Z;Wt++){let Tt=nt[Wt];ne(Tt[2]+gt,Tt[1]+gt,Tt[0]+gt)}lt=p+M*2,gt=$*lt;for(let Wt=0;Wt<Z;Wt++){let Tt=nt[Wt];ne(Tt[0]+gt,Tt[1]+gt,Tt[2]+gt)}}else{for(let lt=0;lt<Z;lt++){let gt=nt[lt];ne(gt[2],gt[1],gt[0])}for(let lt=0;lt<Z;lt++){let gt=nt[lt];ne(gt[0]+$*p,gt[1]+$*p,gt[2]+$*p)}}i.addGroup(ut,s.length/3-ut,0)}function Xt(){let ut=s.length/3,lt=0;At(J,lt),lt+=J.length;for(let gt=0,Wt=k.length;gt<Wt;gt++){let Tt=k[gt];At(Tt,lt),lt+=Tt.length}i.addGroup(ut,s.length/3-ut,1)}function At(ut,lt){let gt=ut.length;for(;--gt>=0;){let Wt=gt,Tt=gt-1;Tt<0&&(Tt=ut.length-1);for(let se=0,qt=p+M*2;se<qt;se++){let pe=$*se,me=$*(se+1),Se=lt+Wt+pe,F=lt+Tt+pe,Mt=lt+Tt+me,X=lt+Wt+me;Bt(Se,F,Mt,X)}}}function kt(ut,lt,gt){u.push(ut),u.push(lt),u.push(gt)}function ne(ut,lt,gt){Zt(ut),Zt(lt),Zt(gt);let Wt=s.length/3,Tt=A.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);Jt(Tt[0]),Jt(Tt[1]),Jt(Tt[2])}function Bt(ut,lt,gt,Wt){Zt(ut),Zt(lt),Zt(Wt),Zt(lt),Zt(gt),Zt(Wt);let Tt=s.length/3,se=A.generateSideWallUV(i,s,Tt-6,Tt-3,Tt-2,Tt-1);Jt(se[0]),Jt(se[1]),Jt(se[3]),Jt(se[1]),Jt(se[2]),Jt(se[3])}function Zt(ut){s.push(u[ut*3+0]),s.push(u[ut*3+1]),s.push(u[ut*3+2])}function Jt(ut){o.push(ut.x),o.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return nm(e,i,t)}static fromJSON(t,e){let i=[];for(let o=0,l=t.shapes.length;o<l;o++){let h=e[t.shapes[o]];i.push(h)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ra[s.type]().fromJSON(s)),new n(i,t.options)}},em={generateTopUV:function(n,t,e,i,s){let o=t[e*3],l=t[e*3+1],h=t[i*3],u=t[i*3+1],f=t[s*3],p=t[s*3+1];return[new Pt(o,l),new Pt(h,u),new Pt(f,p)]},generateSideWallUV:function(n,t,e,i,s,o){let l=t[e*3],h=t[e*3+1],u=t[e*3+2],f=t[i*3],p=t[i*3+1],g=t[i*3+2],m=t[s*3],_=t[s*3+1],y=t[s*3+2],b=t[o*3],M=t[o*3+1],S=t[o*3+2];return Math.abs(h-p)<Math.abs(l-f)?[new Pt(l,1-u),new Pt(f,1-g),new Pt(m,1-y),new Pt(b,1-S)]:[new Pt(h,1-u),new Pt(p,1-g),new Pt(_,1-y),new Pt(M,1-S)]}};function nm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qr=class n extends je{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);let o=[],l=[],h=[],u=[],f=[],p=1/e,g=new W,m=new Pt,_=new W,y=new W,b=new W,M=0,S=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:M=t[A+1].x-t[A].x,S=t[A+1].y-t[A].y,_.x=S*1,_.y=-M,_.z=S*0,b.copy(_),_.normalize(),u.push(_.x,_.y,_.z);break;case t.length-1:b.normalize(),u.push(b.x,b.y,b.z);break;default:M=t[A+1].x-t[A].x,S=t[A+1].y-t[A].y,_.x=S*1,_.y=-M,_.z=S*0,y.copy(_),_.x+=b.x,_.y+=b.y,_.z+=b.z,_.normalize(),u.push(_.x,_.y,_.z),b.copy(y)}for(let A=0;A<=e;A++){let I=i+A*p*s,C=Math.sin(I),N=Math.cos(I);for(let P=0;P<=t.length-1;P++){g.x=t[P].x*C,g.y=t[P].y,g.z=t[P].x*N,l.push(g.x,g.y,g.z),m.x=A/e,m.y=P/(t.length-1),h.push(m.x,m.y);let v=u[3*P+0]*C,w=u[3*P+1],U=u[3*P+0]*N;f.push(v,w,U)}}for(let A=0;A<e;A++)for(let I=0;I<t.length-1;I++){let C=I+A*t.length,N=C,P=C+t.length,v=C+t.length+1,w=C+1;o.push(N,P,w),o.push(v,w,P)}this.setIndex(o),this.setAttribute("position",new Te(l,3)),this.setAttribute("uv",new Te(h,2)),this.setAttribute("normal",new Te(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ai=class n extends je{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,l=e/2,h=Math.floor(i),u=Math.floor(s),f=h+1,p=u+1,g=t/h,m=e/u,_=[],y=[],b=[],M=[];for(let S=0;S<p;S++){let A=S*m-l;for(let I=0;I<f;I++){let C=I*g-o;y.push(C,-A,0),b.push(0,0,1),M.push(I/h),M.push(1-S/u)}}for(let S=0;S<u;S++)for(let A=0;A<h;A++){let I=A+f*S,C=A+f*(S+1),N=A+1+f*(S+1),P=A+1+f*S;_.push(I,C,P),_.push(C,N,P)}this.setIndex(_),this.setAttribute("position",new Te(y,3)),this.setAttribute("normal",new Te(b,3)),this.setAttribute("uv",new Te(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Sn=class n extends je{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:l,thetaLength:h},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let u=Math.min(l+h,Math.PI),f=0,p=[],g=new W,m=new W,_=[],y=[],b=[],M=[];for(let S=0;S<=i;S++){let A=[],I=S/i,C=l+I*h,N=t*Math.cos(C),P=Math.sqrt(t*t-N*N),v=0;S===0&&l===0?v=.5/e:S===i&&u===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let U=w/e,O=s+U*o;g.x=-P*Math.cos(O),g.y=N,g.z=P*Math.sin(O),y.push(g.x,g.y,g.z),m.copy(g).normalize(),b.push(m.x,m.y,m.z),M.push(U+v,1-I),A.push(f++)}p.push(A)}for(let S=0;S<i;S++)for(let A=0;A<e;A++){let I=p[S][A+1],C=p[S][A],N=p[S+1][A],P=p[S+1][A+1];(S!==0||l>0)&&_.push(I,C,P),(S!==i-1||u<Math.PI)&&_.push(C,N,P)}this.setIndex(_),this.setAttribute("position",new Te(y,3)),this.setAttribute("normal",new Te(b,3)),this.setAttribute("uv",new Te(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ir=class n extends je{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,l=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:l,thetaLength:h},i=Math.floor(i),s=Math.floor(s);let u=[],f=[],p=[],g=[],m=new W,_=new W,y=new W;for(let b=0;b<=i;b++){let M=l+b/i*h;for(let S=0;S<=s;S++){let A=S/s*o;_.x=(t+e*Math.cos(M))*Math.cos(A),_.y=(t+e*Math.cos(M))*Math.sin(A),_.z=e*Math.sin(M),f.push(_.x,_.y,_.z),m.x=t*Math.cos(A),m.y=t*Math.sin(A),y.subVectors(_,m).normalize(),p.push(y.x,y.y,y.z),g.push(S/s),g.push(b/i)}}for(let b=1;b<=i;b++)for(let M=1;M<=s;M++){let S=(s+1)*b+M-1,A=(s+1)*(b-1)+M-1,I=(s+1)*(b-1)+M,C=(s+1)*b+M;u.push(S,A,C),u.push(A,I,C)}this.setIndex(u),this.setAttribute("position",new Te(f,3)),this.setAttribute("normal",new Te(p,3)),this.setAttribute("uv",new Te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var li=class n extends je{constructor(t=new Zr(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};let l=t.computeFrenetFrames(e,o);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let h=new W,u=new W,f=new Pt,p=new W,g=[],m=[],_=[],y=[];b(),this.setIndex(y),this.setAttribute("position",new Te(g,3)),this.setAttribute("normal",new Te(m,3)),this.setAttribute("uv",new Te(_,2));function b(){for(let I=0;I<e;I++)M(I);M(o===!1?e:0),A(),S()}function M(I){p=t.getPointAt(I/e,p);let C=l.normals[I],N=l.binormals[I];for(let P=0;P<=s;P++){let v=P/s*Math.PI*2,w=Math.sin(v),U=-Math.cos(v);u.x=U*C.x+w*N.x,u.y=U*C.y+w*N.y,u.z=U*C.z+w*N.z,u.normalize(),m.push(u.x,u.y,u.z),h.x=p.x+i*u.x,h.y=p.y+i*u.y,h.z=p.z+i*u.z,g.push(h.x,h.y,h.z)}}function S(){for(let I=1;I<=e;I++)for(let C=1;C<=s;C++){let N=(s+1)*(I-1)+(C-1),P=(s+1)*I+(C-1),v=(s+1)*I+C,w=(s+1)*(I-1)+C;y.push(N,P,w),y.push(P,v,w)}}function A(){for(let I=0;I<=e;I++)for(let C=0;C<=s;C++)f.x=I/e,f.y=C/s,_.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var to=class extends oi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new be(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Eu(s))s.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let o=[];for(let l=0,h=s.length;l<h;l++)o[l]=s[l].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function dn(n){let t={};for(let e=0;e<n.length;e++){let i=xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Eu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function im(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function bh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var wf={clone:xs,merge:dn},sm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Nn=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sm,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new be().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Da=class extends Nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ve=class extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var eo=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Na=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function la(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let l;e:{i:if(!(t<s)){for(let h=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===h)break;if(o=s,s=e[++i],t<s)break t}l=e.length;break e}if(!(t>=o)){let h=e[1];t<h&&(i=2,o=h);for(let u=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(s=o,o=e[--i-1],t>=o)break t}l=i,i=0;break e}break n}for(;i<l;){let h=i+l>>>1;t<e[h]?l=h:i=h+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let l=0;l!==s;++l)e[l]=i[o+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends Hi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bc,endingEnd:Bc}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,l=t+1,h=s[o],u=s[l];if(h===void 0)switch(this.getSettings_().endingStart){case zc:o=t,h=2*e-i;break;case kc:o=s.length-2,h=e+s[o]-s[o+1];break;default:o=t,h=i}if(u===void 0)switch(this.getSettings_().endingEnd){case zc:l=t,u=2*i-e;break;case kc:l=1,u=i+s[1]-s[0];break;default:l=t-1,u=e}let f=(i-e)*.5,p=this.valueSize;this._weightPrev=f/(e-h),this._weightNext=f/(u-i),this._offsetPrev=o*p,this._offsetNext=l*p}interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,f=u-h,p=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,_=this._weightNext,y=(i-e)/(s-e),b=y*y,M=b*y,S=-m*M+2*m*b-m*y,A=(1+m)*M+(-1.5-2*m)*b+(-.5+m)*y+1,I=(-1-_)*M+(1.5+_)*b+.5*y,C=_*M-_*b;for(let N=0;N!==h;++N)o[N]=S*l[p+N]+A*l[f+N]+I*l[u+N]+C*l[g+N];return o}},Ua=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,f=u-h,p=(i-e)/(s-e),g=1-p;for(let m=0;m!==h;++m)o[m]=l[f+m]*g+l[u+m]*p;return o}},Ba=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},za=class extends Hi{interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,f=u-h,p=this.inTangents,g=this.outTangents;if(!p||!g){let y=(i-e)/(s-e),b=1-y;for(let M=0;M!==h;++M)o[M]=l[f+M]*b+l[u+M]*y;return o}let m=h*2,_=t-1;for(let y=0;y!==h;++y){let b=l[f+y],M=l[u+y],S=_*m+y*2,A=g[S],I=g[S+1],C=t*m+y*2,N=p[C],P=p[C+1],v=am(i,e,A,N,s);o[y]=Af(v,b,I,P,M)}return o}};function Af(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function om(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function am(n,t,e,i,s){let o=(n-t)/(s-t);for(let l=0;l<8;l++){let h=Af(o,t,e,i,s)-n;if(Math.abs(h)<1e-10)break;let u=om(o,t,e,i,s);if(Math.abs(u)<1e-10)break;o=Math.max(0,Math.min(1,o-h/u))}return o}var On=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),la(t.settings)&&(i.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ba(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new za(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case fa:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Me("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;la(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;la(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,l=s-1;for(;o!==s&&i[o]<t;)++o;for(;l!==-1&&i[l]>e;)--l;if(++l,o!==0||l!==s){o>=l&&(l=Math.max(l,1),o=l-1);let h=this.getValueSize();this.times=i.slice(o,l),this.values=this.values.slice(o*h,l*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let h=0;h!==o;h++){let u=i[h];if(typeof u=="number"&&isNaN(u)){xe("KeyframeTrack: Time is not a valid number.",this,h,u),t=!1;break}if(l!==null&&l>u){xe("KeyframeTrack: Out of order keys.",this,h,u,l),t=!1;break}l=u}if(s!==void 0&&Jd(s))for(let h=0,u=s.length;h!==u;++h){let f=s[h];if(isNaN(f)){xe("KeyframeTrack: Value is not a valid number.",this,h,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fa,o=t.length-1,l=1;for(let h=1;h<o;++h){let u=!1,f=t[h],p=t[h+1];if(f!==p&&(h!==1||f!==t[0]))if(s)u=!0;else{let g=h*i,m=g-i,_=g+i;for(let y=0;y!==i;++y){let b=e[g+y];if(b!==e[m+y]||b!==e[_+y]){u=!0;break}}}if(u){if(h!==l){t[l]=t[h];let g=h*i,m=l*i;for(let _=0;_!==i;++_)e[m+_]=e[g+_]}++l}}if(o>0){t[l]=t[o];for(let h=o*i,u=l*i,f=0;f!==i;++f)e[u+f]=e[h+f];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,la(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Cu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}On.prototype.ValueTypeName="";On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=Sa;var Xi=class extends On{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Dr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};ka.prototype.ValueTypeName="color";var Ga=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};Ga.prototype.ValueTypeName="number";var Va=class extends Hi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=(i-e)/(s-e),f=t*h;for(let p=f+h;f!==p;f+=4)xn.slerpFlat(o,0,l,f-h,l,f,u);return o}},no=class extends On{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}};no.prototype.ValueTypeName="quaternion";no.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends On{constructor(t,e,i){super(t,e,i)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=Dr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends On{constructor(t,e,i,s){super(t,e,i,s)}};Ha.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,i){let s=this,o=!1,l=0,h=0,u,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){h++,o===!1&&s.onStart!==void 0&&s.onStart(p,l,h),o=!0},this.itemEnd=function(p){l++,s.onProgress!==void 0&&s.onProgress(p,l,h),l===h&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,g){return f.push(p,g),this},this.removeHandler=function(p){let g=f.indexOf(p);return g!==-1&&f.splice(g,2),this},this.getHandler=function(p){for(let g=0,m=f.length;g<m;g+=2){let _=f[g],y=f[g+1];if(_.global&&(_.lastIndex=0),_.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new Xa,Wa=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new be(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Fc=new Be,Iu=new W,Ru=new W,so=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vi,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Fc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,l=s?s.z/o.x:1,h=s?s.w/o.y:1,u=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===Ys||t.reversedDepth?e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+f,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+f,0,0,.5,.5,0,0,0,1),e.multiply(Fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ca=new W,ha=new xn,ei=new W,ro=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ha,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ca,ha,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bi=new W,Lu=new Pt,Du=new Pt,fn=class extends ro{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Du),e.subVectors(Du,Lu)}setViewOffset(t,e,i,s,o,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,f=l.fullHeight;o+=l.offsetX*s/u,e-=l.offsetY*i/f,s*=l.width/u,i*=l.height/f}let h=this.filmOffset;h!==0&&(o+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Xc=class extends so{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0}},oo=class extends io{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Xc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},us=class extends ro{constructor(t=-1,e=1,i=1,s=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,l=i+t,h=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,h-=p*this.view.offsetY,u=h-p*this.view.height}this.projectionMatrix.makeOrthographic(o,l,h,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wc=class extends so{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=-90,Hs=1,rr=class extends vn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Vs,Hs,t,e);s.layers=this.layers,this.add(s);let o=new fn(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let l=new fn(Vs,Hs,t,e);l.layers=this.layers,this.add(l);let h=new fn(Vs,Hs,t,e);h.layers=this.layers,this.add(h);let u=new fn(Vs,Hs,t,e);u.layers=this.layers,this.add(u);let f=new fn(Vs,Hs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,l,h,u]=e;for(let f of e)this.remove(f);if(t===zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,l,h,u,f,p]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,2,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,3,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(i,4,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,m,_),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Ya=class extends fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",lm=new RegExp("["+Th+"]","g"),wh="[^"+Th+"]",cm="[^"+Th.replace("\\.","")+"]",hm=/((?:WC+[\/:])*)/.source.replace("WC",wh),um=/(WCOD+)?/.source.replace("WCOD",cm),fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),dm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),pm=new RegExp("^"+hm+um+fm+dm+"$"),mm=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],Yc=class{constructor(t,e,i){let s=i||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(lm,"")}static parseTrackName(t){let e=pm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);mm.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let l=0;l<o.length;l++){let h=o[l];if(h.name===e||h.uuid===e)return h;let u=i(h.children);if(u)return u}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(i)||ua.includes(e.objectIndex)||ua.includes(s)||ua.includes(o)){xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let l=t[s];if(l===void 0){let f=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(l[o]===void 0){xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=Yc;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);var Nu=new Be,ao=class{constructor(t,e,i=0,s=1/0){this.ray=new ls(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new $s,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):xe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Nu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nu),this}intersectObject(t,e=!0,i=[]){return qc(t,this,i,e),i.sort(Ou),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)qc(t[s],this,i,e);return i.sort(Ou),i}};function Ou(n,t){return n.distance-t.distance}function qc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let o=n.children;for(let l=0,h=o.length;l<h;l++)qc(o[l],t,e,!0)}}var or=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Pe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Zc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}};var lo=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ah(n,t,e,i){let s=gm(i);switch(e){case dh:return n*t;case Qa:return n*t/s.components*s.byteLength;case tl:return n*t/s.components*s.byteLength;case Ji:return n*t*2/s.components*s.byteLength;case el:return n*t*2/s.components*s.byteLength;case ph:return n*t*3/s.components*s.byteLength;case Qn:return n*t*4/s.components*s.byteLength;case nl:return n*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sl:case ol:return Math.max(n,16)*Math.max(t,8)/4;case il:case rl:return Math.max(n,8)*Math.max(t,8)/2;case al:case ll:case hl:case ul:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cl:case _o:case fl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case gl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Al:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case El:case Pl:case Cl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Il:case Rl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xo:case Ll:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gm(n){switch(n){case bn:case ch:return{byteLength:1,components:1};case cr:case hh:case Fn:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case jn:case $a:case Tn:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jf(){let n=null,t=!1,e=null,i=null;function s(o,l){i=n.requestAnimationFrame(s),e(o,l)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function bm(n){let t=new WeakMap;function e(u,f){let p=u.array,g=u.usage,m=p.byteLength,_=n.createBuffer();n.bindBuffer(f,_),n.bufferData(f,p,g),u.onUploadCallback();let y;if(p instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=n.HALF_FLOAT;else if(p instanceof Uint16Array)y=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=n.SHORT;else if(p instanceof Uint32Array)y=n.UNSIGNED_INT;else if(p instanceof Int32Array)y=n.INT;else if(p instanceof Int8Array)y=n.BYTE;else if(p instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:m}}function i(u,f,p){let g=f.array,m=f.updateRanges;if(n.bindBuffer(p,u),m.length===0)n.bufferSubData(p,0,g);else{m.sort(s);let _=0;for(let y=1;y<m.length;y++){let b=m[_],M=m[y];M.start<=b.start+b.count+1?b.count=Math.max(b.count,M.start+M.count-b.start):(++_,m[_]=M)}m.length=_+1;for(let y=0,b=m.length;y<b;y++){let M=m[y];n.bufferSubData(p,M.start*g.BYTES_PER_ELEMENT,g,M.start,M.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(u,f){return u.start-f.start}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let f=t.get(u);f&&(n.deleteBuffer(f.buffer),t.delete(u))}function h(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let g=t.get(u);(!g||g.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=t.get(u);if(p===void 0)t.set(u,e(u,f));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,u,f),p.version=u.version}}return{get:o,remove:l,update:h}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Bm=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mg=`#ifdef USE_ANISOTROPY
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,Mg=`uniform sampler2D dfgLUT;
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
}`,Sg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Og=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ug=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l0=`float getShadowMask() {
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
}`,c0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f0=`#ifdef USE_SKINNING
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
#endif`,d0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#ifdef USE_TRANSMISSION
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T0=`uniform sampler2D t2D;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform float backgroundBlurriness;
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,L0=`#define DISTANCE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#define LAMBERT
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
}`,k0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,V0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,W0=`#define PHONG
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
}`,Y0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,Z0=`#define STANDARD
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
}`,J0=`#define TOON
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
}`,$0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,t_=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,n_=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Tm,alphahash_pars_fragment:wm,alphamap_fragment:Am,alphamap_pars_fragment:Em,alphatest_fragment:Pm,alphatest_pars_fragment:Cm,aomap_fragment:Im,aomap_pars_fragment:Rm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Nm,beginnormal_vertex:Om,bsdfs:Fm,iridescence_fragment:Um,bumpmap_pars_fragment:Bm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Vm,color_fragment:Hm,color_pars_fragment:Xm,color_pars_vertex:Wm,color_vertex:Ym,common:qm,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:$m,emissivemap_fragment:Km,emissivemap_pars_fragment:jm,colorspace_fragment:Qm,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:fg,lights_lambert_pars_fragment:dg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:_g,lights_phong_fragment:xg,lights_phong_pars_fragment:yg,lights_physical_fragment:vg,lights_physical_pars_fragment:Mg,lights_fragment_begin:Sg,lights_fragment_maps:bg,lights_fragment_end:Tg,lightprobes_pars_fragment:wg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Eg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:Cg,map_fragment:Ig,map_pars_fragment:Rg,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Og,morphinstance_vertex:Fg,morphcolor_vertex:Ug,morphnormal_vertex:Bg,morphtarget_pars_vertex:zg,morphtarget_vertex:kg,normal_fragment_begin:Gg,normal_fragment_maps:Vg,normal_pars_fragment:Hg,normal_pars_vertex:Xg,normal_vertex:Wg,normalmap_pars_fragment:Yg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Zg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:$g,opaque_fragment:Kg,packing:jg,premultiplied_alpha_fragment:Qg,project_vertex:t0,dithering_fragment:e0,dithering_pars_fragment:n0,roughnessmap_fragment:i0,roughnessmap_pars_fragment:s0,shadowmap_pars_fragment:r0,shadowmap_pars_vertex:o0,shadowmap_vertex:a0,shadowmask_pars_fragment:l0,skinbase_vertex:c0,skinning_pars_vertex:h0,skinning_vertex:u0,skinnormal_vertex:f0,specularmap_fragment:d0,specularmap_pars_fragment:p0,tonemapping_fragment:m0,tonemapping_pars_fragment:g0,transmission_fragment:_0,transmission_pars_fragment:x0,uv_pars_fragment:y0,uv_pars_vertex:v0,uv_vertex:M0,worldpos_vertex:S0,background_vert:b0,background_frag:T0,backgroundCube_vert:w0,backgroundCube_frag:A0,cube_vert:E0,cube_frag:P0,depth_vert:C0,depth_frag:I0,distance_vert:R0,distance_frag:L0,equirect_vert:D0,equirect_frag:N0,linedashed_vert:O0,linedashed_frag:F0,meshbasic_vert:U0,meshbasic_frag:B0,meshlambert_vert:z0,meshlambert_frag:k0,meshmatcap_vert:G0,meshmatcap_frag:V0,meshnormal_vert:H0,meshnormal_frag:X0,meshphong_vert:W0,meshphong_frag:Y0,meshphysical_vert:q0,meshphysical_frag:Z0,meshtoon_vert:J0,meshtoon_frag:$0,points_vert:K0,points_frag:j0,shadow_vert:Q0,shadow_frag:t_,sprite_vert:e_,sprite_frag:n_},bo=class extends an{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $n(5,5,5),o=new Nn({name:"CubemapFromEquirect",uniforms:xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:Ei});o.uniforms.tEquirect.value=e;let l=new Ue(s,o),h=e.minFilter;return e.minFilter===ms&&(e.minFilter=_n),new rr(1,10,this).update(t,l),e.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,s);t.setRenderTarget(o)}},Fl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new rr(1,10,null),this._boxMesh=new Ue(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Pi||t.mapping===Zi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ul(n,t,e){return new bo(n,{minFilter:ms,generateMipmaps:t,type:Fn,colorSpace:Nr,depthBuffer:e})}function fr(n,t,e){return new Nn({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:ln,blending:Ei,depthTest:!1,depthWrite:!1})}function Pf(n){return fr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(n){return fr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i_=256,If=256,s_=512,Ch=class{constructor(t){this._cubeMapGenerator=new Fl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,o=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,l=Math.min(Math.max(vo(6/o),16),i_),h=Math.min(2*l,If),u=2/h,f=2/l,p=Math.max(Math.sqrt(Math.max(o*o-f*f/3-u*u/6,0)),.25*f);i!==null&&i.width!==l&&(i.dispose(),i=null),i===null&&(i=Ul(l,!1,!1),i.texture.minFilter=_n);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=r_());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(p*p),m.level.value=Math.log2(g.width/h),m.sourceSize.value=h,m.radius.value=l>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pi||t.mapping===Zi?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(vo(s),If),s_);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ul(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function r_(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ee={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},di={basic:{uniforms:dn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:dn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:dn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:dn([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:dn([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new be(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:dn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:dn([ee.points,ee.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:dn([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:dn([ee.common,ee.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:dn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:dn([ee.sprite,ee.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:dn([ee.common,ee.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:dn([ee.lights,ee.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};di.physical={uniforms:dn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Nl={r:0,b:0,g:0},o_=new Be,$f=new Ee;$f.set(-1,0,0,0,1,0,0,0,1);function a_(n,t,e,i,s,o){let l=new be(0),h=s===!0?0:1,u,f,p=null,g=0,m=null,_=new WeakMap,y=null;function b(N){let P=N.isScene===!0?N.background:null;if(P&&P.isTexture){let v=P.mapping;(v===Pi||v===Zi||v===ho||v===uo)&&N.backgroundBlurriness>0&&P.isPMREMTexture===!1?P=M(N):P=t.get(P)}return P}function M(N){let P=N.background,v=_.get(N);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},_.set(N,v));let w=N.backgroundBlurriness;if(v.texture!==P||v.version!==P.pmremVersion||v.blurriness!==w){let U=P.image;if(!(U&&(P.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;y===null&&(y=new Ch(n)),v.renderTarget=y.fromTexture(P,w,v.renderTarget),v.texture!==P&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),P.addEventListener("dispose",v.onTextureDispose),v.texture=P),v.version=P.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function S(N){let P=!1,v=b(N);v===null?I(l,h):v&&v.isColor&&(I(v,1),P=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function A(N,P){let v=b(P);v&&v.isCubeTexture?(f===void 0&&(f=new Ue(new $n(1,1,1),new Nn({name:"BackgroundCubeMaterial",uniforms:xs(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,U,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=v,f.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(P.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply($f),f.material.toneMapped=De.getTransfer(v.colorSpace)!==Ge,(p!==v||g!==v.version||m!==n.toneMapping)&&(f.material.needsUpdate=!0,p=v,g=v.version,m=n.toneMapping),f.layers.enableAll(),N.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(u===void 0&&(u=new Ue(new ai(2,2),new Nn({name:"BackgroundMaterial",uniforms:xs(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=v,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.toneMapped=De.getTransfer(v.colorSpace)!==Ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),u.material.uniforms.uvTransform.value.copy(v.matrix),(p!==v||g!==v.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,p=v,g=v.version,m=n.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null))}function I(N,P){N.getRGB(Nl,bh(n)),e.buffers.color.setClear(Nl.r,Nl.g,Nl.b,P,o)}function C(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),_=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return l},setClearColor:function(N,P=1){l.set(N),h=P,I(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,I(l,h)},render:S,addToRenderList:A,dispose:C}}function l_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),o=s,l=!1;function h(k,q,z,Y,J){let tt=!1,$=g(k,Y,z,q);o!==$&&(o=$,f(o.object)),tt=_(k,Y,z,J),tt&&y(k,Y,z,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(tt||l)&&(l=!1,C(k,q,z,Y),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function u(){return n.createVertexArray()}function f(k){return n.bindVertexArray(k)}function p(k){return n.deleteVertexArray(k)}function g(k,q,z,Y){let J=Y.wireframe===!0,tt=i[q.id];tt===void 0&&(tt={},i[q.id]=tt);let $=k.isInstancedMesh===!0?k.id:0,ht=tt[$];ht===void 0&&(ht={},tt[$]=ht);let it=ht[z.id];it===void 0&&(it={},ht[z.id]=it);let ot=it[J];return ot===void 0&&(ot=m(u()),it[J]=ot),ot}function m(k){let q=[],z=[],Y=[];for(let J=0;J<e;J++)q[J]=0,z[J]=0,Y[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:z,attributeDivisors:Y,object:k,attributes:{},index:null}}function _(k,q,z,Y){let J=o.attributes,tt=q.attributes,$=0,ht=z.getAttributes();for(let it in ht)if(ht[it].location>=0){let vt=J[it],Ct=tt[it];if(Ct===void 0&&(it==="instanceMatrix"&&k.instanceMatrix&&(Ct=k.instanceMatrix),it==="instanceColor"&&k.instanceColor&&(Ct=k.instanceColor)),vt===void 0||vt.attribute!==Ct||Ct&&vt.data!==Ct.data)return!0;$++}return o.attributesNum!==$||o.index!==Y}function y(k,q,z,Y){let J={},tt=q.attributes,$=0,ht=z.getAttributes();for(let it in ht)if(ht[it].location>=0){let vt=tt[it];vt===void 0&&(it==="instanceMatrix"&&k.instanceMatrix&&(vt=k.instanceMatrix),it==="instanceColor"&&k.instanceColor&&(vt=k.instanceColor));let Ct={};Ct.attribute=vt,vt&&vt.data&&(Ct.data=vt.data),J[it]=Ct,$++}o.attributes=J,o.attributesNum=$,o.index=Y}function b(){let k=o.newAttributes;for(let q=0,z=k.length;q<z;q++)k[q]=0}function M(k){S(k,0)}function S(k,q){let z=o.newAttributes,Y=o.enabledAttributes,J=o.attributeDivisors;z[k]=1,Y[k]===0&&(n.enableVertexAttribArray(k),Y[k]=1),J[k]!==q&&(n.vertexAttribDivisor(k,q),J[k]=q)}function A(){let k=o.newAttributes,q=o.enabledAttributes;for(let z=0,Y=q.length;z<Y;z++)q[z]!==k[z]&&(n.disableVertexAttribArray(z),q[z]=0)}function I(k,q,z,Y,J,tt,$){$===!0?n.vertexAttribIPointer(k,q,z,J,tt):n.vertexAttribPointer(k,q,z,Y,J,tt)}function C(k,q,z,Y){b();let J=Y.attributes,tt=z.getAttributes(),$=q.defaultAttributeValues;for(let ht in tt){let it=tt[ht];if(it.location>=0){let ot=J[ht];if(ot===void 0&&(ht==="instanceMatrix"&&k.instanceMatrix&&(ot=k.instanceMatrix),ht==="instanceColor"&&k.instanceColor&&(ot=k.instanceColor)),ot!==void 0){let vt=ot.normalized,Ct=ot.itemSize,nt=t.get(ot);if(nt===void 0)continue;let Z=nt.buffer,xt=nt.type,Et=nt.bytesPerElement,Xt=xt===n.INT||xt===n.UNSIGNED_INT||ot.gpuType===$a;if(ot.isInterleavedBufferAttribute){let At=ot.data,kt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,ne=ot.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Bt=0;Bt<it.locationSize;Bt++)S(it.location+Bt,At.meshPerAttribute);k.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Bt=0;Bt<it.locationSize;Bt++)M(it.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Bt=0;Bt<it.locationSize;Bt++)I(it.location+Bt,Ct/it.locationSize,xt,vt,kt*Et,(ne+Ct/it.locationSize*Bt)*Et,Xt)}else{if(ot.isInstancedBufferAttribute){for(let At=0;At<it.locationSize;At++)S(it.location+At,ot.meshPerAttribute);k.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let At=0;At<it.locationSize;At++)M(it.location+At);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let At=0;At<it.locationSize;At++)I(it.location+At,Ct/it.locationSize,xt,vt,Ct*Et,Ct/it.locationSize*At*Et,Xt)}}else if($!==void 0){let vt=$[ht];if(vt!==void 0)switch(vt.length){case 2:n.vertexAttrib2fv(it.location,vt);break;case 3:n.vertexAttrib3fv(it.location,vt);break;case 4:n.vertexAttrib4fv(it.location,vt);break;default:n.vertexAttrib1fv(it.location,vt)}}}}A()}function N(){U();for(let k in i){let q=i[k];for(let z in q){let Y=q[z];for(let J in Y){let tt=Y[J];for(let $ in tt)p(tt[$].object),delete tt[$];delete Y[J]}}delete i[k]}}function P(k){if(i[k.id]===void 0)return;let q=i[k.id];for(let z in q){let Y=q[z];for(let J in Y){let tt=Y[J];for(let $ in tt)p(tt[$].object),delete tt[$];delete Y[J]}}delete i[k.id]}function v(k){for(let q in i){let z=i[q];for(let Y in z){let J=z[Y];if(J[k.id]===void 0)continue;let tt=J[k.id];for(let $ in tt)p(tt[$].object),delete tt[$];delete J[k.id]}}}function w(k){for(let q in i){let z=i[q],Y=k.isInstancedMesh===!0?k.id:0,J=z[Y];if(J!==void 0){for(let tt in J){let $=J[tt];for(let ht in $)p($[ht].object),delete $[ht];delete J[tt]}delete z[Y],Object.keys(z).length===0&&delete i[q]}}}function U(){O(),l=!0,o!==s&&(o=s,f(o.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:U,resetDefaultState:O,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:M,disableUnusedAttributes:A}}function c_(n,t,e){let i;function s(u){i=u}function o(u,f){n.drawArrays(i,u,f),e.update(f,i,1)}function l(u,f,p){p!==0&&(n.drawArraysInstanced(i,u,f,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,p);let m=0;for(let _=0;_<p;_++)m+=f[_];e.update(m,i,1)}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function h_(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(v){return!(v!==Qn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(v){let w=v===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==bn&&v!==Tn&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function u(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=u(f);p!==f&&(Me("WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),M=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),S=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),P=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:_,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:C,maxSamples:N,samples:P}}function u_(n){let t=this,e=null,i=0,s=!1,o=!1,l=new mn,h=new Ee,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let _=g.length!==0||m||i!==0||s;return s=m,i=g.length,_},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,m){e=p(g,m,0)},this.setState=function(g,m,_){let y=g.clippingPlanes,b=g.clipIntersection,M=g.clipShadows,S=n.get(g);if(!s||y===null||y.length===0||o&&!M)o?p(null):f();else{let A=o?0:i,I=A*4,C=S.clippingState||null;u.value=C,C=p(y,m,I,_);for(let N=0;N!==I;++N)C[N]=e[N];S.clippingState=C,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function f(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(g,m,_,y){let b=g!==null?g.length:0,M=null;if(b!==0){if(M=u.value,y!==!0||M===null){let S=_+b*4,A=m.matrixWorldInverse;h.getNormalMatrix(A),(M===null||M.length<S)&&(M=new Float32Array(S));for(let I=0,C=_;I!==b;++I,C+=4)l.copy(g[I]).applyMatrix4(A,h),l.normal.toArray(M,C),M[C+3]=l.constant}u.value=M,u.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,M}}var Rf=256,f_=3,d_=20,Kf=256,jf=16,p_=3,m_=new W,g_=new be,ur=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Fl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:l=256,position:h=m_}=o,u=this._renderer;this._setSize(l);let f=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=u.autoClear,m=u.autoClearColor,_=u.autoClearDepth,y=u.autoClearStencil,b=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,b===null&&(t.background=u.getClearColor(g_));let M=new rr(i,s,p);return M.position.copy(h),M.update(u,t),u.autoClear=g,u.autoClearColor=m,u.autoClearDepth=_,u.autoClearStencil=y,t.background=b,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rf,vo(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===Zi?this._setSize(t.image.length===0?Rf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ul(t,!1,!1),i=Math.log2(t)-f_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ul(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=__(),this._integrationMaterial=x_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/jf);for(let l=0;l<=i;l++){let h=n.lodToRoughness(l,i);if(l>i-p_)o.roughness.value=h,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let u=h>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(h,4)))+.5:0;s.roughness.value=h,s.lodBias.value=u,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=y_());let i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,i)}};function __(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function x_(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function y_(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d_}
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
	`)}function v_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(m,_=!1){return m==null?null:_?l(m):o(m)}function o(m){if(m&&m.isTexture){let _=m.mapping;if(_===ho||_===uo)if(t.has(m)){let y=t.get(m).texture;return h(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let b=new bo(y.height);return b.fromEquirectangularTexture(n,m),t.set(m,b),m.addEventListener("dispose",f),h(b.texture,m.mapping)}else return null}}return m}function l(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let _=m.mapping,y=_===ho||_===uo,b=_===Pi||_===Zi;if(y||b){let M=e.get(m),S=M!==void 0?M.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==S)return i===null&&(i=new ur(n)),M=y?i.fromEquirectangular(m,M):i.fromCubemap(m,M),M.texture.pmremVersion=m.pmremVersion,e.set(m,M),M.texture;if(M!==void 0)return M.texture;{let A=m.image;return y&&A&&A.height>0||b&&A&&u(A)?(i===null&&(i=new ur(n)),M=y?i.fromEquirectangular(m):i.fromCubemap(m),M.texture.pmremVersion=m.pmremVersion,e.set(m,M),m.addEventListener("dispose",p),M.texture):null}}}return m}function h(m,_){return _===ho?m.mapping=Pi:_===uo&&(m.mapping=Zi),m}function u(m){let _=0,y=6;for(let b=0;b<y;b++)m[b]!==void 0&&_++;return _===y}function f(m){let _=m.target;_.removeEventListener("dispose",f);let y=t.get(_);y!==void 0&&(t.delete(_),y.dispose())}function p(m){let _=m.target;_.removeEventListener("dispose",p);let y=e.get(_);y!==void 0&&(e.delete(_),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function M_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ii("WebGLRenderer: "+i+" extension not supported."),s}}}function S_(n,t,e,i){let s={},o=new WeakMap,l=new FinalizationRegistry(y=>delete s[y]);function h(y){u(y.target)}function u(y){y.index!==null&&t.remove(y.index);for(let M in y.attributes)t.remove(y.attributes[M]);y.removeEventListener("dispose",h),delete s[y.id],l.unregister(y);let b=o.get(y);b&&(t.remove(b),o.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function f(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",h),s[b.id]=new WeakRef(b),l.register(b,b.id,b),e.memory.geometries++),b}function p(y){let b=y.attributes;for(let M in b)t.update(b[M],n.ARRAY_BUFFER)}function g(y){let b=y.index,M=y.attributes.position,S=0;if(M===void 0)return;let A=b!==null?b.count:M.count-1,I=M.count>=65535?Qs:js,C=new I(Math.ceil(A/3)*6,1),N=C.array;if(b!==null){let v=b.array;S=b.version;for(let w=0,U=0;w<A;w+=3){let O=v[w+0],k=v[w+1],q=v[w+2];N[U++]=O,N[U++]=k,N[U++]=k,N[U++]=q,N[U++]=q,N[U++]=O}}else{S=M.version;for(let v=0,w=0;v<A;v+=3){let U=v+0,O=v+1,k=v+2;N[w++]=U,N[w++]=O,N[w++]=O,N[w++]=k,N[w++]=k,N[w++]=U}}C.version=S;let P=o.get(y);P&&t.remove(P),o.set(y,C)}function m(y){let b=o.get(y);if(b){let M=y.index;M!==null&&b.version<M.version&&g(y)}else g(y);return o.get(y)}function _(){for(let y in s){let b=s[y].deref();b!==void 0&&u(b)}}return{get:f,update:p,getWireframeAttribute:m,dispose:_}}function b_(n,t,e){let i;function s(g){i=g}let o,l;function h(g){o=g.type,l=g.bytesPerElement}function u(g,m){n.drawElements(i,m,o,g*l),e.update(m,i,1)}function f(g,m,_){_!==0&&(n.drawElementsInstanced(i,m,o,g*l,_),e.update(m,i,_))}function p(g,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,g,0,_);let b=0;for(let M=0;M<_;M++)b+=m[M];e.update(b,i,1)}this.setMode=s,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=p}function T_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,l,h){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=h*(o/3);break;case n.LINES:e.lines+=h*(o/2);break;case n.LINE_STRIP:e.lines+=h*(o-1);break;case n.LINE_LOOP:e.lines+=h*o;break;case n.POINTS:e.points+=h*o;break;default:xe("WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function w_(n,t,e){let i=new WeakMap,s=new He;function o(l,h,u){let f=l.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,m=i.get(h);if(m===void 0||m.count!==g){let U=function(){v.dispose(),i.delete(h),h.removeEventListener("dispose",U)};m!==void 0&&m.texture.dispose();let _=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],I=0;_===!0&&(I=1),y===!0&&(I=2),b===!0&&(I=3);let C=h.attributes.position.count*I,N=1;C>t.maxTextureSize&&(N=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let P=new Float32Array(C*N*4*g),v=new Ur(P,C,N,g);v.type=Tn,v.needsUpdate=!0;let w=I*4;for(let O=0;O<g;O++){let k=M[O],q=S[O],z=A[O],Y=C*N*4*O;for(let J=0;J<k.count;J++){let tt=J*w;_===!0&&(s.fromBufferAttribute(k,J),P[Y+tt+0]=s.x,P[Y+tt+1]=s.y,P[Y+tt+2]=s.z,P[Y+tt+3]=0),y===!0&&(s.fromBufferAttribute(q,J),P[Y+tt+4]=s.x,P[Y+tt+5]=s.y,P[Y+tt+6]=s.z,P[Y+tt+7]=0),b===!0&&(s.fromBufferAttribute(z,J),P[Y+tt+8]=s.x,P[Y+tt+9]=s.y,P[Y+tt+10]=s.z,P[Y+tt+11]=z.itemSize===4?s.w:1)}}m={count:g,texture:v,size:new Pt(C,N)},i.set(h,m),h.addEventListener("dispose",U)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let _=0;for(let b=0;b<f.length;b++)_+=f[b];let y=h.morphTargetsRelative?1:1-_;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",f)}u.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:o}}function A_(n,t,e,i,s){let o=new WeakMap;function l(f){let p=s.render.frame,g=f.geometry,m=t.get(f,g);if(o.get(m)!==p&&(t.update(m),o.set(m,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),o.get(f)!==p&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){let _=f.skeleton;o.get(_)!==p&&(_.update(),o.set(_,p))}return m}function h(){o=new WeakMap}function u(f){let p=f.target;p.removeEventListener("dispose",u),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:l,dispose:h}}var E_={[eh]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[co]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function P_(n,t,e,i,s,o){let l=new an(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,u=null,f=null,p=new je;p.setAttribute("position",new Te([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Te([0,2,0,0,2,0],2));let g=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ue(p,g),_=new us(-1,1,1,-1,0,1),y=null,b=null,M=!1,S,A=null,I=[],C=!1,N=performance.now();this.setSize=function(P,v){l.setSize(P,v),h!==null&&h.setSize(P,v),u!==null&&u.setSize(P,v);for(let w=0;w<I.length;w++){let U=I[w];U.setSize&&U.setSize(P,v)}},this.setEffects=function(P){I=P,C=I.length>0&&I[0].isRenderPass===!0;let v=l.width,w=l.height;I.length>0&&h===null&&(h=new an(v,w,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),u=new an(v,w,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&I.some(O=>O.needsDepthTexture===!0);U!==(l.depthTexture!==null)&&(U===!0&&f===null&&(f=new wi(v,w),o===!0&&(f.format=ui,f.type=gs)),l.dispose(),l.depthTexture=U?f:null,l.resolveDepthBuffer=U,l.storeMultisampledDepthBuffer=U);for(let O=0;O<I.length;O++){let k=I[O];k.setSize&&k.setSize(v,w),U&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(f)}},this.begin=function(P,v){if(M||P.toneMapping===hi&&I.length===0)return!1;if(A=v,v!==null){let w=v.width,U=v.height;(l.width!==w||l.height!==U)&&this.setSize(w,U)}return C===!1&&P.setRenderTarget(l),S=P.toneMapping,P.toneMapping=hi,!0},this.hasRenderPass=function(){return C},this.end=function(P){P.toneMapping=S,M=!0;let v=performance.now(),w=(v-N)/1e3;N=v;let U=l,O=h;for(let k=0;k<I.length;k++){let q=I[k];q.enabled!==!1&&(q.render(P,O,U,w),q.needsSwap!==!1&&(U=O,O=O===h?u:h))}if(y!==P.outputColorSpace||b!==P.toneMapping){y=P.outputColorSpace,b=P.toneMapping,g.defines={},De.getTransfer(y)===Ge&&(g.defines.SRGB_TRANSFER="");let k=E_[b];k&&(g.defines[k]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=U.texture,P.setRenderTarget(A),P.render(m,_),A=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),f!==null&&f.dispose(),p.dispose(),g.dispose()}}var Qf=new yn,td=new wi(1,1),ed=new Gr(1),nd=new Ur,id=new wa,sd=new kr,Lf=[],Df=[],Nf=new Float32Array(16),Of=new Float32Array(9),Ff=new Float32Array(4);function dr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=Lf[s];if(o===void 0&&(o=new Float32Array(s),Lf[s]=o),t!==0){i.toArray(o,0);for(let l=1,h=0;l!==t;++l)h+=e,n[l].toArray(o,h)}return o}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function zl(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function C_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function I_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function D_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),nn(e,i)}}function N_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Of.set(i),n.uniformMatrix3fv(this.addr,!1,Of),nn(e,i)}}function O_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),nn(e,i)}}function F_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function U_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function B_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function z_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function k_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function G_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function V_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function H_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function kl(n){return n.version===0&&(n.compareFunction=_h,n.needsUpdate=!0),n}function X_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=kl(td):o=Qf,e.setTexture2D(t||o,s)}function W_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||id,s)}function Y_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=kl(ed):o=sd,e.setTextureCube(t||o,s)}function q_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nd,s)}function Z_(n){switch(n){case 5126:return C_;case 35664:return I_;case 35665:return R_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return O_;case 5124:case 35670:return F_;case 35667:case 35671:return U_;case 35668:case 35672:return B_;case 35669:case 35673:return z_;case 5125:return k_;case 36294:return G_;case 36295:return V_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return q_}}function J_(n,t){n.uniform1fv(this.addr,t)}function $_(n,t){let e=dr(t,this.size,2);n.uniform2fv(this.addr,e)}function K_(n,t){let e=dr(t,this.size,3);n.uniform3fv(this.addr,e)}function j_(n,t){let e=dr(t,this.size,4);n.uniform4fv(this.addr,e)}function Q_(n,t){let e=dr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function tx(n,t){let e=dr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ex(n,t){let e=dr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function nx(n,t){n.uniform1iv(this.addr,t)}function ix(n,t){n.uniform2iv(this.addr,t)}function sx(n,t){n.uniform3iv(this.addr,t)}function rx(n,t){n.uniform4iv(this.addr,t)}function ox(n,t){n.uniform1uiv(this.addr,t)}function ax(n,t){n.uniform2uiv(this.addr,t)}function lx(n,t){n.uniform3uiv(this.addr,t)}function cx(n,t){n.uniform4uiv(this.addr,t)}function hx(n,t,e){let i=this.cache,s=t.length,o=zl(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));let l;this.type===n.SAMPLER_2D_SHADOW?l=kl(td):l=Qf;for(let h=0;h!==s;++h)e.setTexture2D(t[h]||l,o[h])}function ux(n,t,e){let i=this.cache,s=t.length,o=zl(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||id,o[l])}function fx(n,t,e){let i=this.cache,s=t.length,o=zl(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));let l;this.type===n.SAMPLER_CUBE_SHADOW?l=kl(ed):l=sd;for(let h=0;h!==s;++h)e.setTextureCube(t[h]||l,o[h])}function dx(n,t,e){let i=this.cache,s=t.length,o=zl(e,s);en(i,o)||(n.uniform1iv(this.addr,o),nn(i,o));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||nd,o[l])}function px(n){switch(n){case 5126:return J_;case 35664:return $_;case 35665:return K_;case 35666:return j_;case 35674:return Q_;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}var Ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Z_(e.type)}},Rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=px(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,l=s.length;o!==l;++o){let h=s[o];h.setValue(t,e[h.id],i)}}},Eh=/(\w+)(\])?(\[|\.)?/g;function Uf(n,t){n.seq.push(t),n.map[t.id]=t}function mx(n,t,e){let i=n.name,s=i.length;for(Eh.lastIndex=0;;){let o=Eh.exec(i),l=Eh.lastIndex,h=o[1],u=o[2]==="]",f=o[3];if(u&&(h=h|0),f===void 0||f==="["&&l+2===s){Uf(e,f===void 0?new Ih(h,n,t):new Rh(h,n,t));break}else{let g=e.map[h];g===void 0&&(g=new Lh(h),Uf(e,g)),e=g}}}var hr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){let h=t.getActiveUniform(e,l),u=t.getUniformLocation(e,h.name);mx(h,u,this)}let s=[],o=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(l):o.push(l);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,l=e.length;o!==l;++o){let h=e[o],u=i[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let l=t[s];l.id in e&&i.push(l)}return i}};function Bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var gx=37297,_x=0;function xx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let l=s;l<o;l++){let h=l+1;i.push(`${h===t?">":" "} ${h}: ${e[l]}`)}return i.join(`
`)}var zf=new Ee;function yx(n){De._getMatrix(zf,De.workingColorSpace,n);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case Or:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let h=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+xx(n.getShaderSource(t),h)}else return o}function vx(n,t){let e=yx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mx={[eh]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[co]:"Neutral",[rh]:"Custom"};function Sx(n,t){let e=Mx[t];return e===void 0?(Me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ol=new W;function bx(){De.getLuminanceCoefficients(Ol);let n=Ol.x.toFixed(4),t=Ol.y.toFixed(4),e=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function wx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ax(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),l=o.name,h=1;o.type===n.FLOAT_MAT2&&(h=2),o.type===n.FLOAT_MAT3&&(h=3),o.type===n.FLOAT_MAT4&&(h=4),e[l]={type:o.type,location:n.getAttribLocation(t,l),locationSize:h}}return e}function So(n){return n!==""}function Gf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(n){return n.replace(Ex,Px)}function Px(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Dh(e)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(n){return n.replace(Cx,Ix)}function Ix(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Xf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Rx={[fs]:"SHADOWMAP_TYPE_PCF",[ar]:"SHADOWMAP_TYPE_VSM"};function Lx(n){return Rx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dx={[Zi]:"ENVMAP_MODE_REFRACTION"};function Nx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Dx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ox={[Za]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function Fx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ox[n.combine]||"ENVMAP_BLENDING_NONE"}function Ux(n,t,e,i){let s=n.getContext(),o=e.defines,l=e.vertexShader,h=e.fragmentShader,u=Lx(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Nx(e),g=Fx(e),m=Tx(e),_=wx(o),y=s.createProgram(),b,M,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(So).join(`
`),b.length>0&&(b+=`
`),M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(So).join(`
`),M.length>0&&(M+=`
`)):(b=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),M=[Xf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==hi?Sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,vx("linearToOutputTexel",e.outputColorSpace),bx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),l=Dh(l),l=Gf(l,e),l=Vf(l,e),h=Dh(h),h=Gf(h,e),h=Vf(h,e),l=Hf(l),h=Hf(h),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,M=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let A=S+b+l,I=S+M+h,C=Bf(s,s.VERTEX_SHADER,A),N=Bf(s,s.FRAGMENT_SHADER,I);s.attachShader(y,C),s.attachShader(y,N),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(O){if(n.debug.checkShaderErrors){let k=s.getProgramInfoLog(y)||"",q=s.getShaderInfoLog(C)||"",z=s.getShaderInfoLog(N)||"",Y=k.trim(),J=q.trim(),tt=z.trim(),$=!0,ht=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,C,N);else{let it=kf(s,C,"vertex"),ot=kf(s,N,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Y+`
`+it+`
`+ot)}else Y!==""?Me("WebGLProgram: Program Info Log:",Y):(J===""||tt==="")&&(ht=!1);ht&&(O.diagnostics={runnable:$,programLog:Y,vertexShader:{log:J,prefix:b},fragmentShader:{log:tt,prefix:M}})}s.deleteShader(C),s.deleteShader(N),v=new hr(s,y),w=Ax(s,y)}let v;this.getUniforms=function(){return v===void 0&&P(this),v};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(y,gx)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_x++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=N,this}var Bx=0,Nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Oh(t),e.set(t,i)),i}},Oh=class{constructor(t){this.id=Bx++,this.code=t,this.usedTimes=0}};function zx(n){return n===Ji||n===_o||n===xo}function kx(n,t,e,i,s,o){let l=new $s,h=new Nh,u=new Set,f=[],p=new Map,g=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return u.add(v),v===0?"uv":`uv${v}`}function y(v,w,U,O,k,q){let z=O.fog,Y=k.geometry,J=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?O.environment:null,tt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=t.get(v.envMap||J,tt),ht=m[v.type],it=i.precision;v.precision!==null&&(it=i.getMaxPrecision(v.precision),it!==v.precision&&Me("WebGLProgram.getParameters:",v.precision,"not supported, using",it,"instead."));let ot=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vt=ot!==void 0?ot.length:0,Ct=0;Y.morphAttributes.position!==void 0&&(Ct=1),Y.morphAttributes.normal!==void 0&&(Ct=2),Y.morphAttributes.color!==void 0&&(Ct=3);let nt,Z,xt,Et;if(ht){let B=di[ht];nt=B.vertexShader,Z=B.fragmentShader}else{nt=v.vertexShader,Z=v.fragmentShader;let B=h.getVertexShaderStage(v),st=h.getFragmentShaderStage(v);h.update(v,B,st),xt=B.id,Et=st.id}let Xt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),kt=k.isInstancedMesh===!0,ne=k.isBatchedMesh===!0,Bt=!!v.map,Zt=!!v.matcap,Jt=!!$,ut=Jt&&$.isPMREMTexture===!0,lt=!!v.aoMap,gt=!!v.lightMap,Wt=!!v.bumpMap&&v.wireframe===!1,Tt=!!v.normalMap,se=!!v.displacementMap,qt=!!v.emissiveMap,pe=!!v.metalnessMap,me=!!v.roughnessMap,Se=v.anisotropy>0,F=v.clearcoat>0,Mt=v.diffuseRoughness>0,X=v.dispersion>0,j=v.retroreflectivity>0,et=v.iridescence>0,zt=v.sheen>0,St=v.transmission>0,Gt=Se&&!!v.anisotropyMap,R=F&&!!v.clearcoatMap,E=F&&!!v.clearcoatNormalMap,Q=F&&!!v.clearcoatRoughnessMap,yt=Mt&&!!v.diffuseRoughnessMap,ft=et&&!!v.iridescenceMap,Ut=et&&!!v.iridescenceThicknessMap,Nt=zt&&!!v.sheenColorMap,mt=zt&&!!v.sheenRoughnessMap,dt=!!v.specularMap,Vt=!!v.specularColorMap,ie=!!v.specularIntensityMap,V=St&&!!v.transmissionMap,_t=St&&!!v.thicknessMap,Lt=!!v.gradientMap,Yt=!!v.alphaMap,$t=v.alphaTest>0,Kt=!!v.alphaHash,de=!!v.extensions,Ot=hi;v.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let Ae=ut?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,oe={shaderID:ht,shaderType:v.type,shaderName:v.name,vertexShader:nt,fragmentShader:Z,defines:v.defines,customVertexShaderID:xt,customFragmentShaderID:Et,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:it,batching:ne,batchingColor:ne&&k._colorsTexture!==null,instancing:kt,instancingColor:kt&&k.instanceColor!==null,instancingMorph:kt&&k.morphTexture!==null,outputColorSpace:Xt===null?n.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Bt,matcap:Zt,envMap:Jt,envMapMode:Jt&&$.mapping,envMapPMREM:ut,envMapMaxLod:ut?Ae.length-1:null,envMapSize:ut?Ae[0].width:null,aoMap:lt,lightMap:gt,bumpMap:Wt,normalMap:Tt,displacementMap:se,emissiveMap:qt,normalMapObjectSpace:Tt&&v.normalMapType===of,normalMapTangentSpace:Tt&&v.normalMapType===yo,packedNormalMap:Tt&&v.normalMapType===yo&&zx(v.normalMap.format),metalnessMap:pe,roughnessMap:me,anisotropy:Se,anisotropyMap:Gt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:Q,diffuseRoughness:Mt,diffuseRoughnessMap:yt,dispersion:X,retroreflection:j,iridescence:et,iridescenceMap:ft,iridescenceThicknessMap:Ut,sheen:zt,sheenColorMap:Nt,sheenRoughnessMap:mt,specularMap:dt,specularColorMap:Vt,specularIntensityMap:ie,transmission:St,transmissionMap:V,thicknessMap:_t,gradientMap:Lt,opaque:v.transparent===!1&&v.blending===lr&&v.alphaToCoverage===!1,alphaMap:Yt,alphaTest:$t,alphaHash:Kt,combine:v.combine,mapUv:Bt&&_(v.map.channel),aoMapUv:lt&&_(v.aoMap.channel),lightMapUv:gt&&_(v.lightMap.channel),bumpMapUv:Wt&&_(v.bumpMap.channel),normalMapUv:Tt&&_(v.normalMap.channel),displacementMapUv:se&&_(v.displacementMap.channel),emissiveMapUv:qt&&_(v.emissiveMap.channel),metalnessMapUv:pe&&_(v.metalnessMap.channel),roughnessMapUv:me&&_(v.roughnessMap.channel),anisotropyMapUv:Gt&&_(v.anisotropyMap.channel),clearcoatMapUv:R&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&_(v.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(v.sheenRoughnessMap.channel),specularMapUv:dt&&_(v.specularMap.channel),specularColorMapUv:Vt&&_(v.specularColorMap.channel),specularIntensityMapUv:ie&&_(v.specularIntensityMap.channel),transmissionMapUv:V&&_(v.transmissionMap.channel),thicknessMapUv:_t&&_(v.thicknessMap.channel),alphaMapUv:Yt&&_(v.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Tt||Se),vertexNormals:!!Y.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Y.attributes.uv&&(Bt||Yt),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||Y.attributes.normal===void 0&&Tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:At,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:Y.attributes.position!==void 0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(B=>B.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Bt&&v.map.isVideoTexture===!0&&De.getTransfer(v.map.colorSpace)===Ge,decodeVideoTextureEmissive:qt&&v.emissiveMap.isVideoTexture===!0&&De.getTransfer(v.emissiveMap.colorSpace)===Ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===cn,flipSided:v.side===ln,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:de&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&v.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return oe.vertexUv1s=u.has(1),oe.vertexUv2s=u.has(2),oe.vertexUv3s=u.has(3),u.clear(),oe}function b(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)w.push(U),w.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(M(w,v),S(w,v)),w.push(v.customProgramCacheKey),w.join()}function M(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function S(v,w){l.disableAll(),w.instancing&&l.enable(0),w.instancingColor&&l.enable(1),w.instancingMorph&&l.enable(2),w.matcap&&l.enable(3),w.envMap&&l.enable(4),w.normalMapObjectSpace&&l.enable(5),w.normalMapTangentSpace&&l.enable(6),w.clearcoat&&l.enable(7),w.iridescence&&l.enable(8),w.alphaTest&&l.enable(9),w.vertexColors&&l.enable(10),w.vertexAlphas&&l.enable(11),w.vertexUv1s&&l.enable(12),w.vertexUv2s&&l.enable(13),w.vertexUv3s&&l.enable(14),w.vertexTangents&&l.enable(15),w.anisotropy&&l.enable(16),w.alphaHash&&l.enable(17),w.batching&&l.enable(18),w.dispersion&&l.enable(19),w.retroreflection&&l.enable(24),w.diffuseRoughness&&l.enable(25),w.batchingColor&&l.enable(20),w.gradientMap&&l.enable(21),w.packedNormalMap&&l.enable(22),w.vertexNormals&&l.enable(23),v.push(l.mask),l.disableAll(),w.fog&&l.enable(0),w.useFog&&l.enable(1),w.flatShading&&l.enable(2),w.logarithmicDepthBuffer&&l.enable(3),w.reversedDepthBuffer&&l.enable(4),w.skinning&&l.enable(5),w.morphTargets&&l.enable(6),w.morphNormals&&l.enable(7),w.morphColors&&l.enable(8),w.premultipliedAlpha&&l.enable(9),w.shadowMapEnabled&&l.enable(10),w.doubleSided&&l.enable(11),w.flipSided&&l.enable(12),w.useDepthPacking&&l.enable(13),w.dithering&&l.enable(14),w.transmission&&l.enable(15),w.sheen&&l.enable(16),w.opaque&&l.enable(17),w.pointsUvs&&l.enable(18),w.decodeVideoTexture&&l.enable(19),w.decodeVideoTextureEmissive&&l.enable(20),w.alphaToCoverage&&l.enable(21),w.numLightProbeGrids>0&&l.enable(22),w.hasPositionAttribute&&l.enable(23),v.push(l.mask)}function A(v){let w=m[v.type],U;if(w){let O=di[w];U=wf.clone(O.uniforms)}else U=v.uniforms;return U}function I(v,w){let U=p.get(w);return U!==void 0?++U.usedTimes:(U=new Ux(n,w,v,s),f.push(U),p.set(w,U)),U}function C(v){if(--v.usedTimes===0){let w=f.indexOf(v);f[w]=f[f.length-1],f.pop(),p.delete(v.cacheKey),v.destroy()}}function N(v){h.remove(v)}function P(){h.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:A,acquireProgram:I,releaseProgram:C,releaseShaderCache:N,programs:f,dispose:P}}function Gx(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let h=n.get(l);return h===void 0&&(h={},n.set(l,h)),h}function i(l){n.delete(l)}function s(l,h,u){n.get(l)[h]=u}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Vx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yf(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function l(m){let _=0;return m.isInstancedMesh&&(_+=2),m.isSkinnedMesh&&(_+=1),_}function h(m,_,y,b,M,S){let A=n[t];return A===void 0?(A={id:m.id,object:m,geometry:_,material:y,materialVariant:l(m),groupOrder:b,renderOrder:m.renderOrder,z:M,group:S},n[t]=A):(A.id=m.id,A.object=m,A.geometry=_,A.material=y,A.materialVariant=l(m),A.groupOrder=b,A.renderOrder=m.renderOrder,A.z=M,A.group=S),t++,A}function u(m,_,y,b,M,S,A){A.reversedDepth===!0&&(M=-M);let I=h(m,_,y,b,M,S);y.transmission>0?i.push(I):y.transparent===!0?s.push(I):e.push(I)}function f(m,_,y,b,M,S){let A=h(m,_,y,b,M,S);y.transmission>0?i.unshift(A):y.transparent===!0?s.unshift(A):e.unshift(A)}function p(m,_){e.length>1&&e.sort(m||Vx),i.length>1&&i.sort(_||Wf),s.length>1&&s.sort(_||Wf)}function g(){for(let m=t,_=n.length;m<_;m++){let y=n[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:u,unshift:f,finish:g,sort:p}}function Hx(){let n=new WeakMap;function t(i,s){let o=n.get(i),l;return o===void 0?(l=new Yf,n.set(i,[l])):s>=o.length?(l=new Yf,o.push(l)):l=o[s],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function Xx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new be};break;case"SpotLight":e={position:new W,direction:new W,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function Wx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Yx=0;function qx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Zx(n){let t=new Xx,e=Wx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,o=new Be,l=new Be;function h(f){let p=0,g=0,m=0,_=0,y=0,b=0,M=0,S=0,A=0,I=0,C=0,N=0,P=0,v=0,w=0,U=0;f.sort(qx);for(let k=0,q=f.length;k<q;k++){let z=f[k],Y=z.color,J=z.intensity,tt=z.distance,$=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ji?$=z.shadow.map.texture:$=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)p+=Y.r*J,g+=Y.g*J,m+=Y.b*J;else if(z.isSunLight){let ht=t.get(z);if(ht.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let it=z.shadow,ot=e.get(z);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[y]=ot,i.sunShadowMap[y]=$;let vt=it.getViewportCount();for(let Ct=0;Ct<vt;Ct++)i.sunShadowMatrix[b+Ct]=it.getMatrix(Ct),i.sunShadowCascade[b+Ct]=it._cascadeData[Ct];b+=vt,y++}i.sun[_]=ht,_++}else if(z.isDirectionalLight){let ht=t.get(z);if(ht.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let it=z.shadow,ot=e.get(z);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,i.directionalShadow[M]=ot,i.directionalShadowMap[M]=$,i.directionalShadowMatrix[M]=z.shadow.matrix,N++}i.directional[M]=ht,M++}else if(z.isSpotLight){let ht=t.get(z);ht.position.setFromMatrixPosition(z.matrixWorld),ht.color.copy(Y).multiplyScalar(J),ht.distance=tt,ht.coneCos=Math.cos(z.angle),ht.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ht.decay=z.decay,i.spot[A]=ht;let it=z.shadow;if(z.map&&(i.spotLightMap[w]=z.map,w++,it.updateMatrices(z),z.castShadow&&U++),i.spotLightMatrix[A]=it.matrix,z.castShadow){let ot=e.get(z);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,i.spotShadow[A]=ot,i.spotShadowMap[A]=$,v++}A++}else if(z.isRectAreaLight){let ht=t.get(z);ht.color.copy(Y).multiplyScalar(J),ht.halfWidth.set(z.width*.5,0,0),ht.halfHeight.set(0,z.height*.5,0),i.rectArea[I]=ht,I++}else if(z.isPointLight){let ht=t.get(z);if(ht.color.copy(z.color).multiplyScalar(z.intensity),ht.distance=z.distance,ht.decay=z.decay,z.castShadow){let it=z.shadow,ot=e.get(z);ot.shadowIntensity=it.intensity,ot.shadowBias=it.bias,ot.shadowNormalBias=it.normalBias,ot.shadowRadius=it.radius,ot.shadowMapSize=it.mapSize,ot.shadowCameraNear=it.camera.near,ot.shadowCameraFar=it.camera.far,i.pointShadow[S]=ot,i.pointShadowMap[S]=$,i.pointShadowMatrix[S]=z.shadow.matrix,P++}i.point[S]=ht,S++}else if(z.isHemisphereLight){let ht=t.get(z);ht.skyColor.copy(z.color).multiplyScalar(J),ht.groundColor.copy(z.groundColor).multiplyScalar(J),i.hemi[C]=ht,C++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ee.LTC_FLOAT_1,i.rectAreaLTC2=ee.LTC_FLOAT_2):(i.rectAreaLTC1=ee.LTC_HALF_1,i.rectAreaLTC2=ee.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=g,i.ambient[2]=m;let O=i.hash;(O.sunLength!==_||O.directionalLength!==M||O.pointLength!==S||O.spotLength!==A||O.rectAreaLength!==I||O.hemiLength!==C||O.numSunShadows!==y||O.numDirectionalShadows!==N||O.numPointShadows!==P||O.numSpotShadows!==v||O.numSpotMaps!==w)&&(i.sun.length=_,i.directional.length=M,i.spot.length=A,i.rectArea.length=I,i.point.length=S,i.hemi.length=C,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=P,i.pointShadowMap.length=P,i.pointShadowMatrix.length=P,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-U,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=U,O.sunLength=_,O.directionalLength=M,O.pointLength=S,O.spotLength=A,O.rectAreaLength=I,O.hemiLength=C,O.numSunShadows=y,O.numDirectionalShadows=N,O.numPointShadows=P,O.numSpotShadows=v,O.numSpotMaps=w,i.version=Yx++)}function u(f,p){let g=0,m=0,_=0,y=0,b=0,M=0,S=p.matrixWorldInverse;for(let A=0,I=f.length;A<I;A++){let C=f[A];if(C.isSunLight){let N=i.sun[g];N.direction.setFromMatrixPosition(C.matrixWorld),N.direction.transformDirection(S),g++}else if(C.isDirectionalLight){let N=i.directional[m];N.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(S),m++}else if(C.isSpotLight){let N=i.spot[y];N.position.setFromMatrixPosition(C.matrixWorld),N.position.applyMatrix4(S),N.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(S),y++}else if(C.isRectAreaLight){let N=i.rectArea[b];N.position.setFromMatrixPosition(C.matrixWorld),N.position.applyMatrix4(S),l.identity(),o.copy(C.matrixWorld),o.premultiply(S),l.extractRotation(o),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),N.halfWidth.applyMatrix4(l),N.halfHeight.applyMatrix4(l),b++}else if(C.isPointLight){let N=i.point[_];N.position.setFromMatrixPosition(C.matrixWorld),N.position.applyMatrix4(S),_++}else if(C.isHemisphereLight){let N=i.hemi[M];N.direction.setFromMatrixPosition(C.matrixWorld),N.direction.transformDirection(S),M++}}}return{setup:h,setupView:u,state:i}}function qf(n){let t=new Zx(n),e=[],i=[],s=[];function o(g){p.camera=g,e.length=0,i.length=0,s.length=0}function l(g){g.isLightProbeGrid?s.push(g):e.push(g)}function h(g){i.push(g)}function u(){t.setup(e),s.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function f(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:u,setupLightsView:f,pushLight:l,pushShadow:h}}function Jx(n){let t=new WeakMap;function e(s,o=0){let l=t.get(s),h;return l===void 0?(h=new qf(n),t.set(s,[h])):o>=l.length?(h=new qf(n),l.push(h)):h=l[o],h}function i(){t=new WeakMap}return{get:e,dispose:i}}var $x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`,jx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Qx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Zf=new Be,Mo=new W,Ph=new W;function ty(n,t,e){let i=new Vi,s=new Pt,o=new Pt,l=new He,h=new Na,u=new Oa,f={},p=e.maxTextureSize,g={[ci]:ln,[ln]:ci,[cn]:cn},m=new Nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:$x,fragmentShader:Kx}),_=m.clone();_.defines.HORIZONTAL_PASS=1;let y=new je;y.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ue(y,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let S=this.type;this.render=function(P,v,w){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;this.type===Bu&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let U=n.getRenderTarget(),O=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Ei),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let z=S!==this.type;z&&v.traverse(function(Y){Y.material&&(Array.isArray(Y.material)?Y.material.forEach(J=>J.needsUpdate=!0):Y.material.needsUpdate=!0)});for(let Y=0,J=P.length;Y<J;Y++){let tt=P[Y],$=tt.shadow;if($===void 0){Me("WebGLShadowMap:",tt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ht=$.getFrameExtents();s.multiply(ht),o.copy($.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(o.x=Math.floor(p/ht.x),s.x=o.x*ht.x,$.mapSize.x=o.x),s.y>p&&(o.y=Math.floor(p/ht.y),s.y=o.y*ht.y,$.mapSize.y=o.y));let it=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=it,$.map===null||z===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ar){if(tt.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new an(s.x,s.y,{format:Ji,type:Fn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),$.map.texture.name=tt.name+".shadowMap",$.map.depthTexture=new wi(s.x,s.y,Tn),$.map.depthTexture.name=tt.name+".shadowMapDepth",$.map.depthTexture.format=si,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ke,$.map.depthTexture.magFilter=Ke}else tt.isPointLight?($.map=new bo(s.x),$.map.depthTexture=new Gr(s.x,jn)):($.map=new an(s.x,s.y),$.map.depthTexture=new wi(s.x,s.y,jn)),$.map.depthTexture.name=tt.name+".shadowMap",$.map.depthTexture.format=si,this.type===fs?($.map.depthTexture.compareFunction=it?gh:mh,$.map.depthTexture.minFilter=_n,$.map.depthTexture.magFilter=_n):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Ke,$.map.depthTexture.magFilter=Ke);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let ot=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();tt.isPointLight!==!0&&$.updateMatrices(tt,w);let vt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let Ct=0;Ct<ot;Ct++){let nt=$.getCamera(Ct);if(tt.isPointLight){let Z=$.camera,xt=$.matrix,Et=tt.distance||Z.far;Et!==Z.far&&(Z.far=Et,Z.updateProjectionMatrix()),Mo.setFromMatrixPosition(tt.matrixWorld),Z.position.copy(Mo),Ph.copy(Z.position),Ph.add(jx[Ct]),Z.up.copy(Qx[Ct]),Z.lookAt(Ph),Z.updateMatrixWorld(),xt.makeTranslation(-Mo.x,-Mo.y,-Mo.z),Zf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Zf,Z.coordinateSystem,Z.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget($.map),n.clear());let Z=$.getViewport(Ct);l.set(o.x*Z.x,o.y*Z.y,o.x*Z.z,o.y*Z.w),q.viewport(l)}i=$.getFrustum(Ct),C(v,w,nt,tt,vt,this.type)}$.isPointLightShadow!==!0&&this.type===ar&&A($,w),$.needsUpdate=!1}S=this.type,M.needsUpdate=!1,n.setRenderTarget(U,O,k)};function A(P,v){let w=t.update(b);m.defines.VSM_SAMPLES!==P.blurSamples&&(m.defines.VSM_SAMPLES=P.blurSamples,_.defines.VSM_SAMPLES=P.blurSamples,m.needsUpdate=!0,_.needsUpdate=!0),P.mapPass===null?P.mapPass=new an(s.x,s.y,{format:Ji,type:Fn}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),m.uniforms.shadow_pass.value=P.map.depthTexture,m.uniforms.resolution.value.set(P.map.width,P.map.height),m.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(v,null,w,m,b,null),_.uniforms.shadow_pass.value=P.mapPass.texture,_.uniforms.resolution.value.set(P.map.width,P.map.height),_.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(v,null,w,_,b,null)}function I(P,v,w,U){let O=null,k=w.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(k!==void 0)O=k;else if(O=w.isPointLight===!0?u:h,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let q=O.uuid,z=v.uuid,Y=f[q];Y===void 0&&(Y={},f[q]=Y);let J=Y[z];J===void 0&&(J=O.clone(),Y[z]=J,v.addEventListener("dispose",N)),O=J}if(O.visible=v.visible,O.wireframe=v.wireframe,U===ar?O.side=v.shadowSide!==null?v.shadowSide:v.side:O.side=v.shadowSide!==null?v.shadowSide:g[v.side],O.alphaMap=v.alphaMap,O.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,O.map=v.map,O.clipShadows=v.clipShadows,O.clippingPlanes=v.clippingPlanes,O.clipIntersection=v.clipIntersection,O.displacementMap=v.displacementMap,O.displacementScale=v.displacementScale,O.displacementBias=v.displacementBias,O.wireframeLinewidth=v.wireframeLinewidth,O.linewidth=v.linewidth,w.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let q=n.properties.get(O);q.light=w}return O}function C(P,v,w,U,O,k){if(P.visible===!1)return;if(P.layers.test(O)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&k===ar)&&(!P.frustumCulled||P.intersectsFrustum(i))){P.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,P.matrixWorld);let Y=t.update(P),J=P.material;if(Array.isArray(J)){let tt=Y.groups;for(let $=0,ht=tt.length;$<ht;$++){let it=tt[$],ot=J[it.materialIndex];if(ot&&ot.visible){let vt=I(P,ot,U,k);P.onBeforeShadow(n,P,v,w,Y,vt,it),n.renderBufferDirect(w,null,Y,vt,P,it),P.onAfterShadow(n,P,v,w,Y,vt,it)}}}else if(J.visible){let tt=I(P,J,U,k);P.onBeforeShadow(n,P,v,w,Y,tt,null),n.renderBufferDirect(w,null,Y,tt,P,null),P.onAfterShadow(n,P,v,w,Y,tt,null)}}let z=P.children;for(let Y=0,J=z.length;Y<J;Y++)C(z[Y],v,w,U,O,k)}function N(P){P.target.removeEventListener("dispose",N);for(let w in f){let U=f[w],O=P.target.uuid;O in U&&(U[O].dispose(),delete U[O])}}}function ey(n,t){function e(){let V=!1,_t=new He,Lt=null,Yt=new He(0,0,0,0);return{setMask:function($t){Lt!==$t&&!V&&(n.colorMask($t,$t,$t,$t),Lt=$t)},setLocked:function($t){V=$t},setClear:function($t,Kt,de,Ot,Ae){Ae===!0&&($t*=Ot,Kt*=Ot,de*=Ot),_t.set($t,Kt,de,Ot),Yt.equals(_t)===!1&&(n.clearColor($t,Kt,de,Ot),Yt.copy(_t))},reset:function(){V=!1,Lt=null,Yt.set(-1,0,0,0)}}}function i(){let V=!1,_t=!1,Lt=null,Yt=null,$t=null;return{setReversed:function(Kt){if(_t!==Kt){let de=t.get("EXT_clip_control");Kt?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),_t=Kt;let Ot=$t;$t=null,this.setClear(Ot)}},getReversed:function(){return _t},setTest:function(Kt){Kt?At(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Kt){Lt!==Kt&&!V&&(n.depthMask(Kt),Lt=Kt)},setFunc:function(Kt){if(_t&&(Kt=_f[Kt]),Yt!==Kt){switch(Kt){case pa:n.depthFunc(n.NEVER);break;case ma:n.depthFunc(n.ALWAYS);break;case ga:n.depthFunc(n.LESS);break;case Ws:n.depthFunc(n.LEQUAL);break;case _a:n.depthFunc(n.EQUAL);break;case xa:n.depthFunc(n.GEQUAL);break;case ya:n.depthFunc(n.GREATER);break;case va:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Yt=Kt}},setLocked:function(Kt){V=Kt},setClear:function(Kt){$t!==Kt&&($t=Kt,_t&&(Kt=1-Kt),n.clearDepth(Kt))},reset:function(){V=!1,Lt=null,Yt=null,$t=null,_t=!1}}}function s(){let V=!1,_t=null,Lt=null,Yt=null,$t=null,Kt=null,de=null,Ot=null,Ae=null;return{setTest:function(oe){V||(oe?At(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(oe){_t!==oe&&!V&&(n.stencilMask(oe),_t=oe)},setFunc:function(oe,B,st){(Lt!==oe||Yt!==B||$t!==st)&&(n.stencilFunc(oe,B,st),Lt=oe,Yt=B,$t=st)},setOp:function(oe,B,st){(Kt!==oe||de!==B||Ot!==st)&&(n.stencilOp(oe,B,st),Kt=oe,de=B,Ot=st)},setLocked:function(oe){V=oe},setClear:function(oe){Ae!==oe&&(n.clearStencil(oe),Ae=oe)},reset:function(){V=!1,_t=null,Lt=null,Yt=null,$t=null,Kt=null,de=null,Ot=null,Ae=null}}}let o=new e,l=new i,h=new s,u={},f=new WeakMap,p={},g={},m={},_=new WeakMap,y=[],b=null,M=!1,S=null,A=null,I=null,C=null,N=null,P=null,v=null,w=new be(0,0,0),U=0,O=!1,k=null,q=null,z=null,Y=null,J=null,tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ht=0,it=n.getParameter(n.VERSION);it.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(it)[1]),$=ht>=1):it.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),$=ht>=2);let ot=null,vt={},Ct=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),Z=new He().fromArray(Ct),xt=new He().fromArray(nt);function Et(V,_t,Lt,Yt){let $t=new Uint8Array(4),Kt=n.createTexture();n.bindTexture(V,Kt),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let de=0;de<Lt;de++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,Yt,0,n.RGBA,n.UNSIGNED_BYTE,$t):n.texImage2D(_t+de,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$t);return Kt}let Xt={};Xt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Xt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),At(n.DEPTH_TEST),l.setFunc(Ws),Tt(!1),se(Jc),At(n.CULL_FACE),gt(Ei);function At(V){p[V]!==!0&&(n.enable(V),p[V]=!0)}function kt(V){p[V]!==!1&&(n.disable(V),p[V]=!1)}function ne(V,_t){return V===n.FRAMEBUFFER?m[n.DRAW_FRAMEBUFFER]===_t&&m[n.READ_FRAMEBUFFER]===_t?!1:(n.bindFramebuffer(n.FRAMEBUFFER,_t),m[n.DRAW_FRAMEBUFFER]=_t,m[n.READ_FRAMEBUFFER]=_t,!0):m[V]===_t?!1:(n.bindFramebuffer(V,_t),m[V]=_t,!0)}function Bt(V){return V===n.FRAMEBUFFER&&(V=n.DRAW_FRAMEBUFFER),m[V]||null}function Zt(V,_t){let Lt=y,Yt=!1;if(V){Lt=_.get(_t),Lt===void 0&&(Lt=[],_.set(_t,Lt));let $t=V.textures;if(Lt.length!==$t.length||Lt[0]!==n.COLOR_ATTACHMENT0){for(let Kt=0,de=$t.length;Kt<de;Kt++)Lt[Kt]=n.COLOR_ATTACHMENT0+Kt;Lt.length=$t.length,Yt=!0}}else Lt[0]!==n.BACK&&(Lt[0]=n.BACK,Yt=!0);Yt&&n.drawBuffers(Lt)}function Jt(V){return b!==V?(n.useProgram(V),b=V,!0):!1}let ut={[ds]:n.FUNC_ADD,[zu]:n.FUNC_SUBTRACT,[ku]:n.FUNC_REVERSE_SUBTRACT};ut[Gu]=n.MIN,ut[Vu]=n.MAX;let lt={[Hu]:n.ZERO,[ps]:n.ONE,[Xu]:n.SRC_COLOR,[Qc]:n.SRC_ALPHA,[$u]:n.SRC_ALPHA_SATURATE,[Zu]:n.DST_COLOR,[Yu]:n.DST_ALPHA,[Wu]:n.ONE_MINUS_SRC_COLOR,[th]:n.ONE_MINUS_SRC_ALPHA,[Ju]:n.ONE_MINUS_DST_COLOR,[qu]:n.ONE_MINUS_DST_ALPHA,[Ku]:n.CONSTANT_COLOR,[ju]:n.ONE_MINUS_CONSTANT_COLOR,[Qu]:n.CONSTANT_ALPHA,[tf]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(V,_t,Lt,Yt,$t,Kt,de,Ot,Ae,oe){if(V===Ei){M===!0&&(kt(n.BLEND),M=!1);return}if(M===!1&&(At(n.BLEND),M=!0),V!==qa){if(V!==S||oe!==O){if((A!==ds||N!==ds)&&(n.blendEquation(n.FUNC_ADD),A=ds,N=ds),oe)switch(V){case lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xe("WebGLState: Invalid blending: ",V);break}else switch(V){case lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kc:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",V);break}I=null,C=null,P=null,v=null,w.set(0,0,0),U=0,S=V,O=oe}return}$t=$t||_t,Kt=Kt||Lt,de=de||Yt,(_t!==A||$t!==N)&&(n.blendEquationSeparate(ut[_t],ut[$t]),A=_t,N=$t),(Lt!==I||Yt!==C||Kt!==P||de!==v)&&(n.blendFuncSeparate(lt[Lt],lt[Yt],lt[Kt],lt[de]),I=Lt,C=Yt,P=Kt,v=de),(Ot.equals(w)===!1||Ae!==U)&&(n.blendColor(Ot.r,Ot.g,Ot.b,Ae),w.copy(Ot),U=Ae),S=V,O=!1}function Wt(V,_t){V.side===cn?kt(n.CULL_FACE):At(n.CULL_FACE);let Lt=V.side===ln;_t&&(Lt=!Lt),Tt(Lt),V.blending===lr&&V.transparent===!1?gt(Ei):gt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),l.setFunc(V.depthFunc),l.setTest(V.depthTest),l.setMask(V.depthWrite),o.setMask(V.colorWrite);let Yt=V.stencilWrite;h.setTest(Yt),Yt&&(h.setMask(V.stencilWriteMask),h.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),h.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),pe(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(V){k!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),k=V)}function se(V){V!==Fu?(At(n.CULL_FACE),V!==q&&(V===Jc?n.cullFace(n.BACK):V===Uu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),q=V}function qt(V){V!==z&&($&&n.lineWidth(V),z=V)}function pe(V,_t,Lt){V?(At(n.POLYGON_OFFSET_FILL),(Y!==_t||J!==Lt)&&(Y=_t,J=Lt,l.getReversed()&&(_t=-_t,Lt=-Lt),n.polygonOffset(_t,Lt))):kt(n.POLYGON_OFFSET_FILL)}function me(V){V?At(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function Se(V){V===void 0&&(V=n.TEXTURE0+tt-1),ot!==V&&(n.activeTexture(V),ot=V)}function F(V,_t,Lt){Lt===void 0&&(ot===null?Lt=n.TEXTURE0+tt-1:Lt=ot);let Yt=vt[Lt];Yt===void 0&&(Yt={type:void 0,texture:void 0},vt[Lt]=Yt),(Yt.type!==V||Yt.texture!==_t)&&(ot!==Lt&&(n.activeTexture(Lt),ot=Lt),n.bindTexture(V,_t||Xt[V]),Yt.type=V,Yt.texture=_t)}function Mt(){let V=vt[ot];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function X(){try{n.compressedTexImage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function et(){try{n.texSubImage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function zt(){try{n.texSubImage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function St(){try{n.compressedTexSubImage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function R(){try{n.texStorage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function E(){try{n.texStorage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function Q(){try{n.texImage2D(...arguments)}catch(V){xe("WebGLState:",V)}}function yt(){try{n.texImage3D(...arguments)}catch(V){xe("WebGLState:",V)}}function ft(V){return g[V]!==void 0?g[V]:n.getParameter(V)}function Ut(V,_t){g[V]!==_t&&(n.pixelStorei(V,_t),g[V]=_t)}function Nt(V){Z.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),Z.copy(V))}function mt(V){xt.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),xt.copy(V))}function dt(V,_t){let Lt=f.get(_t);Lt===void 0&&(Lt=new WeakMap,f.set(_t,Lt));let Yt=Lt.get(V);Yt===void 0&&(Yt=n.getUniformBlockIndex(_t,V.name),n.uniformBlockBinding(_t,Yt,Yt),Lt.set(V,Yt))}function Vt(V,_t,Lt){let $t=f.get(_t).get(V);u[$t]!==Lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,$t,Lt),u[$t]=Lt)}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},g={},ot=null,vt={},m={},u={},_=new WeakMap,y=[],b=null,M=!1,S=null,A=null,I=null,C=null,N=null,P=null,v=null,w=new be(0,0,0),U=0,O=!1,k=null,q=null,z=null,Y=null,J=null,Z.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:At,disable:kt,bindFramebuffer:ne,getBoundFramebuffer:Bt,drawBuffers:Zt,useProgram:Jt,setBlending:gt,setMaterial:Wt,setFlipSided:Tt,setCullFace:se,setLineWidth:qt,setPolygonOffset:pe,setScissorTest:me,activeTexture:Se,bindTexture:F,unbindTexture:Mt,compressedTexImage2D:X,compressedTexImage3D:j,texImage2D:Q,texImage3D:yt,pixelStorei:Ut,getParameter:ft,updateUBOMapping:dt,uniformBlockBinding:Vt,texStorage2D:R,texStorage3D:E,texSubImage2D:et,texSubImage3D:zt,compressedTexSubImage2D:St,compressedTexSubImage3D:Gt,scissor:Nt,viewport:mt,reset:ie}}function ny(n,t,e,i,s,o,l){let h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Pt,p=new WeakMap,g=new Set,m,_=new WeakMap,y=new Set,b=new FinalizationRegistry(R=>y.delete(R)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(R,E){return M?new OffscreenCanvas(R,E):Fr("canvas")}function A(R,E,Q){let yt=1,ft=Gt(R);if((ft.width>Q||ft.height>Q)&&(yt=Q/Math.max(ft.width,ft.height)),yt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ut=Math.floor(yt*ft.width),Nt=Math.floor(yt*ft.height);m===void 0&&(m=S(Ut,Nt));let mt=E?S(Ut,Nt):m;return mt.width=Ut,mt.height=Nt,mt.getContext("2d").drawImage(R,0,0,Ut,Nt),Me("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Ut+"x"+Nt+")."),mt}else return"data"in R&&Me("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),R;return R}function I(R){return R.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function C(R){n.generateMipmap(R)}function N(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function P(R,E,Q,yt,ft,Ut=!1){if(R!==null){if(n[R]!==void 0)return n[R];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Nt;yt&&(Nt=t.get("EXT_texture_norm16"),Nt||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=E;if(E===n.RED&&(Q===n.FLOAT&&(mt=n.R32F),Q===n.HALF_FLOAT&&(mt=n.R16F),Q===n.UNSIGNED_BYTE&&(mt=n.R8),Q===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.R16_EXT),Q===n.SHORT&&Nt&&(mt=Nt.R16_SNORM_EXT)),E===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(mt=n.R8UI),Q===n.UNSIGNED_SHORT&&(mt=n.R16UI),Q===n.UNSIGNED_INT&&(mt=n.R32UI),Q===n.BYTE&&(mt=n.R8I),Q===n.SHORT&&(mt=n.R16I),Q===n.INT&&(mt=n.R32I)),E===n.RG&&(Q===n.FLOAT&&(mt=n.RG32F),Q===n.HALF_FLOAT&&(mt=n.RG16F),Q===n.UNSIGNED_BYTE&&(mt=n.RG8),Q===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.RG16_EXT),Q===n.SHORT&&Nt&&(mt=Nt.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(mt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(mt=n.RG16UI),Q===n.UNSIGNED_INT&&(mt=n.RG32UI),Q===n.BYTE&&(mt=n.RG8I),Q===n.SHORT&&(mt=n.RG16I),Q===n.INT&&(mt=n.RG32I)),E===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(mt=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(mt=n.RGB16UI),Q===n.UNSIGNED_INT&&(mt=n.RGB32UI),Q===n.BYTE&&(mt=n.RGB8I),Q===n.SHORT&&(mt=n.RGB16I),Q===n.INT&&(mt=n.RGB32I)),E===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(mt=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(mt=n.RGBA16UI),Q===n.UNSIGNED_INT&&(mt=n.RGBA32UI),Q===n.BYTE&&(mt=n.RGBA8I),Q===n.SHORT&&(mt=n.RGBA16I),Q===n.INT&&(mt=n.RGBA32I)),E===n.RGB&&(Q===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.RGB16_EXT),Q===n.SHORT&&Nt&&(mt=Nt.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(mt=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(mt=n.R11F_G11F_B10F)),E===n.RGBA){let dt=Ut?Or:De.getTransfer(ft);Q===n.FLOAT&&(mt=n.RGBA32F),Q===n.HALF_FLOAT&&(mt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(mt=dt===Ge?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.RGBA16_EXT),Q===n.SHORT&&Nt&&(mt=Nt.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(mt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(mt=n.RGB5_A1)}return(mt===n.R16F||mt===n.R32F||mt===n.RG16F||mt===n.RG32F||mt===n.RGBA16F||mt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function v(R,E){let Q;return R?E===null||E===jn||E===gs?Q=n.DEPTH24_STENCIL8:E===Tn?Q=n.DEPTH32F_STENCIL8:E===cr&&(Q=n.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===jn||E===gs?Q=n.DEPTH_COMPONENT24:E===Tn?Q=n.DEPTH_COMPONENT32F:E===cr&&(Q=n.DEPTH_COMPONENT16),Q}function w(R,E){return I(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ke&&R.minFilter!==_n?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function U(R){let E=new WeakRef(R);i.get(R).__ref=E,y.add(E),b.register(R,E,E)}function O(R){let E=i.get(R).__ref;E!==void 0&&(y.delete(E),b.unregister(E))}function k(R){z(R.target)}function q(R){Y(R.target)}function z(R){R.removeEventListener("dispose",k),O(R),tt(R),R.isVideoTexture&&p.delete(R),R.isHTMLTexture&&g.delete(R)}function Y(R){R.removeEventListener("dispose",q),O(R),ht(R)}function J(){for(let R of y){let E=R.deref();E!==void 0&&(E.isRenderTarget===!0?Y(E):z(E))}y.clear(),g.clear()}function tt(R){let E=i.get(R);if(E.__webglInit===void 0)return;let Q=R.source,yt=_.get(Q);if(yt){let ft=yt[E.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&$(R),Object.keys(yt).length===0&&_.delete(Q)}i.remove(R)}function $(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let Q=R.source,yt=_.get(Q);delete yt[E.__cacheKey],l.memory.textures--}function ht(R){let E=i.get(R);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Q=R.depthTexture;if(Q&&Q.renderTarget===R&&z(Q),R.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(E.__webglFramebuffer[ft]))for(let Ut=0;Ut<E.__webglFramebuffer[ft].length;Ut++)n.deleteFramebuffer(E.__webglFramebuffer[ft][Ut]);else n.deleteFramebuffer(E.__webglFramebuffer[ft]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ft])}else{if(Array.isArray(E.__webglFramebuffer))for(let ft=0;ft<E.__webglFramebuffer.length;ft++)n.deleteFramebuffer(E.__webglFramebuffer[ft]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ft=0;ft<E.__webglColorRenderbuffer.length;ft++)E.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ft]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let yt=R.textures;for(let ft=0,Ut=yt.length;ft<Ut;ft++){let Nt=i.get(yt[ft]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),l.memory.textures--),i.remove(yt[ft])}i.remove(R)}let it=0;function ot(){it=0}function vt(){return it}function Ct(R){it=R}function nt(){let R=it;return R>=s.maxTextures&&Me("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),it+=1,R}function Z(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function xt(R,E){let Q=i.get(R);if(R.isVideoTexture&&zt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&Q.__version!==R.version){let yt=R.image;if(yt===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Q,R,E);return}}else R.isExternalTexture&&(Q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+E)}function Et(R,E){let Q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){gt(Q,R,E);return}else R.isExternalTexture&&(Q.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+E)}function Xt(R,E){let Q=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&Q.__version!==R.version){gt(Q,R,E);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+E)}function At(R,E){let Q=i.get(R);if(R.version>0&&Q.__version!==R.version){Wt(Q,R,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+E)}let kt={[zi]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Ma]:n.MIRRORED_REPEAT},ne={[Ke]:n.NEAREST,[Ja]:n.NEAREST_MIPMAP_NEAREST,[lh]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[sf]:n.LINEAR_MIPMAP_NEAREST,[ms]:n.LINEAR_MIPMAP_LINEAR},Bt={[lf]:n.NEVER,[_h]:n.ALWAYS,[cf]:n.LESS,[mh]:n.LEQUAL,[hf]:n.EQUAL,[gh]:n.GEQUAL,[uf]:n.GREATER,[ff]:n.NOTEQUAL};function Zt(R,E){let Q=E.magFilter,yt=E.minFilter;if(E.type===Tn&&E.format!==si&&E.format!==ui&&t.has("OES_texture_float_linear")===!1&&((Q!==Ke||yt!==Ke&&yt!==Ja)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Ke,yt=yt!==Ke&&yt!==_n&&E.mipmaps.length>0?Ja:Ke),n.texParameteri(R,n.TEXTURE_WRAP_S,kt[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,kt[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,kt[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ne[Q]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ne[yt]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Bt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==lh&&E.minFilter!==ms||E.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Jt(R,E){let Q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",k),U(E));let yt=E.source,ft=_.get(yt);ft===void 0&&(ft={},_.set(yt,ft));let Ut=Z(E);if(Ut!==R.__cacheKey){ft[Ut]===void 0&&(ft[Ut]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,Q=!0),ft[Ut].usedTimes++;let Nt=ft[R.__cacheKey];Nt!==void 0&&(ft[R.__cacheKey].usedTimes--,Nt.usedTimes===0&&$(E)),R.__cacheKey=Ut,R.__webglTexture=ft[Ut].texture}return Q}function ut(R,E,Q){return Math.floor(Math.floor(R/Q)/E)}function lt(R,E,Q,yt){let Ut=R.updateRanges;if(Ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,Q,yt,E.data);else{Ut.sort((ie,V)=>ie.start-V.start);let Nt=0;for(let ie=1;ie<Ut.length;ie++){let V=Ut[Nt],_t=Ut[ie],Lt=V.start+V.count,Yt=ut(_t.start,E.width,4),$t=ut(V.start,E.width,4);_t.start<=Lt+1&&Yt===$t&&ut(_t.start+_t.count-1,E.width,4)===Yt?V.count=Math.max(V.count,_t.start+_t.count-V.start):(++Nt,Ut[Nt]=_t)}Ut.length=Nt+1;let mt=e.getParameter(n.UNPACK_ROW_LENGTH),dt=e.getParameter(n.UNPACK_SKIP_PIXELS),Vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ie=0,V=Ut.length;ie<V;ie++){let _t=Ut[ie],Lt=Math.floor(_t.start/4),Yt=Math.ceil(_t.count/4),$t=Lt%E.width,Kt=Math.floor(Lt/E.width),de=Yt,Ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(n.TEXTURE_2D,0,$t,Kt,de,Ot,Q,yt,E.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,mt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Vt)}}function gt(R,E,Q){let yt=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(yt=n.TEXTURE_3D);let ft=Jt(R,E),Ut=E.source;e.bindTexture(yt,R.__webglTexture,n.TEXTURE0+Q);let Nt=i.get(Ut);if(Ut.version!==Nt.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Ot=De.getPrimaries(De.workingColorSpace),Ae=E.colorSpace===Ci?null:De.getPrimaries(E.colorSpace),oe=E.colorSpace===Ci||Ot===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let dt=A(E.image,!1,s.maxTextureSize);dt=St(E,dt);let Vt=o.convert(E.format,E.colorSpace),ie=o.convert(E.type),V=P(E.internalFormat,Vt,ie,E.normalized,E.colorSpace,E.isVideoTexture);Zt(yt,E);let _t,Lt=E.mipmaps,Yt=E.isVideoTexture!==!0,$t=Nt.__version===void 0||ft===!0,Kt=Ut.dataReady,de=w(E,dt);if(E.isDepthTexture)V=v(E.format===ui,E.type),$t&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,V,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,V,dt.width,dt.height,0,Vt,ie,null));else if(E.isDataTexture)if(Lt.length>0){Yt&&$t&&e.texStorage2D(n.TEXTURE_2D,de,V,Lt[0].width,Lt[0].height);for(let Ot=0,Ae=Lt.length;Ot<Ae;Ot++)_t=Lt[Ot],Yt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,_t.width,_t.height,Vt,ie,_t.data):e.texImage2D(n.TEXTURE_2D,Ot,V,_t.width,_t.height,0,Vt,ie,_t.data);E.generateMipmaps=!1}else Yt?($t&&e.texStorage2D(n.TEXTURE_2D,de,V,dt.width,dt.height),Kt&&lt(E,dt,Vt,ie)):e.texImage2D(n.TEXTURE_2D,0,V,dt.width,dt.height,0,Vt,ie,dt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Yt&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,de,V,Lt[0].width,Lt[0].height,dt.depth);for(let Ot=0,Ae=Lt.length;Ot<Ae;Ot++)if(_t=Lt[Ot],E.format!==Qn)if(Vt!==null)if(Yt){if(Kt)if(E.layerUpdates.size>0){let oe=Ah(_t.width,_t.height,E.format,E.type);for(let B of E.layerUpdates){let st=_t.data.subarray(B*oe/_t.data.BYTES_PER_ELEMENT,(B+1)*oe/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,B,_t.width,_t.height,1,Vt,st)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,_t.width,_t.height,dt.depth,Vt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ot,V,_t.width,_t.height,dt.depth,0,_t.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?Kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,_t.width,_t.height,dt.depth,Vt,ie,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ot,V,_t.width,_t.height,dt.depth,0,Vt,ie,_t.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Yt&&$t&&e.texStorage2D(n.TEXTURE_2D,de,V,Lt[0].width,Lt[0].height);for(let Ot=0,Ae=Lt.length;Ot<Ae;Ot++)_t=Lt[Ot],E.format!==Qn?Vt!==null?Yt?Kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ot,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,Ot,V,_t.width,_t.height,0,_t.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,_t.width,_t.height,Vt,ie,_t.data):e.texImage2D(n.TEXTURE_2D,Ot,V,_t.width,_t.height,0,Vt,ie,_t.data)}else if(E.isDataArrayTexture)if(Yt){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,de,V,dt.width,dt.height,dt.depth),Kt)if(E.layerUpdates.size>0){let Ot=Ah(dt.width,dt.height,E.format,E.type);for(let Ae of E.layerUpdates){let oe=dt.data.subarray(Ae*Ot/dt.data.BYTES_PER_ELEMENT,(Ae+1)*Ot/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,dt.width,dt.height,1,Vt,ie,oe)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Vt,ie,dt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,V,dt.width,dt.height,dt.depth,0,Vt,ie,dt.data);else if(E.isData3DTexture)Yt?($t&&e.texStorage3D(n.TEXTURE_3D,de,V,dt.width,dt.height,dt.depth),Kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Vt,ie,dt.data)):e.texImage3D(n.TEXTURE_3D,0,V,dt.width,dt.height,dt.depth,0,Vt,ie,dt.data);else if(E.isFramebufferTexture){if($t)if(Yt)e.texStorage2D(n.TEXTURE_2D,de,V,dt.width,dt.height);else{let Ot=dt.width,Ae=dt.height;for(let oe=0;oe<de;oe++)e.texImage2D(n.TEXTURE_2D,oe,V,Ot,Ae,0,Vt,ie,null),Ot>>=1,Ae>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ot=n.canvas;if(Ot.getAttribute("content")!=="drawable"&&Ot.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==Ot){Ot.appendChild(dt),g.add(E),Ot.onpaint=st=>{let bt=st.changedElements;for(let Ft of g)bt.includes(Ft.image)&&(Ft.needsUpdate=!0)},Ot.requestPaint();return}let Ae;try{Ae=Ot.getElementImageDefaultSize(dt)}catch(st){if(st.name!=="InvalidStateError")throw st;Ot.requestPaint();return}let oe=Math.ceil(Ae.width),B=Math.ceil(Ae.height);if(oe===0||B===0)return;($t||R.__width!==oe||R.__height!==B)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,oe,B,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=oe,R.__height=B),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,dt,{width:oe,height:B}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Yt&&$t){let Ot=Gt(Lt[0]);e.texStorage2D(n.TEXTURE_2D,de,V,Ot.width,Ot.height)}for(let Ot=0,Ae=Lt.length;Ot<Ae;Ot++)_t=Lt[Ot],Yt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,Vt,ie,_t):e.texImage2D(n.TEXTURE_2D,Ot,V,Vt,ie,_t);E.generateMipmaps=!1}else if(Yt){if($t){let Ot=Gt(dt);e.texStorage2D(n.TEXTURE_2D,de,V,Ot.width,Ot.height)}Kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Vt,ie,dt)}else e.texImage2D(n.TEXTURE_2D,0,V,Vt,ie,dt);I(E)&&E.mipmapsAutoUpdate===!0&&C(yt),Nt.__version=Ut.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Wt(R,E,Q){if(E.image.length!==6)return;let yt=Jt(R,E),ft=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+Q);let Ut=i.get(ft);if(ft.version!==Ut.__version||yt===!0){e.activeTexture(n.TEXTURE0+Q);let Nt=De.getPrimaries(De.workingColorSpace),mt=E.colorSpace===Ci?null:De.getPrimaries(E.colorSpace),dt=E.colorSpace===Ci||Nt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Vt=E.isCompressedTexture||E.image[0].isCompressedTexture,ie=E.image[0]&&E.image[0].isDataTexture,V=[];for(let B=0;B<6;B++)!Vt&&!ie?V[B]=A(E.image[B],!0,s.maxCubemapSize):V[B]=ie?E.image[B].image:E.image[B],V[B]=St(E,V[B]);let _t=V[0],Lt=o.convert(E.format,E.colorSpace),Yt=o.convert(E.type),$t=P(E.internalFormat,Lt,Yt,E.normalized,E.colorSpace),Kt=E.isVideoTexture!==!0,de=Ut.__version===void 0||yt===!0,Ot=ft.dataReady,Ae=w(E,_t);Zt(n.TEXTURE_CUBE_MAP,E);let oe;if(E.isDepthTexture){if($t=v(E.format===ui,E.type),de)if(Kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,$t,_t.width,_t.height);else for(let B=0;B<6;B++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,$t,_t.width,_t.height,0,Lt,Yt,null)}else if(Vt){Kt&&de&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,$t,_t.width,_t.height);for(let B=0;B<6;B++){oe=V[B].mipmaps;for(let st=0;st<oe.length;st++){let bt=oe[st];E.format!==Qn?Lt!==null?Kt?Ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,st,0,0,bt.width,bt.height,Lt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,st,$t,bt.width,bt.height,0,bt.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,st,0,0,bt.width,bt.height,Lt,Yt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,st,$t,bt.width,bt.height,0,Lt,Yt,bt.data)}}}else{if(oe=E.mipmaps,Kt&&de){oe.length>0&&Ae++;let B=Gt(V[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,$t,B.width,B.height)}for(let B=0;B<6;B++)if(ie){Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,V[B].width,V[B].height,Lt,Yt,V[B].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,$t,V[B].width,V[B].height,0,Lt,Yt,V[B].data);for(let st=0;st<oe.length;st++){let Ft=oe[st].image[B].image;Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,st+1,0,0,Ft.width,Ft.height,Lt,Yt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,st+1,$t,Ft.width,Ft.height,0,Lt,Yt,Ft.data)}}else{Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Lt,Yt,V[B]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,$t,Lt,Yt,V[B]);for(let st=0;st<oe.length;st++){let bt=oe[st];Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,st+1,0,0,Lt,Yt,bt.image[B]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+B,st+1,$t,Lt,Yt,bt.image[B])}}}I(E)&&E.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),Ut.__version=ft.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function Tt(R,E,Q,yt,ft,Ut){let Nt=o.convert(Q.format,Q.colorSpace),mt=o.convert(Q.type),dt=P(Q.internalFormat,Nt,mt,Q.normalized,Q.colorSpace),Vt=i.get(E),ie=i.get(Q);if(ie.__renderTarget=E,!Vt.__hasExternalTextures){let V=Math.max(1,E.width>>Ut),_t=Math.max(1,E.height>>Ut);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,Ut,dt,V,_t,E.depth,0,Nt,mt,null):e.texImage2D(ft,Ut,dt,V,_t,0,Nt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),et(E)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,ft,ie.__webglTexture,0,j(E)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,ft,ie.__webglTexture,Ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(R,E,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let yt=E.depthTexture,ft=yt&&yt.isDepthTexture?yt.type:null,Ut=v(E.stencilBuffer,ft),Nt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;et(E)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(E),Ut,E.width,E.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(E),Ut,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,R)}else{let yt=E.textures;for(let ft=0;ft<yt.length;ft++){let Ut=yt[ft],Nt=o.convert(Ut.format,Ut.colorSpace),mt=o.convert(Ut.type),dt=P(Ut.internalFormat,Nt,mt,Ut.normalized,Ut.colorSpace);et(E)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(E),dt,E.width,E.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(E),dt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,dt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(R,E,Q){let yt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(E.depthTexture);ft.__renderTarget=E;let Ut=yt?E.depthTexture.image[0]:E.depthTexture.image;(!ft.__webglTexture||Ut.width!==E.width||Ut.height!==E.height)&&(Ut.width=E.width,Ut.height=E.height,E.depthTexture.needsUpdate=!0),yt?At(E.depthTexture,0):xt(E.depthTexture,0);let Nt=ft.__webglTexture,mt=j(E),dt=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Vt=E.depthTexture.format===ui?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===si)et(E)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Vt,dt,Nt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Vt,dt,Nt,0);else if(E.depthTexture.format===ui)et(E)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Vt,dt,Nt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Vt,dt,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(R){let E=i.get(R),Q=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let yt=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),yt){let ft=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,yt.removeEventListener("dispose",ft)};yt.addEventListener("dispose",ft),E.__depthDisposeCallback=ft}E.__boundDepthTexture=yt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(Q)for(let yt=0;yt<6;yt++)qt(E.__webglFramebuffer[yt],R,yt);else R.texture.mipmaps.length>0?qt(E.__webglFramebuffer[0],R,0):qt(E.__webglFramebuffer,R,0);else if(Q){E.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[yt]),E.__webglDepthbuffer[yt]===void 0)E.__webglDepthbuffer[yt]=n.createRenderbuffer(),se(E.__webglDepthbuffer[yt],R,!1);else{let ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=E.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,Ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),se(E.__webglDepthbuffer,R,!1);else{let ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(R,E,Q){let yt=i.get(R);E!==void 0&&Tt(yt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&pe(R)}function Se(R){let E=R.texture,Q=i.get(R),yt=i.get(E);R.addEventListener("dispose",q),U(R);let ft=R.textures,Ut=R.isWebGLCubeRenderTarget===!0,Nt=ft.length>1;if(Nt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=E.version,l.memory.textures++),Ut){Q.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps.length>0){Q.__webglFramebuffer[mt]=[];for(let dt=0;dt<E.mipmaps.length;dt++)Q.__webglFramebuffer[mt][dt]=n.createFramebuffer()}else Q.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(E.mipmaps.length>0){Q.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)Q.__webglFramebuffer[mt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let mt=0,dt=ft.length;mt<dt;mt++){let Vt=i.get(ft[mt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),l.memory.textures++)}if(R.samples>0&&et(R)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let mt=0;mt<ft.length;mt++){let dt=ft[mt];Q.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[mt]);let Vt=o.convert(dt.format,dt.colorSpace),ie=o.convert(dt.type),V=P(dt.internalFormat,Vt,ie,dt.normalized,dt.colorSpace,R.isXRRenderTarget===!0),_t=j(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,V,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),se(Q.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ut){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)Tt(Q.__webglFramebuffer[mt][dt],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,dt);else Tt(Q.__webglFramebuffer[mt],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);I(E)?C(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let mt=0,dt=ft.length;mt<dt;mt++){let Vt=ft[mt],ie=i.get(Vt),V=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(V=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(V,ie.__webglTexture),Zt(V,Vt),Tt(Q.__webglFramebuffer,R,Vt,n.COLOR_ATTACHMENT0+mt,V,0),I(Vt)&&C(V)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,yt.__webglTexture),Zt(mt,E),E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)Tt(Q.__webglFramebuffer[dt],R,E,n.COLOR_ATTACHMENT0,mt,dt);else Tt(Q.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,mt,0);I(E)?C(mt):E.mipmaps.length>0&&n.texParameteri(mt,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&pe(R)}function F(R){let E=R.textures;for(let Q=0,yt=E.length;Q<yt;Q++){let ft=E[Q];if(I(ft)&&ft.mipmapsAutoUpdate===!0){let Ut=N(R),Nt=i.get(ft).__webglTexture;e.bindTexture(Ut,Nt),C(Ut),e.unbindTexture()}}}let Mt=[];function X(R){if(R.samples>0){if(et(R)===!1){let E=R.textures,Q=R.width,yt=R.height,ft=n.COLOR_BUFFER_BIT,Ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(R),mt=E.length>1;if(mt)for(let Vt=0;Vt<E.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Vt=0;Vt<E.length;Vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Vt]);let ie=i.get(E[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,Q,yt,0,0,Q,yt,ft,n.NEAREST),u===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+Vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Mt.push(Ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Vt=0;Vt<E.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Vt]);let ie=i.get(E[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&u){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function j(R){return Math.min(s.maxSamples,R.samples)}function et(R){let E=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function zt(R){let E=l.render.frame;p.get(R)!==E&&(p.set(R,E),R.update())}function St(R,E){let Q=R.colorSpace,yt=R.format,ft=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Q!==Nr&&Q!==Ci&&(De.getTransfer(Q)===Ge?(yt!==Qn||ft!==bn)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",Q)),E}function Gt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(f.width=R.naturalWidth||R.width,f.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(f.width=R.displayWidth,f.height=R.displayHeight):(f.width=R.width,f.height=R.height),f}this.allocateTextureUnit=nt,this.resetTextureUnits=ot,this.getTextureUnits=vt,this.setTextureUnits=Ct,this.setTexture2D=xt,this.setTexture2DArray=Et,this.setTexture3D=Xt,this.setTextureCube=At,this.rebindTextures=me,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=et,this.dispose=J}function iy(n,t){function e(i,s=Ci){let o,l=De.getTransfer(s);if(i===bn)return n.UNSIGNED_BYTE;if(i===Ka)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ja)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ch)return n.BYTE;if(i===hh)return n.SHORT;if(i===cr)return n.UNSIGNED_SHORT;if(i===$a)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===dh)return n.ALPHA;if(i===ph)return n.RGB;if(i===Qn)return n.RGBA;if(i===si)return n.DEPTH_COMPONENT;if(i===ui)return n.DEPTH_STENCIL;if(i===Qa)return n.RED;if(i===tl)return n.RED_INTEGER;if(i===Ji)return n.RG;if(i===el)return n.RG_INTEGER;if(i===nl)return n.RGBA_INTEGER;if(i===fo||i===po||i===mo||i===go)if(l===Ge)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===fo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===go)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===fo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===po)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===go)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===il||i===sl||i===rl||i===ol)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===il)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===al||i===ll||i===cl||i===hl||i===ul||i===_o||i===fl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===al||i===ll)return l===Ge?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===cl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===hl)return o.COMPRESSED_R11_EAC;if(i===ul)return o.COMPRESSED_SIGNED_R11_EAC;if(i===_o)return o.COMPRESSED_RG11_EAC;if(i===fl)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===dl||i===pl||i===ml||i===gl||i===_l||i===xl||i===yl||i===vl||i===Ml||i===Sl||i===bl||i===Tl||i===wl||i===Al)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===dl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ml)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_l)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wl)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Al)return l===Ge?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===El||i===Pl||i===Cl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===El)return l===Ge?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Rl||i===xo||i===Ll)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Il)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Rl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ll)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Nn({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ue(new ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends Jn{constructor(t,e){super();let i=this,s=null,o=1,l=null,h="local-floor",u=1,f=null,p=null,g=null,m=null,_=null,y=null,b=typeof XRWebGLBinding<"u",M=new Fh,S={},A=e.getContextAttributes(),I=null,C=null,N=[],P=[],v=new Pt,w=null,U=null,O=new fn;O.viewport=new He;let k=new fn;k.viewport=new He;let q=[O,k],z=new Ya,Y=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xt=N[Z];return xt===void 0&&(xt=new Ks,N[Z]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Z){let xt=N[Z];return xt===void 0&&(xt=new Ks,N[Z]=xt),xt.getGripSpace()},this.getHand=function(Z){let xt=N[Z];return xt===void 0&&(xt=new Ks,N[Z]=xt),xt.getHandSpace()};function tt(Z){let xt=P.indexOf(Z.inputSource);if(xt===-1)return;let Et=N[xt];Et!==void 0&&(Et.update(Z.inputSource,Z.frame,f||l),Et.dispatchEvent({type:Z.type,data:Z.inputSource}))}function $(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ht);for(let Z=0;Z<N.length;Z++){let xt=P[Z];xt!==null&&(P[Z]=null,N[Z].disconnect(xt))}Y=null,J=null,M.reset();for(let Z in S)delete S[Z];if(t.setRenderTarget(I),_=null,m=null,g=null,s=null,C=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(v.width,v.height,!1),U!==null){let Z=U.camera;Z.fov=U.fov,Z.zoom=U.zoom,Z.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){o=Z,i.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){h=Z,i.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(Z){f=Z},this.getBaseLayer=function(){return m!==null?m:_},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ht),A.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Xt=null,At=null;A.depth&&(At=A.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=A.stencil?ui:si,Xt=A.stencil?gs:jn);let kt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:o};g=this.getBinding(),m=g.createProjectionLayer(kt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),C=new an(m.textureWidth,m.textureHeight,{format:Qn,type:bn,depthTexture:new wi(m.textureWidth,m.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:A.stencil,colorSpace:t.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Et={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:o};_=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),C=new an(_.framebufferWidth,_.framebufferHeight,{format:Qn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(u),f=null,l=await s.requestReferenceSpace(h),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ht(Z){for(let xt=0;xt<Z.removed.length;xt++){let Et=Z.removed[xt],Xt=P.indexOf(Et);Xt>=0&&(P[Xt]=null,N[Xt].disconnect(Et))}for(let xt=0;xt<Z.added.length;xt++){let Et=Z.added[xt],Xt=P.indexOf(Et);if(Xt===-1){for(let kt=0;kt<N.length;kt++)if(kt>=P.length){P.push(Et),Xt=kt;break}else if(P[kt]===null){P[kt]=Et,Xt=kt;break}if(Xt===-1)break}let At=N[Xt];At&&At.connect(Et)}}function it(Z,xt){xt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xt=Z.near,Et=Z.far;M.texture!==null&&(M.depthNear>0&&(xt=M.depthNear),M.depthFar>0&&(Et=M.depthFar)),z.near=k.near=O.near=xt,z.far=k.far=O.far=Et,(Y!==z.near||J!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),Y=z.near,J=z.far),z.layers.mask=Z.layers.mask|6,O.layers.mask=z.layers.mask&-5,k.layers.mask=z.layers.mask&-3;let Xt=Z.parent,At=z.cameras;it(z,Xt);for(let kt=0;kt<At.length;kt++)it(At[kt],Xt);z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse),U===null&&Z.isPerspectiveCamera&&(U={camera:Z,fov:Z.fov,zoom:Z.zoom}),ot(Z,z,Xt)};function ot(Z,xt,Et){Et===null?Z.matrix.copy(xt.matrixWorld):(Z.matrix.copy(Et.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xt.projectionMatrix),Z.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Zs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(m===null&&_===null))return u},this.setFoveation=function(Z){u=Z,m!==null&&(m.fixedFoveation=Z),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Z)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(z)},this.getCameraTexture=function(Z){return S[Z]};let vt=null;function Ct(Z,xt){if(p=xt.getViewerPose(f||l),y=xt,p!==null){let Et=p.views;_!==null&&(t.setRenderTargetFramebuffer(C,_.framebuffer),t.setRenderTarget(C));let Xt=!1;Et.length!==z.cameras.length&&(z.cameras.length=0,Xt=!0);for(let Bt=0;Bt<Et.length;Bt++){let Zt=Et[Bt],Jt=null;if(_!==null)Jt=_.getViewport(Zt);else{let lt=g.getViewSubImage(m,Zt);Jt=lt.viewport,Bt===0&&(t.setRenderTargetTextures(C,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(C))}let ut=q[Bt];ut===void 0&&(ut=new fn,ut.layers.enable(Bt),ut.viewport=new He,q[Bt]=ut),ut.matrix.fromArray(Zt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Zt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Bt===0&&(z.matrix.copy(ut.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Xt===!0&&z.cameras.push(ut)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=i.getBinding();let Bt=g.getDepthInformation(Et[0]);Bt&&Bt.isValid&&Bt.texture&&M.init(Bt,s.renderState)}if(At&&At.includes("camera-access")&&b){t.state.unbindTexture(),g=i.getBinding();for(let Bt=0;Bt<Et.length;Bt++){let Zt=Et[Bt].camera;if(Zt){let Jt=S[Zt];Jt||(Jt=new Vr,S[Zt]=Jt);let ut=g.getCameraImage(Zt);Jt.sourceTexture=ut}}}}for(let Et=0;Et<N.length;Et++){let Xt=P[Et],At=N[Et];Xt!==null&&At!==void 0&&At.update(Xt,xt,f||l)}vt&&vt(Z,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),y=null}let nt=new Jf;nt.setAnimationLoop(Ct),this.setAnimationLoop=function(Z){vt=Z},this.dispose=function(){}}},oy=new Be,rd=new Ee;rd.set(-1,0,0,0,1,0,0,0,1);function ay(n,t){function e(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function i(M,S){S.color.getRGB(M.fogColor.value,bh(n)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function s(M,S,A,I,C){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?o(M,S):S.isMeshLambertMaterial?(o(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(o(M,S),g(M,S)):S.isMeshPhongMaterial?(o(M,S),p(M,S),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(o(M,S),m(M,S),S.isMeshPhysicalMaterial&&_(M,S,C)):S.isMeshMatcapMaterial?(o(M,S),y(M,S)):S.isMeshDepthMaterial?o(M,S):S.isMeshDistanceMaterial?(o(M,S),b(M,S)):S.isMeshNormalMaterial?o(M,S):S.isLineBasicMaterial?(l(M,S),S.isLineDashedMaterial&&h(M,S)):S.isPointsMaterial?u(M,S,A,I):S.isSpriteMaterial?f(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function o(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,e(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,e(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,e(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ln&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,e(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ln&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,e(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,e(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,e(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);let A=t.get(S),I=A.envMap,C=A.envMapRotation;I&&(M.envMap.value=I,M.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(C)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(rd),M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,e(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,e(S.aoMap,M.aoMapTransform))}function l(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,e(S.map,M.mapTransform))}function h(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function u(M,S,A,I){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*A,M.scale.value=I*.5,S.map&&(M.map.value=S.map,e(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,e(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function f(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,e(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,e(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function p(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function g(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function m(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,e(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,e(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function _(M,S,A){M.ior.value=S.ior,S.diffuseRoughness>0&&(M.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=S.diffuseRoughnessMap,e(S.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,e(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,e(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,e(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,e(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,e(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ln&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.retroreflectivity>0&&(M.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,e(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,e(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=A.texture,M.transmissionSamplerSize.value.set(A.width,A.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,e(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,e(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,e(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,e(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,e(S.specularIntensityMap,M.specularIntensityMapTransform))}function y(M,S){S.matcap&&(M.matcap.value=S.matcap)}function b(M,S){let A=t.get(S).light;M.referencePosition.value.setFromMatrixPosition(A.matrixWorld),M.nearDistance.value=A.shadow.camera.near,M.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ly(n,t,e,i){let s={},o={};function l(A,I){let C=I.program;i.uniformBlockBinding(A,C,s[A.id])}function h(A,I){let C=s[A.id];C===void 0&&(y(A),C=u(A),s[A.id]=C,A.addEventListener("dispose",M));let N=I.program;i.updateUBOMapping(A,N);let P=t.render.frame;o[A.id]!==P&&(f(A),o[A.id]=P)}function u(A){let I=n.createBuffer(),C=A.__size,N=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,C,N),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function f(A){let I=s[A.id],C=A.uniforms,N=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let P=0,v=C.length;P<v;P++){let w=C[P];if(Array.isArray(w))for(let U=0,O=w.length;U<O;U++)p(w[U],P,U,N);else p(w,P,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,I,C,N){if(m(A,I,C,N)===!0){let P=A.__offset,v=A.value;if(Array.isArray(v)){let w=0;for(let U=0;U<v.length;U++){let O=v[U],k=b(O,!0);g(O,A.__data,w),w+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else g(v,A.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,P,A.__data)}}function g(A,I,C){typeof A=="number"||typeof A=="boolean"?I[C]=A:A.isMatrix3?(I[C]=A.elements[0],I[C+1]=A.elements[1],I[C+2]=A.elements[2],I[C+3]=0,I[C+4]=A.elements[3],I[C+5]=A.elements[4],I[C+6]=A.elements[5],I[C+7]=0,I[C+8]=A.elements[6],I[C+9]=A.elements[7],I[C+10]=A.elements[8],I[C+11]=0):ArrayBuffer.isView(A)?I.set(A.subarray(0,I.length-C),C):A.toArray(I,C)}function m(A,I,C,N){let P=A.value,v=I+"_"+C;if(Array.isArray(P)){N[v]===void 0&&(N[v]=[]);let w=N[v],U=!1;for(let O=0;O<P.length;O++)_(P[O],w,O)===!0&&(U=!0);return U}return _(P,N,v)}function _(A,I,C){if(I[C]===void 0)return typeof A=="number"||typeof A=="boolean"?I[C]=A:ArrayBuffer.isView(A)?I[C]=A.slice():I[C]=A.clone(),!0;{let N=I[C];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return I[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(N.equals(A)===!1)return N.copy(A),!0}}return!1}function y(A){let I=A.uniforms,C=0,N=16;for(let v=0,w=I.length;v<w;v++){let U=Array.isArray(I[v])?I[v]:[I[v]];for(let O=0,k=U.length;O<k;O++){let q=U[O],z=Array.isArray(q.value)?q.value:[q.value],Y=Array.isArray(I[v])||Array.isArray(q.value),J=C;for(let $=0,ht=z.length;$<ht;$++){let it=z[$],ot=b(it,Y),vt=C%N,Ct=vt%ot.boundary,nt=vt+Ct;C+=Ct,nt!==0&&N-nt<ot.storage&&(C+=N-nt),$===0&&(J=C),C+=ot.storage}let tt=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new tt((C-J)/Float32Array.BYTES_PER_ELEMENT),q.__offset=J}}let P=C%N;return P>0&&(C+=N-P),A.__size=C,A.__cache={},this}function b(A,I){let C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",A),I===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function M(A){let I=A.target;I.removeEventListener("dispose",M),n.deleteBuffer(s[I.id]),delete s[I.id],delete o[I.id]}function S(){for(let A in s)n.deleteBuffer(s[A]);s={},o={}}return{bind:l,update:h,dispose:S}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function hy(){return fi===null&&(fi=new zr(cy,16,16,Ji,Fn),fi.name="DFG_LUT",fi.minFilter=_n,fi.magFilter=_n,fi.wrapS=ni,fi.wrapT=ni,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Bl=class{constructor(t={}){let{canvas:e=pf(),context:i=null,depth:s=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:_=bn}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=l;let b=_,M=new Set([nl,el,tl]),S=new Set([bn,jn,cr,gs,Ka,ja]),A=new Uint32Array(4),I=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,v=[],w=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,q=null,z=null,Y=null,J=null;this._outputColorSpace=tn;let tt=0,$=0,ht=null,it=-1,ot=null,vt=new He,Ct=new He,nt=null,Z=new be(0),xt=0,Et=e.width,Xt=e.height,At=1,kt=null,ne=null,Bt=new He(0,0,Et,Xt),Zt=new He(0,0,Et,Xt),Jt=!1,ut=new Vi,lt=new Ea,gt=!1,Wt=!1,Tt=new Be,se=new W,qt=new He,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Se(){return ht===null?At:1}let F=i;function Mt(D,K){return e.getContext(D,K)}let X,j,et,zt,St,Gt,R,E,Q,yt,ft,Ut,Nt,mt,dt,Vt,ie,V,_t,Lt,Yt,$t,Kt;try{let D={alpha:!0,depth:s,stencil:o,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",B,!1),F===null){let K="webgl2";if(F=Mt(K,D),F===null)throw Mt(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(D){throw e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",B,!1),xe("WebGLRenderer: "+D.message),D}function de(){X=new M_(F),X.init(),Yt=new iy(F,X),j=new h_(F,X,t,Yt),et=new ey(F,X),j.reversedDepthBuffer&&m&&et.buffers.depth.setReversed(!0),z=F.createFramebuffer(),Y=F.createFramebuffer(),J=F.createFramebuffer(),zt=new T_(F),St=new Gx,Gt=new ny(F,X,et,St,j,Yt,zt),R=new v_(O),E=new bm(F),$t=new l_(F,E),Q=new S_(F,E,zt,$t),yt=new A_(F,Q,E,$t,zt),V=new w_(F,j,Gt),dt=new u_(St),ft=new kx(O,R,X,j,$t,dt),Ut=new ay(O,St),Nt=new Hx,mt=new Jx(X),ie=new a_(O,R,et,yt,y,u),Vt=new ty(O,yt,j),Kt=new ly(F,zt,j,et),_t=new c_(F,X,zt),Lt=new b_(F,X,zt),zt.programs=ft.programs,O.capabilities=j,O.extensions=X,O.properties=St,O.renderLists=Nt,O.shadowMap=Vt,O.state=et,O.info=zt}b!==bn&&(U=new P_(b,e.width,e.height,h,s,o));let Ot=new Uh(O,F);this.xr=Ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let D=X.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=X.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(D){D===void 0||D===At||(At=D,this.setSize(Et,Xt,!1))},this.getSize=function(D){return D.set(Et,Xt)},this.setSize=function(D,K,pt=!0){if(Ot.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=D,Xt=K,e.width=Math.floor(D*At),e.height=Math.floor(K*At),pt===!0&&(e.style.width=D+"px",e.style.height=K+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(Et*At,Xt*At).floor()},this.setDrawingBufferSize=function(D,K,pt){Et=D,Xt=K,At=pt,e.width=Math.floor(D*pt),e.height=Math.floor(K*pt),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,D,K)},this.setEffects=function(D){if(b===bn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let K=0;K<D.length;K++)if(D[K].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(vt)},this.getViewport=function(D){return D.copy(Bt)},this.setViewport=function(D,K,pt,at){D.isVector4?Bt.set(D.x,D.y,D.z,D.w):Bt.set(D,K,pt,at),et.viewport(vt.copy(Bt).multiplyScalar(Se()).round())},this.getScissor=function(D){return D.copy(Zt)},this.setScissor=function(D,K,pt,at){D.isVector4?Zt.set(D.x,D.y,D.z,D.w):Zt.set(D,K,pt,at),et.scissor(Ct.copy(Zt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(D){et.setScissorTest(Jt=D)},this.setOpaqueSort=function(D){kt=D},this.setTransparentSort=function(D){ne=D},this.getClearColor=function(D){return D.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,pt=!0){let at=0;if(D){let rt=!1;if(ht!==null){let jt=ht.texture.format;rt=M.has(jt)}if(rt){let jt=ht.texture.type,ae=S.has(jt),Qt=ie.getClearColor(),It=ie.getClearAlpha(),fe=Qt.r,ye=Qt.g,Le=Qt.b;ae?(A[0]=fe,A[1]=ye,A[2]=Le,A[3]=It,F.clearBufferuiv(F.COLOR,0,A)):(I[0]=fe,I[1]=ye,I[2]=Le,I[3]=It,F.clearBufferiv(F.COLOR,0,I))}else at|=F.COLOR_BUFFER_BIT}K&&(at|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(at|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&F.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),q=D},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",B,!1),U!==null&&U.dispose(),ie.dispose(),Nt.dispose(),mt.dispose(),Gt.dispose(),St.dispose(),R.dispose(),yt.dispose(),Q.dispose(),$t.dispose(),Kt.dispose(),ft.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",ge),Ot.removeEventListener("sessionend",Re),Ne.stop()};function Ae(D){D.preventDefault(),yh("WebGLRenderer: Context Lost."),k=!0}function oe(){yh("WebGLRenderer: Context Restored."),k=!1;let D=zt.autoReset,K=Vt.enabled,pt=Vt.autoUpdate,at=Vt.needsUpdate,rt=Vt.type;de(),zt.autoReset=D,Vt.enabled=K,Vt.autoUpdate=pt,Vt.needsUpdate=at,Vt.type=rt}function B(D){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function st(D){let K=D.target;K.removeEventListener("dispose",st),bt(K)}function bt(D){Ft(D),St.remove(D)}function Ft(D){let K=St.get(D).programs;K!==void 0&&(K.forEach(function(pt){ft.releaseProgram(pt)}),(D.isShaderMaterial||D.isNodeMaterial)&&ft.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,pt,at,rt,jt){K===null&&(K=pe);let ae=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Qt=cc(D,K,pt,at,rt);et.setMaterial(at,ae);let It=pt.index,fe=1;if(at.wireframe===!0){if(It=Q.getWireframeAttribute(pt),It===void 0)return;fe=2}let ye=pt.drawRange,Le=pt.attributes.position,ce=ye.start*fe,Ce=(ye.start+ye.count)*fe;jt!==null&&(ce=Math.max(ce,jt.start*fe),Ce=Math.min(Ce,(jt.start+jt.count)*fe)),It!==null?(ce=Math.max(ce,0),Ce=Math.min(Ce,It.count)):Le!=null&&(ce=Math.max(ce,0),Ce=Math.min(Ce,Le.count));let r=Ce-ce;if(r<0||r===1/0)return;$t.setup(rt,at,Qt,pt,It);let a,c=_t;if(It!==null&&(a=E.get(It),c=Lt,c.setIndex(a)),rt.isMesh)at.wireframe===!0?(et.setLineWidth(at.wireframeLinewidth*Se()),c.setMode(F.LINES)):c.setMode(F.TRIANGLES);else if(rt.isLine){let d=at.linewidth;d===void 0&&(d=1),et.setLineWidth(d*Se()),rt.isLineSegments?c.setMode(F.LINES):rt.isLineLoop?c.setMode(F.LINE_LOOP):c.setMode(F.LINE_STRIP)}else rt.isPoints?c.setMode(F.POINTS):rt.isSprite&&c.setMode(F.TRIANGLES);if(rt.isBatchedMesh)if(X.get("WEBGL_multi_draw"))c.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let d=rt._multiDrawStarts,x=rt._multiDrawCounts,T=rt._multiDrawCount,L=It?E.get(It).bytesPerElement:1,H=St.get(at).currentProgram.getUniforms();for(let G=0;G<T;G++)H.setValue(F,"_gl_DrawID",G),c.render(d[G]/L,x[G])}else if(rt.isInstancedMesh)c.renderInstances(ce,r,rt.count);else if(pt.isInstancedBufferGeometry){let d=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,x=Math.min(pt.instanceCount,d);c.renderInstances(ce,r,x)}else c.render(ce,r)};function Ht(D,K,pt,at){q!==null&&D.isNodeMaterial&&q.setObject(at,D),gt===!0&&dt.setState(D,pt,!1),D.transparent===!0&&D.side===cn&&D.forceSinglePass===!1?(D.side=ln,D.needsUpdate=!0,Je(D,K,at),D.side=ci,D.needsUpdate=!0,Je(D,K,at),D.side=cn):Je(D,K,at)}this.compile=function(D,K,pt=null){pt===null&&(pt=D),q!==null&&q.renderStart(D,K,pt),P=mt.get(pt),P.init(K),w.push(P),pt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),D!==pt&&D.traverseVisible(function(rt){rt.isLight&&rt.layers.test(K.layers)&&(P.pushLight(rt),rt.castShadow&&P.pushShadow(rt))}),P.setupLights(),q!==null&&q.updateLights(P.state.lightsArray),Wt=this.localClippingEnabled,gt=dt.init(this.clippingPlanes,Wt),gt===!0&&dt.setGlobalState(this.clippingPlanes,K),q!==null&&Vt.render(P.state.shadowsArray,pt,K);let at=new Set;return D.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let jt=rt.material;if(jt)if(Array.isArray(jt))for(let ae=0;ae<jt.length;ae++){let Qt=jt[ae];Ht(Qt,pt,K,rt),at.add(Qt)}else Ht(jt,pt,K,rt),at.add(jt)}),P=w.pop(),q!==null&&q.renderEnd(),at},this.compileAsync=function(D,K,pt=null){let at=this.compile(D,K,pt);return new Promise(rt=>{function jt(){if(at.forEach(function(ae){let It=St.get(ae).currentProgram;(It===void 0||It.isReady())&&at.delete(ae)}),at.size===0){rt(D);return}setTimeout(jt,10)}X.get("KHR_parallel_shader_compile")!==null?jt():setTimeout(jt,10)})};let te=null;function ue(D){te&&te(D)}function ge(){Ne.stop()}function Re(){Ne.start()}let Ne=new Jf;Ne.setAnimationLoop(ue),typeof self<"u"&&Ne.setContext(self),this.setAnimationLoop=function(D){te=D,Ot.setAnimationLoop(D),D===null?Ne.stop():Ne.start()},Ot.addEventListener("sessionstart",ge),Ot.addEventListener("sessionend",Re),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;q!==null&&q.renderStart(D,K);let pt=Ot.enabled===!0&&Ot.isPresenting===!0,at=U!==null&&(ht===null||pt)&&U.begin(O,ht);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(K),K=Ot.getCamera()),D.isScene===!0&&D.onBeforeRender(O,D,K,ht),P=mt.get(D,w.length),P.init(K),P.state.textureUnits=Gt.getTextureUnits(),w.push(P),Tt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?lt.setFromArrayCamera(K):ut.setFromProjectionMatrix(Tt,zn,K.reversedDepth),Wt=this.localClippingEnabled,gt=dt.init(this.clippingPlanes,Wt),N=Nt.get(D,v.length),N.init(),v.push(N),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let ae=O.xr.getDepthSensingMesh();ae!==null&&Fe(ae,K,-1/0,O.sortObjects)}Fe(D,K,0,O.sortObjects),N.finish(),q!==null&&q.updateLights(P.state.lightsArray),O.sortObjects===!0&&N.sort(kt,ne),me=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,me&&ie.addToRenderList(N,D),this.info.autoReset===!0&&this.info.reset(),gt===!0&&dt.beginShadows();let rt=P.state.shadowsArray;if(Vt.render(rt,D,K),gt===!0&&dt.endShadows(),(at&&U.hasRenderPass())===!1){let ae=N.opaque,Qt=N.transmissive;if(P.setupLights(),K.isArrayCamera){let It=K.cameras;if(Qt.length>0)for(let fe=0,ye=It.length;fe<ye;fe++){let Le=It[fe];Hn(ae,Qt,D,Le)}me&&ie.render(D);for(let fe=0,ye=It.length;fe<ye;fe++){let Le=It[fe];Ze(N,D,Le,Le.viewport)}}else Qt.length>0&&Hn(ae,Qt,D,K),me&&ie.render(D),Ze(N,D,K)}ht!==null&&$===0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht)),at&&U.end(O),D.isScene===!0&&D.onAfterRender(O,D,K),$t.resetDefaultState(),it=-1,ot=null,w.pop(),w.length>0?(P=w[w.length-1],Gt.setTextureUnits(P.state.textureUnits),gt===!0&&dt.setGlobalState(O.clippingPlanes,P.state.camera)):P=null,v.pop(),v.length>0?N=v[v.length-1]:N=null,q!==null&&q.renderEnd()};function Fe(D,K,pt,at){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)pt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)P.pushLight(D),D.castShadow&&P.pushShadow(D);else if(D.isSprite){let ae=K.isArrayCamera?lt:ut;if(!D.frustumCulled||D.intersectsFrustum(ae)){at&&qt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Tt);let Qt=yt.update(D),It=D.material;It.visible&&N.push(D,Qt,It,pt,qt.z,null,K)}}else if(D.isMesh||D.isLine||D.isPoints){let ae=K.isArrayCamera?lt:ut;if(!D.frustumCulled||D.intersectsFrustum(ae)){let Qt=yt.update(D),It=D.material;if(at&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),qt.copy(D.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),qt.copy(Qt.boundingSphere.center)),qt.applyMatrix4(D.matrixWorld).applyMatrix4(Tt)),Array.isArray(It)){let fe=Qt.groups;for(let ye=0,Le=fe.length;ye<Le;ye++){let ce=fe[ye],Ce=It[ce.materialIndex];Ce&&Ce.visible&&N.push(D,Qt,Ce,pt,qt.z,ce,K)}}else It.visible&&N.push(D,Qt,It,pt,qt.z,null,K)}}}let jt=D.children;for(let ae=0,Qt=jt.length;ae<Qt;ae++)Fe(jt[ae],K,pt,at)}function Ze(D,K,pt,at){let{opaque:rt,transmissive:jt,transparent:ae}=D;P.setupLightsView(pt),gt===!0&&dt.setGlobalState(O.clippingPlanes,pt),at&&et.viewport(vt.copy(at)),rt.length>0&&Xn(rt,K,pt),jt.length>0&&Xn(jt,K,pt),ae.length>0&&Xn(ae,K,pt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Hn(D,K,pt,at){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[at.id]===void 0){let ce=X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[at.id]=new an(1,1,{generateMipmaps:!0,type:ce?Fn:bn,minFilter:ms,samples:Math.max(4,j.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let jt=P.state.transmissionRenderTarget[at.id],ae=at.viewport||vt;jt.setSize(ae.z*O.transmissionResolutionScale,ae.w*O.transmissionResolutionScale);let Qt=O.getRenderTarget(),It=O.getActiveCubeFace(),fe=O.getActiveMipmapLevel();O.setRenderTarget(jt),O.getClearColor(Z),xt=O.getClearAlpha(),xt<1&&O.setClearColor(16777215,.5),O.clear(),me&&ie.render(pt);let ye=O.toneMapping;O.toneMapping=hi;let Le=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),P.setupLightsView(at),gt===!0&&dt.setGlobalState(O.clippingPlanes,at),Xn(D,pt,at),Gt.updateMultisampleRenderTarget(jt),Gt.updateRenderTargetMipmap(jt),X.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Ce=0,r=K.length;Ce<r;Ce++){let a=K[Ce],{object:c,geometry:d,material:x,group:T}=a;if(x.side===cn&&c.layers.test(at.layers)){let L=x.side;x.side=ln,x.needsUpdate=!0,Un(c,pt,at,d,x,T),x.side=L,x.needsUpdate=!0,ce=!0}}ce===!0&&(Gt.updateMultisampleRenderTarget(jt),Gt.updateRenderTargetMipmap(jt))}O.setRenderTarget(Qt,It,fe),O.setClearColor(Z,xt),Le!==void 0&&(at.viewport=Le),O.toneMapping=ye}function Xn(D,K,pt){let at=K.isScene===!0?K.overrideMaterial:null;for(let rt=0,jt=D.length;rt<jt;rt++){let ae=D[rt],{object:Qt,geometry:It,group:fe}=ae,ye=ae.material;ye.allowOverride===!0&&at!==null&&(ye=at),Qt.layers.test(pt.layers)&&Un(Qt,K,pt,It,ye,fe)}}function Un(D,K,pt,at,rt,jt){q!==null&&rt.isNodeMaterial&&q.setObject(D,rt),D.onBeforeRender(O,K,pt,at,rt,jt),D.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),rt.onBeforeRender(O,K,pt,at,D,jt),rt.transparent===!0&&rt.side===cn&&rt.forceSinglePass===!1?(rt.side=ln,rt.needsUpdate=!0,O.renderBufferDirect(pt,K,at,rt,D,jt),rt.side=ci,rt.needsUpdate=!0,O.renderBufferDirect(pt,K,at,rt,D,jt),rt.side=cn):O.renderBufferDirect(pt,K,at,rt,D,jt),D.onAfterRender(O,K,pt,at,rt,jt)}function Xe(D){let K=0;for(let pt of D)pt.texture!==null&&K++;return K}function Je(D,K,pt){K.isScene!==!0&&(K=pe);let at=St.get(D),rt=P.state.lights,jt=P.state.shadowsArray,ae=rt.state.version,Qt=ft.getParameters(D,rt.state,jt,K,pt,P.state.lightProbeGridArray),It=ft.getProgramCacheKey(Qt),fe=at.programs;at.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?K.environment:null,at.fog=K.fog;let ye=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;at.envMap=R.get(D.envMap||at.environment,ye),at.envMapRotation=at.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,fe===void 0&&(D.addEventListener("dispose",st),fe=new Map,at.programs=fe,at.programVariants=new Map);let Le=fe.get(It);if(Le!==void 0){if(at.currentProgram===Le&&at.lightsStateVersion===ae)return Oo(D,Qt),Le}else Qt.uniforms=ft.getUniforms(D),q!==null&&D.isNodeMaterial&&q.build(D,pt,Qt),D.onBeforeCompile(Qt,O),Le=ft.acquireProgram(Qt,It),fe.set(It,Le),at.uniforms=Qt.uniforms;let ce=at.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ce.clippingPlanes=dt.uniform),Oo(D,Qt),at.needsLights=uc(D),at.lightsStateVersion=ae,at.needsLights&&(ce.ambientLightColor.value=rt.state.ambient,ce.sunLights.value=rt.state.sun,ce.sunLightShadows.value=rt.state.sunShadow,ce.directionalLights.value=rt.state.directional,ce.directionalLightShadows.value=rt.state.directionalShadow,ce.spotLights.value=rt.state.spot,ce.spotLightShadows.value=rt.state.spotShadow,ce.rectAreaLights.value=rt.state.rectArea,ce.ltc_1.value=rt.state.rectAreaLTC1,ce.ltc_2.value=rt.state.rectAreaLTC2,ce.pointLights.value=rt.state.point,ce.pointLightShadows.value=rt.state.pointShadow,ce.hemisphereLights.value=rt.state.hemi,ce.sunShadowMatrix.value=rt.state.sunShadowMatrix,ce.sunShadowCascade.value=rt.state.sunShadowCascade,ce.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ce.spotLightMatrix.value=rt.state.spotLightMatrix,ce.spotLightMap.value=rt.state.spotLightMap,ce.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=Xe(P.state.lightProbeGridArray),at.currentProgram=Le,at.uniformsList=null,Le}function Es(D,K,pt,at,rt){let jt=St.get(D),ae=jt.currentProgram.id+","+at+","+rt,Qt=jt.programVariants.get(ae);return Qt===void 0?(Qt=Je(D,K,pt),jt.programVariants.set(ae,Qt)):(jt.currentProgram=Qt,jt.uniformsList=null,jt.outputColorSpace=at,jt.toneMapping=rt),Qt}function _i(D){if(D.uniformsList===null){let K=D.currentProgram.getUniforms();D.uniformsList=hr.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function Oo(D,K){let pt=St.get(D);pt.outputColorSpace=K.outputColorSpace,pt.batching=K.batching,pt.batchingColor=K.batchingColor,pt.instancing=K.instancing,pt.instancingColor=K.instancingColor,pt.instancingMorph=K.instancingMorph,pt.skinning=K.skinning,pt.morphTargets=K.morphTargets,pt.morphNormals=K.morphNormals,pt.morphColors=K.morphColors,pt.morphTargetsCount=K.morphTargetsCount,pt.numClippingPlanes=K.numClippingPlanes,pt.numIntersection=K.numClipIntersection,pt.vertexAlphas=K.vertexAlphas,pt.vertexTangents=K.vertexTangents,pt.toneMapping=K.toneMapping}function cc(D,K,pt,at,rt){K.isScene!==!0&&(K=pe),Gt.resetTextureUnits();let jt=K.fog,ae=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?K.environment:null,Qt=ht===null?O.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:De.workingColorSpace,It=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,fe=R.get(at.envMap||ae,It),ye=at.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Le=!!pt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ce=!!pt.morphAttributes.position,Ce=!!pt.morphAttributes.normal,r=!!pt.morphAttributes.color,a=hi;at.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(a=O.toneMapping);let c=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,d=c!==void 0?c.length:0,x=St.get(at),T=P.state.lights;if(gt===!0&&(Wt===!0||D!==ot)){let le=D===ot&&at.id===it;dt.setState(at,D,le)}let L=!1,H=!1;at.version===x.__version?x.needsLights&&x.lightsStateVersion!==T.state.version||rt.isBatchedMesh&&x.batching===!1||!rt.isBatchedMesh&&x.batching===!0||rt.isBatchedMesh&&x.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&x.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&x.instancing===!1||!rt.isInstancedMesh&&x.instancing===!0||rt.isSkinnedMesh&&x.skinning===!1||!rt.isSkinnedMesh&&x.skinning===!0||rt.isInstancedMesh&&x.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&x.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&x.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&x.instancingMorph===!1&&rt.morphTexture!==null||x.envMap!==fe||at.fog===!0&&x.fog!==jt||x.numClippingPlanes!==void 0&&(x.numClippingPlanes!==dt.numPlanes||x.numIntersection!==dt.numIntersection)||x.vertexAlphas!==ye||x.vertexTangents!==Le||x.morphTargets!==ce||x.morphNormals!==Ce||x.morphColors!==r||x.morphTargetsCount!==d||x.numLightProbeGrids!==Xe(P.state.lightProbeGridArray)?L=!0:(x.outputColorSpace!==Qt||x.toneMapping!==a)&&(H=!0):(L=!0,x.__version=at.version);let G=x.currentProgram;(L===!0||H===!0)&&(G=H===!0?Es(at,K,rt,Qt,a):Je(at,K,rt),q&&at.isNodeMaterial&&q.onUpdateProgram(at,G,x));let ct=!1,Dt=!1,wt=!1,Rt=G.getUniforms(),re=x.uniforms;if(et.useProgram(G.program)&&(ct=!0,Dt=!0,wt=!0),at.id!==it&&(it=at.id,Dt=!0),ct||ot!==D){et.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Rt.setValue(F,"projectionMatrix",D.projectionMatrix),Rt.setValue(F,"viewMatrix",D.matrixWorldInverse);let we=Rt.map.cameraPosition;we!==void 0&&we.setValue(F,se.setFromMatrixPosition(D.matrixWorld)),j.logarithmicDepthBuffer&&Rt.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Rt.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),ot!==D&&(ot=D,Dt=!0,wt=!0)}if(x.needsLights&&(T.state.sunShadowMap.length>0&&Rt.setValue(F,"sunShadowMap",T.state.sunShadowMap,Gt),T.state.directionalShadowMap.length>0&&Rt.setValue(F,"directionalShadowMap",T.state.directionalShadowMap,Gt),T.state.spotShadowMap.length>0&&Rt.setValue(F,"spotShadowMap",T.state.spotShadowMap,Gt),T.state.pointShadowMap.length>0&&Rt.setValue(F,"pointShadowMap",T.state.pointShadowMap,Gt)),rt.isSkinnedMesh){Rt.setOptional(F,rt,"bindMatrix"),Rt.setOptional(F,rt,"bindMatrixInverse");let le=rt.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),Rt.setValue(F,"boneTexture",le.boneTexture,Gt))}rt.isBatchedMesh&&(Rt.setOptional(F,rt,"batchingTexture"),Rt.setValue(F,"batchingTexture",rt._matricesTexture,Gt),Rt.setOptional(F,rt,"batchingIdTexture"),Rt.setValue(F,"batchingIdTexture",rt._indirectTexture,Gt),Rt.setOptional(F,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Rt.setValue(F,"batchingColorTexture",rt._colorsTexture,Gt));let ve=pt.morphAttributes;if((ve.position!==void 0||ve.normal!==void 0||ve.color!==void 0)&&V.update(rt,pt,G),(Dt||x.receiveShadow!==rt.receiveShadow)&&(x.receiveShadow=rt.receiveShadow,Rt.setValue(F,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&K.environment!==null&&(re.envMapIntensity.value=K.environmentIntensity),re.dfgLUT!==void 0&&(re.dfgLUT.value=hy()),Dt){if(Rt.setValue(F,"toneMappingExposure",O.toneMappingExposure),x.needsLights&&hc(re,wt),jt&&at.fog===!0&&Ut.refreshFogUniforms(re,jt),Ut.refreshMaterialUniforms(re,at,At,Xt,P.state.transmissionRenderTarget[D.id]),x.needsLights&&x.numLightProbeGrids>0){let le=C,we=0;for(let Ye of P.state.lightProbeGridArray)Ye.texture!==null&&(le.textures[we]=Ye.texture,le.min[we]=Ye.boundingBox.min,le.max[we]=Ye.boundingBox.max,le.resolution[we]=Ye.resolution,le.intensity[we]=Ye.intensity,we++);for(let Ye in le)le[Ye].length=we;re.probesSH.value=le.textures,re.probesMin.value=le.min,re.probesMax.value=le.max,re.probesResolution.value=le.resolution,re.probesIntensity.value=le.intensity}hr.upload(F,_i(x),re,Gt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(hr.upload(F,_i(x),re,Gt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Rt.setValue(F,"center",rt.center),Rt.setValue(F,"modelViewMatrix",rt.modelViewMatrix),Rt.setValue(F,"normalMatrix",rt.normalMatrix),Rt.setValue(F,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){let le=at.uniformsGroups;for(let we=0,Ye=le.length;we<Ye;we++){let En=le[we];Kt.update(En,G),Kt.bind(En,G)}}return G}function hc(D,K){D.ambientLightColor.needsUpdate=K,D.sunLights.needsUpdate=K,D.sunLightShadows.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function uc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return tt},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(D,K,pt){let at=St.get(D);at.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),St.get(D.texture).__webglTexture=K,St.get(D.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:pt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){let pt=St.get(D);pt.__webglFramebuffer=K,pt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(D,K=0,pt=0){ht=D,tt=K,$=pt;let at=null,rt=!1,jt=!1;if(D){let Qt=St.get(D);if(Qt.__useDefaultFramebuffer!==void 0){et.bindFramebuffer(F.FRAMEBUFFER,Qt.__webglFramebuffer),vt.copy(D.viewport),Ct.copy(D.scissor),nt=D.scissorTest,et.viewport(vt),et.scissor(Ct),et.setScissorTest(nt),it=-1;return}else if(Qt.__webglFramebuffer===void 0)Gt.setupRenderTarget(D);else if(Qt.__hasExternalTextures)Gt.rebindTextures(D,St.get(D.texture).__webglTexture,St.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ye=D.depthTexture;if(Qt.__boundDepthTexture!==ye){if(ye!==null&&St.has(ye)&&(D.width!==ye.image.width||D.height!==ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(D)}}let It=D.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(jt=!0);let fe=St.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(fe[K])?at=fe[K][pt]:at=fe[K],rt=!0):D.samples>0&&Gt.useMultisampledRTT(D)===!1?at=St.get(D).__webglMultisampledFramebuffer:Array.isArray(fe)?at=fe[pt]:at=fe,vt.copy(D.viewport),Ct.copy(D.scissor),nt=D.scissorTest}else vt.copy(Bt).multiplyScalar(At).round(),Ct.copy(Zt).multiplyScalar(At).round(),nt=Jt;if(pt!==0&&(at=z),et.bindFramebuffer(F.FRAMEBUFFER,at)&&et.drawBuffers(D,at),et.viewport(vt),et.scissor(Ct),et.setScissorTest(nt),rt){let Qt=St.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+K,Qt.__webglTexture,pt)}else if(jt){let Qt=K;for(let It=0;It<D.textures.length;It++){let fe=St.get(D.textures[It]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+It,fe.__webglTexture,pt,Qt)}}else if(D!==null&&pt!==0){let Qt=St.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qt.__webglTexture,pt)}it=-1};function Fo(D){let K=St.get(D);return(K.__readFormat!==D.format||K.__readType!==D.type)&&(K.__readFormat=D.format,K.__readType=D.type,K.__formatReadable=j.textureFormatReadable(D.format),K.__typeReadable=j.textureTypeReadable(D.type)),K}this.readRenderTargetPixels=function(D,K,pt,at,rt,jt,ae,Qt=0){if(!(D&&D.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ae!==void 0&&(It=It[ae]),Array.isArray(It)&&(It=It[0]),It){let fe=et.getBoundFramebuffer(F.READ_FRAMEBUFFER);et.bindFramebuffer(F.READ_FRAMEBUFFER,It);try{let ye=D.textures[Qt],Le=ye.format,ce=ye.type;D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Qt);let Ce=Fo(ye);if(Ce.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-at&&pt>=0&&pt<=D.height-rt&&F.readPixels(K,pt,at,rt,Yt.convert(Le),Yt.convert(ce),jt)}finally{et.bindFramebuffer(F.READ_FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(D,K,pt,at,rt,jt,ae,Qt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ae!==void 0&&(It=It[ae]),Array.isArray(It)&&(It=It[0]),It)if(K>=0&&K<=D.width-at&&pt>=0&&pt<=D.height-rt){let fe=et.getBoundFramebuffer(F.READ_FRAMEBUFFER);et.bindFramebuffer(F.READ_FRAMEBUFFER,It);let ye=D.textures[Qt],Le=ye.format,ce=ye.type;D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Qt);let Ce=Fo(ye);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let r=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,r),F.bufferData(F.PIXEL_PACK_BUFFER,jt.byteLength,F.STREAM_READ),F.readPixels(K,pt,at,rt,Yt.convert(Le),Yt.convert(ce),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),et.bindFramebuffer(F.READ_FRAMEBUFFER,fe);let a=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await gf(F,a,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,r),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,jt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(r),F.deleteSync(a),jt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,pt=0){let at=Math.pow(2,-pt),rt=Math.floor(D.image.width*at),jt=Math.floor(D.image.height*at),ae=K!==null?K.x:0,Qt=K!==null?K.y:0;Gt.setTexture2D(D,0),et.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,pt,0,0,ae,Qt,rt,jt),et.unbindTexture()},this.copyTextureToTexture=function(D,K,pt=null,at=null,rt=0,jt=0){let ae,Qt,It,fe,ye,Le,ce,Ce,r,a=D.isCompressedTexture?D.mipmaps[jt]:D.image;if(pt!==null)ae=pt.max.x-pt.min.x,Qt=pt.max.y-pt.min.y,It=pt.isBox3?pt.max.z-pt.min.z:1,fe=pt.min.x,ye=pt.min.y,Le=pt.isBox3?pt.min.z:0;else{let Rt=Math.pow(2,-rt);ae=Math.floor(D.width*Rt),Qt=Math.floor(D.height*Rt),D.isDataArrayTexture?It=a.depth:D.isData3DTexture?It=Math.floor(a.depth*Rt):It=1,fe=0,ye=0,Le=0}at!==null?(ce=at.x,Ce=at.y,r=at.z):(ce=0,Ce=0,r=0);let c=Yt.convert(K.format),d=Yt.convert(K.type),x;K.isData3DTexture?(Gt.setTexture3D(K,0),x=F.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Gt.setTexture2DArray(K,0),x=F.TEXTURE_2D_ARRAY):(Gt.setTexture2D(K,0),x=F.TEXTURE_2D),et.activeTexture(F.TEXTURE0),et.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,K.flipY),et.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),et.pixelStorei(F.UNPACK_ALIGNMENT,K.unpackAlignment);let T=et.getParameter(F.UNPACK_ROW_LENGTH),L=et.getParameter(F.UNPACK_IMAGE_HEIGHT),H=et.getParameter(F.UNPACK_SKIP_PIXELS),G=et.getParameter(F.UNPACK_SKIP_ROWS),ct=et.getParameter(F.UNPACK_SKIP_IMAGES);et.pixelStorei(F.UNPACK_ROW_LENGTH,a.width),et.pixelStorei(F.UNPACK_IMAGE_HEIGHT,a.height),et.pixelStorei(F.UNPACK_SKIP_PIXELS,fe),et.pixelStorei(F.UNPACK_SKIP_ROWS,ye),et.pixelStorei(F.UNPACK_SKIP_IMAGES,Le);let Dt=D.isDataArrayTexture||D.isData3DTexture,wt=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){let Rt=St.get(D),re=St.get(K),ve=St.get(Rt.__renderTarget),le=St.get(re.__renderTarget);et.bindFramebuffer(F.READ_FRAMEBUFFER,ve.__webglFramebuffer),et.bindFramebuffer(F.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let we=0;we<It;we++)Dt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(D).__webglTexture,rt,Le+we),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(K).__webglTexture,jt,r+we)),F.blitFramebuffer(fe,ye,fe+ae,ye+Qt,ce,Ce,ce+ae,Ce+Qt,F.DEPTH_BUFFER_BIT,F.NEAREST);et.bindFramebuffer(F.READ_FRAMEBUFFER,null),et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(rt!==0||D.isRenderTargetTexture||St.has(D)){let Rt=St.get(D),re=St.get(K);et.bindFramebuffer(F.READ_FRAMEBUFFER,Y),et.bindFramebuffer(F.DRAW_FRAMEBUFFER,J);for(let ve=0;ve<It;ve++)Dt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rt.__webglTexture,rt,Le+ve):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rt.__webglTexture,rt),wt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.__webglTexture,jt,r+ve):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,re.__webglTexture,jt),rt!==0?F.blitFramebuffer(fe,ye,fe+ae,ye+Qt,ce,Ce,ce+ae,Ce+Qt,F.COLOR_BUFFER_BIT,F.NEAREST):wt?F.copyTexSubImage3D(x,jt,ce,Ce,r+ve,fe,ye,ae,Qt):F.copyTexSubImage2D(x,jt,ce,Ce,fe,ye,ae,Qt);et.bindFramebuffer(F.READ_FRAMEBUFFER,null),et.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else wt?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(x,jt,ce,Ce,r,ae,Qt,It,c,d,a.data):K.isCompressedArrayTexture?F.compressedTexSubImage3D(x,jt,ce,Ce,r,a.width,a.height,It,c,a.data):F.texSubImage3D(x,jt,ce,Ce,r,ae,Qt,It,c,d,a):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,jt,ce,Ce,ae,Qt,c,d,a.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,jt,ce,Ce,a.width,a.height,c,a.data):F.texSubImage2D(F.TEXTURE_2D,jt,ce,Ce,ae,Qt,c,d,a);et.pixelStorei(F.UNPACK_ROW_LENGTH,T),et.pixelStorei(F.UNPACK_IMAGE_HEIGHT,L),et.pixelStorei(F.UNPACK_SKIP_PIXELS,H),et.pixelStorei(F.UNPACK_SKIP_ROWS,G),et.pixelStorei(F.UNPACK_SKIP_IMAGES,ct),jt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&F.generateMipmap(x),et.unbindTexture()},this.initRenderTarget=function(D){St.get(D).__webglFramebuffer===void 0&&Gt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Gt.setTextureCube(D,0):D.isData3DTexture?Gt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Gt.setTexture2DArray(D,0):Gt.setTexture2D(D,0),et.unbindTexture()},this.resetState=function(){tt=0,$=0,ht=null,et.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var od={type:"change"},zh={type:"start"},ld={type:"end"},Vl=new ls,ad=new mn,uy=Math.cos(70*Dl.DEG2RAD),sn=new W,wn=2*Math.PI,ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bh=1e-6,Hl=class extends lo{constructor(t,e=null){super(t,e),this.state=ze.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yi.ROTATE,MIDDLE:Yi.DOLLY,RIGHT:Yi.PAN},this.touches={ONE:qi.ROTATE,TWO:qi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new xn,this._lastTargetPosition=new W,this._quat=new xn().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new or,this._sphericalDelta=new or,this._scale=1,this._panOffset=new W,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new W,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dy.bind(this),this._onPointerDown=fy.bind(this),this._onPointerUp=py.bind(this),this._onContextMenu=My.bind(this),this._onMouseWheel=_y.bind(this),this._onKeyDown=xy.bind(this),this._onTouchStart=yy.bind(this),this._onTouchMove=vy.bind(this),this._onMouseDown=my.bind(this),this._onMouseMove=gy.bind(this),this._interceptControlDown=Sy.bind(this),this._interceptControlUp=by.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(od),this.update(),this.state=ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;sn.copy(e).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=wn:i>Math.PI&&(i-=wn),s<-Math.PI?s+=wn:s>Math.PI&&(s-=wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=l!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let h=sn.length();l=this._clampDistance(h*this._scale);let u=h-l;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),o=!!u}else if(this.object.isOrthographicCamera){let h=new W(this._mouse.x,this._mouse.y,0);h.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=u!==this.object.zoom;let f=new W(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(h),this.object.updateMatrixWorld(),l=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(Vl.origin.copy(this.object.position),Vl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vl.direction))<uy?this.object.lookAt(this.target):(ad.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vl.intersectPlane(ad,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Bh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bh||this._lastTargetPosition.distanceToSquared(this.target)>Bh?(this.dispatchEvent(od),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?wn/60*this.autoRotateSpeed*t:wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){sn.setFromMatrixColumn(e,0),sn.multiplyScalar(-t),this._panOffset.add(sn)}_panUp(t,e){this.screenSpacePanning===!0?sn.setFromMatrixColumn(e,1):(sn.setFromMatrixColumn(e,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(t),this._panOffset.add(sn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let o=sn.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,l=i.width,h=i.height;this._mouse.x=s/l*2-1,this._mouse.y=-(o/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(t.pageX+e.x)*.5,h=(t.pageY+e.y)*.5;this._updateZoomParameters(l,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function fy(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function dy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function py(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ld),this.state=ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function my(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Yi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=ze.DOLLY;break;case Yi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ze.ROTATE}break;case Yi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=ze.PAN}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(zh)}function gy(n){switch(this.state){case ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function _y(n){this.enabled===!1||this.enableZoom===!1||this.state!==ze.NONE||(n.preventDefault(),this.dispatchEvent(zh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ld))}function xy(n){this.enabled!==!1&&this._handleKeyDown(n)}function yy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case qi.ROTATE:if(this.enableRotate===!1){this.state=ze.NONE;break}this._handleTouchStartRotate(n),this.state=ze.TOUCH_ROTATE;break;case qi.PAN:if(this.enablePan===!1){this.state=ze.NONE;break}this._handleTouchStartPan(n),this.state=ze.TOUCH_PAN;break;default:this.state=ze.NONE}break;case 2:switch(this.touches.TWO){case qi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=ze.TOUCH_DOLLY_PAN;break;case qi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=ze.TOUCH_DOLLY_ROTATE;break;default:this.state=ze.NONE}break;default:this.state=ze.NONE}this.state!==ze.NONE&&this.dispatchEvent(zh)}function vy(n){switch(this._trackPointer(n),this.state){case ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=ze.NONE}}function My(n){this.enabled!==!1&&n.preventDefault()}function Sy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function by(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xl=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,s=new W,o=new W,l=new W,h=new W,u=[s,o,l,h],f=new W,p=new W,g=new W,m=new W,_=[f,p,g,m],y=new be,b=new be,M=new be,S=new be,A=[y,b,M,S],I=new Pt,C=new Pt,N=new Pt,P=new Pt,v=[I,C,N,P],w=new Pt,U=new Pt,O=new Pt,k=new Pt,q=[w,U,O,k],z=t.attributes,Y=z.normal!==void 0,J=z.color!==void 0,tt=z.uv!==void 0,$=z.uv1!==void 0,ht=z.position.array,it=Y?z.normal.array:null,ot=J?z.color.array:null,vt=tt?z.uv.array:null,Ct=$?z.uv1.array:null,nt=ht,Z=it,xt=ot,Et=vt,Xt=Ct,At=0,kt=!0;function ne(Zt,Jt,ut){let lt=u[Zt],gt=u[Jt],Wt=u[ut];if(nt.push(lt.x,lt.y,lt.z),nt.push(gt.x,gt.y,gt.z),nt.push(Wt.x,Wt.y,Wt.z),Y){let Tt=_[Zt],se=_[Jt],qt=_[ut];Z.push(Tt.x,Tt.y,Tt.z),Z.push(se.x,se.y,se.z),Z.push(qt.x,qt.y,qt.z)}if(J){let Tt=A[Zt],se=A[Jt],qt=A[ut];xt.push(Tt.r,Tt.g,Tt.b),xt.push(se.r,se.g,se.b),xt.push(qt.r,qt.g,qt.b)}if(tt){let Tt=v[Zt],se=v[Jt],qt=v[ut];Et.push(Tt.x,Tt.y),Et.push(se.x,se.y),Et.push(qt.x,qt.y)}if($){let Tt=q[Zt],se=q[Jt],qt=q[ut];Xt.push(Tt.x,Tt.y),Xt.push(se.x,se.y),Xt.push(qt.x,qt.y)}}for(;kt&&At<e;){At++,kt=!1,ht=nt,nt=[],Y&&(it=Z,Z=[]),J&&(ot=xt,xt=[]),tt&&(vt=Et,Et=[]),$&&(Ct=Xt,Xt=[]);for(let Zt=0,Jt=0,ut=ht.length;Zt<ut;Zt+=9,Jt+=6){s.fromArray(ht,Zt+0),o.fromArray(ht,Zt+3),l.fromArray(ht,Zt+6),Y&&(f.fromArray(it,Zt+0),p.fromArray(it,Zt+3),g.fromArray(it,Zt+6)),J&&(y.fromArray(ot,Zt+0),b.fromArray(ot,Zt+3),M.fromArray(ot,Zt+6)),tt&&(I.fromArray(vt,Jt+0),C.fromArray(vt,Jt+2),N.fromArray(vt,Jt+4)),$&&(w.fromArray(Ct,Jt+0),U.fromArray(Ct,Jt+2),O.fromArray(Ct,Jt+4));let lt=s.distanceToSquared(o),gt=o.distanceToSquared(l),Wt=s.distanceToSquared(l);lt>i||gt>i||Wt>i?(kt=!0,lt>=gt&&lt>=Wt?(h.lerpVectors(s,o,.5),Y&&m.lerpVectors(f,p,.5),J&&S.lerpColors(y,b,.5),tt&&P.lerpVectors(I,C,.5),$&&k.lerpVectors(w,U,.5),ne(0,3,2),ne(3,1,2)):gt>=lt&&gt>=Wt?(h.lerpVectors(o,l,.5),Y&&m.lerpVectors(p,g,.5),J&&S.lerpColors(b,M,.5),tt&&P.lerpVectors(C,N,.5),$&&k.lerpVectors(U,O,.5),ne(0,1,3),ne(3,2,0)):(h.lerpVectors(s,l,.5),Y&&m.lerpVectors(f,g,.5),J&&S.lerpColors(y,M,.5),tt&&P.lerpVectors(I,N,.5),$&&k.lerpVectors(w,O,.5),ne(0,1,3),ne(3,1,2))):ne(0,1,2)}}let Bt=new je;return Bt.setAttribute("position",new Te(nt,3)),Y&&Bt.setAttribute("normal",new Te(Z,3)),J&&Bt.setAttribute("color",new Te(xt,3)),tt&&Bt.setAttribute("uv",new Te(Et,2)),$&&Bt.setAttribute("uv1",new Te(Xt,2)),Bt}};var Ty=new Float64Array(1),_b=new Int32Array(Ty.buffer);function cd(n,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let i=n.index?n.toNonIndexed():n,s=i.attributes.position,o=s.count,l;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)l=s.array;else{l=new Float64Array(o*3);for(let N=0;N<o;N++)l[3*N+0]=s.getX(N),l[3*N+1]=s.getY(N),l[3*N+2]=s.getZ(N)}let h=Math.cos(t),u=(1+1e-10)/e,f=o/3,p=new Float64Array(f*3);for(let N=0;N<f;N++){let P=9*N,v=l[P+0],w=l[P+1],U=l[P+2],O=l[P+3],k=l[P+4],q=l[P+5],z=l[P+6],Y=l[P+7],J=l[P+8],tt=z-O,$=Y-k,ht=J-q,it=v-O,ot=w-k,vt=U-q,Ct=$*vt-ht*ot,nt=ht*it-tt*vt,Z=tt*ot-$*it,xt=1/(Math.sqrt(Ct*Ct+nt*nt+Z*Z)||1);p[3*N+0]=Ct*xt,p[3*N+1]=nt*xt,p[3*N+2]=Z*xt}let g=new Int32Array(o),m=new Float64Array(o*3),_=1;for(;_<o*2;)_<<=1;let y=_-1,b=new Int32Array(_),M=0;for(let N=0;N<o;N++){let P=3*N,v=Math.trunc(l[P+0]*u),w=Math.trunc(l[P+1]*u),U=Math.trunc(l[P+2]*u),O=(Math.imul(v,73856093)^Math.imul(w,19349663)^Math.imul(U,83492791))&y;for(;;){let k=b[O];if(k===0){let z=3*M;m[z+0]=v,m[z+1]=w,m[z+2]=U,b[O]=M+1,g[N]=M++;break}let q=3*(k-1);if(m[q+0]===v&&m[q+1]===w&&m[q+2]===U){g[N]=k-1;break}O=O+1&y}}let S=new Int32Array(M+1);for(let N=0;N<o;N++)S[g[N]+1]++;for(let N=0;N<M;N++)S[N+1]+=S[N];let A=new Int32Array(o),I=S.slice(0,M);for(let N=0;N<f;N++){let P=3*N;A[I[g[P+0]]++]=N,A[I[g[P+1]]++]=N,A[I[g[P+2]]++]=N}let C=new Float32Array(o*3);for(let N=0;N<f;N++){let P=3*N,v=p[P+0],w=p[P+1],U=p[P+2];for(let O=0;O<3;O++){let k=P+O,q=g[k],z=0,Y=0,J=0;for(let $=S[q],ht=S[q+1];$<ht;$++){let it=3*A[$],ot=p[it+0],vt=p[it+1],Ct=p[it+2];v*ot+w*vt+U*Ct>h&&(z+=ot,Y+=vt,J+=Ct)}let tt=1/(Math.sqrt(z*z+Y*Y+J*J)||1);C[3*k+0]=z*tt,C[3*k+1]=Y*tt,C[3*k+2]=J*tt}}return i.setAttribute("normal",new gn(C,3,!1)),i}var _e=Uo(To());var Oe=656;function Mn(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var vs=(n=2048,t=Oe)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e};function wo(n,t,e,i,s,o=.35,l=8,h=1,u=1){let f=s()*6.28,p=Array.from({length:l},(m,_)=>{let y=f+_/l*Math.PI*2,b=i*(1-o+s()*o*2);return[t+Math.cos(y)*b*h,e+Math.sin(y)*b*u]});n.beginPath();let g=(m,_)=>[(m[0]+_[0])/2,(m[1]+_[1])/2];n.moveTo(...g(p[l-1],p[0]));for(let m=0;m<l;m++)n.quadraticCurveTo(...p[m],...g(p[m],p[(m+1)%l]));n.closePath()}function Ao(n,t,e,i,s,o,l,h=1){n.fillStyle=i,n.fillRect(0,0,t,e);for(let p=0;p<9;p++){let g=n.createLinearGradient(0,l()*e,0,l()*e);g.addColorStop(0,"transparent"),g.addColorStop(.5,p%2?o:s),g.addColorStop(1,"transparent"),n.globalAlpha=.08,n.fillStyle=g,n.fillRect(0,0,t,e)}let u=t*(.2+l()*.6),f=e*(.2+l()*.6);for(let p=-20;p<e+20;p+=(3+l()*6)/h){n.globalAlpha=.05+l()*.22,n.strokeStyle=l()>.3?s:o,n.lineWidth=.6+l()*1.8,n.beginPath();let g=.002+l()*.001,m=l()*.5;for(let _=0;_<=t;_+=32){let y=(p-f)/90,b=Math.exp(-((_-u)**2)/9e4)*Math.exp(-y*y)*Math.sign(y||1)*26,M=p+Math.sin(_*g+p*.012+m)*9+b;_?n.lineTo(_,M):n.moveTo(_,M)}n.stroke()}n.globalAlpha=.22,n.fillStyle=s;for(let p=0;p<t*e/5200;p++)n.fillRect(l()*t,l()*e,7+l()*22,1);n.globalAlpha=1}function ys(n,t,e,i=.035){n.fillStyle=t,n.fillRect(0,0,2048,Oe);for(let s=0;s<900;s++)n.globalAlpha=e()*i,n.fillStyle=e()>.5?"#fff":"#6b5a4a",n.fillRect(e()*2048-100,e()*Oe,80+e()*420,1+e()*2);n.globalAlpha=1}function Ii(n,t,e,i){for(let s of[-2048,0,2048])for(let o of[-Oe,0,Oe])n+s>-e&&n+s<2048+e&&t+o>-e&&t+o<Oe+e&&i(n+s,t+o)}function Gn(n,t=2048,e=Oe){let i=n.canvas,s=i.width/t;for(let[o,l,h]of[[1,0,.16],[0,1,.22]]){let u=vs(i.width,i.height),f=u.getContext("2d"),p=vs(u.width,u.height),g=p.getContext("2d");for(let m of[-.5,.5])f.drawImage(i,m*o*u.width,m*l*u.height);for(let m of[0,1]){let _=m?1-h:h,y=g.createLinearGradient(m*o*p.width,m*l*p.height,_*o*p.width,_*l*p.height);y.addColorStop(0,"#000"),y.addColorStop(.1,"#000"),y.addColorStop(1,"rgba(0,0,0,0)"),g.fillStyle=y,g.fillRect(0,0,p.width,p.height)}f.globalCompositeOperation="destination-in",f.drawImage(p,0,0),n.drawImage(u,0,0,u.width,u.height,0,0,t,e)}}var ql=(n,t)=>n-t*Math.round(n/t),kh=(n,t)=>Math.hypot(ql(n.x-t.x,2048),ql(n.y-t.y,Oe));function pr(n,t,e=0,i=0,s=[],o=8){n=Math.round(n*Oe/656);let l=Array.from({length:n},()=>({x:t()*2048,y:t()*Oe,k:1+(t()*2-1)*e,seed:t()*1e9|0})),h=[...l,...s],u=Math.sqrt(2048*Oe/(n+s.reduce((f,p)=>f+p.k*p.k,0)))*1.26;for(let f=0;f<110;f++)for(let p of l){let g=0,m=0;for(let _ of h){if(_===p)continue;let y=ql(p.x-_.x,2048),b=ql(p.y-_.y,Oe),M=Math.hypot(y,b)||1,S=u*(p.k+_.k)/2;if(M<S){let A=(S-M)/M;g+=y*A,m+=b*A}}p.x=(p.x+g*.16+2048)%2048,p.y=(p.y+m*.16+Oe)%Oe}if(i){for(let f=0;f<4;f++)for(let p of l)for(let g of h)if(g!==p){let m=kh(p,g)-o,_=g.r||i*g.k;if(m<p.k*i+_)if(g.r)p.k=Math.max(0,(m-_)/i);else{let y=m/(p.k*i+_);p.k*=y,g.k*=y}}}return l.filter(f=>f.k>.25)}function hd(n,t,e,i,s,o){let l=[];for(let h of pr(t,n,.3,e*1.34,[],4)){let u=e*h.k;l.push(h),Ii(h.x,h.y,e*1.6,(f,p)=>{let g=Mn(h.seed),m=g()*6.28,_=2+(g()*2.4|0),y=u,b=.86+g()*.34;s&&s(f,p,y,Mn(h.seed+9));for(let M=0;M<_;M++){let S=m+M*6.28/_,A=6.28/_*(.52+g()*.3),I=[];for(let C=0;C<=9;C++){let N=S+A*C/9,P=y*(.96+g()*.08);I.push([f+Math.cos(N)*P*b,p+Math.sin(N)*P/Math.sqrt(b),y*(.3+.26*Math.sin(Math.PI*C/9)+g()*.05)])}i(I)}})}for(let h of pr(t*.55,n,.4,12,l.map(u=>({...u,k:u.k*1.5,r:u.k*e*1.36})),5))Ii(h.x,h.y,40,(u,f)=>o(u,f,12*h.k,Mn(h.seed)))}var Yl=n=>t=>t.forEach((e,i)=>{if(!i)return;let s=t[i-1];n.lineWidth=(e[2]+s[2])/2,n.beginPath(),n.moveTo(s[0],s[1]),n.lineTo(e[0],e[1]),n.stroke()});function Gh(n,t,e,i,s,o,l,h="rgba(60,85,66,.35)"){n.save(),n.translate(t,e),n.rotate(i);let u=n.createLinearGradient(0,-o,0,o);u.addColorStop(0,l[0]),u.addColorStop(.5,l[1]),u.addColorStop(.52,l[2]),u.addColorStop(1,l[1]),n.fillStyle=u,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(s*.2,-o*1.25,s*.85,-o*1.1,s,0),n.bezierCurveTo(s*.85,o*1.1,s*.2,o*1.25,0,0),n.fill(),n.strokeStyle=h,n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.lineTo(s*.93,0),n.stroke(),n.lineWidth=1;for(let f=1;f<5;f++)for(let p of[-1,1])n.beginPath(),n.moveTo(s*f*.18,0),n.lineTo(s*(f*.18+.16),p*o*.62),n.stroke();n.restore()}function wy(n,t,e,i,s,o,l=1){let h=[["#A9C0AE","#8FAC97","#7C9A86"],["#C2D2C4","#A8BEAE","#93AC9B"],["#8CA795","#738F7E","#64806F"]],u=t,f=e,p=i;n.lineCap="round";let g=[];for(let m=0;m<s;m++){let _=u+Math.cos(p)*46*l,y=f+Math.sin(p)*46*l;n.strokeStyle="#7E8B6E",n.lineWidth=(5-3*m/s)*l,n.beginPath(),n.moveTo(u,f),n.lineTo(_,y),n.stroke();for(let b of[-1,1])g.push([_,y,p+b*(.85+o()*.35),(76-m*3)*l*(.85+o()*.3),(30-m)*l,h[o()*3|0]]);u=_,f=y,p+=(o()-.5)*.1}g.push([u,f,p,66*l,25*l,h[1]]),g.forEach(m=>Gh(n,...m))}function ud(n,t,e,i,s,o,l,h,u="rgba(120,60,60,.25)"){let f=h()*6;for(let p=0;p<2;p++)for(let g=0;g<s;g++){n.save(),n.translate(t,e),n.rotate(f+(g+p*.5)*6.283/s);let m=i*(p?.78:1),_=n.createLinearGradient(0,0,m,0);_.addColorStop(0,o[1]),_.addColorStop(1,o[0]),n.fillStyle=_,n.strokeStyle=u,n.lineWidth=1.6,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(m*.3,-m*.42,m*1.05,-m*.34,m,0),n.bezierCurveTo(m*1.05,m*.34,m*.3,m*.42,0,0),n.fill(),n.stroke(),n.restore()}n.fillStyle=l,n.beginPath(),n.arc(t,e,i*.23,0,7),n.fill(),n.fillStyle="rgba(80,45,10,.45)";for(let p=0;p<16;p++){let g=h()*7,m=h()*i*.19;n.beginPath(),n.arc(t+Math.cos(g)*m,e+Math.sin(g)*m,i*.022+.6,0,7),n.fill()}}function Ay(n,t,e,i,s){for(let l=0;l<3;l++)for(let u=0;u<17;u++){n.save(),n.translate(t,e),n.rotate((u+l*.37)*6.283/17+(s()-.5)*.1);let f=i*(1-l*.13)*(.92+s()*.13),p=i*.15,g=n.createLinearGradient(i*.25,0,f,0);g.addColorStop(0,["#C77C10","#DB9214","#E5A11B"][l]),g.addColorStop(1,["#F0B326","#F9C534","#FFD24A"][l]),n.fillStyle=g,n.strokeStyle="#6B3D0B",n.lineWidth=2,n.beginPath(),n.moveTo(i*.2,0),n.quadraticCurveTo(f*.6,-p*1.5,f,0),n.quadraticCurveTo(f*.6,p*1.5,i*.2,0),n.fill(),n.stroke(),n.lineWidth=1,n.beginPath(),n.moveTo(i*.3,0),n.lineTo(f*.82,0),n.stroke(),n.restore()}let o=n.createRadialGradient(t,e,0,t,e,i*.36);o.addColorStop(0,"#2C1A10"),o.addColorStop(.6,"#4B2C16"),o.addColorStop(1,"#6E431D"),n.fillStyle=o,n.beginPath(),n.arc(t,e,i*.35,0,7),n.fill();for(let l=0;l<170;l++){let h=l*2.39996,u=Math.sqrt(l/170)*i*.33;n.fillStyle=l%3?"#8A5A28":"#2A180E",n.beginPath(),n.arc(t+Math.cos(h)*u,e+Math.sin(h)*u,i*.013,0,7),n.fill()}}function fd(n,t,e,i,s,o=.45,l=14){let h=(v,w)=>{let U=Array.from({length:v*w},()=>{let k=t()*6.283;return[Math.cos(k),Math.sin(k)]}),O=k=>k*k*k*(k*(k*6-15)+10);return(k,q)=>{let z=k/2048*v,Y=q/Oe*w,J=Math.floor(z),tt=Math.floor(Y),$=z-J,ht=Y-tt,it=(Ct,nt)=>{let[Z,xt]=U[((tt+nt)%w+w)%w*v+((J+Ct)%v+v)%v];return Z*($-Ct)+xt*(ht-nt)},ot=O($),vt=O(ht);return(it(0,0)*(1-ot)+it(1,0)*ot)*(1-vt)+(it(0,1)*(1-ot)+it(1,1)*ot)*vt}},u=h(e,i),f=h(e*2,i*2),p=h(e*4,i*4),g=h(e,i),m=h(e,i),_=(v,w)=>{let U=v+g(v,w)*2048/e*.7,O=w+m(v,w)*Oe/i*.7;return u(U,O)+f(U,O)*o+p(U,O)*o*.28},y=5,b=Math.ceil(2048/l)+y*2,M=Math.ceil(Oe/l)+y*2,S=new Float32Array(b*M);for(let v=0;v<M;v++)for(let w=0;w<b;w++)S[v*b+w]=_((w-y)*l,(v-y)*l);let A=[...S].sort((v,w)=>w-v)[Math.floor(S.length*s)];for(let v=0;v<M;v++)for(let w=0;w<b;w++)(!w||!v||w===b-1||v===M-1)&&(S[v*b+w]=A-.01);let I=new Map,C={},N=(v,w)=>S[w*b+v]-A,P=(v,w,U)=>{let O=`${v},${w},${U}`;if(!C[O]){let k=N(v,w),q=U?N(v,w+1):N(v+1,w),z=k/(k-q);C[O]=[((U?v:v+z)-y)*l,((U?w+z:w)-y)*l]}return O};for(let v=0;v<M-1;v++)for(let w=0;w<b-1;w++){let U=N(w,v)>0,O=N(w+1,v)>0,k=N(w+1,v+1)>0,q=N(w,v+1)>0,z=()=>P(w,v,0),Y=()=>P(w+1,v,1),J=()=>P(w,v+1,0),tt=()=>P(w,v,1),$=(ht,it)=>I.set(ht,it);switch(U+O*2+k*4+q*8){case 1:$(z(),tt());break;case 2:$(Y(),z());break;case 3:$(Y(),tt());break;case 4:$(J(),Y());break;case 5:$(z(),tt()),$(J(),Y());break;case 6:$(J(),z());break;case 7:$(J(),tt());break;case 8:$(tt(),J());break;case 9:$(z(),J());break;case 10:$(Y(),z()),$(tt(),J());break;case 11:$(Y(),J());break;case 12:$(tt(),Y());break;case 13:$(z(),Y());break;case 14:$(tt(),z())}}for(n.beginPath();I.size;){let v=[],w=I.keys().next().value;for(;I.has(w);){v.push(C[w]);let k=I.get(w);I.delete(w),w=k}if(v.length<9)continue;let U=v.map((k,q)=>{let z=v.at(q-1),Y=v[(q+1)%v.length];return[(z[0]+k[0]*2+Y[0])/4,(z[1]+k[1]*2+Y[1])/4]}),O=(k,q)=>[(k[0]+q[0])/2,(k[1]+q[1])/2];n.moveTo(...O(U.at(-1),U[0])),U.forEach((k,q)=>n.quadraticCurveTo(...k,...O(k,U[(q+1)%U.length]))),n.closePath()}n.fill("evenodd")}var dd=()=>Oe/656,pd=[["#A9BFAB","#8FAA93","#7D9A83"],["#BFCDB5","#A5B89B","#93A88A"]],md={leopard(n,t,e){ys(n,"#F6EEE2",e),Gn(n),t.strokeStyle="#5a5a5a",t.lineCap=n.lineCap="round",hd(e,92,40,i=>{n.strokeStyle="#4C3020",Yl(n)(i),Yl(t)(i)},(i,s,o,l)=>{n.fillStyle="#D3AE86",wo(n,i,s,o*.8,l,.16,8),n.fill()},(i,s,o,l)=>{n.fillStyle="#4C3020",t.fillStyle="#5a5a5a";let h=l();for(let u of[n,t])wo(u,i,s,o,Mn(h*1e9|0),.22,7,1.15,.9),u.fill()})},cow(n,t,e){ys(n,"#FCFAF6",e,.03),Gn(n),n.fillStyle="#1D1A19",fd(n,e,12,4*dd(),.4,.32)},eucalyptus(n,t,e){ys(n,"#FBFAF6",e,.03),Gn(n);let i=[],s=5,o=.94,l=46*o;for(let h=0;h<1500;h++){let u={x:e()*2048,y:e()*Oe,seed:e()*1e9|0},f=-Math.PI/2+(e()-.5)*1.3,p=Array.from({length:7},(g,m)=>({x:u.x+Math.cos(f)*l*(m-2.6),y:u.y+Math.sin(f)*l*(m-2.6)}));i.some(g=>g.some(m=>p.some(_=>kh(m,_)<114)))||(i.push(p),Ii(u.x,u.y,260,(g,m)=>wy(n,g-Math.cos(f)*l*2.8,m-Math.sin(f)*l*2.8,f,s,Mn(u.seed),o)))}for(let h=0;h<2500;h++){let u={x:e()*2048,y:e()*Oe},f=e()*6.28,p=[0,30,60].map(m=>({x:u.x+Math.cos(f)*m,y:u.y+Math.sin(f)*m}));if(i.some(m=>m.some(_=>p.some(y=>kh(_,y)<(m.length>3?88:64)))))continue;i.push(p);let g=pd[h%2];Ii(u.x,u.y,90,(m,_)=>Gh(n,m,_,f,62,22,g))}},wildflower(n,t,e){ys(n,"#F8DED8",e,.03),Gn(n);let i=[[["#FFFFFF","#F3E4DE"],"#E3B04B"],[["#E58E9B","#C96477"],"#F1C75B"],[["#C3A7D3","#9A7BB3"],"#F1C75B"],[["#F6C25B","#E29B2E"],"#7A4A20"],[["#8FB9C4","#6596A5"],"#F4E3B0"]],s=pr(44,e,.24,64,[],10).map((o,l)=>({...o,i:l}));for(let o of s)Ii(o.x,o.y,130,(l,h)=>{let u=Mn(o.seed)()*6.28;for(let f of[0,2.1,4.2])Gh(n,l+Math.cos(u+f)*40,h+Math.sin(u+f)*40,u+f,58,17,pd[o.i%2])});for(let o of s){let[l,h]=i[o.i%5];Ii(o.x,o.y,80,(u,f)=>ud(n,u,f,62*o.k,6+o.i%3,l,h,Mn(o.seed)))}for(let o of pr(34,e,.2,21,s.map(l=>({...l,k:l.k*1.7,r:l.k*64}))))Ii(o.x,o.y,40,(l,h)=>ud(n,l,h,20*o.k,5,["#fff","#F7D9D3"],"#E3B04B",Mn(o.seed)))},sunflower(n,t,e){Ao(n,2048,Oe,"#E3C79A","#A67C48","#F6E6C8",e),Gn(n),n.globalAlpha=.93,n.fillStyle="#4A3230";let i=pr(12,e,.16,130,[],14);for(let s of pr(34,e,.3,56,i.map(o=>({...o,k:o.k*1.75,r:o.k*130})),10))Ii(s.x,s.y,120,(o,l)=>{wo(n,o,l,44*s.k,Mn(s.seed),.26,9,1.1,.9),n.fill()});n.globalAlpha=1;for(let s of i)Ii(s.x,s.y,160,(o,l)=>Ay(n,o,l,126*s.k,Mn(s.seed)))},camo(n,t,e){Ao(n,2048,Oe,"#B98A4C","#7A5427","#DDB67C",e),Gn(n);for(let[i,s,o,l]of[["#8E6632",.42,7,4],["#5A3C1C",.3,7,4],["#D3A96C",.22,8,5]])n.globalAlpha=.9,n.fillStyle=i,fd(n,e,o,l*dd(),s,.6);n.globalAlpha=1},engraved(n,t,e){Ao(n,2048,Oe,"#C28D4B","#7C4F20","#E3B777",e),Gn(n),t.strokeStyle="#222",t.lineCap=n.lineCap="round",hd(e,92,38,i=>{n.strokeStyle="rgba(74,43,17,.92)",Yl(n)(i),Yl(t)(i)},null,(i,s,o,l)=>{n.fillStyle="rgba(74,43,17,.92)",t.fillStyle="#222";let h=l();for(let u of[n,t])wo(u,i,s,o,Mn(h*1e9|0),.22,7,1.15,.9),u.fill()})},gingham(n,t,e){n.fillStyle="#FCFAF6",n.fillRect(0,0,2048,Oe);let i=82,s=2048/24;n.fillStyle="rgba(126,155,136,.5)";for(let o=0;o<24;o+=2)n.fillRect(o*s,0,s,Oe);for(let o=0;o<Oe;o+=i*2)n.fillRect(0,o,2048,i);n.globalAlpha=.09,n.strokeStyle="#4d6455",n.lineWidth=1;for(let o=-Oe;o<2048;o+=7)n.beginPath(),n.moveTo(o,0),n.lineTo(o+Oe,Oe),n.stroke();n.globalAlpha=1},white(n,t,e){ys(n,"#FCF9F5",e,.05),Gn(n)},blush(n,t,e){ys(n,"#F2C3BB",e,.05),Gn(n)},sage(n,t,e){ys(n,"#ACBEB2",e,.05),Gn(n)},wood(n,t,e){Ao(n,2048,Oe,"#DDB47A","#A8783F","#F3D9AE",e),Gn(n)}};function Ms(n,t){Oe=t?656*2:656;let e=vs(2048,Oe),i=vs(t?2:2048/2,t?2:Oe/2),s=e.getContext("2d"),o=i.getContext("2d");o.fillStyle="#fff",o.fillRect(0,0,2048,Oe),o.scale(.5,.5);try{(md[n]||md.white)(s,o,Mn(n.length*97+n.charCodeAt(0)*7))}finally{Oe=656}return{color:e,height:i,cut:n==="leopard"||n==="engraved"}}function Ss(n){let t={light:["#E0B77D","#A8783F","#F5DDB4"],walnut:["#6A452B","#3B2314","#8D6240"]}[n],e=vs(1024,512);return Ao(e.getContext("2d"),1024,512,...t,Mn(n.length*31),1.1),Gn(e.getContext("2d"),1024,512),e}function gd(){let n=vs(1024,512),t=n.getContext("2d"),e=Mn(5);t.fillStyle="#B4681F",t.fillRect(0,0,1024,512);for(let i=0;i<90;i++)t.globalAlpha=.28+e()*.3,t.fillStyle=["#3A1B0A","#5B2B0E","#D98A33"][i%3],wo(t,e()*1024,e()*512,26+e()*60,e,.45,8,1.3,.8),t.fill();return n}function Eo(){let n=vs(512,512),t=n.getContext("2d"),e=Mn(23);t.fillStyle="#FAFAFA",t.fillRect(0,0,512,512);for(let i=0;i<1500;i++){t.globalAlpha=.05+e()*.1,t.strokeStyle=i%2?"#fff":"#C9C4C0",t.lineWidth=.6+e()*1.6;let s=e()*512,o=e()*512,l=40+e()*120;t.beginPath(),t.moveTo(s,o),t.quadraticCurveTo(s+l/2,o+e()*8-4,s+l,o+e()*6-3),t.stroke()}return n}var Zl=class extends ki{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new $n;t.deleteAttribute("uv");let e=new Ve({side:ln}),i=new Ve,s=new oo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new Ue(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new cs(t,i,6),h=new vn;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),l.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),l.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),l.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),l.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),l.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),l.setMatrixAt(5,h.matrix),this.add(l);let u=new Ue(t,mr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new Ue(t,mr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new Ue(t,mr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new Ue(t,mr(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new Ue(t,mr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let _=new Ue(t,mr(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function mr(n){return new eo({color:0,emissive:16777215,emissiveIntensity:n})}var Po=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Ey=1.55,Py=1.2,Cy=105e4,Iy=16;function gr(n,{bg:t="#F3EDE6",fov:e=24,floor:i=0,reach:s=8,shade:o=.3,key:l=[-5,9,6],tick:h,place:u}){let f=new Bl({antialias:!1,alpha:!0,stencil:!1,depth:!1,powerPreference:"high-performance"});f.setClearColor(0,0),f.shadowMap.enabled=!0,f.shadowMap.type=fs,f.shadowMap.autoUpdate=!1,f.toneMapping=co;let p=f.domElement;p.setAttribute("aria-hidden","true"),n.replaceChildren(p);let g=new ki,m=new fn(e,1,.5,120),_=new ur(f);g.environment=_.fromScene(new Zl,.04,.1,100,{size:128}).texture,g.environmentIntensity=.46;let y=new sr("#FFF7EE",Ey),b=new sr("#FFFFFF",Py),M=new W(...l).setLength(20);y.castShadow=!0,y.shadow.mapSize.set(1536,1536),y.shadow.normalBias=.014,y.shadow.bias=-3e-4,y.shadow.radius=5,Object.assign(y.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:42}),b.position.set(1,12,5),g.add(y,b);let S=new Ue(new ai(120,120),new to({color:"#5A3B2E",opacity:o}));S.rotation.x=-Math.PI/2,S.position.y=i-.004,S.receiveShadow=!0,g.add(S);let A=new us(-1,1,1,-1,0,1),I=new Ue(new ai(2,2)),C=new ki;C.add(I),I.frustumCulled=!1;let N="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",P={depthTest:!1,depthWrite:!1,vertexShader:N},v=new Nn({...P,uniforms:{t:{value:null}},fragmentShader:"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=min(texture2D(t,vUv),vec4(4.));}",blending:qa,blendSrc:ps,blendDst:ps,blendSrcAlpha:ps,blendDstAlpha:ps,toneMapped:!1}),w=new Nn({...P,uniforms:{t:{value:null},s:{value:1}},fragmentShader:`uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){vec4 p=texture2D(t,vUv)*s;gl_FragColor=vec4(p.a>.0001?p.rgb/p.a:vec3(0.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*p.a,p.a);}`,blending:Ei,transparent:!0}),U={type:Fn},O=new an(1,1,{...U,samples:4}),k=new an(1,1,U),q=new an(1,1,{...U,depthBuffer:!1}),z=new Set,Y=new Pt,J=0,tt=!0,$=!1,ht=!0,it=!0,ot=X=>{f.getDrawingBufferSize(Y),(X.width!==Y.x||X.height!==Y.y)&&X.setSize(Y.x,Y.y)},vt=(X,j)=>{I.material=w,w.uniforms.t.value=X,w.uniforms.s.value=j,f.setRenderTarget(null),f.render(C,A)},Ct=(X,j)=>{let et=1,zt=0;for(;X>0;)et/=j,zt+=et*(X%j),X=Math.floor(X/j);return zt},nt=()=>{z.forEach(X=>{X.castShadow=!1}),f.shadowMap.needsUpdate=!0};function Z(){$&&(J&&(J=0,tt=!0),tt&&(y.position.copy(M),nt(),tt=!1),ot(O),f.setRenderTarget(O),f.render(g,m),vt(O.texture,1))}function xt(){ot(k),ot(q);let X=Y.x,j=Y.y,et=J+1,zt=Ct(et,2),St=Ct(et,3);y.position.copy(M),y.position.x+=(zt-.5)*5,y.position.y+=(St-.5)*3.6,y.position.z+=(Ct(et,5)-.5)*5,nt(),m.setViewOffset(X,j,zt-.5,St-.5,X,j),f.setRenderTarget(k),f.render(g,m),m.clearViewOffset(),I.material=v,v.uniforms.t.value=k.texture,f.setRenderTarget(q),J||f.clear(),f.autoClear=!1,f.render(C,A),f.autoClear=!0,f.setRenderTarget(null),J++,tt=!0}let Et=0,Xt=0,At=0,kt=0,ne=0,Bt=()=>{!Et&&ht&&it&&(Et=requestAnimationFrame(Zt))};function Zt(X){if(Et=0,!ht)return;Wt(X-Xt);let j=Math.min(.045,(X-Xt)/1e3||.016);Xt=X;let et=h?.(j);et?(et!==1&&(tt=!0),Z(),Bt(),clearTimeout(At),At=0):(Z(),clearTimeout(At),At=setTimeout(Jt,220))}function Jt(){if(!(!ht||!it||Et||kt>1||!$)){if(J||(tt=!0),xt(),J>=Iy){vt(q.texture,1/J);return}At=setTimeout(()=>requestAnimationFrame(Jt),24)}}let ut=new Uint8Array(4),lt=f.getContext(),gt=()=>{lt.readPixels(0,0,1,1,lt.RGBA,lt.UNSIGNED_BYTE,ut);let X=performance.now();return Z(),lt.readPixels(0,0,1,1,lt.RGBA,lt.UNSIGNED_BYTE,ut),performance.now()-X};function Wt(X){if(!(X>600||document.hidden)){if(X<34){ne=Math.max(0,ne-.5);return}if(!(++ne<6||kt>2)){if(gt()<18){ne=-60;return}ne=0,kt++,kt===2&&(y.shadow.mapSize.set(768,768),y.shadow.map?.dispose(),y.shadow.map=null,tt=!0),qt()}}}let Tt=()=>{clearTimeout(At),Et||(Xt=performance.now(),Bt())},se=(X,j)=>{m.aspect=X/j,m.updateProjectionMatrix(),u?.(m)};function qt(){let X=n.clientWidth,j=n.clientHeight;!X||!j||(f.setPixelRatio(Math.min(devicePixelRatio||1,1.5,Math.sqrt(Cy/(X*j)))*[1,.8,.62,.5][kt]),f.setSize(X,j),se(X,j),tt=!0,Z(),Tt())}let pe=0,me=0,Se=new ResizeObserver(()=>{(n.clientWidth!==pe||n.clientHeight!==me)&&(pe=n.clientWidth,me=n.clientHeight,qt())});Se.observe(n);let F=new IntersectionObserver(([X])=>{it=X.isIntersecting,it?Tt():(cancelAnimationFrame(Et),Et=0,clearTimeout(At))});return F.observe(n),{scene:g,cam:m,renderer:f,cv:p,soft:z,wake:Tt,size:qt,begin:()=>{f.setRenderTarget(O);let X=f.compileAsync(g,m);return f.setRenderTarget(null),X.catch(()=>{}).then(()=>{ht&&($=!0,qt())})},touch:()=>{tt=!0,Tt()},quick:Z,photo(X,j,et=20){let zt=f.getPixelRatio();f.setPixelRatio(1),f.setSize(X,j,!1),se(X,j),J=0;for(let R=0;R<et;R++)xt();vt(q.texture,1/J);let St=document.createElement("canvas");St.width=X,St.height=j;let Gt=St.getContext("2d");return Gt.fillStyle=t,Gt.fillRect(0,0,X,j),Gt.drawImage(p,0,0),f.setPixelRatio(zt),St},dispose(){ht=!1,cancelAnimationFrame(Et),clearTimeout(At),Se.disconnect(),F.disconnect(),g.traverse(X=>{X.geometry?.dispose(),X.material&&[].concat(X.material).forEach(j=>j.dispose())}),[O,k,q].forEach(X=>X.dispose()),_.dispose(),f.dispose(),f.forceContextLoss()}}}var Ri=(n,t,e,i=170,s=16)=>(n.v+=((t-n.x)*i-n.v*s)*e,n.x+=n.v*e,Math.abs(t-n.x)+Math.abs(n.v)*.05>.0015);var pi=17,Ts=6.2,Io=9.7,jl=3.1,An=new W,bs=new W;function Vh(n){let t=n.y/Ts,e=(Ts+n.z)*Math.sin(t),i=(Ts+n.z)*Math.cos(t)-Ts,s=n.x/pi;return n.set((pi+i)*Math.sin(s),e,(pi+i)*Math.cos(s)-pi)}function Jl(n){let t=n.attributes.position,e=n.attributes.normal;for(let i=0;i<t.count;i++){An.fromBufferAttribute(t,i),bs.fromBufferAttribute(e,i);let s=An.y/Ts,o=An.x/pi,l=bs.y*Math.cos(s)+bs.z*Math.sin(s),h=-bs.y*Math.sin(s)+bs.z*Math.cos(s);e.setXYZ(i,bs.x*Math.cos(o)+h*Math.sin(o),l,-bs.x*Math.sin(o)+h*Math.cos(o)),Vh(An),t.setXYZ(i,An.x,An.y,An.z)}return n.computeBoundingSphere(),n}var Ry=new Xl(.6,18);function Co(n,t,e=.03,i=0,s=2,o=10){let l=new Dn(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:s,curveSegments:o});return[0,1].map(h=>{let u={position:[],normal:[],uv:[]};l.groups.filter(p=>p.materialIndex===h).forEach(p=>{for(let g in u){let m=l.attributes[g];for(let _=p.start*m.itemSize,y=(p.start+p.count)*m.itemSize;_<y;_++)u[g].push(m.array[_])}});let f=new je;for(let p in u)f.setAttribute(p,new Te(u[p],p==="uv"?2:3));return f=Ry.modify(f),f.translate(0,0,i),l.dispose(),f})}function $l(n,t,e){let i=n.attributes.position,s=[];for(let o=0;o<i.count;o++)s.push(i.getX(o)/t+.5,i.getY(o)/e+.5);return n.setAttribute("uv",new Te(s,2)),n}function Kl(n,t,e){let i=new Ln,s=-n/2,o=-t/2;return i.moveTo(s+e,o),i.lineTo(s+n-e,o),i.absarc(s+n-e,o+e,e,-Math.PI/2,0),i.lineTo(s+n,o+t-e),i.absarc(s+n-e,o+t-e,e,0,Math.PI/2),i.lineTo(s+e,o+t),i.absarc(s+e,o+t-e,e,Math.PI/2,Math.PI),i.lineTo(s,o+e),i.absarc(s+e,o+e,e,Math.PI,Math.PI*1.5),i}var he=1e3;function ws(n,t){let e=[],i=0,s="";for(let o of t){let l=n[o];if(!l)continue;s&&n.kern&&(i+=n.kern(s,o)),s=o;let h=null,u=0,f=0,p=l.p.split(" ");for(let g=0;g<p.length;){let m=p[g++],_=()=>+p[g++];if(m==="M")h&&e.push(h),u=_(),f=_(),h=[[i+u,f]];else if(m==="L")u=_(),f=_(),h.push([i+u,f]);else if(m==="Q"||m==="C"){let y=_(),b=_(),M=_(),S=_(),A=m==="C",I=A?_():0,C=A?_():0;for(let N=1;N<=7;N++){let P=N/7,v=1-P;h.push(A?[i+v**3*u+3*v*v*P*y+3*v*P*P*M+P**3*I,v**3*f+3*v*v*P*b+3*v*P*P*S+P**3*C]:[i+v*v*u+2*v*P*y+P*P*M,v*v*f+2*v*P*b+P*P*S])}[u,f]=A?[I,C]:[M,S]}else g++}h&&e.push(h),i+=l.a}return e}function As(n){let t=new _e.default.Clipper,e=new _e.default.Paths;return t.AddPaths(n,_e.default.PolyType.ptSubject,!0),t.Execute(_e.default.ClipType.ctUnion,e,_e.default.PolyFillType.pftNonZero,_e.default.PolyFillType.pftNonZero),_e.default.Clipper.CleanPolygons(e,2)}function Ly(n,t,e,i=100){let s=new _e.default.Clipper,o=new _e.default.PolyTree,l=[],h=g=>g.map(m=>m.map(([_,y])=>({X:Math.round(_*i),Y:Math.round(y*i)}))),u=g=>_e.default.Clipper.CleanPolygon(g,1.2).map(m=>[m.X/i,m.Y/i]),f=_e.default.PolyFillType.pftEvenOdd;n.length&&s.AddPaths(h(n),_e.default.PolyType.ptSubject,!0),t.length&&s.AddPaths(h(t),_e.default.PolyType.ptClip,!0),s.Execute({unite:_e.default.ClipType.ctUnion,sub:_e.default.ClipType.ctDifference,int:_e.default.ClipType.ctIntersection,xor:_e.default.ClipType.ctXor}[e],o,f,f);let p=g=>g.Childs().forEach(m=>{let _=u(m.Contour());_.length>2&&l.push({o:_,h:m.Childs().map(y=>u(y.Contour())).filter(y=>y.length>2)}),m.Childs().forEach(p)});return p(o),l}function _d(n,t="nonzero",e=100){let i=new _e.default.Clipper,s=new _e.default.PolyTree,o=[],l=t==="evenodd"?_e.default.PolyFillType.pftEvenOdd:_e.default.PolyFillType.pftNonZero,h=f=>_e.default.Clipper.CleanPolygon(f,1.2).map(p=>[p.X/e,p.Y/e]);i.AddPaths(n.map(f=>f.map(([p,g])=>({X:Math.round(p*e),Y:Math.round(g*e)}))),_e.default.PolyType.ptSubject,!0),i.Execute(_e.default.ClipType.ctUnion,s,l,l);let u=f=>f.Childs().forEach(p=>{let g=h(p.Contour());g.length>2&&o.push({o:g,h:p.Childs().map(m=>h(m.Contour())).filter(m=>m.length>2)}),p.Childs().forEach(u)});return u(s),o}var xd=(n,t,e,i)=>{let s=new _e.default.ClipperOffset(2,6),o=new _e.default.Paths,h=(u=>u.map(f=>f.map(([p,g])=>({X:Math.round(p*i),Y:Math.round(g*i)}))))(n);return e===_e.default.EndType.etClosedPolygon&&(h=_e.default.Clipper.SimplifyPolygons(h,_e.default.PolyFillType.pftEvenOdd)),s.AddPaths(h,_e.default.JoinType.jtRound,e),s.Execute(o,t*i),_d(o.map(u=>u.map(f=>[f.X/i,f.Y/i])),"nonzero",i)},Dy=(n,t,e=100)=>xd(n,t,_e.default.EndType.etClosedPolygon,e),Ny=(n,t,e=100)=>xd(n,t/2,_e.default.EndType.etOpenRound,e);function Oy(n,t,e=100){let i=new _e.default.Clipper,s=new _e.default.PolyTree,o=l=>l.map(h=>h.map(([u,f])=>({X:Math.round(u*e),Y:Math.round(f*e)})));return i.AddPaths(o(n),_e.default.PolyType.ptSubject,!1),i.AddPaths(o(t),_e.default.PolyType.ptClip,!0),i.Execute(_e.default.ClipType.ctIntersection,s,_e.default.PolyFillType.pftEvenOdd,_e.default.PolyFillType.pftEvenOdd),_e.default.Clipper.OpenPathsFromPolyTree(s).map(l=>l.map(h=>[h.X/e,h.Y/e]))}function Vn(n,t){let e=new _e.default.ClipperOffset(2,4),i=new _e.default.Paths;return e.AddPaths(n,_e.default.JoinType.jtRound,_e.default.EndType.etClosedPolygon),e.Execute(i,t*he),i}function Ro(n,t){let e=new _e.default.Clipper,i=new _e.default.PolyTree,s=[];e.AddPaths(n,_e.default.PolyType.ptSubject,!0),e.Execute(_e.default.ClipType.ctUnion,i,_e.default.PolyFillType.pftNonZero,_e.default.PolyFillType.pftNonZero);let o=h=>h.map(u=>new Pt(u.X/he,u.Y/he)),l=h=>h.Childs().forEach(u=>{if(u.Contour().length<3)return;let f=new Ln(o(u.Contour()));u.Childs().forEach(p=>{p.Contour().length>2&&(!t||Math.abs(_e.default.Clipper.Area(p.Contour()))/he/he>t)&&f.holes.push(new Ai(o(p.Contour()))),l(p)}),s.push(f)});return l(i),s}function yd(n,t){let e=t.extra!=="none",i=e?6.5:8.9,s=(e?1.08:0)+(t.x||0),o=ws(n,t.name.trim()),l=o.flatMap(I=>I.map(C=>C[0])),h=o.flatMap(I=>I.map(C=>C[1]));if(!l.length)return null;let u=Math.min(...l),f=Math.max(...l),p=Math.min(...h),g=Math.max(...h),m=(u+f)/2,_=(p+g)/2,y=Math.min(Math.min((i-.3)/(f-u),2.32/(g-p),.0031)*(t.size||1),(i+.3)/(f-u),2.8/(g-p)),b=(f-u)*y/2,M=(g-p)*y/2,S=Math.max(-4.72+b,Math.min(4.72-b,s)),A=Math.max(-1.46+M,Math.min(1.46-M,t.y||0));return As(o.map(I=>I.map(C=>({X:Math.round(((C[0]-m)*y+S)*he),Y:Math.round(((C[1]-_)*y+A)*he)}))))}var vd=n=>{let t=new Ln;return t.moveTo(0,-.62*n),t.bezierCurveTo(-1.15*n,.05*n,-.62*n,.92*n,0,.36*n),t.bezierCurveTo(.62*n,.92*n,1.15*n,.05*n,0,-.62*n),t};function Md(n,t,e,i){let s=_=>_.map(y=>({X:Math.round(y.x*he),Y:Math.round(y.y*he)})),o=_=>_.flatMap(y=>[s(y.getPoints(24)),...y.holes.map(b=>s(b.getPoints(24)))]),l=n.name.trim()?yd(t[n.font]||t.brush,n):null,h=(_,y)=>_==="wood"||_==="walnut"?{n:y[_]?.[0]||_,k:"wood",dark:_==="walnut"}:{n:y[_]?.[0]||_,k:"paint",c:y[_]?.[1]||"#fff"},u=l&&n.back!=="none"?o(Ro(Vn(l,.125),.03)):null,f=l?o(Ro(l)):null,p=h(n.color,i.colors),g=u||f,m=[{n:"Front",f:n.front==="wood"?h("wood",i.fronts):{n:i.fronts[n.front]?.[0]||n.front,k:"pattern",p:n.front},tile:[Io,jl],l:o([Kl(Io,jl,.36)]),g:g?Vn(g,-.05):[]}];return u&&m.push({n:"Edge",f:h(n.back,i.backs),l:u,g:Vn(f,-.05)}),f&&m.push({n:"Letters",f:p,l:f}),n.extra==="heart"&&m.push({n:"Heart",f:p,l:o([vd(1.02)])}),{k:e/Io,parts:m}}function Fy(n,{fonts:t,options:e,design:i,onReady:s,spin:o=!1,interactive:l=!0}){let h=()=>!1,u=()=>{},f=gr(n,{shade:e.shade??.3,bg:e.stage||"#F3EDE6",floor:-2.86,reach:9,key:[-7,11,10],tick:X=>h(X),place:()=>u()}),{scene:p,cam:g,renderer:m,cv:_}=f,y=new ke;y.position.y=.25,p.add(y);let b={},M=m.capabilities.getMaxAnisotropy(),S=(X,j=!0,et)=>{let zt=new Ti(X);return j&&(zt.colorSpace=tn),zt.anisotropy=M,et&&(zt.wrapS=zt.wrapT=zi),zt},A=(X,j)=>b[X]||=j(),I=X=>new Ve({roughness:.62,metalness:0,envMapIntensity:.8,...X}),C=X=>I({map:A("w"+X,()=>S(Ss(X),!0,!0)),roughness:.72}),N=(X,j)=>X==="wood"?C("light"):X==="walnut"?C("walnut"):I({color:j[X]?.[1]||"#fff",map:A("pg",()=>S(Eo(),!0,!0)),bumpMap:A("pb",()=>S(Eo(),!1,!0)),bumpScale:.5,roughness:.52}),P=I({color:"#4A2C18",roughness:.85}),v=new Ve({color:"#D9B25C",metalness:1,roughness:.28}),w=X=>I({color:X,roughness:.78});function U(X){let j={clear:["#EAF1F1",.46,.06],sage:["#8A9E8F",1,.42],blush:["#DFA7A2",1,.4],lavender:["#B79DBB",1,.36],cream:["#EFE4C9",1,.3],tortoise:["#ffffff",1,.1],black:["#171514",1,.16]}[X]||["#fff",1,.3];return new Ve({color:j[0],transparent:j[1]<1,opacity:j[1],roughness:j[2],envMapIntensity:X==="clear"?1.9:1.15,map:X==="tortoise"?A("tort",()=>S(gd(),!0,!0)):null,side:X==="clear"?cn:ci,depthWrite:X!=="clear"})}let O=(X,j,et=y,zt={})=>{let St=new Ue(X,j);return St.castShadow=zt.cast!==!1,St.receiveShadow=!0,et.add(St),St},k=new ke,q=[];y.add(k);let z=X=>{let j=O(X,null,k);return q.push(j),j};function Y(X,j){Co(Kl(10.35,3.62,.5),.2,.09,-.34,4).forEach(St=>{Jl(St),$l(St,7,3.5),X.add(z(St))});let et=new Ln;et.moveTo(.12,0),et.bezierCurveTo(.16,-.62,-.18,-1.2,-1.42,-1.36),et.quadraticCurveTo(-1.62,-1.36,-1.52,-1.2),et.bezierCurveTo(-.62,-1.02,-.34,-.55,-.3,0),et.closePath();for(let St=0;St<8;St++){let Gt=(St-3.5)*1.22+j;if(Math.abs(Gt)>4.8)continue;let R=new Dn(et,{depth:.34,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:3,curveSegments:14});if(R.translate(0,0,-.17),R.rotateY(-Math.PI/2),R.scale(-1,1,1),!R.index){let ft=R.attributes.position.array,Ut=R.attributes.normal.array;for(let Nt=0;Nt<ft.length;Nt+=9)for(let mt of[ft,Ut])for(let dt=0;dt<3;dt++){let Vt=mt[Nt+3+dt];mt[Nt+3+dt]=mt[Nt+6+dt],mt[Nt+6+dt]=Vt}}let Q=cd(R,.7),yt=z(Q);Vh(An.set(Gt,-1.62,-.24)),yt.position.copy(An),X.add(yt)}let zt=new ke;Co(Kl(3,1.75,.42),.16,.07,0,3).forEach(St=>{$l(St,7,3.5),zt.add(z(St))}),zt.position.set(0,2.32,-.72),zt.rotation.x=.2,X.add(zt);for(let St of[-.95,.95]){let Gt=new Hr(.15,.5,6,12);Gt.rotateX(Math.PI/2);let R=z(Gt);R.position.set(St,1.62,-.98),X.add(R)}}let J=new ke,tt=new ke,$=new ke;$.position.set(0,1.62,-1.375),k.add(J,$),$.add(tt),Y(J,0),Y(tt,.61),tt.rotation.y=Math.PI,tt.position.set(0,-1.62,-1.375);{let X=[];for(let et=0;et<=220;et++){let zt=et/220;X.push(new W(-.6+1.2*zt,1.62+.2*Math.sin(zt*56),-1.375+.2*Math.cos(zt*56)))}O(new li(new Kn(X),330,.035,6),v);let j=O(new In(.05,.05,2.3,12),v);j.rotation.z=Math.PI/2,j.position.set(0,1.62,-1.375)}let[ht,it]=Co(Kl(Io,jl,.36),.1,.025,-.01).map(Jl);$l(ht,1,1);{let X=ht.attributes.position,j=[];for(let et=0;et<X.count;et++){let zt=Math.atan2(X.getX(et),pi+X.getZ(et)),St=Math.hypot(X.getX(et),pi+X.getZ(et))-pi,Gt=Math.atan2(X.getY(et),Ts+St);j.push(zt*pi/Io+.5,Gt*Ts/jl+.5)}ht.setAttribute("uv",new Te(j,2))}let ot=O(ht,I({})),vt=O(it,P);vt.castShadow=!1;let Ct=new ke;y.add(Ct);let nt=[];function Z(X,j){let et=new ke;if(X==="none")return et;let zt=(St,Gt,R)=>new Dn(St,{depth:Gt,bevelEnabled:!0,bevelThickness:R,bevelSize:R,bevelOffset:-R*.5,bevelSegments:7,curveSegments:20});if(X==="bow"){let St=w("#E09A93");nt.push(St);for(let R of[-1,1]){let E=new Ln;E.moveTo(0,0),E.bezierCurveTo(.25*R,.5,.95*R,.78,1.12*R,.5),E.quadraticCurveTo(1.22*R,0,1.12*R,-.5),E.bezierCurveTo(.95*R,-.78,.25*R,-.5,0,0);let Q=O(zt(E,.06,.15),St,et);Q.position.z=.14;let yt=new Ln;yt.moveTo(0,0),yt.bezierCurveTo(.1*R,-.5,.32*R,-.9,.5*R,-1.22),yt.lineTo(.66*R,-.98),yt.lineTo(.92*R,-1.02),yt.bezierCurveTo(.66*R,-.6,.4*R,-.25,.1*R,.05);let ft=O(zt(yt,.03,.08),St,et);ft.position.z=.06}let Gt=O(new Sn(.24,28,20),St,et);Gt.scale.set(1,1.15,.85),Gt.position.z=.32,et.scale.setScalar(.92),et.position.y=.2}else if(X==="flowers"){let St=(R,E,Q,yt,ft,Ut)=>{let Nt=w(yt),mt=w(ft);nt.push(Nt,mt);for(let Vt=0;Vt<2;Vt++)for(let ie=0;ie<Ut;ie++){let V=(ie+Vt*.5)*6.283/Ut,_t=O(new Sn(Q*.36,18,12),Nt,et),Lt=Q*(Vt?.38:.62);_t.scale.set(1.25,.8,.34),_t.rotation.z=V,_t.position.set(R+Math.cos(V)*Lt,E+Math.sin(V)*Lt,.08+Vt*.09)}let dt=O(new Sn(Q*.24,18,12),mt,et);dt.position.set(R,E,.22),dt.scale.z=.6},Gt=w("#7E9A7C");nt.push(Gt);for(let[R,E,Q]of[[-.78,-.62,3.9],[.82,-.5,-.5],[.1,.98,1.5],[-.88,.5,2.6]]){let yt=O(new Sn(.3,16,12),Gt,et);yt.scale.set(1.35,.55,.22),yt.rotation.z=Q,yt.position.set(R,E,.05)}St(-.36,.3,.62,"#D9707F","#F0C04E",7),St(.48,.22,.48,"#FFF9F0","#E9B23C",8),St(.05,-.6,.5,"#B49CCB","#F6E3A6",7)}else{let[St,Gt]=Co(vd(1.02),.12,.03,.1),R=I({color:j,roughness:.4});nt.push(R),O(St,R,et),O(Gt,P,et)}return et}let xt="",Et=null;function Xt(X){let j=JSON.stringify(X);if(j===xt)return;let et=Et||{};if(xt=j,Et={...X},X.claw!==et.claw){k.userData.m?.dispose();let R=k.userData.m=U(X.claw);q.forEach(E=>{E.material=R;let Q=X.claw==="clear";E.castShadow=!Q,f.soft[Q?"add":"delete"](E)})}if(X.front!==et.front||X.own!==et.own){let R;X.front==="own"?(b.own?.map.dispose(),R=b.own={map:S(e.own()),bump:null}):R=A("f"+X.front,()=>{let E=Ms(X.front);return{map:S(E.color),bump:E.cut?S(E.height,!1):null}}),ot.material.dispose(),ot.material=I({map:R.map,bumpMap:R.bump,bumpScale:R.bump?2.4:0,roughness:.66})}Ct.traverse(R=>R.geometry?.dispose()),Ct.clear(),nt.forEach(R=>R.dispose()),nt=[];let zt=X.extra!=="none",St=X.name.trim(),Gt=t[X.font]||t.brush;if(St){let R=yd(Gt,X);if(R){let E=X.back==="none"?.11:.21,Q=(yt,ft,Ut,Nt,mt)=>{let[dt,Vt]=Co(Ro(yt,mt),ft,.022,Ut);$l(dt,6,3),Jl(dt),Jl(Vt),nt.push(Nt),O(dt,Nt,Ct),O(Vt,P,Ct)};X.back!=="none"&&Q(Vn(R,.125),.085,.11,N(X.back,e.backs),.03),Q(R,.11,E,N(X.color,e.colors))}}if(zt){let R=Z(X.extra,e.colors[X.color==="wood"?"red":X.color][1]);Vh(An.set(St?-3.6:0,0,.1)),R.position.x+=An.x,R.position.y+=An.y,R.position.z+=An.z,R.rotation.y=An.x/pi,Ct.add(R)}Et&&et.name!==void 0&&!Po()&&(Tt.x=1,Tt.v=0),f.touch()}let At=new W(0,.1,-.7),kt=new Hl(g,_);kt.target.copy(At),kt.enablePan=!1,kt.enableZoom=!1,kt.enableDamping=!0,kt.dampingFactor=.08,kt.minPolarAngle=.75,kt.maxPolarAngle=1.75,kt.rotateSpeed=.75,kt.enabled=l,_.style.touchAction="pan-y";let ne=1,Bt=-.34,Zt=1.4,Jt=null,ut=o,lt=0,gt=null,Wt=0,Tt={x:0,v:0},se={x:0,v:0},qt=()=>f.wake(),pe=Po(),me=()=>{let X=Math.tan(g.fov*Math.PI/360);return Math.max(12.7/(2*X*g.aspect),7.6/(2*X))/ne+1.2};u=()=>{g.position.set(At.x+me()*Math.sin(Zt)*Math.sin(Bt),At.y+me()*Math.cos(Zt),At.z+me()*Math.sin(Zt)*Math.cos(Bt)),g.lookAt(At)};let Se={front:[0,1.5],angle:[-.34,1.4],side:[-1.12,1.36],back:[Math.PI-.25,1.32],top:[-.1,.85]};h=X=>{let j=!1;if(Jt){let St=Jt[0]-Bt;St=Math.atan2(Math.sin(St),Math.cos(St));let Gt=1-Math.exp(-X*7),R=Jt[2]-ne;Bt+=St*Gt,Zt+=(Jt[1]-Zt)*Gt,ne+=R*Gt,Math.abs(St)+Math.abs(Jt[1]-Zt)+Math.abs(R)<.002?Jt=null:j=!0,u()}else if(gt){gt.t=Math.min(1,gt.t+X/1.15);let St=gt.t<.5?4*gt.t**3:1-(2-2*gt.t)**3/2;if(Bt=gt.from+(gt.to-gt.from)*St,gt.d&&St>.45){let Gt=gt.d;gt.d=null,Mt.set(Gt)}gt.t===1&&(Bt=gt.to-2*Math.PI,gt=null,Wt=0),u(),j=!0}else ut==="sway"?(Wt+=X,Bt+=(-.05+.42*Math.sin(Wt*1.1)-Bt)*Math.min(1,X*2.2),u(),j=!0):ut&&(Bt+=X*.6,u(),j=!0);let et=g.position.clone();kt.update(),Jt||(Bt=kt.getAzimuthalAngle(),Zt=kt.getPolarAngle()),et.distanceToSquared(g.position)>1e-6&&(j=!0);let zt=!1;return Ri(Tt,0,X,260,19)&&(zt=!0),Ct.position.z=Math.max(-.02,Tt.x*.9),lt>0&&(lt-=X,zt=!0),Ri(se,lt>0?.52:0,X,150,13)&&(zt=!0),$.rotation.x=Math.max(-.02,se.x),zt?2:j?1:0},kt.addEventListener("start",()=>{Jt=null,gt=null,ut=!1,n.dispatchEvent(new CustomEvent("gx-drag")),qt()}),kt.addEventListener("change",qt);let F=X=>{ut=!1,gt=null,Jt=X,pe&&([Bt,Zt,ne]=X,Jt=null,u()),qt()},Mt={set:Xt,view:X=>F([...Se[X],ne]),zoom:X=>F([Bt,Zt,Math.min(1.9,Math.max(.8,ne*X))]),turn:(X,j)=>F([Bt+X,Math.min(1.7,Math.max(.8,Zt+j)),ne]),twirl:X=>{gt={t:0,from:Bt,to:2*Math.PI-.05,d:X},qt()},spin:X=>{ut=X,qt()},get spinning(){return ut},squeeze:()=>{lt=.32,qt()},snapshot(X,j,et="angle",zt=20){let St=[Bt,Zt,ne],Gt=Jt;Jt=null,Tt.x=0,Ct.position.z=0,[Bt,Zt]=Se[et],ne=1;let R=f.photo(X,j,zt);return[Bt,Zt,ne]=St,Jt=Gt,f.size(),R},dispose(){kt.dispose(),Object.values(b).forEach(X=>X.map?(X.map.dispose(),X.bump?.dispose()):X.dispose()),f.dispose()}};return Xt(i),f.size(),Mt.ready=f.begin(),s?.(Mt),Mt}var Sd=1.72,Ql=1.06,Hh=.9,Lo=n=>new W((n%3-1)*Sd,0,((n/3|0)-.5)*Sd),Do=(n,t,e,i=Ln)=>{let s=new i,o=-n/2,l=-t/2;return s.moveTo(o+e,l),s.lineTo(o+n-e,l),s.absarc(o+n-e,l+e,e,-Math.PI/2,0),s.lineTo(o+n,l+t-e),s.absarc(o+n-e,l+t-e,e,0,Math.PI/2),s.lineTo(o+e,l+t),s.absarc(o+e,l+t-e,e,Math.PI/2,Math.PI),s.lineTo(o,l+e),s.absarc(o+e,l+e,e,Math.PI,Math.PI*1.5),s};function Uy(n,t,e,i=.9,s=.1){let o=new Dn(Do(n,n,e),{depth:t-s*2,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelOffset:-s,bevelSegments:7,curveSegments:12});o.rotateX(-Math.PI/2),o.translate(0,s,0);let l=o.attributes.position;for(let h=0;h<l.count;h++){let u=i+(1-i)*l.getY(h)/t;l.setX(h,l.getX(h)*u),l.setZ(h,l.getZ(h)*u)}return o}function By(n,t,e,i=.9){let s=(p,g,m=n)=>Do(m*p,m*p,e*p).getPoints(10).map(_=>[_.x,g,_.y]),o=[s(1,t),s(.97,t*.7),s(i+.02,.12),s(i-.03,.03),s(i-.12,0),s(1,0).map(()=>[0,0,0])],l=[],h=[],u=o[0].length;o.forEach(p=>p.forEach(g=>l.push(...g)));for(let p=0;p<o.length-1;p++)for(let g=0;g<u-1;g++){let m=p*u+g;h.push(m,m+u,m+1,m+1,m+u,m+u+1)}let f=new je;return f.setAttribute("position",new Te(l,3)),f.setIndex(h),f.computeVertexNormals(),f}var zy=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.);}`;function ky(){let n={uA:{value:new be("#fff")},uB:{value:new be("#fff")},uMix:{value:0},uTwist:{value:0},uHeat:{value:0},uRip:{value:0},uTime:{value:0},uSeed:{value:0}},t=new Ve({roughness:.5});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vO=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;uniform vec3 uA,uB;uniform float uMix,uTwist,uHeat,uRip,uTime,uSeed;`+zy).replace("#include <color_fragment>",`
        vec2 c=vW.xz;float rr=length(c),an=uTwist*(2.6-rr*1.9);c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;
        vec3 q=vec3(c.x*1.5,vW.y*.55,c.y*1.5)+uSeed;float w=fbm(q+1.6*vec3(fbm(q+4.),0.,fbm(q*1.2+9.)));
        float lim=mix(.86,.5,uMix*2.);float k=uMix<=0.?0.:smoothstep(lim-.045,lim+.045,w+.12*(w-.5));
        vec3 wax=mix(uA,uB,k);wax*=1.+.05*(fbm(vW*7.+uSeed)-.5)*(1.-uHeat);wax=mix(wax,wax*wax*1.04,uHeat*.45);diffuseColor.rgb=wax;`).replace("#include <normal_fragment_maps>",`
        if(vO.y>.6){float d=length(vW.xz);float a=uRip*.32*sin(d*19.-uTime*17.)*exp(-d*1.6);vec2 g=d>.001?vW.xz/d*a:vec2(0.);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
        else normal=normalize(normal+.05*(1.-uHeat)*(vec3(n3(vW*9.),n3(vW*9.+5.),n3(vW*9.+9.))-.5));`)},t.userData.u=n,t}var bd=()=>new Ve({color:"#FFFBF6",roughness:.16,side:cn});function Gy(n,{stage:t="#E9EEE8",label:e,onReady:i,sound:s=()=>{}}){let o=Po(),l=o?6:1,h=()=>!1,u=()=>{},f=gr(n,{bg:t,fov:26,reach:7.5,key:[-6,11,4],tick:F=>h(F),place:()=>u()}),{scene:p,cam:g}=f,m=new Ve({color:"#F2F7F6",transparent:!0,opacity:.13,roughness:.05,envMapIntensity:2.4,side:cn,depthWrite:!1}),_=m.clone();_.opacity=.24;let y=(F,Mt,X,j)=>{let et=new Ue(F,Mt);return et.receiveShadow=!j,j?f.soft.add(et):et.castShadow=!0,X.add(et),et},b=new ke;p.add(b);let M=By(1.5,Ql,.26),S=F=>{let Mt=Do(5.56,3.84,.34);if(F)for(let j=0;j<6;j++){let et=Lo(j),zt=new Ai;Do(1.5,1.5,.26).getPoints(8).reverse().forEach((Gt,R)=>R?zt.lineTo(Gt.x+et.x,Gt.y-et.z):zt.moveTo(Gt.x+et.x,Gt.y-et.z)),Mt.holes.push(zt)}let X=new Dn(Mt,{depth:.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3,curveSegments:16});return X.rotateX(-Math.PI/2),X};for(let F=0;F<6;F++)y(M,m,b,!0).position.copy(Lo(F));y(S(!0),_,b,!0).position.y=Ql-.01;let A=new ke;A.position.set(0,Ql+.05,-1.92),b.add(A);{let F=new ke;F.position.z=1.92,A.add(F),y(S(!1),_,F,!0);let Mt=new Dn(Do(5.1,3.4,.3),{depth:.02,bevelEnabled:!0,bevelThickness:.13,bevelSize:.13,bevelSegments:6,curveSegments:14});Mt.rotateX(-Math.PI/2),y(Mt,m,F,!0).position.y=.14}let I=document.createElement("canvas");I.width=1240,I.height=760;let C=new Ti(I);C.colorSpace=tn,C.anisotropy=8;let N=new Ue(new ai(3.1,1.9),new Ve({map:C,roughness:.8,side:cn}));N.rotation.x=-Math.PI/2,N.position.set(0,.31,1.92),f.soft.add(N),N.receiveShadow=!0,A.add(N);let P=-1.95,v={x:P,v:0},w=!1,U=!1;A.rotation.x=P,A.visible=!1;let O=Uy(1.4,Hh,.22),k=[...Array(6)].map((F,Mt)=>{let X=new ke,j=ky(),et=y(O,j,X);j.userData.u.uSeed.value=Mt*3.7,X.position.copy(Lo(Mt)),X.position.y=.06,X.visible=!1,b.add(X);let zt=new ke;return X.add(zt),{g:X,c:et,m:j,u:j.userData.u,tops:zt,level:0,mix:0,heat:0,rip:0,grow:0,mixTo:0,lift:{x:0,v:0},fly:-1,bits:[]}}),q=new ke,z=new ke;q.add(z),p.add(q);{let F=new Qr([[0,0],[.62,0],[.7,.06],[.72,.2],[.68,1.25],[.66,1.62],[.7,1.68]].map(j=>new Pt(...j)),72),Mt=F.attributes.position;for(let j=0;j<Mt.count;j++){let et=Mt.getX(j),zt=Mt.getY(j),St=Mt.getZ(j),Gt=Math.atan2(St,-et),R=Math.exp(-Gt*Gt*9)*Math.max(0,(zt-1.05)/.63)**1.6;Mt.setX(j,et-R*.42),Mt.setZ(j,St*(1-R*.35)),Mt.setY(j,zt+R*.1)}F.computeVertexNormals(),y(F,bd(),z);let X=new Kn([[.66,1.45,0],[1.05,1.5,0],[1.25,1.1,0],[1.1,.6,0],[.7,.42,0]].map(j=>new W(...j)));y(new li(X,40,.075,10),bd(),z)}let Y=new Ve({color:"#fff",roughness:.1}),J=y(new Xr(.655,48),Y,z);J.rotation.x=-Math.PI/2,J.position.y=1.36,J.castShadow=!1;let tt=y(new In(1,.72,1,18,1),Y,p);tt.visible=!1;let $=new W(-1.1,1.72,0),ht=new W(5.6,0,1.4),it=ht.clone(),ot=new W,vt=0,Ct=(()=>{let F=new Sn(.12,10,8);F.scale(1,.16,.55);let Mt=F.attributes.position;for(let X=0;X<Mt.count;X++)Mt.setY(X,Mt.getY(X)+Mt.getX(X)**2*2.2);return F.computeVertexNormals(),F})(),nt=new Sn(.045,10,8);nt.scale(1.5,.8,.8);let Z=new In(.032,.032,.006,6),xt={petals:[Ct,()=>new Ve({roughness:.85,side:cn}),15,["#D98C93","#E7B2AE","#C2707C","#F0D3C8"],1],lavender:[nt,()=>new Ve({roughness:.9}),34,["#8C76A8","#A48FC0","#6F5C8D","#9AA37C"],1],shimmer:[Z,()=>new Ve({metalness:1,roughness:.22}),90,["#E5BE6A","#F2DCA0","#D9A548"],.8]},Et=new Be,Xt=new xn,At=new W,kt=new W,ne=new kn;function Bt(F,Mt,X){if(Zt(F),!xt[Mt])return;let[j,et,zt,St,Gt]=xt[Mt],R=new cs(j,et(),zt);R.castShadow=R.receiveShadow=!0,R.frustumCulled=!1,F.tops.add(R),F.bits=[];for(let E=0;E<zt;E++){let Q=Math.sqrt(Math.random())*.54,yt=Math.random()*6.283;F.bits.push({x:Math.cos(yt)*Q,z:Math.sin(yt)*Q,y:X?0:1.7+Math.random()*1.1+E/zt*1.3,v:0,rx:(Math.random()-.5)*.5,ry:Math.random()*6.3,rz:(Math.random()-.5)*.5,s:Gt*(.75+Math.random()*.5),b:0}),R.setColorAt(E,new be(St[E%St.length]))}F.inst=R,Jt(F,0)}function Zt(F){F.inst?.material.dispose(),F.inst?.dispose(),F.tops.clear(),F.inst=null,F.bits=[]}function Jt(F,Mt){if(!F.inst)return!1;let X=!1,j=Hh+.012;return F.bits.forEach((et,zt)=>{(et.y>0||et.v>0)&&(X=!0,et.v-=15*Mt,et.y+=et.v*Mt,et.ry+=Mt*5,et.y<=0&&(et.y=0,et.b++<2&&et.v<-1?et.v*=-.28:et.v=0));let St=Math.min(1,et.y);Et.compose(At.set(et.x,j+et.y,et.z),Xt.setFromEuler(ne.set(et.rx*(1+St*5),et.ry,et.rz*(1+St*5))),kt.setScalar(et.s)),F.inst.setMatrixAt(zt,Et)}),F.inst.instanceMatrix.needsUpdate=!0,X}let ut=[],lt=null,gt=0,Wt=-1,Tt=new be;function se(F){let Mt=k[F.i];lt={...F,t:0,phase:"go",c:Mt,second:Mt.level>.5},Tt.set(F.color),lt.second?(Mt.mix>.02&&Mt.u.uA.value.lerp(Mt.u.uB.value,.5),Mt.u.uB.value.copy(Tt),Mt.mix=0,Mt.u.uTwist.value=0,Zt(Mt)):(Mt.u.uA.value.copy(Tt),Mt.u.uMix.value=0,Mt.mix=0,Mt.u.uTwist.value=0),Y.color.copy(Tt).multiply(Tt).lerp(Tt,.55)}function qt(F){let Mt=(1+Math.min(ut.length,5)*.3)*l;F*=Mt,!lt&&ut.length&&se(ut.shift());let X=new W,j=lt?.c,et=0;if(lt){gt=0;let R=Lo(lt.i);X.set(R.x+1.72,1.55,R.z),et=lt.phase==="pour"?1.02:lt.phase==="go"?.55:.3}else gt+=F,X.copy(gt>.35?ht:it);let zt=1-Math.exp(-F*(lt?9:4.5));it.lerp(X,zt);let St=lt?0:Math.max(0,Math.sin(Math.min(1,gt)*Math.PI)*.02);q.position.copy(it),q.position.y+=St,vt+=(et-vt)*(1-Math.exp(-F*11)),z.rotation.z=vt,J.rotation.y=0;let Gt=it.distanceTo(X)>.012||Math.abs(et-vt)>.004;if(lt){Gt=!0,lt.t+=F,q.updateMatrixWorld(!0),ot.copy($),z.localToWorld(ot);let R=.06+Math.max(.03,j.level*Hh),E=lt.second?.7:1.05;if(lt.phase==="go"&&Math.hypot(it.x-X.x,it.z-X.z)<.07)lt.phase="pour",lt.t=0;else if(lt.phase==="pour"){let Q=lt.t-.1;if(Q>0){lt.rang||(lt.rang=!0,s("pour",E/Mt));let yt=Math.min(1,Q/.13),ft=Math.max(0,(Q-E)/.13),Ut=ot.y-(ot.y-R)*ft,Nt=ot.y-(ot.y-R)*yt,mt=.075+.008*Math.sin(lt.t*38);if(tt.visible=ft<1,tt.position.set(ot.x,(Ut+Nt)/2,ot.z),tt.scale.set(mt,Math.max(.01,Ut-Nt),mt),yt>=1&&ft<1){j.g.visible=!0,j.heat=1,j.rip=1;let dt=Math.min(1,(Q-.13)/E);lt.second?(j.mix=.5*dt,j.u.uTwist.value=dt*1.5):j.level=Math.max(j.level,dt)}ft>=1&&(j.level=1,lt.second&&(j.mix=.5),tt.visible=!1,lt.phase="done",lt.t=0,s("plop"),n.dispatchEvent(new CustomEvent("wax-poured",{detail:lt.i})))}}else lt.phase==="done"&&(ut.length||lt.t>.12)&&(lt=null)}return Gt||ut.length>0}h=F=>{let Mt=qt(F);k.forEach((j,et)=>{if(j.fly>=0){j.fly+=F*l;let zt=j.fly/.55;j.g.position.y=.06+Math.sin(Math.min(1,zt)*1.9)*2.3,j.g.rotation.set(zt*2.2,zt*1.6,zt*.8),j.g.scale.setScalar(Math.max(.001,1-Math.max(0,zt-.45)/.55)),Mt=!0,zt>=1&&(j.fly=-1,j.g.visible=!1,j.level=0,j.mix=0,j.lift.x=j.lift.v=0,j.g.rotation.set(0,0,0),j.g.scale.setScalar(1),j.g.position.y=.06,Zt(j));return}if(j.level>0){j.c.scale.y=Math.max(.03,j.level),j.heat>0&&lt?.c!==j&&(j.heat=Math.max(0,j.heat-F*.5*l),Mt=!0),j.rip>0&&(lt?.c!==j&&(j.rip=Math.max(0,j.rip-F*1.1*l)),j.u.uTime.value+=F,j.mix>0&&j.heat>.2&&(j.u.uTwist.value+=F*j.heat*.35),Mt=!0);let zt=j.heat*j.heat*(3-2*j.heat);j.u.uHeat.value=zt,j.u.uRip.value=j.rip,j.u.uMix.value=j.mix,j.m.roughness=.56-.46*zt,j.m.clearcoat=.15+.85*zt,j.m.clearcoatRoughness=.45-.4*zt}Ri(j.lift,et===Wt&&j.level===1&&!w?.1:0,F,240,17)&&(Mt=!0),j.g.position.y=.06+j.lift.x,Jt(j,F*l)&&(Mt=!0)});let X=w?0:P;return(Math.abs(v.x-X)>.001||Math.abs(v.v)>.01)&&(Mt=!0,v.v+=(w?1:-1)*15*(w?.6+(v.x-P):1)*F*l,v.x+=v.v*F,(w?v.x>=0:v.x<=P)&&(v.x=X,Math.abs(v.v)>.9?(v.v*=-.16,w&&!U&&(U=!0,s("snap"))):v.v=0),A.rotation.x=v.x,A.visible=w||v.x>P+.02),Mt};let pe=0;u=()=>{let F=g.aspect,Mt=Math.tan(g.fov*Math.PI/360),X=Math.max((F<1.1?6.3:8.2)/(2*Mt*F),5.7/(2*Mt)),j=pe===2?1.25:.9;g.position.set(0,.7+X*Math.sin(j),X*Math.cos(j)),g.lookAt(0,.55,-.05)};function me(F,Mt){let X=I.getContext("2d");e(X,I.width,I.height,F,Mt),C.needsUpdate=!0,f.touch()}let Se={pour:(F,Mt)=>{ut.push({i:F,color:Mt}),f.touch()},busy:()=>!!lt||ut.length>0,top:(F,Mt)=>{Bt(k[F],Mt),s("sprinkle"),f.touch()},pop:F=>{let Mt=k[F];Mt.level&&Mt.fly<0&&(Mt.fly=0,s("pop"),f.touch())},hover:F=>{F!==Wt&&(Wt=F,f.touch())},lid:F=>{w=F,F&&(A.visible=!0),U=!1,f.touch()},write:me,load(F){ut.length=0,lt=null,tt.visible=!1,k.forEach((Mt,X)=>{let j=F[X];Mt.fly=-1,Mt.g.rotation.set(0,0,0),Mt.g.scale.setScalar(1),Zt(Mt),Mt.heat=0,Mt.rip=0,Mt.g.visible=!!j,Mt.level=j?1:0,Mt.c.scale.y=1,Mt.mix=0,j&&(Mt.u.uA.value.set(j.colors[0]),j.colors[1]&&(Mt.u.uB.value.set(j.colors[1]),Mt.mix=.5,Mt.u.uTwist.value=1.9),j.top&&Bt(Mt,j.top,!0)),Mt.u.uMix.value=Mt.mix,Mt.u.uHeat.value=0,Mt.u.uRip.value=0,Mt.m.roughness=.56,Mt.m.clearcoat=.15,Mt.m.clearcoatRoughness=.45}),f.touch()},spots:()=>k.map((F,Mt)=>{let X=Lo(Mt),j=[],et=[];for(let[Gt,R]of[[-.72,-.72],[.72,-.72],[.72,.72],[-.72,.72]])for(let E of[.3,Ql]){let Q=new W(X.x+Gt,E,X.z+R).project(g);j.push(Q.x/2+.5),et.push(.5-Q.y/2)}let zt=Math.min(...j),St=Math.min(...et);return{x:zt,y:St,w:Math.max(...j)-zt,h:Math.max(...et)-St}}),snapshot(F,Mt,X=20,j=1){let et=q.visible;q.visible=!1,pe=j;let zt=f.photo(F,Mt,X);return pe=0,q.visible=et,f.size(),zt},size:f.size,dispose:f.dispose};return f.size(),k.forEach(F=>{F.g.visible=!0}),Se.ready=f.begin(),k.forEach(F=>{F.g.visible=F.level>0}),i?.(Se),Se}var rn=Uo(To());var We=.13,$i=7,Li=(n,t=1)=>n.map(([e,i])=>({X:Math.round(e*t*he),Y:Math.round(i*t*he)}));function Ki(n,t,e){let i=new rn.default.Clipper,s=new rn.default.Paths;return i.AddPaths(t,rn.default.PolyType.ptSubject,!0),e.length&&i.AddPaths(e,rn.default.PolyType.ptClip,!0),i.Execute(rn.default.ClipType[n],s,rn.default.PolyFillType.pftNonZero,rn.default.PolyFillType.pftNonZero),s}var Vy=n=>n.map(t=>rn.default.Clipper.Orientation(t)?t:[...t].reverse()),_r=n=>Ki("ctUnion",Vy(n),[]),tc=(n,t)=>t.length?Ki("ctDifference",n,_r(t)):n,Hy=n=>n.reduce((t,e)=>t+rn.default.Clipper.Area(e),0)/he/he,mi=n=>{let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let o of n)for(let l of o)t=Math.min(t,l.X),e=Math.max(e,l.X),i=Math.min(i,l.Y),s=Math.max(s,l.Y);return[t/he,e/he,i/he,s/he]},xr=(n,t)=>{let e=Math.cos(t.r||0),i=Math.sin(t.r||0);return n.map(s=>s.map(o=>({X:Math.round(o.X*e-o.Y*i+t.x*he),Y:Math.round(o.X*i+o.Y*e+t.y*he)})))};function ec(n,t){let e;if(n.type==="text"){let s=ws(t.fonts[n.font]||t.fonts.brush,n.text||" ");if(!s.length)return[];e=As(s.map(f=>Li(f,.0017)));let[o,l,h,u]=mi(e);e=e.map(f=>f.map(p=>({X:Math.round(p.X-(o+l)/2*he),Y:Math.round(p.Y-(h+u)/2*he)})))}else if(n.type==="shape"){let s=t.shapes[n.shape]||t.shapes.heart;e=tc(_r(s.add.map(o=>Li(o,.026))),s.cut.map(o=>Li(o,.026)))}else e=n.paths.map(s=>{let o=[];for(let l=0;l<s.length;l+=2)o.push({X:s[l]*10,Y:s[l+1]*10});return o});let i=n.s||1;return e=e.map(s=>s.map(o=>({X:Math.round(o.X*i*(n.flip?-1:1)),Y:Math.round(o.Y*i)}))),n.flip&&e.forEach(s=>s.reverse()),e}var Xh=n=>{let t=Vn(n,.13);return Ki("ctUnion",t,[]).filter(e=>rn.default.Clipper.Orientation(e)||Math.abs(rn.default.Clipper.Area(e))>.06*he*he)},Td=(n,t,e)=>{let i=0;for(let s of n)i+=rn.default.Clipper.PointInPolygon({X:Math.round(t*he),Y:Math.round(e*he)},s)?1:0;return i%2},Xy=(n,t,e)=>{let i=ws(n[t]||n.brush,e);if(!i.length)return 1;let s=i.flat().map(o=>o[0]);return(Math.max(...s)-Math.min(...s))*.0017};function Wy(n,t){let e=t.blanks[n.blank],i=(n.mm||e.mm)/$i,s=(n.base==="hug"?n.pieces:[]).map(f=>{let p=ec(f,t);return p.length?xr(p,f):null}).filter(Boolean),[o,l,h,u]=mi(nc(n,t,s).l);return[(l-o)*i,(u-h)*i]}function nc(n,t,e){let i=t.blanks[n.blank],s;if(n.base==="hug")s=e.length?Vn(Ki("ctUnion",Vn(_r(e.flat()),.55),[]).filter(b=>rn.default.Clipper.Orientation(b)),-.22):_r([Li(t.bases.circle[1][0],$i/200)]);else{let b=t.bases[n.base]||t.bases.heart,M=S=>Li(S,$i/100);s=tc(_r(b[1].map(M)),(b[2]||[]).map(M))}if(i.hang==="clock"){let[b,M,S,A]=mi(s),I=(b+M)/2,C=(S+A)/2,N=4.5*$i/(n.mm||i.mm),P=[];for(let v=0;v<32;v++)P.push([I+N*Math.cos(v/32*6.2832),C+N*Math.sin(v/32*6.2832)]);return{l:tc(s,[Li(P)]),hole:[I,C]}}if(i.hang==="reel"){let[b,M,,S]=mi(s);return{l:s,hole:[(b+M)/2,S]}}if(!i.hang)return{l:s,hole:null};let[o,l,h,u]=mi(s),f=(b,M)=>Td(s,b,M),p=0,g=u,m=(o+l)/2;for(p={bunny:-1.05,sitbunny:1.54}[n.base]??m;g>h&&!f(p,g);)g-=.03;let _=g;if(g-=.42,n.base==="hug"||!f(p-.3,g)||!f(p+.3,g)){g=_+.08;let b=[];for(let M=0;M<40;M++)b.push([p+.46*Math.cos(M/40*6.2832),g+.46*Math.sin(M/40*6.2832)]);s=Ki("ctUnion",s,[Li(b)])}let y=[];for(let b=0;b<32;b++)y.push([p+.17*Math.cos(b/32*6.2832),g+.17*Math.sin(b/32*6.2832)]);return{l:tc(s,[Li(y)]),hole:[p,g]}}function wd(n,t){let e=t.blanks[n.blank],i=h=>({...t.finish(h),dark:h==="walnut"}),s=[],o=[];n.pieces.forEach((h,u)=>{let f=ec(h,t);if(!f.length)return;let p=h.edge&&h.edge!=="none"?Xh(f):null,g=`${u+1} ${h.type==="text"?h.text:h.type==="shape"?t.shapes[h.shape].name:"drawing"}`;o.push(xr(p||f,h)),p&&s.push({n:`${g} edge, ${i(h.edge).n}`,f:i(h.edge),l:p,g:Vn(f,-.05)}),s.push({n:`${g}, ${i(h.fill).n}`,f:i(h.fill),l:f})});let l=nc(n,t,o);return s.unshift({n:"Board, "+i(n.fill).n,f:i(n.fill),l:l.l,g:o.flatMap(h=>Ki("ctIntersection",Vn(_r(h),-.05),l.l))}),{k:(n.mm||e.mm)/$i,parts:e.pair?[...s,...s.map(h=>({...h,n:h.n+" (second earring)"}))]:s}}function Yy(n,{lib:t,stage:e="#F3EDE6",onPick:i=()=>{},onEdit:s=()=>{},onStroke:o=()=>{},sound:l=()=>{},onReady:h,fixed:u}){let f=matchMedia("(prefers-reduced-motion: reduce)").matches,p=()=>!1,g=()=>{},m=gr(n,{bg:e,fov:26,reach:8.5,key:[-6,12,5],tick:B=>p(B),place:()=>g()}),{scene:_,cam:y,cv:b}=m,M=m.renderer.capabilities.getMaxAnisotropy();b.style.touchAction="none";let S=new ke,A=new ke;[S,A].forEach(B=>{B.rotation.x=-Math.PI/2,_.add(B)});let I={},C=B=>{let st=new Ti(B);return st.colorSpace=tn,st.wrapS=st.wrapT=zi,st.anisotropy=M,st},N={},P=()=>{let B=document.createElement("canvas");B.width=B.height=512;let st=B.getContext("2d");st.fillStyle="#DCDCDC",st.fillRect(0,0,512,512);for(let bt=0;bt<16e3;bt++){let Ft=150+Math.random()*105|0;st.fillStyle=`rgb(${Ft},${Ft},${Ft})`,st.fillRect(Math.random()*512,Math.random()*512,1.5+Math.random()*3,1.5+Math.random()*3)}return B};function v(B){if(N[B])return N[B];let st=t.finish(B),bt=te=>new Ve({roughness:.6,metalness:0,envMapIntensity:.8,...te}),Ft=(te,ue)=>I[te]||=ue(),Ht;if(st.k==="wood")Ht=bt({map:Ft("w"+B,()=>C(Ss(B==="walnut"?"walnut":"light"))),roughness:.74});else if(st.k==="pattern")Ht=bt({map:Ft(B,()=>C(Ms(st.p,1).color)),roughness:.66}),Ht.userData.wide=1;else if(st.k==="metal")Ht=bt({color:st.c,metalness:.82,roughness:.2,envMapIntensity:2.6});else if(st.k==="glitter"){let te=Ft("gl",()=>C(P()));Ht=bt({color:st.c,map:te,metalness:.25,roughness:.45,roughnessMap:te,bumpMap:te,bumpScale:1.2,envMapIntensity:1.7})}else st.k==="acrylic"?Ht=new Ve({color:st.c,transparent:!0,opacity:B==="clear"?.3:.62,roughness:.05,envMapIntensity:1.7}):Ht=bt({color:st.c,map:Ft("pg",()=>C(Eo()))});return N[B]=Ht}let w=new Ve({color:"#4A2C18",roughness:.85}),U=new Ve({color:"#D9B25C",metalness:1,roughness:.25}),O=new Ve({color:"#C9CDD0",metalness:1,roughness:.25}),k=new Ve({color:"#B58F5E",roughness:.95}),q=new Ve({color:"#211E1D",roughness:.5}),z=new Ve({color:"#D8DEE0",roughness:.2,transparent:!0,opacity:.75});function Y(B,st,bt){let Ft=new Dn(Ro(B),{depth:We-.04,bevelEnabled:!0,bevelThickness:.02,bevelSize:.016,bevelSegments:2,curveSegments:4}),Ht=v(st),te=Ft.attributes.position,ue=new Float32Array(te.count*2),[ge,Re]=Ht.userData.wide?[9.7,6.2]:t.finish(st).k==="wood"?[6,3]:[3,3];for(let Ze=0;Ze<te.count;Ze++)ue[Ze*2]=te.getX(Ze)/ge+.5,ue[Ze*2+1]=te.getY(Ze)/Re+.5;Ft.setAttribute("uv",new gn(ue,2)),Ft.translate(0,0,.02);let Ne=t.finish(st).k,Fe=new Ue(Ft,[Ht,Ne==="acrylic"||Ne==="metal"?Ht:w]);return Fe.castShadow=Fe.receiveShadow=!0,Fe.position.z=bt,Fe}let J=null,tt=[],$=null,ht="",it=null,ot=null,vt=null,Ct=[$i,$i],nt=[0,0],Z=null,xt=!1,Et=B=>tt.find(st=>st.d.id===B),Xt=B=>{B.traverse(st=>st.geometry?.dispose()),B.clear()};function At(B){Xt(B.g),B.l=ec(B.d,t),B.box=B.l.length?mi(B.l):[-.5,.5,-.5,.5],B.e=B.l.length&&B.d.edge&&B.d.edge!=="none"?Xh(B.l):null,B.l.length&&(B.e&&B.g.add(Y(B.e,B.d.edge,0)),B.g.add(Y(B.l,B.d.fill,B.e?We:0))),B.h=B.e?We*2:We,B.made=kt(B.d)}let kt=B=>JSON.stringify([B.type,B.text,B.font,B.shape,B.s,B.flip,B.fill,B.edge,B.paths?.length,B.paths?.[0]?.length]);function ne(){let B=tt.map(ge=>ge.l.length?xr(ge.e||ge.l,ge.d):[]);tt.forEach((ge,Re)=>{let Ne=We;for(let Fe=0;Fe<Re;Fe++)B[Re].length&&B[Fe].length&&Math.abs(Hy(Ki("ctIntersection",B[Re],B[Fe])))>.004&&(Ne=Math.max(Ne,tt[Fe].z+tt[Fe].h));ge.z=Ne});let st=JSON.stringify([J.blank,J.base,J.fill,J.base==="hug"?tt.map(ge=>[ge.made,ge.d.x,ge.d.y,ge.d.r]):0]);if(st===ht)return;ht=st;let bt=nc(J,t,B.filter(ge=>ge.length));$&&($.geometry.dispose(),S.remove($)),$=Y(bt.l,J.fill,0),S.add($),it&&(Xt(it),S.remove(it)),it=Bt(t.blanks[J.blank],bt),it&&S.add(it);let Ft=mi(bt.l),Ht={hook:1.9,ring:2.3,twine:2.2,chain:2.6,reel:1.9}[t.blanks[J.blank].hang]||0;Ct=[Ft[1]-Ft[0],Ft[3]-Ft[2]+Ht],nt=[(Ft[0]+Ft[1])/2,(Ft[2]+Ft[3]+Ht)/2];let te=t.blanks[J.blank].pair,ue=Ct[0]/2+.45;S.position.x=te?-ue-nt[0]:-nt[0],A.position.x=ue-nt[0],A.visible=!!te,S.position.z=A.position.z=nt[1],te&&(Ct[0]=Ct[0]*2+.9),g()}function Bt({hang:B,pegs:st},{l:bt,hole:Ft}){if(!Ft&&!st)return null;let Ht=new ke,te=(Re,Ne)=>{let Fe=new Ue(Re,Ne);return Fe.castShadow=Fe.receiveShadow=!0,Ht.add(Fe),Fe},ue=(Re,Ne,Fe,Ze=60)=>te(new li(new Kn(Re.map(Hn=>new W(...Hn))),Ze,Ne,8),Fe);if(st){let[Re,Ne,Fe,Ze]=mi(bt),Hn=Un=>{let Xe=Fe;for(;Xe<Ze&&!Td(bt,Un,Xe);)Xe+=.04;return Xe},Xn=(Ne-Re)*.78;for(let Un=0;Un<st;Un++){let Xe=(Re+Ne)/2-Xn/2+Xn*Un/(st-1),Je=Hn(Xe)+.42,Es=te(new In(.12,.12,.05,20),U);Es.rotation.x=Math.PI/2,Es.position.set(Xe,Je,We+.02),ue([[Xe,Je,We],[Xe,Je,We+.3],[Xe,Je-.16,We+.4],[Xe,Je-.36,We+.42],[Xe,Je-.46,We+.56],[Xe,Je-.36,We+.7],[Xe,Je-.24,We+.72]],.04,U,30)}}if(!Ft)return Ht;let ge=new ke;return ge.position.set(Ft[0],Ft[1],0),Zt(B,ge),Ht.add(ge),Ht}function Zt(B,st){let bt=(te,ue)=>{let ge=new Ue(te,ue);return ge.castShadow=ge.receiveShadow=!0,st.add(ge),ge},Ft=(te,ue,ge,Re=60)=>bt(new li(new Kn(te.map(Ne=>new W(...Ne))),Re,ue,8),ge),Ht=(te,ue,ge,Re,Ne)=>{let Fe=bt(new ir(ue,ge,12,48),Re);Fe.position.set(0,te,We*.7),Fe.rotation.x=Ne};if(B==="hook")Ht(.24,.27,.035,U,.55),Ft([[0,.5,.16],[0,.95,.16],[.12,1.35,.16],[.42,1.5,.16],[.68,1.28,.14],[.72,.8,.1],[.7,.35,.06]],.032,U),bt(new Sn(.09,16,12),U).position.set(0,.72,.16);else if(B==="ring")Ht(.26,.3,.05,O,.55),Ht(.72,.26,.045,O,-.5),Ht(1.5,.72,.07,O,.12);else if(B==="chain"){Ht(.2,.24,.035,U,.55);for(let te of[-1,1])for(let ue=0;ue<17;ue++){let ge=ue/16,Re=bt(new ir(.085,.022,8,18),U);Re.scale.set(1,1.35,1),Re.position.set(te*(.05+1.5*ge+.5*ge*ge),.5+2*ge-.1*ge*ge,.09),Re.rotation.set(0,ue%2?1.1:.2,-te*(.65+.15*ge))}}else if(B==="reel"){let te=bt(new In(1.15,1.15,.12,48),q);te.rotation.x=Math.PI/2,te.position.set(0,.15,-.07);let ue=new $n(.5,.8,.06);bt(ue,z).position.set(0,1.5,-.05);let Re=bt(new In(.09,.09,.06,20),O);Re.rotation.x=Math.PI/2,Re.position.set(0,1.65,.01)}else if(B==="clock"){let te=(ge,Re,Ne,Fe)=>{let Ze=bt(new $n(Re,ge,.035),q);Ze.position.set(Math.sin(Ne)*(ge/2-.22),Math.cos(Ne)*(ge/2-.22),Fe),Ze.rotation.z=-Ne};te(1.75,.17,-.98,We*3.4),te(2.6,.11,1.05,We*3.8);let ue=bt(new In(.16,.16,We*4,24),q);ue.rotation.x=Math.PI/2,ue.position.z=We*2.2}else{for(let te of[-1,1])Ft([[0,-.02,.02],[.1*te,.25,.2],[.42*te,1,.1],[.3*te,1.75,.07],[0,2.05,.08+te*.02]],.05,k);for(let te=0;te<2;te++)bt(new Sn(.17,20,16),v("wood")).position.set(0,.34+te*.3,.2)}return st}function Jt(){A.visible&&((xt||A.children.length!==S.children.length)&&(A.clear(),S.children.forEach(B=>A.add(B.clone(!0))),xt=!1),S.children.forEach((B,st)=>{A.children[st].position.copy(B.position),A.children[st].quaternion.copy(B.quaternion),A.children[st].scale.copy(B.scale)}))}function ut(B,st){let bt=tt;J=B,tt=B.pieces.map(Ft=>{let Ht=bt.find(ue=>ue.d.id===Ft.id),te=!Ht;return Ht||(Ht={g:new ke,z:We,lift:{x:st||f?0:1.6,v:0},wx:{x:0,v:0},wy:{x:0,v:0}}),Ht.d=Ft,te&&S.add(Ht.g),Ht.made!==kt(Ft)&&At(Ht),Ht}),bt.filter(Ft=>!tt.includes(Ft)).forEach(Ft=>{Xt(Ft.g),S.remove(Ft.g)}),ot&&!Et(ot)&&(ot=null),vt&&!tt.includes(vt.p)&&(vt=null),ne(),tt.forEach(Ft=>{Ft.at||=Ft.z}),xt=!0,m.touch()}let lt={x:0,y:.36},gt={x:0,y:.36},Wt=1;g=()=>{let B=Math.tan(y.fov*Math.PI/360),st=Math.max((Ct[0]+1.2)/(2*B*y.aspect),(Ct[1]+1.3)/(2*B))/Wt+.6,bt=Math.max(.015,lt.y);y.position.set(st*Math.sin(bt)*Math.sin(lt.x),st*Math.cos(bt),st*Math.sin(bt)*Math.cos(lt.x)),y.lookAt(0,0,0)},p=B=>{let st=!1,bt=1-Math.exp(-B*9);for(let Ht of["x","y"]){let te=gt[Ht]-lt[Ht];Math.abs(te)>8e-4&&(lt[Ht]+=te*bt,st=!0)}st&&g();let Ft=!1;return tt.forEach(Ht=>{let te=vt?.p===Ht;Ri(Ht.lift,te?.5:0,B,260,te?22:17)&&(Ft=!0),Ht.lift.x<0&&(Ht.lift.x=0,Ht.lift.v<-1.2&&!Ht.quiet&&l("click"),Ht.lift.v*=-.25);let ue=Ht.z-Ht.at;Math.abs(ue)>.001&&(Ht.at+=ue*bt*1.4,Ft=!0),Ri(Ht.wx,0,B,170,13)&&(Ft=!0),Ri(Ht.wy,0,B,170,13)&&(Ft=!0),Ht.g.position.set(Ht.d.x,Ht.d.y,Ht.at+Ht.lift.x+.002),Ht.g.rotation.set(Ht.wx.x,Ht.wy.x,Ht.d.r||0,"XYZ")}),(vt||Ut||Q)&&(Ft=!0),Jt(),X(),Ft?2:st?1:0};let Tt=document.createElement("div");Tt.className="bd-ov",Tt.innerHTML='<svg aria-hidden="true"><polygon/></svg><button type="button" class="bd-turn" aria-label="Turn and resize. Drag it."><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5"/></svg></button><button type="button" class="bd-del" aria-label="Remove this piece"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><canvas aria-hidden="true"></canvas>',Tt.hidden=!1,n.append(Tt);let se=Tt.querySelector("polygon"),qt=Tt.querySelector(".bd-turn"),pe=Tt.querySelector(".bd-del"),me=Tt.querySelector("canvas"),Se=new W,F=0,Mt=(B,st,bt)=>(Se.set(B,st,bt),(F?A:S).updateWorldMatrix(!0,!1),Se.applyMatrix4((F?A:S).matrixWorld).project(y),[(Se.x/2+.5)*n.clientWidth,(.5-Se.y/2)*n.clientHeight]);function X(){let B=ot&&Et(ot);if(Tt.classList.toggle("on",!!B),!B)return;let st=.16,[bt,Ft,Ht,te]=B.box,ue=Math.cos(B.d.r||0),ge=Math.sin(B.d.r||0),Re=B.at+B.h+B.lift.x,Ne=[[bt-st,te+st],[Ft+st,te+st],[Ft+st,Ht-st],[bt-st,Ht-st]].map(([Xe,Je])=>Mt(B.d.x+Xe*ue-Je*ge,B.d.y+Xe*ge+Je*ue,Re));se.setAttribute("points",Ne.map(Xe=>Xe.map(Je=>Je.toFixed(1)).join()).join(" "));let Fe=([Xe,Je])=>[Math.max(20,Math.min(n.clientWidth-20,Xe)),Math.max(20,Math.min(n.clientHeight-20,Je))],[Ze,Hn]=Fe(Ne[1]),[Xn,Un]=Fe(Ne[0]);qt.style.transform=`translate(${Ze}px,${Hn}px)`,pe.style.transform=`translate(${Xn}px,${Un}px)`}let j=new ao,et=new Pt,zt=new mn(new W(0,1,0),0),St=new W,Gt=B=>{let st=b.getBoundingClientRect();et.set((B.clientX-st.left)/st.width*2-1,1-(B.clientY-st.top)/st.height*2),j.setFromCamera(et,y)},R=(B,st)=>{if(Gt(B),zt.constant=-st,!j.ray.intersectPlane(zt,St))return null;let bt=F?A:S;return[St.x-bt.position.x,-(St.z-bt.position.z)]},E=new Map,Q=null,yt=null,ft=null,Ut=null,Nt=!1;function mt(B){if(u)return null;Gt(B);for(let[st,bt]of[[0,S],[1,A]]){if(!bt.visible)continue;let Ft=[];tt.forEach((te,ue)=>{(st?bt.children[S.children.indexOf(te.g)]:te.g)?.children.forEach(Re=>{Re.userData.p=ue,Ft.push(Re)})});let Ht=j.intersectObjects(Ft,!1)[0];if(Ht)return F=st,tt[Ht.object.userData.p]}return null}let dt=B=>{ot=B,X(),m.wake()};function Vt(B){if(B.button)return;if(b.setPointerCapture?.(B.pointerId),E.set(B.pointerId,B),Z){F=0;let bt=R(B,We);bt&&(A.visible&&bt[0]>Ct[0]/4+.5&&(F=1),ft=[R(B,We)],Ot());return}if(E.size===2&&ot){let bt=Et(ot),[Ft,Ht]=[...E.values()];vt=null,Q={p:bt,d:Math.hypot(Ft.clientX-Ht.clientX,Ft.clientY-Ht.clientY),a:Math.atan2(Ht.clientY-Ft.clientY,Ht.clientX-Ft.clientX),s:bt.d.s,r:bt.d.r||0};return}let st=mt(B);if(Nt=!1,st){let bt=st.at+st.h,Ft=R(B,bt);vt={p:st,z:bt,dx:st.d.x-Ft[0],dy:st.d.y-Ft[1],x:st.d.x,y:st.d.y},ot!==st.d.id&&(ot=st.d.id,i(st.d.id)),b.classList.add("grab"),m.wake()}else yt={x:B.clientX,y:B.clientY,a:gt.x,b:gt.y}}function ie(B){if(E.has(B.pointerId)&&E.set(B.pointerId,B),ft){let st=R(B,We),bt=ft[ft.length-1];st&&Math.hypot(st[0]-bt[0],st[1]-bt[1])>.04&&(ft.push(st),Ot());return}if(Q&&E.size===2){let[st,bt]=[...E.values()],Ft=Math.hypot(st.clientX-bt.clientX,st.clientY-bt.clientY),Ht=Math.atan2(bt.clientY-st.clientY,bt.clientX-st.clientX);Lt(Q.p,Q.s*Ft/Q.d,Q.r-(Ht-Q.a));return}if(vt){let st=R(B,vt.z);if(!st)return;let bt=st[0]+vt.dx,Ft=st[1]+vt.dy;if(!Nt&&Math.hypot(bt-vt.x,Ft-vt.y)<.06)return;Nt=!0;let Ht=5;bt=Math.max(-Ht,Math.min(Ht,bt)),Ft=Math.max(-Ht,Math.min(Ht,Ft));let te=Math.abs(bt)<.09;te&&!vt.snap&&l("tick"),vt.snap=te,te&&(bt=0);let ue=vt.p;ue.wy.v+=(bt-ue.d.x)*5,ue.wx.v-=(Ft-ue.d.y)*5,ue.wy.v=Math.max(-5,Math.min(5,ue.wy.v)),ue.wx.v=Math.max(-5,Math.min(5,ue.wx.v)),ue.d.x=bt,ue.d.y=Ft,m.wake();return}yt&&(!Nt&&Math.hypot(B.clientX-yt.x,B.clientY-yt.y)>5&&(Nt=!0),gt.x=Math.max(-1.3,Math.min(1.3,yt.a-(B.clientX-yt.x)*.006)),gt.y=Math.max(0,Math.min(1.15,yt.b-(B.clientY-yt.y)*.005)),m.wake())}function V(B){if(E.delete(B.pointerId),b.classList.remove("grab"),ft){let st=ft;ft=null,Ot(),o(st);return}if(Q){Q=null,Yt(),_t();return}if(vt){let st=vt;vt=null,Nt&&(ne(),_t()),m.wake();return}yt&&!Nt&&B.type==="pointerup"&&(ot=null,i(null),X(),m.wake()),yt=null}let _t=()=>{tt.forEach(B=>{for(let st of["x","y","r","s"])B.d[st]&&(B.d[st]=Math.round(B.d[st]*1e3)/1e3)}),s(J)};function Lt(B,st,bt){st=Math.max(.25,Math.min(3.4,st));let Ft=Math.round(bt/(Math.PI/12))*(Math.PI/12);Math.abs(bt-Ft)<.05&&(bt=Ft);let Ht=st/(B.cut||=B.d.s);B.g.scale.set(Ht,Ht,1);let te=st/B.d.s;B.box=B.box.map(ue=>ue*te),B.d.s=st,B.d.r=bt,m.wake()}function Yt(){tt.forEach(B=>{B.cut&&(B.cut=0,B.g.scale.set(1,1,1),At(B))}),xt=!0,ne(),m.wake()}b.addEventListener("pointerdown",Vt),b.addEventListener("pointermove",ie),b.addEventListener("pointerup",V),b.addEventListener("pointercancel",V);let $t=B=>{B.pointerType==="mouse"&&!E.size&&(b.style.cursor=Z?"crosshair":mt(B)?"move":"grab")},Kt=0;b.addEventListener("pointermove",B=>{Kt||(Kt=setTimeout(()=>{Kt=0,$t(B)},120))}),qt.addEventListener("pointerdown",B=>{let st=Et(ot);if(!st)return;B.preventDefault(),qt.setPointerCapture(B.pointerId);let bt=R(B,st.at+st.h),Ft=bt[0]-st.d.x,Ht=bt[1]-st.d.y;Ut={p:st,d:Math.hypot(Ft,Ht)||.1,a:Math.atan2(Ht,Ft),s:st.d.s,r:st.d.r||0}}),qt.addEventListener("pointermove",B=>{if(!Ut)return;let st=Ut.p,bt=R(B,st.at+st.h),Ft=bt[0]-st.d.x,Ht=bt[1]-st.d.y;Lt(st,Ut.s*Math.hypot(Ft,Ht)/Ut.d,Ut.r+Math.atan2(Ht,Ft)-Ut.a)});let de=()=>{Ut&&(Ut=null,Yt(),_t(),l("click"))};qt.addEventListener("pointerup",de),qt.addEventListener("pointercancel",de),pe.addEventListener("click",()=>{let B=ot;B&&(J.pieces=J.pieces.filter(st=>st.id!==B),ot=null,l("pop"),ut(J),s(J),i(null))});function Ot(){let B=n.clientWidth,st=n.clientHeight,bt=Math.min(2,devicePixelRatio||1);me.width!==B*bt&&(me.width=B*bt,me.height=st*bt);let Ft=me.getContext("2d");if(Ft.setTransform(bt,0,0,bt,0,0),Ft.clearRect(0,0,B,st),!ft)return;let Ht=Mt(0,0,We),te=Mt(1,0,We);if(Ft.lineWidth=Math.max(2,(te[0]-Ht[0])*Z.w),Ft.lineCap=Ft.lineJoin="round",Ft.strokeStyle=Z.color,Ft.beginPath(),ft.forEach((ue,ge)=>{let Re=Mt(ue[0],ue[1],We);ge?Ft.lineTo(...Re):Ft.moveTo(Re[0],Re[1]+.01)}),ft.length===1){let ue=Mt(ft[0][0],ft[0][1],We);Ft.lineTo(ue[0]+.1,ue[1])}Ft.stroke()}let Ae=new ResizeObserver(()=>requestAnimationFrame(X));Ae.observe(n);let oe={load:ut,select:dt,get picked(){return ot},recut:()=>{Yt()},pen:B=>{Z=B,b.style.cursor=B?"crosshair":"",B&&(gt.x=0,gt.y=.02,dt(null))},nudge(B,st){let bt=Et(ot);bt&&(bt.d.x+=B,bt.d.y+=st,ne(),_t(),m.wake())},spin(B,st){let bt=Et(ot);bt&&Lt(bt,st??bt.d.s,B??bt.d.r??0)},settle(){Yt(),_t()},view:B=>{[gt.x,gt.y]={top:[0,.02],front:[0,.36],tilt:[-.62,.98]}[B],f&&(Object.assign(lt,gt),g()),m.wake()},zoom:B=>{Wt=Math.max(.8,Math.min(2.2,Wt*B)),g(),m.wake()},snapshot(B,st,bt=16){let Ft=[lt.x,lt.y,Wt];lt.x=-.12,lt.y=.36,Wt=1,tt.forEach(te=>{te.lift.x=0,te.at=te.z,te.g.position.set(te.d.x,te.d.y,te.z+.002),te.g.rotation.set(0,0,te.d.r||0)}),Jt();let Ht=m.photo(B,st,bt);return[lt.x,lt.y,Wt]=Ft,m.size(),Ht},dispose(){Ae.disconnect(),clearTimeout(Kt),Object.values(I).forEach(B=>B.dispose()),m.dispose(),Tt.remove()}};return m.size(),oe.ready=m.begin(),h?.(oe),oe}function qy(n,t){let e=new rn.default.ClipperOffset(2,6),i=new rn.default.Paths;n.forEach(g=>e.AddPath(Li(g.length>1?g:[g[0],[g[0][0]+.01,g[0][1]]]),rn.default.JoinType.jtRound,rn.default.EndType.etOpenRound)),e.Execute(i,t/2*he);let s=Ki("ctUnion",i,[]),[o,l,h,u]=mi(s),f=(o+l)/2,p=(h+u)/2;return{x:f,y:p,paths:s.map(g=>g.flatMap(m=>[Math.round((m.X-f*he)/10),Math.round((m.Y-p*he)/10)]))}}function Zy(n,t,e){let i=t.blanks[n.blank],s=(n.mm||i.mm)/$i,o=_=>t.finish(_),l=[],h=[];for(let _ of n.pieces){let y=ec(_,t);if(!y.length)continue;let b=_.edge&&_.edge!=="none"?Xh(y):null;b&&h.push([xr(b,_),o(_.edge)]),h.push([xr(y,_),o(_.fill)]),l.push(xr(b||y,_))}e||h.unshift([nc(n,t,l).l,o(n.fill)]);let[u,f,p,g]=mi(h.flatMap(_=>_[0])),m=_=>+_.toFixed(2);return{w:m((f-u)*s),h:m((g-p)*s),list:h.map(([_,y])=>({f:y,d:_.map(b=>"M"+b.map(M=>`${m((M.X/he-u)*s)} ${m((g-M.Y/he)*s)}`).join("L")+"Z").join("")}))}}var on=Uo(To());var pn=Uo(To());var Id=[300,284],Yh=[426,312],Ad=4,Jy=.6,Qi=n=>+n.toFixed(2),Rd=n=>["metal","glitter","acrylic"].includes(n.k),ts=n=>{let t=1e12,e=-1e12,i=1e12,s=-1e12;for(let o of n)for(let l of o)t=Math.min(t,l.X),e=Math.max(e,l.X),i=Math.min(i,l.Y),s=Math.max(s,l.Y);return[t/he,e/he,i/he,s/he]},yr=(n,t,e)=>{let i=new pn.default.Clipper,s=new pn.default.Paths;return i.AddPaths(t,pn.default.PolyType.ptSubject,!0),i.AddPaths(e,pn.default.PolyType.ptClip,!0),i.Execute(pn.default.ClipType[n],s,pn.default.PolyFillType.pftNonZero,pn.default.PolyFillType.pftNonZero),s},qh=n=>Math.abs(n.reduce((t,e)=>t+pn.default.Clipper.Area(e),0)),gi=n=>n.map(t=>t.map(e=>({X:-e.Y,Y:e.X}))),No=14,Wh=4,Di=6.5;function $y(n,t,e){let i=No-Di,s=Math.asin(Wh/Di),o=[[n-Wh*.9,t]];for(let l=0;l<=26;l++){let h=-Math.PI/2-s-(Math.PI*2-s*2)*l/26;o.push([n+Di*Math.cos(h),t+i+Di*Math.sin(h)])}return o.push([n+Wh*.9,t]),o.map(([l,h])=>({X:Math.round(n*e+(l-n)*e),Y:Math.round(t*e+(h-t)*e)}))}var ji=Math.round,$h=(n,t,e,i,s)=>[[n,e],[t,e],[t,i],[n,i]].map(([o,l])=>({X:ji(o*s),Y:ji(l*s)})),oc=(n,t)=>ts(n).map(e=>e*he/t),Ld=(n,t,e)=>{let[i,s]=oc(n,e);return yr("ctIntersection",n,[$h(i-1,s+1,t-2/e,t+2/e,e)]).map(o=>o.map(l=>l.X/e)).map(o=>[Math.min(...o),Math.max(...o)]).sort((o,l)=>o[0]-l[0])};function Zh(n,t,e,i){let s=[];for(let[o,l]of Ld(n,t,e)){let h=l-o;if(h<Di*2+8)continue;let u=Math.max(1,ji(h/90));for(let f=0;f<u;f++)for(let p of[0,12,-12,24,-24,36,-36]){let g=o+h*(f+.5)/u+p,m=[$h(g-Di-3.5,g+Di+3.5,t-3,t+No+3.5,e)];if(!(i.some(_=>Math.abs(_-g)<Di+6)||s.some(_=>Math.abs(_-g)<Di*2+8)||qh(yr("ctDifference",m,n))>.002*qh(m))){s.push(g);break}}}return s.sort((o,l)=>o-l)}function Ed(n,t,e,i){let[s,o,l,h]=oc(n,e),u=ji(t*e),f=ji((s-50)*e),p=ji((o+50)*e),g=[{X:f,Y:u},...i.flatMap(m=>$y(m,t,e).map((_,y,b)=>y===0||y===b.length-1?{X:_.X,Y:u}:_)),{X:p,Y:u}];return[l-50,h+50].map(m=>{let _=[...g,{X:p,Y:ji(m*e)},{X:f,Y:ji(m*e)}];return yr("ctIntersection",n,[pn.default.Clipper.Orientation(_)?_:_.reverse()])})}var Ky=(n,t)=>n<=t+.01?1:1+Math.ceil((n-t)/(t-No)-.001);function Pd(n,t,e){let[,,i,s]=oc(n,e),o=Ky(s-i,t),l=[],h=i;for(let u=1;u<o;u++){let f=h+t-No,p=Math.max(h+20,s-t-(o-1-u)*(t-No)),g=Math.max(p,Math.min(f,i+(s-i)*u/o));if(!Zh(n,g,e,[]).length){let m=1e9;for(let _=0;_<=30;_++){let y=p+(f-p)*_/30,b=Ld(n,y,e).reduce((M,[S,A])=>M+A-S,0)+Math.abs(y-g)*.02;b<m&&(m=b,g=y)}}l.push(g),h=g}return l}function ic(n,t,e,i){let s=Pd(n,e,i),[o,l,h,u]=oc(n,i),f=[h-1,...s,u+1],p=f.slice(1).map((_,y)=>Pd(gi(yr("ctIntersection",n,[$h(o-1,l+1,f[y],_,i)])),t,i)),g=n,m=[];return s.forEach((_,y)=>{let[b,M]=Ed(g,_,i,Zh(g,_,i,[...p[y],...p[y+1]]));m.push(b),g=M}),m.push(g),m.flatMap((_,y)=>{let b=gi(_),M=[];for(let S of p[y]){let[A,I]=Ed(b,S,i,Zh(b,S,i,[]));M.push(A),b=I}return[...M,b].map(Jh)})}var Jh=n=>gi(gi(gi(n)));function Dd(n,t,e){let i=he/t,[s,o,l,h]=ts(n).map(m=>m*t);if(o-s<=e[0]+.01&&h-l<=e[1]+.01)return null;if(o-s<=e[1]+.01&&h-l<=e[0]+.01)return{turn:1,list:[gi(n)]};let u=gi(n),[f,p]=e;return[[0,ic(n,f,p,i)],[0,ic(u,p,f,i).map(Jh)],[1,ic(u,f,p,i)],[1,ic(gi(u),p,f,i).map(Jh)]].map(([m,_])=>({turn:m,list:_.filter(y=>qh(y)>4*i*i)})).reduce((m,_)=>_.list.length<m.list.length?_:m)}function jy(n,t,e){let i=new pn.default.PolyTree,s=new pn.default.Clipper,o=[];s.AddPaths(n,pn.default.PolyType.ptSubject,!0),s.Execute(pn.default.ClipType.ctUnion,i,pn.default.PolyFillType.pftNonZero,pn.default.PolyFillType.pftNonZero);let l=A=>{for(let I of A.Childs())o.push([I.Contour(),...I.Childs().map(C=>C.Contour())]),I.Childs().forEach(l)};if(l(i),o.length<2)return[n];let[h,u,f,p]=ts(n),g=u-h>=p-f,m=A=>{let I=ts(A);return g?I[0]:-I[3]},_=A=>{let I=ts(A),C=(I[1]-I[0])*t,N=(I[3]-I[2])*t;return C<=e[0]&&N<=e[1]||C<=e[1]&&N<=e[0]};o.sort((A,I)=>m(A)-m(I));let y=o.map(A=>ts(A)),b=A=>A?g?y[A][0]-Math.max(...y.slice(0,A).map(I=>I[1])):Math.min(...y.slice(0,A).map(I=>I[2]))-y[A][3]:0,M=[[0,0,-1]];for(let A=1;A<=o.length;A++){M[A]=[1e9,0,A-1];for(let I=A-1;I>=0&&!(I<A-1&&!_(o.slice(I,A).flat()));I--){let C=M[I][0]+1,N=M[I][1]+b(I)*t;(C<M[A][0]||C===M[A][0]&&N>M[A][1])&&(M[A]=[C,N,I])}}let S=[];for(let A=o.length;A>0;A=M[A][2])S.unshift(o.slice(M[A][2],A).flat());return S}var Qy=(n,t,e)=>{let i=e||Rd(n.f)||n.f.k==="wood"&&!n.f.dark&&!n.g?.length&&!n.art?Yh:Id;if(!Dd(n.l,t,i))return[n];let s=jy(n.l,t,i);return s.flatMap((o,l)=>tv({...n,l:o,n:s.length>1?`${n.n} (part ${l+1} of ${s.length})`:n.n},t,i))},tv=(n,t,e)=>{let i=Dd(n.l,t,e);if(!i)return[n];let s=n.g?.length?i.turn?gi(n.g):n.g:[],o=n.art?.map(l=>({...l,l:i.turn?gi(l.l):l.l}));return i.list.map((l,h)=>({...n,l,g:s.length?yr("ctIntersection",s,l):[],turned:i.turn,...o?{art:o.map(u=>({...u,l:yr("ctIntersection",u.l,l)})).filter(u=>u.l.length)}:{},n:i.list.length>1?`${n.n} (puzzle piece ${h+1} of ${i.list.length})`:n.n,puzzle:i.list.length>1}))};function Cd(n,t,e){let i=new Map,s=e?Yh:Id;for(let l of n){let h=ts(l.l),u={...l,o:h,w:(h[1]-h[0])*t,h:(h[3]-h[2])*t},f=Rd(l.f)?l.f.n:"";i.has(f)||i.set(f,[]),i.get(f).push(u)}let o=[];for(let[l,h]of i){let u=l?Yh:s,f=Math.max(u[0],...h.map(M=>M.w)),p=Math.max(u[1],...h.map(M=>M.h)),g=null,m=0,_=0,y=0,b=()=>{g={mat:l,parts:[],w:0,h:0},o.push(g),m=_=y=0};b();for(let M of h)m&&m+M.w>f+.01&&(m=0,_+=y+Ad,y=0),_&&_+M.h>p+.01&&b(),g.parts.push({...M,x:m,y:_}),g.w=Math.max(g.w,m+M.w),g.h=Math.max(g.h,_+M.h),m+=M.w+Ad,y=Math.max(y,M.h)}return o}var sc=96/25.4,rc=(n,t,e)=>n.map(i=>"M"+i.map(s=>`${Qi(((s.X/he-t.o[0])*e+t.x)*sc)} ${Qi(((t.o[3]-s.Y/he)*e+t.y)*sc)}`).join("L")+"Z").join(""),ev=(n,t,e)=>`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${Qi(n.w)}mm" height="${Qi(n.h)}mm" viewBox="0 0 ${Qi(n.w*sc)} ${Qi(n.h*sc)}">
${n.parts.map(i=>{let s=i.n.replace(/[&<>"]/g,"");return`<g id="${s.replace(/[^\w]+/g,"-")}"><title>${s}</title>${e&&i.g?.length?`<path fill="none" stroke="#0000FF" stroke-width="0.38" d="${rc(i.g,i,t)}"/>`:""}<path fill="none" stroke="#FF0000" stroke-width="0.38" d="${rc(i.l,i,t)}"/></g>
`}).join("")}</svg>
`;function nv(n,t){let e=Math.min(11.811023622047244,9e3/Math.max(n.w,n.h),Math.sqrt(4e7/(n.w*n.h))),i=document.createElement("canvas");i.width=Math.round(n.w*e),i.height=Math.round(n.h*e);let s=i.getContext("2d"),o=!1;s.scale(i.width/n.w,i.height/n.h),s.lineJoin="round";for(let l of n.parts.flatMap(h=>[h,...(h.art||[]).map(u=>({...h,f:u.f,l:u.l,g:null,thin:1}))])){let h=l,u=h.f;if(!(u.k==="wood"&&!u.dark)){o=!0;let p=u.c,g=u.k==="pattern"?Ms(u.p,!h.tile).color:u.k==="wood"?Ss("walnut"):null;if(g){let[_,y]=h.tile||(u.k==="wood"?[6,3]:[9.7,6.2]);p=s.createPattern(g,"repeat");let b=new DOMMatrix([1,0,0,1,h.x-h.o[0]*t,h.y+h.o[3]*t]);h.turned&&b.rotateSelf(-90),p.setTransform(b.translateSelf(-_*t/2,-y*t/2).scaleSelf(_*t/g.width,y*t/g.height))}let m=new Path2D(rc(h.l,h,t));s.fillStyle=s.strokeStyle=p,s.lineWidth=Jy*2,s.fill(m,"evenodd"),h.thin||s.stroke(m)}h.g?.length&&(o=!0,s.strokeStyle="#8A7A6C",s.lineWidth=.25,s.stroke(new Path2D(rc(h.g,h,t))))}return o?{canvas:i,dpi:i.width/n.w*25.4}:null}var iv=(n,t,e)=>{let i=n.flatMap(h=>Qy(h,t,e)),s=h=>{let u=ts(h.l);return u[3]-u[2]},o=Cd(i,t,e),l=Cd([...i].sort((h,u)=>s(u)-s(h)),t,e);return l.length<o.length?l:o},Kh=(n,t,e)=>iv(n,t,e).map(i=>({w:Qi(i.w),h:Qi(i.h),mat:i.mat,puzzle:i.parts.some(s=>s.puzzle),svg:ev(i,t,e),print:()=>i.mat||e?null:nv(i,t)})),sv=(n,t)=>{let{parts:e,k:i}=wd(n,t);return Kh(e,i,n.kit)},Nd=n=>Kh(n,1),rv=(n,t,e,i)=>{let{parts:s,k:o}=Md(n,t,e,i);return Kh(s,o)};var es=(n,t,e)=>{let i=new on.default.Clipper,s=new on.default.Paths;return i.AddPaths(t,on.default.PolyType.ptSubject,!0),e.length&&i.AddPaths(e,on.default.PolyType.ptClip,!0),i.Execute(on.default.ClipType[n],s,on.default.PolyFillType.pftNonZero,on.default.PolyFillType.pftNonZero),s},Mr=n=>{let t=1e12,e=-1e12,i=1e12,s=-1e12;for(let o of n)for(let l of o)t=Math.min(t,l.X),e=Math.max(e,l.X),i=Math.min(i,l.Y),s=Math.max(s,l.Y);return[t/he,e/he,i/he,s/he]},vr=n=>n.filter(t=>on.default.Clipper.Orientation(t)),ac=(n,t,e,i=48)=>Array.from({length:i},(s,o)=>({X:Math.round((n+e*Math.cos(o/i*Math.PI*2))*he),Y:Math.round((t+e*Math.sin(o/i*Math.PI*2))*he)})),Fd=n=>n.map(([t,e])=>({X:Math.round(t*he),Y:Math.round(e*he)})),lc=n=>vr(n).length,ov=n=>on.default.Clipper.CleanPolygons(n,40).filter(t=>t.length>2),Ni=(n,t)=>{let e=new on.default.ClipperOffset(2,30),i=new on.default.Paths;return e.AddPaths(n,on.default.JoinType.jtRound,on.default.EndType.etClosedPolygon),e.Execute(i,t*he),ov(i)};function av(n,t){let e=n.lines.filter(o=>o.text.trim()).map(o=>{let l=t[o.font]||t.brush,h=[],u=0;if(n.space)for(let p of o.text){let g=ws(l,p),m=l[p]?.a||0;g.forEach(_=>h.push(_.map(([y,b])=>[y+u,b]))),u+=m+n.space*1e3}else h.push(...ws(l,o.text));let f=o.s||1;return h.length?As(h.map(p=>p.map(([g,m])=>({X:Math.round(g*f*10),Y:Math.round(m*f*10)})))):null}).filter(Boolean),i=0,s=[];for(let o of e){let[l,h,u,f]=Mr(o),p=f-u,g=-(l+h)/2*he,m=s.length?(i-f-(n.leading??.12)*p)*he:-f*he;s.push(...o.map(_=>_.map(y=>({X:Math.round(y.X+g),Y:Math.round(y.Y+m)})))),i=u+m/he}return s.length?es("ctUnion",s,[]):s}function Od(n,t,e){let i=Math.min(2.5,t*.8),s=M=>lc(M)<2&&lc(Ni(M,-i))<2,o=vr(Ni(n,t));if(s(o))return o;let l=M=>vr(Ni(vr(Ni(n,t+M)),-M)),h=e*.45,u=1,f=l(u),p=0;for(;!s(f)&&u<h;)p=u,u=Math.min(h,u*2),f=l(u);if(s(f)){for(let M=0;M<3;M++){let S=(p+u)/2,A=l(S);s(A)?(u=S,f=A):p=S}return f}let g=vr(o),m=[],_=M=>{let[S,A,I,C]=Mr([M]);return[(S+A)/2,(I+C)/2]},y=Math.max(2.5,t*.8),b=[g.shift()];for(;g.length;){let M=null;for(let w of g)for(let U of b){let[O,k]=_(w),[q,z]=_(U),Y=Math.hypot(O-q,k-z);(!M||Y<M.D)&&(M={D:Y,p:w,a:[O,k],b:[q,z]})}let[S,A]=M.a,[I,C]=M.b,N=M.D||1,P=-(C-A)/N*y,v=(I-S)/N*y;m.push(Fd([[S+P,A+v],[I+P,C+v],[I-P,C-v],[S-P,A-v]])),b.push(M.p),g=g.filter(w=>w!==M.p)}return o=es("ctUnion",[...o,...m.map(M=>on.default.Clipper.Orientation(M)?M:M.reverse())],[]),vr(Ni(Ni(o,1),-1))}function Ud(n,t){let e=av(n,t.fonts);if(!e.length)return null;let[i,s]=Mr(e),o=n.b1,l=n.edge2&&n.edge2!=="none"?n.b2:0,h=Math.max(5,n.mm-2*(o+l))/(s-i),u=on.default.Clipper.CleanPolygons(es("ctUnion",e.map(v=>v.map(w=>({X:Math.round(w.X*h),Y:Math.round(w.Y*h)}))),[]),40).filter(v=>v.length>2),[,,f,p]=Mr(u),g=p-f,m=Od(u,o,g),_=l?Od(m,l,g):null,y=_||m,[b,M,S,A]=Mr(y),I=v=>({...t.finish(v),dark:v==="walnut"}),C=(v,w)=>{let U=w?S:A,O=w?.2:-.2;for(let k=0;k<4e3&&!y.some(q=>on.default.Clipper.PointInPolygon({X:v*he,Y:Math.round(U*he)},q));k++)U+=O;return U};if(n.extra==="ring"){let v=b+Math.max(3.4,Math.min(8,(M-b)*.06)),w=C(v)+1.2;y=es("ctDifference",es("ctUnion",y,[ac(v,w,5)]),[ac(v,w,2.2)])}if(n.extra==="hang"){let v=[b+(M-b)*.28,b+(M-b)*.72].map(w=>[w,C(w)+.8]);y=es("ctDifference",es("ctUnion",y,v.map(([w,U])=>ac(w,U,6))),v.map(([w,U])=>ac(w,U,2.4)))}if(n.extra==="cake"){let v=[b+(M-b)*.3,b+(M-b)*.7].map(w=>{let U=C(w,!0)+4;return Fd([[w-3,U],[w-3,S-62],[w,S-74],[w+3,S-62],[w+3,U]])}).map(w=>on.default.Clipper.Orientation(w)?w:w.reverse());y=es("ctUnion",y,v)}let N={n:"Letters, "+I(n.ink).n,f:I(n.ink),l:u},P=[];return n.flat?P.push({n:"Name, all one piece",f:I(_?n.edge2:n.edge),l:y,art:[..._?[{l:m,f:I(n.edge)}]:[],{l:u,f:N.f}]}):_?P.push({n:"Outside border, "+I(n.edge2).n,f:I(n.edge2),l:y,g:Ni(m,-.5)},{n:"Border, "+I(n.edge).n,f:I(n.edge),l:m,g:Ni(u,-.4)},N):P.push({n:"Border, "+I(n.edge).n,f:I(n.edge),l:y,g:Ni(u,-.4)},N),{k:1,parts:P,layers:[[y,I(_?n.edge2:n.edge)],..._?[[m,I(n.edge)]]:[],[u,N.f]],apart:lc(u)>1,pieces:lc(y)}}function lv(n,t){let e=Ud(n,t);if(!e)return null;let[i,s,o,l]=Mr(e.layers[0][0]),h=u=>+u.toFixed(2);return{w:h(s-i),h:h(l-o),pieces:e.pieces,layers:e.layers.map(([u,f])=>({f,d:u.map(p=>"M"+p.map(g=>`${h(g.X/he-i)} ${h(l-g.Y/he)}`).join("L")+"Z").join("")}))}}var cv=(n,t)=>{let e=Ud(n,t);return e?Nd(e.parts):[]};function hv(n,{mode:t="lines",level:e=.14,bold:i=.03}={}){let s=Math.min(1,720/Math.max(n.width,n.height)),o=Math.max(8,Math.round(n.width*s)),l=Math.max(8,Math.round(n.height*s)),h=document.createElement("canvas");h.width=o,h.height=l;let u=h.getContext("2d",{willReadFrequently:!0});u.fillStyle="#fff",u.fillRect(0,0,o,l),u.drawImage(n,0,0,o,l);let f=u.getImageData(0,0,o,l).data,p=o*l,g=new Float32Array(p),m=new Uint32Array(256);for(let nt=0;nt<p;nt++)g[nt]=Math.min(f[nt*4],f[nt*4+1],f[nt*4+2]),m[g[nt]|0]++;let _=255;for(let nt=0;_>0&&nt<p*.12;_--)nt+=m[_];let y=new Float64Array((o+1)*(l+1));for(let nt=0;nt<l;nt++){let Z=0;for(let xt=0;xt<o;xt++)Z+=g[nt*o+xt],y[(nt+1)*(o+1)+xt+1]=y[nt*(o+1)+xt+1]+Z}let b=Math.round(Math.max(o,l)/9),M=new Uint8Array(p);for(let nt=0;nt<l;nt++)for(let Z=0;Z<o;Z++){let xt=Math.max(0,Z-b),Et=Math.min(o,Z+b+1),Xt=Math.max(0,nt-b),At=Math.min(l,nt+b+1),kt=(y[At*(o+1)+Et]-y[Xt*(o+1)+Et]-y[At*(o+1)+xt]+y[Xt*(o+1)+xt])/((Et-xt)*(At-Xt));(g[nt*o+Z]<kt*(1-e)||g[nt*o+Z]<_*(.62-e))&&(M[nt*o+Z]=1)}let S=new Int32Array(p),A=[];for(let nt=0;nt<p;nt++)if(M[nt]&&!S[nt]){let Z=A.length+1,xt=[nt],Et=0,Xt=0;for(S[nt]=Z;xt.length;){let At=xt.pop(),kt=At%o,ne=At/o|0;Et++,(!kt||!ne||kt===o-1||ne===l-1)&&Xt++;for(let Bt=-1;Bt<2;Bt++)for(let Zt=-1;Zt<2;Zt++){let Jt=kt+Bt,ut=ne+Zt;if(Jt<0||ut<0||Jt>=o||ut>=l)continue;let lt=ut*o+Jt;M[lt]&&!S[lt]&&(S[lt]=Z,xt.push(lt))}}A.push({n:Et,rim:Xt})}let I=nt=>nt.rim>2&&nt.rim*nt.rim>nt.n*1.5,C=Math.max(0,...A.filter(nt=>!I(nt)).map(nt=>nt.n)),N=A.map(nt=>nt.n>Math.max(22,C*.012)&&(!I(nt)||!C)),P=(nt,Z)=>nt>=0&&Z>=0&&nt<o&&Z<l&&S[Z*o+nt]>0&&N[S[Z*o+nt]-1],v=new Map,w=(nt,Z)=>Z*(o+1)+nt,U=(nt,Z)=>{let xt=v.get(nt);xt?xt.push(Z):v.set(nt,[Z])};for(let nt=0;nt<l;nt++)for(let Z=0;Z<o;Z++)P(Z,nt)&&(P(Z,nt-1)||U(w(Z,nt),w(Z+1,nt)),P(Z+1,nt)||U(w(Z+1,nt),w(Z+1,nt+1)),P(Z,nt+1)||U(w(Z+1,nt+1),w(Z,nt+1)),P(Z-1,nt)||U(w(Z,nt+1),w(Z,nt)));let O=[];for(let[nt,Z]of v)for(;Z.length;){let xt=[],Et=nt;do{xt.push([Et%(o+1),Et/(o+1)|0]);let Xt=v.get(Et);if(!Xt?.length)break;Et=Xt.pop()}while(Et!==nt);xt.length>7&&O.push(xt)}let k=nt=>{let Z=nt.length,xt=Math.min(4,Z/6|0);return nt.map((Et,Xt)=>{let At=0,kt=0,ne=0;for(let Bt=-xt;Bt<=xt;Bt++){let Zt=nt[(Xt+Bt+Z)%Z],Jt=xt+1-Math.abs(Bt);At+=Zt[0]*Jt,kt+=Zt[1]*Jt,ne+=Jt}return[At/ne,kt/ne]})},q=(nt,Z)=>{let xt=new Uint8Array(nt.length),Et=[[0,nt.length-1]];for(xt[0]=xt[nt.length-1]=1;Et.length;){let[Xt,At]=Et.pop(),kt=0,ne=0,[Bt,Zt]=nt[Xt],Jt=nt[At][0]-Bt,ut=nt[At][1]-Zt,lt=Math.hypot(Jt,ut)||1e-6;for(let gt=Xt+1;gt<At;gt++){let Wt=lt<.01?Math.hypot(nt[gt][0]-Bt,nt[gt][1]-Zt):Math.abs(ut*(nt[gt][0]-Bt)-Jt*(nt[gt][1]-Zt))/lt;Wt>kt&&(kt=Wt,ne=gt)}kt>Z&&(xt[ne]=1,Et.push([Xt,ne],[ne,At]))}return nt.filter((Xt,At)=>xt[At])},z=nt=>nt.reduce((Z,xt,Et)=>{let Xt=nt[(Et+1)%nt.length];return Z+xt[0]*Xt[1]-Xt[0]*xt[1]},0)/2,Y=O.map(nt=>q(k(nt),.5)).filter(nt=>nt.length>3);if(t==="solid"&&(Y=Y.filter(nt=>z(nt)>0)),!Y.length)return null;let J=Y.flat().map(nt=>nt[0]),tt=Y.flat().map(nt=>nt[1]),$=Math.min(...J),ht=Math.max(...J),it=Math.min(...tt),ot=Math.max(...tt),vt=3.6/Math.max(ht-$,ot-it),Ct=As(Y.map(nt=>nt.map(Z=>({X:Math.round((Z[0]-($+ht)/2)*vt*he),Y:Math.round(((it+ot)/2-Z[1])*vt*he)})).reverse()));return i&&(Ct=Vn(Ct,i*Math.max(.3,Math.min(1,1.6*Math.min(ht-$,ot-it)/Math.max(ht-$,ot-it))))),Ct.map(nt=>nt.flatMap(Z=>[Math.round(Z.X/10),Math.round(Z.Y/10)]))}export{sv as boardSheets,Wy as boardSize,Ly as boolLoops,Oy as clipLines,rv as clipSheets,Yy as createBoard,Fy as createStudio,Gy as createWaxBar,Zy as flatParts,Ms as front,Dy as growLoops,cv as nameSheets,lv as nameView,Ny as strokeLoops,qy as strokePiece,hv as trace,_d as weldLoops,Ss as woodTile,Xy as wordWidth};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
