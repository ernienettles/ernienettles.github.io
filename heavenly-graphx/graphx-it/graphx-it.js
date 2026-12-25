var Id=Object.create;var Wh=Object.defineProperty;var Rd=Object.getOwnPropertyDescriptor;var Ld=Object.getOwnPropertyNames;var Dd=Object.getPrototypeOf,Nd=Object.prototype.hasOwnProperty;var Od=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Fd=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ld(t))!Nd.call(n,s)&&s!==e&&Wh(n,s,{get:()=>t[s],enumerable:!(i=Rd(t,s))||i.enumerable});return n};var Do=(n,t,e)=>(e=n!=null?Id(Dd(n)):{},Fd(t||!n||!n.__esModule?Wh(e,"default",{value:n,enumerable:!0}):e,n));var vo=Od((rb,Gl)=>{(function(){"use strict";var n={};n.version="6.4.2.2",n.use_lines=!0,n.use_xyz=!1;var t=!1;typeof Gl<"u"&&Gl.exports?(Gl.exports=n,t=!0):(typeof define=="function"&&define.amd&&define(n),typeof document<"u"?window.ClipperLib=n:self.ClipperLib=n);var e;if(t){var i="chrome";e="Netscape"}else{var i=navigator.userAgent.toString().toLowerCase();e=navigator.appName}var s={};i.indexOf("chrome")!=-1&&i.indexOf("chromium")==-1?s.chrome=1:s.chrome=0,i.indexOf("chromium")!=-1?s.chromium=1:s.chromium=0,i.indexOf("safari")!=-1&&i.indexOf("chrome")==-1&&i.indexOf("chromium")==-1?s.safari=1:s.safari=0,i.indexOf("firefox")!=-1?s.firefox=1:s.firefox=0,i.indexOf("firefox/17")!=-1?s.firefox17=1:s.firefox17=0,i.indexOf("firefox/15")!=-1?s.firefox15=1:s.firefox15=0,i.indexOf("firefox/3")!=-1?s.firefox3=1:s.firefox3=0,i.indexOf("opera")!=-1?s.opera=1:s.opera=0,i.indexOf("msie 10")!=-1?s.msie10=1:s.msie10=0,i.indexOf("msie 9")!=-1?s.msie9=1:s.msie9=0,i.indexOf("msie 8")!=-1?s.msie8=1:s.msie8=0,i.indexOf("msie 7")!=-1?s.msie7=1:s.msie7=0,i.indexOf("msie ")!=-1?s.msie=1:s.msie=0,n.biginteger_used=null;var o,l=0xdeadbeefcafe,h=(l&16777215)==15715070;function u(r,a,c){n.biginteger_used=1,r!=null&&(typeof r=="number"&&typeof a>"u"?this.fromInt(r):typeof r=="number"?this.fromNumber(r,a,c):a==null&&typeof r!="string"?this.fromString(r,256):this.fromString(r,a))}function f(){return new u(null,void 0,void 0)}function p(r,a,c,d,_,T){for(;--T>=0;){var L=a*this[r++]+c[d]+_;_=Math.floor(L/67108864),c[d++]=L&67108863}return _}function g(r,a,c,d,_,T){for(var L=a&32767,V=a>>15;--T>=0;){var k=this[r]&32767,ct=this[r++]>>15,Dt=V*k+ct*L;k=L*k+((Dt&32767)<<15)+c[d]+(_&1073741823),_=(k>>>30)+(Dt>>>15)+V*ct+(_>>>30),c[d++]=k&1073741823}return _}function m(r,a,c,d,_,T){for(var L=a&16383,V=a>>14;--T>=0;){var k=this[r]&16383,ct=this[r++]>>14,Dt=V*k+ct*L;k=L*k+((Dt&16383)<<14)+c[d]+_,_=(k>>28)+(Dt>>14)+V*ct,c[d++]=k&268435455}return _}h&&e=="Microsoft Internet Explorer"?(u.prototype.am=g,o=30):h&&e!="Netscape"?(u.prototype.am=p,o=26):(u.prototype.am=m,o=28),u.prototype.DB=o,u.prototype.DM=(1<<o)-1,u.prototype.DV=1<<o;var x=52;u.prototype.FV=Math.pow(2,x),u.prototype.F1=x-o,u.prototype.F2=2*o-x;var y="0123456789abcdefghijklmnopqrstuvwxyz",b=new Array,v,M;for(v=48,M=0;M<=9;++M)b[v++]=M;for(v=97,M=10;M<36;++M)b[v++]=M;for(v=65,M=10;M<36;++M)b[v++]=M;function w(r){return y.charAt(r)}function R(r,a){var c=b[r.charCodeAt(a)];return c??-1}function I(r){for(var a=this.t-1;a>=0;--a)r[a]=this[a];r.t=this.t,r.s=this.s}function N(r){this.t=1,this.s=r<0?-1:0,r>0?this[0]=r:r<-1?this[0]=r+this.DV:this.t=0}function E(r){var a=f();return a.fromInt(r),a}function S(r,a){var c;if(a==16)c=4;else if(a==8)c=3;else if(a==256)c=8;else if(a==2)c=1;else if(a==32)c=5;else if(a==4)c=2;else{this.fromRadix(r,a);return}this.t=0,this.s=0;for(var d=r.length,_=!1,T=0;--d>=0;){var L=c==8?r[d]&255:R(r,d);if(L<0){r.charAt(d)=="-"&&(_=!0);continue}_=!1,T==0?this[this.t++]=L:T+c>this.DB?(this[this.t-1]|=(L&(1<<this.DB-T)-1)<<T,this[this.t++]=L>>this.DB-T):this[this.t-1]|=L<<T,T+=c,T>=this.DB&&(T-=this.DB)}c==8&&(r[0]&128)!=0&&(this.s=-1,T>0&&(this[this.t-1]|=(1<<this.DB-T)-1<<T)),this.clamp(),_&&u.ZERO.subTo(this,this)}function P(){for(var r=this.s&this.DM;this.t>0&&this[this.t-1]==r;)--this.t}function B(r){if(this.s<0)return"-"+this.negate().toString(r);var a;if(r==16)a=4;else if(r==8)a=3;else if(r==2)a=1;else if(r==32)a=5;else if(r==4)a=2;else return this.toRadix(r);var c=(1<<a)-1,d,_=!1,T="",L=this.t,V=this.DB-L*this.DB%a;if(L-- >0)for(V<this.DB&&(d=this[L]>>V)>0&&(_=!0,T=w(d));L>=0;)V<a?(d=(this[L]&(1<<V)-1)<<a-V,d|=this[--L]>>(V+=this.DB-a)):(d=this[L]>>(V-=a)&c,V<=0&&(V+=this.DB,--L)),d>0&&(_=!0),_&&(T+=w(d));return _?T:"0"}function O(){var r=f();return u.ZERO.subTo(this,r),r}function X(){return this.s<0?this.negate():this}function Z(r){var a=this.s-r.s;if(a!=0)return a;var c=this.t;if(a=c-r.t,a!=0)return this.s<0?-a:a;for(;--c>=0;)if((a=this[c]-r[c])!=0)return a;return 0}function z(r){var a=1,c;return(c=r>>>16)!=0&&(r=c,a+=16),(c=r>>8)!=0&&(r=c,a+=8),(c=r>>4)!=0&&(r=c,a+=4),(c=r>>2)!=0&&(r=c,a+=2),(c=r>>1)!=0&&(r=c,a+=1),a}function q(){return this.t<=0?0:this.DB*(this.t-1)+z(this[this.t-1]^this.s&this.DM)}function $(r,a){var c;for(c=this.t-1;c>=0;--c)a[c+r]=this[c];for(c=r-1;c>=0;--c)a[c]=0;a.t=this.t+r,a.s=this.s}function et(r,a){for(var c=r;c<this.t;++c)a[c-r]=this[c];a.t=Math.max(this.t-r,0),a.s=this.s}function tt(r,a){var c=r%this.DB,d=this.DB-c,_=(1<<d)-1,T=Math.floor(r/this.DB),L=this.s<<c&this.DM,V;for(V=this.t-1;V>=0;--V)a[V+T+1]=this[V]>>d|L,L=(this[V]&_)<<c;for(V=T-1;V>=0;--V)a[V]=0;a[T]=L,a.t=this.t+T+1,a.s=this.s,a.clamp()}function dt(r,a){a.s=this.s;var c=Math.floor(r/this.DB);if(c>=this.t){a.t=0;return}var d=r%this.DB,_=this.DB-d,T=(1<<d)-1;a[0]=this[c]>>d;for(var L=c+1;L<this.t;++L)a[L-c-1]|=(this[L]&T)<<_,a[L-c]=this[L]>>d;d>0&&(a[this.t-c-1]|=(this.s&T)<<_),a.t=this.t-c,a.clamp()}function st(r,a){for(var c=0,d=0,_=Math.min(r.t,this.t);c<_;)d+=this[c]-r[c],a[c++]=d&this.DM,d>>=this.DB;if(r.t<this.t){for(d-=r.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<r.t;)d-=r[c],a[c++]=d&this.DM,d>>=this.DB;d-=r.s}a.s=d<0?-1:0,d<-1?a[c++]=this.DV+d:d>0&&(a[c++]=d),a.t=c,a.clamp()}function ot(r,a){var c=this.abs(),d=r.abs(),_=c.t;for(a.t=_+d.t;--_>=0;)a[_]=0;for(_=0;_<d.t;++_)a[_+c.t]=c.am(0,d[_],a,_,0,c.t);a.s=0,a.clamp(),this.s!=r.s&&u.ZERO.subTo(a,a)}function Mt(r){for(var a=this.abs(),c=r.t=2*a.t;--c>=0;)r[c]=0;for(c=0;c<a.t-1;++c){var d=a.am(c,a[c],r,2*c,0,1);(r[c+a.t]+=a.am(c+1,2*a[c],r,2*c+1,d,a.t-c-1))>=a.DV&&(r[c+a.t]-=a.DV,r[c+a.t+1]=1)}r.t>0&&(r[r.t-1]+=a.am(c,a[c],r,2*c,0,1)),r.s=0,r.clamp()}function Rt(r,a,c){var d=r.abs();if(!(d.t<=0)){var _=this.abs();if(_.t<d.t){a?.fromInt(0),c!=null&&this.copyTo(c);return}c==null&&(c=f());var T=f(),L=this.s,V=r.s,k=this.DB-z(d[d.t-1]);k>0?(d.lShiftTo(k,T),_.lShiftTo(k,c)):(d.copyTo(T),_.copyTo(c));var ct=T.t,Dt=T[ct-1];if(Dt!=0){var wt=Dt*(1<<this.F1)+(ct>1?T[ct-2]>>this.F2:0),It=this.FV/wt,re=(1<<this.F1)/wt,ye=1<<this.F2,le=c.t,Te=le-ct,Xe=a??f();for(T.dlShiftTo(Te,Xe),c.compareTo(Xe)>=0&&(c[c.t++]=1,c.subTo(Xe,c)),u.ONE.dlShiftTo(ct,Xe),Xe.subTo(T,T);T.t<ct;)T[T.t++]=0;for(;--Te>=0;){var wn=c[--le]==Dt?this.DM:Math.floor(c[le]*It+(c[le-1]+ye)*re);if((c[le]+=T.am(0,wn,c,Te,0,ct))<wn)for(T.dlShiftTo(Te,Xe),c.subTo(Xe,c);c[le]<--wn;)c.subTo(Xe,c)}a!=null&&(c.drShiftTo(ct,a),L!=V&&u.ZERO.subTo(a,a)),c.t=ct,c.clamp(),k>0&&c.rShiftTo(k,c),L<0&&u.ZERO.subTo(c,c)}}}function nt(r){var a=f();return this.abs().divRemTo(r,null,a),this.s<0&&a.compareTo(u.ZERO)>0&&r.subTo(a,a),a}function Y(r){this.m=r}function yt(r){return r.s<0||r.compareTo(this.m)>=0?r.mod(this.m):r}function Et(r){return r}function Xt(r){r.divRemTo(this.m,null,r)}function At(r,a,c){r.multiplyTo(a,c),this.reduce(c)}function kt(r,a){r.squareTo(a),this.reduce(a)}Y.prototype.convert=yt,Y.prototype.revert=Et,Y.prototype.reduce=Xt,Y.prototype.mulTo=At,Y.prototype.sqrTo=kt;function ne(){if(this.t<1)return 0;var r=this[0];if((r&1)==0)return 0;var a=r&3;return a=a*(2-(r&15)*a)&15,a=a*(2-(r&255)*a)&255,a=a*(2-((r&65535)*a&65535))&65535,a=a*(2-r*a%this.DV)%this.DV,a>0?this.DV-a:-a}function Bt(r){this.m=r,this.mp=r.invDigit(),this.mpl=this.mp&32767,this.mph=this.mp>>15,this.um=(1<<r.DB-15)-1,this.mt2=2*r.t}function Zt(r){var a=f();return r.abs().dlShiftTo(this.m.t,a),a.divRemTo(this.m,null,a),r.s<0&&a.compareTo(u.ZERO)>0&&this.m.subTo(a,a),a}function Jt(r){var a=f();return r.copyTo(a),this.reduce(a),a}function ht(r){for(;r.t<=this.mt2;)r[r.t++]=0;for(var a=0;a<this.m.t;++a){var c=r[a]&32767,d=c*this.mpl+((c*this.mph+(r[a]>>15)*this.mpl&this.um)<<15)&r.DM;for(c=a+this.m.t,r[c]+=this.m.am(0,d,r,a,0,this.m.t);r[c]>=r.DV;)r[c]-=r.DV,r[++c]++}r.clamp(),r.drShiftTo(this.m.t,r),r.compareTo(this.m)>=0&&r.subTo(this.m,r)}function lt(r,a){r.squareTo(a),this.reduce(a)}function gt(r,a,c){r.multiplyTo(a,c),this.reduce(c)}Bt.prototype.convert=Zt,Bt.prototype.revert=Jt,Bt.prototype.reduce=ht,Bt.prototype.mulTo=gt,Bt.prototype.sqrTo=lt;function Wt(){return(this.t>0?this[0]&1:this.s)==0}function Tt(r,a){if(r>4294967295||r<1)return u.ONE;var c=f(),d=f(),_=a.convert(this),T=z(r)-1;for(_.copyTo(c);--T>=0;)if(a.sqrTo(c,d),(r&1<<T)>0)a.mulTo(d,_,c);else{var L=c;c=d,d=L}return a.revert(c)}function se(r,a){var c;return r<256||a.isEven()?c=new Y(a):c=new Bt(a),this.exp(r,c)}u.prototype.copyTo=I,u.prototype.fromInt=N,u.prototype.fromString=S,u.prototype.clamp=P,u.prototype.dlShiftTo=$,u.prototype.drShiftTo=et,u.prototype.lShiftTo=tt,u.prototype.rShiftTo=dt,u.prototype.subTo=st,u.prototype.multiplyTo=ot,u.prototype.squareTo=Mt,u.prototype.divRemTo=Rt,u.prototype.invDigit=ne,u.prototype.isEven=Wt,u.prototype.exp=Tt,u.prototype.toString=B,u.prototype.negate=O,u.prototype.abs=X,u.prototype.compareTo=Z,u.prototype.bitLength=q,u.prototype.mod=nt,u.prototype.modPowInt=se,u.ZERO=E(0),u.ONE=E(1);function qt(){var r=f();return this.copyTo(r),r}function pe(){if(this.s<0){if(this.t==1)return this[0]-this.DV;if(this.t==0)return-1}else{if(this.t==1)return this[0];if(this.t==0)return 0}return(this[1]&(1<<32-this.DB)-1)<<this.DB|this[0]}function me(){return this.t==0?this.s:this[0]<<24>>24}function Me(){return this.t==0?this.s:this[0]<<16>>16}function F(r){return Math.floor(Math.LN2*this.DB/Math.log(r))}function vt(){return this.s<0?-1:this.t<=0||this.t==1&&this[0]<=0?0:1}function H(r){if(r==null&&(r=10),this.signum()==0||r<2||r>36)return"0";var a=this.chunkSize(r),c=Math.pow(r,a),d=E(c),_=f(),T=f(),L="";for(this.divRemTo(d,_,T);_.signum()>0;)L=(c+T.intValue()).toString(r).substr(1)+L,_.divRemTo(d,_,T);return T.intValue().toString(r)+L}function K(r,a){this.fromInt(0),a==null&&(a=10);for(var c=this.chunkSize(a),d=Math.pow(a,c),_=!1,T=0,L=0,V=0;V<r.length;++V){var k=R(r,V);if(k<0){r.charAt(V)=="-"&&this.signum()==0&&(_=!0);continue}L=a*L+k,++T>=c&&(this.dMultiply(d),this.dAddOffset(L,0),T=0,L=0)}T>0&&(this.dMultiply(Math.pow(a,T)),this.dAddOffset(L,0)),_&&u.ZERO.subTo(this,this)}function Q(r,a,c){if(typeof a=="number")if(r<2)this.fromInt(1);else for(this.fromNumber(r,c),this.testBit(r-1)||this.bitwiseTo(u.ONE.shiftLeft(r-1),ut,this),this.isEven()&&this.dAddOffset(1,0);!this.isProbablePrime(a);)this.dAddOffset(2,0),this.bitLength()>r&&this.subTo(u.ONE.shiftLeft(r-1),this);else{var d=new Array,_=r&7;d.length=(r>>3)+1,a.nextBytes(d),_>0?d[0]&=(1<<_)-1:d[0]=0,this.fromString(d,256)}}function zt(){var r=this.t,a=new Array;a[0]=this.s;var c=this.DB-r*this.DB%8,d,_=0;if(r-- >0)for(c<this.DB&&(d=this[r]>>c)!=(this.s&this.DM)>>c&&(a[_++]=d|this.s<<this.DB-c);r>=0;)c<8?(d=(this[r]&(1<<c)-1)<<8-c,d|=this[--r]>>(c+=this.DB-8)):(d=this[r]>>(c-=8)&255,c<=0&&(c+=this.DB,--r)),(d&128)!=0&&(d|=-256),_==0&&(this.s&128)!=(d&128)&&++_,(_>0||d!=this.s)&&(a[_++]=d);return a}function St(r){return this.compareTo(r)==0}function Gt(r){return this.compareTo(r)<0?this:r}function C(r){return this.compareTo(r)>0?this:r}function A(r,a,c){var d,_,T=Math.min(r.t,this.t);for(d=0;d<T;++d)c[d]=a(this[d],r[d]);if(r.t<this.t){for(_=r.s&this.DM,d=T;d<this.t;++d)c[d]=a(this[d],_);c.t=this.t}else{for(_=this.s&this.DM,d=T;d<r.t;++d)c[d]=a(_,r[d]);c.t=r.t}c.s=a(this.s,r.s),c.clamp()}function j(r,a){return r&a}function xt(r){var a=f();return this.bitwiseTo(r,j,a),a}function ut(r,a){return r|a}function Ut(r){var a=f();return this.bitwiseTo(r,ut,a),a}function Nt(r,a){return r^a}function mt(r){var a=f();return this.bitwiseTo(r,Nt,a),a}function ft(r,a){return r&~a}function Vt(r){var a=f();return this.bitwiseTo(r,ft,a),a}function ie(){for(var r=f(),a=0;a<this.t;++a)r[a]=this.DM&~this[a];return r.t=this.t,r.s=~this.s,r}function G(r){var a=f();return r<0?this.rShiftTo(-r,a):this.lShiftTo(r,a),a}function _t(r){var a=f();return r<0?this.lShiftTo(-r,a):this.rShiftTo(r,a),a}function Lt(r){if(r==0)return-1;var a=0;return(r&65535)==0&&(r>>=16,a+=16),(r&255)==0&&(r>>=8,a+=8),(r&15)==0&&(r>>=4,a+=4),(r&3)==0&&(r>>=2,a+=2),(r&1)==0&&++a,a}function Yt(){for(var r=0;r<this.t;++r)if(this[r]!=0)return r*this.DB+Lt(this[r]);return this.s<0?this.t*this.DB:-1}function $t(r){for(var a=0;r!=0;)r&=r-1,++a;return a}function Kt(){for(var r=0,a=this.s&this.DM,c=0;c<this.t;++c)r+=$t(this[c]^a);return r}function de(r){var a=Math.floor(r/this.DB);return a>=this.t?this.s!=0:(this[a]&1<<r%this.DB)!=0}function Ot(r,a){var c=u.ONE.shiftLeft(r);return this.bitwiseTo(c,a,c),c}function we(r){return this.changeBit(r,ut)}function oe(r){return this.changeBit(r,ft)}function U(r){return this.changeBit(r,Nt)}function it(r,a){for(var c=0,d=0,_=Math.min(r.t,this.t);c<_;)d+=this[c]+r[c],a[c++]=d&this.DM,d>>=this.DB;if(r.t<this.t){for(d+=r.s;c<this.t;)d+=this[c],a[c++]=d&this.DM,d>>=this.DB;d+=this.s}else{for(d+=this.s;c<r.t;)d+=r[c],a[c++]=d&this.DM,d>>=this.DB;d+=r.s}a.s=d<0?-1:0,d>0?a[c++]=d:d<-1&&(a[c++]=this.DV+d),a.t=c,a.clamp()}function bt(r){var a=f();return this.addTo(r,a),a}function Ft(r){var a=f();return this.subTo(r,a),a}function Ht(r){var a=f();return this.multiplyTo(r,a),a}function te(){var r=f();return this.squareTo(r),r}function ue(r){var a=f();return this.divRemTo(r,a,null),a}function ge(r){var a=f();return this.divRemTo(r,null,a),a}function Ie(r){var a=f(),c=f();return this.divRemTo(r,a,c),new Array(a,c)}function De(r){this[this.t]=this.am(0,r-1,this,0,0,this.t),++this.t,this.clamp()}function Ne(r,a){if(r!=0){for(;this.t<=a;)this[this.t++]=0;for(this[a]+=r;this[a]>=this.DV;)this[a]-=this.DV,++a>=this.t&&(this[this.t++]=0),++this[a]}}function Ye(){}function kn(r){return r}function Gn(r,a,c){r.multiplyTo(a,c)}function On(r,a){r.squareTo(a)}Ye.prototype.convert=kn,Ye.prototype.revert=kn,Ye.prototype.mulTo=Gn,Ye.prototype.sqrTo=On;function Ve(r){return this.exp(r,new Ye)}function qe(r,a,c){var d=Math.min(this.t+r.t,a);for(c.s=0,c.t=d;d>0;)c[--d]=0;var _;for(_=c.t-this.t;d<_;++d)c[d+this.t]=this.am(0,r[d],c,d,0,this.t);for(_=Math.min(r.t,a);d<_;++d)this.am(0,r[d],c,d,0,a-d);c.clamp()}function Ss(r,a,c){--a;var d=c.t=this.t+r.t-a;for(c.s=0;--d>=0;)c[d]=0;for(d=Math.max(a-this.t,0);d<r.t;++d)c[this.t+d-a]=this.am(a-d,r[d],c,0,0,this.t+d-a);c.clamp(),c.drShiftTo(1,c)}function pi(r){this.r2=f(),this.q3=f(),u.ONE.dlShiftTo(2*r.t,this.r2),this.mu=this.r2.divide(r),this.m=r}function Ro(r){if(r.s<0||r.t>2*this.m.t)return r.mod(this.m);if(r.compareTo(this.m)<0)return r;var a=f();return r.copyTo(a),this.reduce(a),a}function sc(r){return r}function rc(r){for(r.drShiftTo(this.m.t-1,this.r2),r.t>this.m.t+1&&(r.t=this.m.t+1,r.clamp()),this.mu.multiplyUpperTo(this.r2,this.m.t+1,this.q3),this.m.multiplyLowerTo(this.q3,this.m.t+1,this.r2);r.compareTo(this.r2)<0;)r.dAddOffset(1,this.m.t+1);for(r.subTo(this.r2,r);r.compareTo(this.m)>=0;)r.subTo(this.m,r)}function oc(r,a){r.squareTo(a),this.reduce(a)}function Lo(r,a,c){r.multiplyTo(a,c),this.reduce(c)}pi.prototype.convert=Ro,pi.prototype.revert=sc,pi.prototype.reduce=rc,pi.prototype.mulTo=Lo,pi.prototype.sqrTo=oc;function D(r,a){var c=r.bitLength(),d,_=E(1),T;if(c<=0)return _;c<18?d=1:c<48?d=3:c<144?d=4:c<768?d=5:d=6,c<8?T=new Y(a):a.isEven()?T=new pi(a):T=new Bt(a);var L=new Array,V=3,k=d-1,ct=(1<<d)-1;if(L[1]=T.convert(this),d>1){var Dt=f();for(T.sqrTo(L[1],Dt);V<=ct;)L[V]=f(),T.mulTo(Dt,L[V-2],L[V]),V+=2}var wt=r.t-1,It,re=!0,ye=f(),le;for(c=z(r[wt])-1;wt>=0;){for(c>=k?It=r[wt]>>c-k&ct:(It=(r[wt]&(1<<c+1)-1)<<k-c,wt>0&&(It|=r[wt-1]>>this.DB+c-k)),V=d;(It&1)==0;)It>>=1,--V;if((c-=V)<0&&(c+=this.DB,--wt),re)L[It].copyTo(_),re=!1;else{for(;V>1;)T.sqrTo(_,ye),T.sqrTo(ye,_),V-=2;V>0?T.sqrTo(_,ye):(le=_,_=ye,ye=le),T.mulTo(ye,L[It],_)}for(;wt>=0&&(r[wt]&1<<c)==0;)T.sqrTo(_,ye),le=_,_=ye,ye=le,--c<0&&(c=this.DB-1,--wt)}return T.revert(_)}function J(r){var a=this.s<0?this.negate():this.clone(),c=r.s<0?r.negate():r.clone();if(a.compareTo(c)<0){var d=a;a=c,c=d}var _=a.getLowestSetBit(),T=c.getLowestSetBit();if(T<0)return a;for(_<T&&(T=_),T>0&&(a.rShiftTo(T,a),c.rShiftTo(T,c));a.signum()>0;)(_=a.getLowestSetBit())>0&&a.rShiftTo(_,a),(_=c.getLowestSetBit())>0&&c.rShiftTo(_,c),a.compareTo(c)>=0?(a.subTo(c,a),a.rShiftTo(1,a)):(c.subTo(a,c),c.rShiftTo(1,c));return T>0&&c.lShiftTo(T,c),c}function pt(r){if(r<=0)return 0;var a=this.DV%r,c=this.s<0?r-1:0;if(this.t>0)if(a==0)c=this[0]%r;else for(var d=this.t-1;d>=0;--d)c=(a*c+this[d])%r;return c}function at(r){var a=r.isEven();if(this.isEven()&&a||r.signum()==0)return u.ZERO;for(var c=r.clone(),d=this.clone(),_=E(1),T=E(0),L=E(0),V=E(1);c.signum()!=0;){for(;c.isEven();)c.rShiftTo(1,c),a?((!_.isEven()||!T.isEven())&&(_.addTo(this,_),T.subTo(r,T)),_.rShiftTo(1,_)):T.isEven()||T.subTo(r,T),T.rShiftTo(1,T);for(;d.isEven();)d.rShiftTo(1,d),a?((!L.isEven()||!V.isEven())&&(L.addTo(this,L),V.subTo(r,V)),L.rShiftTo(1,L)):V.isEven()||V.subTo(r,V),V.rShiftTo(1,V);c.compareTo(d)>=0?(c.subTo(d,c),a&&_.subTo(L,_),T.subTo(V,T)):(d.subTo(c,d),a&&L.subTo(_,L),V.subTo(T,V))}if(d.compareTo(u.ONE)!=0)return u.ZERO;if(V.compareTo(r)>=0)return V.subtract(r);if(V.signum()<0)V.addTo(r,V);else return V;return V.signum()<0?V.add(r):V}var rt=[2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,173,179,181,191,193,197,199,211,223,227,229,233,239,241,251,257,263,269,271,277,281,283,293,307,311,313,317,331,337,347,349,353,359,367,373,379,383,389,397,401,409,419,421,431,433,439,443,449,457,461,463,467,479,487,491,499,503,509,521,523,541,547,557,563,569,571,577,587,593,599,601,607,613,617,619,631,641,643,647,653,659,661,673,677,683,691,701,709,719,727,733,739,743,751,757,761,769,773,787,797,809,811,821,823,827,829,839,853,857,859,863,877,881,883,887,907,911,919,929,937,941,947,953,967,971,977,983,991,997],jt=(1<<26)/rt[rt.length-1];function ae(r){var a,c=this.abs();if(c.t==1&&c[0]<=rt[rt.length-1]){for(a=0;a<rt.length;++a)if(c[0]==rt[a])return!0;return!1}if(c.isEven())return!1;for(a=1;a<rt.length;){for(var d=rt[a],_=a+1;_<rt.length&&d<jt;)d*=rt[_++];for(d=c.modInt(d);a<_;)if(d%rt[a++]==0)return!1}return c.millerRabin(r)}function Qt(r){var a=this.subtract(u.ONE),c=a.getLowestSetBit();if(c<=0)return!1;var d=a.shiftRight(c);r=r+1>>1,r>rt.length&&(r=rt.length);for(var _=f(),T=0;T<r;++T){_.fromInt(rt[Math.floor(Math.random()*rt.length)]);var L=_.modPow(d,this);if(L.compareTo(u.ONE)!=0&&L.compareTo(a)!=0){for(var V=1;V++<c&&L.compareTo(a)!=0;)if(L=L.modPowInt(2,this),L.compareTo(u.ONE)==0)return!1;if(L.compareTo(a)!=0)return!1}}return!0}u.prototype.chunkSize=F,u.prototype.toRadix=H,u.prototype.fromRadix=K,u.prototype.fromNumber=Q,u.prototype.bitwiseTo=A,u.prototype.changeBit=Ot,u.prototype.addTo=it,u.prototype.dMultiply=De,u.prototype.dAddOffset=Ne,u.prototype.multiplyLowerTo=qe,u.prototype.multiplyUpperTo=Ss,u.prototype.modInt=pt,u.prototype.millerRabin=Qt,u.prototype.clone=qt,u.prototype.intValue=pe,u.prototype.byteValue=me,u.prototype.shortValue=Me,u.prototype.signum=vt,u.prototype.toByteArray=zt,u.prototype.equals=St,u.prototype.min=Gt,u.prototype.max=C,u.prototype.and=xt,u.prototype.or=Ut,u.prototype.xor=mt,u.prototype.andNot=Vt,u.prototype.not=ie,u.prototype.shiftLeft=G,u.prototype.shiftRight=_t,u.prototype.getLowestSetBit=Yt,u.prototype.bitCount=Kt,u.prototype.testBit=de,u.prototype.setBit=we,u.prototype.clearBit=oe,u.prototype.flipBit=U,u.prototype.add=bt,u.prototype.subtract=Ft,u.prototype.multiply=Ht,u.prototype.divide=ue,u.prototype.remainder=ge,u.prototype.divideAndRemainder=Ie,u.prototype.modPow=D,u.prototype.modInverse=at,u.prototype.pow=Ve,u.prototype.gcd=J,u.prototype.isProbablePrime=ae,u.prototype.square=te;var Ct=u;Ct.prototype.IsNegative=function(){return this.compareTo(Ct.ZERO)==-1},Ct.op_Equality=function(r,a){return r.compareTo(a)==0},Ct.op_Inequality=function(r,a){return r.compareTo(a)!=0},Ct.op_GreaterThan=function(r,a){return r.compareTo(a)>0},Ct.op_LessThan=function(r,a){return r.compareTo(a)<0},Ct.op_Addition=function(r,a){return new Ct(r,void 0,void 0).add(new Ct(a,void 0,void 0))},Ct.op_Subtraction=function(r,a){return new Ct(r,void 0,void 0).subtract(new Ct(a,void 0,void 0))},Ct.Int128Mul=function(r,a){return new Ct(r,void 0,void 0).multiply(new Ct(a,void 0,void 0))},Ct.op_Division=function(r,a){return r.divide(a)},Ct.prototype.ToDouble=function(){return parseFloat(this.toString())};var fe=function(r,a){var c;if(typeof Object.getOwnPropertyNames>"u"){for(c in a.prototype)(typeof r.prototype[c]>"u"||r.prototype[c]===Object.prototype[c])&&(r.prototype[c]=a.prototype[c]);for(c in a)typeof r[c]>"u"&&(r[c]=a[c]);r.$baseCtor=a}else{for(var d=Object.getOwnPropertyNames(a.prototype),_=0;_<d.length;_++)typeof Object.getOwnPropertyDescriptor(r.prototype,d[_])>"u"&&Object.defineProperty(r.prototype,d[_],Object.getOwnPropertyDescriptor(a.prototype,d[_]));for(c in a)typeof r[c]>"u"&&(r[c]=a[c]);r.$baseCtor=a}};n.Path=function(){return[]},n.Path.prototype.push=Array.prototype.push,n.Paths=function(){return[]},n.Paths.prototype.push=Array.prototype.push,n.DoublePoint=function(){var r=arguments;this.X=0,this.Y=0,r.length===1?(this.X=r[0].X,this.Y=r[0].Y):r.length===2&&(this.X=r[0],this.Y=r[1])},n.DoublePoint0=function(){this.X=0,this.Y=0},n.DoublePoint0.prototype=n.DoublePoint.prototype,n.DoublePoint1=function(r){this.X=r.X,this.Y=r.Y},n.DoublePoint1.prototype=n.DoublePoint.prototype,n.DoublePoint2=function(r,a){this.X=r,this.Y=a},n.DoublePoint2.prototype=n.DoublePoint.prototype,n.PolyNode=function(){this.m_Parent=null,this.m_polygon=new n.Path,this.m_Index=0,this.m_jointype=0,this.m_endtype=0,this.m_Childs=[],this.IsOpen=!1},n.PolyNode.prototype.IsHoleNode=function(){for(var r=!0,a=this.m_Parent;a!==null;)r=!r,a=a.m_Parent;return r},n.PolyNode.prototype.ChildCount=function(){return this.m_Childs.length},n.PolyNode.prototype.Contour=function(){return this.m_polygon},n.PolyNode.prototype.AddChild=function(r){var a=this.m_Childs.length;this.m_Childs.push(r),r.m_Parent=this,r.m_Index=a},n.PolyNode.prototype.GetNext=function(){return this.m_Childs.length>0?this.m_Childs[0]:this.GetNextSiblingUp()},n.PolyNode.prototype.GetNextSiblingUp=function(){return this.m_Parent===null?null:this.m_Index===this.m_Parent.m_Childs.length-1?this.m_Parent.GetNextSiblingUp():this.m_Parent.m_Childs[this.m_Index+1]},n.PolyNode.prototype.Childs=function(){return this.m_Childs},n.PolyNode.prototype.Parent=function(){return this.m_Parent},n.PolyNode.prototype.IsHole=function(){return this.IsHoleNode()},n.PolyTree=function(){this.m_AllPolys=[],n.PolyNode.call(this)},n.PolyTree.prototype.Clear=function(){for(var r=0,a=this.m_AllPolys.length;r<a;r++)this.m_AllPolys[r]=null;this.m_AllPolys.length=0,this.m_Childs.length=0},n.PolyTree.prototype.GetFirst=function(){return this.m_Childs.length>0?this.m_Childs[0]:null},n.PolyTree.prototype.Total=function(){var r=this.m_AllPolys.length;return r>0&&this.m_Childs[0]!==this.m_AllPolys[0]&&r--,r},fe(n.PolyTree,n.PolyNode),n.Math_Abs_Int64=n.Math_Abs_Int32=n.Math_Abs_Double=function(r){return Math.abs(r)},n.Math_Max_Int32_Int32=function(r,a){return Math.max(r,a)},s.msie||s.opera||s.safari?n.Cast_Int32=function(r){return r|0}:n.Cast_Int32=function(r){return~~r},typeof Number.toInteger>"u"&&(Number.toInteger=null),s.chrome?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):~~r}:s.firefox&&typeof Number.toInteger=="function"?n.Cast_Int64=function(r){return Number.toInteger(r)}:s.msie7||s.msie8?n.Cast_Int64=function(r){return parseInt(r,10)}:s.msie?n.Cast_Int64=function(r){return r<-2147483648||r>2147483647?r<0?Math.ceil(r):Math.floor(r):r|0}:n.Cast_Int64=function(r){return r<0?Math.ceil(r):Math.floor(r)},n.Clear=function(r){r.length=0},n.PI=3.141592653589793,n.PI2=2*3.141592653589793,n.IntPoint=function(){var r=arguments,a=r.length;if(this.X=0,this.Y=0,n.use_xyz)if(this.Z=0,a===3)this.X=r[0],this.Y=r[1],this.Z=r[2];else if(a===2)this.X=r[0],this.Y=r[1],this.Z=0;else if(a===1)if(r[0]instanceof n.DoublePoint){var c=r[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y),this.Z=0}else{var d=r[0];typeof d.Z>"u"&&(d.Z=0),this.X=d.X,this.Y=d.Y,this.Z=d.Z}else this.X=0,this.Y=0,this.Z=0;else if(a===2)this.X=r[0],this.Y=r[1];else if(a===1)if(r[0]instanceof n.DoublePoint){var c=r[0];this.X=n.Clipper.Round(c.X),this.Y=n.Clipper.Round(c.Y)}else{var d=r[0];this.X=d.X,this.Y=d.Y}else this.X=0,this.Y=0},n.IntPoint.op_Equality=function(r,a){return r.X===a.X&&r.Y===a.Y},n.IntPoint.op_Inequality=function(r,a){return r.X!==a.X||r.Y!==a.Y},n.IntPoint0=function(){this.X=0,this.Y=0,n.use_xyz&&(this.Z=0)},n.IntPoint0.prototype=n.IntPoint.prototype,n.IntPoint1=function(r){this.X=r.X,this.Y=r.Y,n.use_xyz&&(typeof r.Z>"u"?this.Z=0:this.Z=r.Z)},n.IntPoint1.prototype=n.IntPoint.prototype,n.IntPoint1dp=function(r){this.X=n.Clipper.Round(r.X),this.Y=n.Clipper.Round(r.Y),n.use_xyz&&(this.Z=0)},n.IntPoint1dp.prototype=n.IntPoint.prototype,n.IntPoint2=function(r,a,c){this.X=r,this.Y=a,n.use_xyz&&(typeof c>"u"?this.Z=0:this.Z=c)},n.IntPoint2.prototype=n.IntPoint.prototype,n.IntRect=function(){var r=arguments,a=r.length;if(a===4)this.left=r[0],this.top=r[1],this.right=r[2],this.bottom=r[3];else if(a===1){var c=r[0];this.left=c.left,this.top=c.top,this.right=c.right,this.bottom=c.bottom}else this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0=function(){this.left=0,this.top=0,this.right=0,this.bottom=0},n.IntRect0.prototype=n.IntRect.prototype,n.IntRect1=function(r){this.left=r.left,this.top=r.top,this.right=r.right,this.bottom=r.bottom},n.IntRect1.prototype=n.IntRect.prototype,n.IntRect4=function(r,a,c,d){this.left=r,this.top=a,this.right=c,this.bottom=d},n.IntRect4.prototype=n.IntRect.prototype,n.ClipType={ctIntersection:0,ctUnion:1,ctDifference:2,ctXor:3},n.PolyType={ptSubject:0,ptClip:1},n.PolyFillType={pftEvenOdd:0,pftNonZero:1,pftPositive:2,pftNegative:3},n.JoinType={jtSquare:0,jtRound:1,jtMiter:2},n.EndType={etOpenSquare:0,etOpenRound:1,etOpenButt:2,etClosedLine:3,etClosedPolygon:4},n.EdgeSide={esLeft:0,esRight:1},n.Direction={dRightToLeft:0,dLeftToRight:1},n.TEdge=function(){this.Bot=new n.IntPoint0,this.Curr=new n.IntPoint0,this.Top=new n.IntPoint0,this.Delta=new n.IntPoint0,this.Dx=0,this.PolyTyp=n.PolyType.ptSubject,this.Side=n.EdgeSide.esLeft,this.WindDelta=0,this.WindCnt=0,this.WindCnt2=0,this.OutIdx=0,this.Next=null,this.Prev=null,this.NextInLML=null,this.NextInAEL=null,this.PrevInAEL=null,this.NextInSEL=null,this.PrevInSEL=null},n.IntersectNode=function(){this.Edge1=null,this.Edge2=null,this.Pt=new n.IntPoint0},n.MyIntersectNodeSort=function(){},n.MyIntersectNodeSort.Compare=function(r,a){var c=a.Pt.Y-r.Pt.Y;return c>0?1:c<0?-1:0},n.LocalMinima=function(){this.Y=0,this.LeftBound=null,this.RightBound=null,this.Next=null},n.Scanbeam=function(){this.Y=0,this.Next=null},n.Maxima=function(){this.X=0,this.Next=null,this.Prev=null},n.OutRec=function(){this.Idx=0,this.IsHole=!1,this.IsOpen=!1,this.FirstLeft=null,this.Pts=null,this.BottomPt=null,this.PolyNode=null},n.OutPt=function(){this.Idx=0,this.Pt=new n.IntPoint0,this.Next=null,this.Prev=null},n.Join=function(){this.OutPt1=null,this.OutPt2=null,this.OffPt=new n.IntPoint0},n.ClipperBase=function(){this.m_MinimaList=null,this.m_CurrentLM=null,this.m_edges=new Array,this.m_UseFullRange=!1,this.m_HasOpenPaths=!1,this.PreserveCollinear=!1,this.m_Scanbeam=null,this.m_PolyOuts=null,this.m_ActiveEdges=null},n.ClipperBase.horizontal=-9007199254740992,n.ClipperBase.Skip=-2,n.ClipperBase.Unassigned=-1,n.ClipperBase.tolerance=1e-20,n.ClipperBase.loRange=47453132,n.ClipperBase.hiRange=0xfffffffffffff,n.ClipperBase.near_zero=function(r){return r>-n.ClipperBase.tolerance&&r<n.ClipperBase.tolerance},n.ClipperBase.IsHorizontal=function(r){return r.Delta.Y===0},n.ClipperBase.prototype.PointIsVertex=function(r,a){var c=a;do{if(n.IntPoint.op_Equality(c.Pt,r))return!0;c=c.Next}while(c!==a);return!1},n.ClipperBase.prototype.PointOnLineSegment=function(r,a,c,d){return d?r.X===a.X&&r.Y===a.Y||r.X===c.X&&r.Y===c.Y||r.X>a.X==r.X<c.X&&r.Y>a.Y==r.Y<c.Y&&Ct.op_Equality(Ct.Int128Mul(r.X-a.X,c.Y-a.Y),Ct.Int128Mul(c.X-a.X,r.Y-a.Y)):r.X===a.X&&r.Y===a.Y||r.X===c.X&&r.Y===c.Y||r.X>a.X==r.X<c.X&&r.Y>a.Y==r.Y<c.Y&&(r.X-a.X)*(c.Y-a.Y)===(c.X-a.X)*(r.Y-a.Y)},n.ClipperBase.prototype.PointOnPolygon=function(r,a,c){for(var d=a;;){if(this.PointOnLineSegment(r,d.Pt,d.Next.Pt,c))return!0;if(d=d.Next,d===a)break}return!1},n.ClipperBase.prototype.SlopesEqual=n.ClipperBase.SlopesEqual=function(){var r=arguments,a=r.length,c,d,_,T,L,V,k;return a===3?(c=r[0],d=r[1],k=r[2],k?Ct.op_Equality(Ct.Int128Mul(c.Delta.Y,d.Delta.X),Ct.Int128Mul(c.Delta.X,d.Delta.Y)):n.Cast_Int64(c.Delta.Y*d.Delta.X)===n.Cast_Int64(c.Delta.X*d.Delta.Y)):a===4?(_=r[0],T=r[1],L=r[2],k=r[3],k?Ct.op_Equality(Ct.Int128Mul(_.Y-T.Y,T.X-L.X),Ct.Int128Mul(_.X-T.X,T.Y-L.Y)):n.Cast_Int64((_.Y-T.Y)*(T.X-L.X))-n.Cast_Int64((_.X-T.X)*(T.Y-L.Y))===0):(_=r[0],T=r[1],L=r[2],V=r[3],k=r[4],k?Ct.op_Equality(Ct.Int128Mul(_.Y-T.Y,L.X-V.X),Ct.Int128Mul(_.X-T.X,L.Y-V.Y)):n.Cast_Int64((_.Y-T.Y)*(L.X-V.X))-n.Cast_Int64((_.X-T.X)*(L.Y-V.Y))===0)},n.ClipperBase.SlopesEqual3=function(r,a,c){return c?Ct.op_Equality(Ct.Int128Mul(r.Delta.Y,a.Delta.X),Ct.Int128Mul(r.Delta.X,a.Delta.Y)):n.Cast_Int64(r.Delta.Y*a.Delta.X)===n.Cast_Int64(r.Delta.X*a.Delta.Y)},n.ClipperBase.SlopesEqual4=function(r,a,c,d){return d?Ct.op_Equality(Ct.Int128Mul(r.Y-a.Y,a.X-c.X),Ct.Int128Mul(r.X-a.X,a.Y-c.Y)):n.Cast_Int64((r.Y-a.Y)*(a.X-c.X))-n.Cast_Int64((r.X-a.X)*(a.Y-c.Y))===0},n.ClipperBase.SlopesEqual5=function(r,a,c,d,_){return _?Ct.op_Equality(Ct.Int128Mul(r.Y-a.Y,c.X-d.X),Ct.Int128Mul(r.X-a.X,c.Y-d.Y)):n.Cast_Int64((r.Y-a.Y)*(c.X-d.X))-n.Cast_Int64((r.X-a.X)*(c.Y-d.Y))===0},n.ClipperBase.prototype.Clear=function(){this.DisposeLocalMinimaList();for(var r=0,a=this.m_edges.length;r<a;++r){for(var c=0,d=this.m_edges[r].length;c<d;++c)this.m_edges[r][c]=null;n.Clear(this.m_edges[r])}n.Clear(this.m_edges),this.m_UseFullRange=!1,this.m_HasOpenPaths=!1},n.ClipperBase.prototype.DisposeLocalMinimaList=function(){for(;this.m_MinimaList!==null;){var r=this.m_MinimaList.Next;this.m_MinimaList=null,this.m_MinimaList=r}this.m_CurrentLM=null},n.ClipperBase.prototype.RangeTest=function(r,a){a.Value?(r.X>n.ClipperBase.hiRange||r.Y>n.ClipperBase.hiRange||-r.X>n.ClipperBase.hiRange||-r.Y>n.ClipperBase.hiRange)&&n.Error("Coordinate outside allowed range in RangeTest()."):(r.X>n.ClipperBase.loRange||r.Y>n.ClipperBase.loRange||-r.X>n.ClipperBase.loRange||-r.Y>n.ClipperBase.loRange)&&(a.Value=!0,this.RangeTest(r,a))},n.ClipperBase.prototype.InitEdge=function(r,a,c,d){r.Next=a,r.Prev=c,r.Curr.X=d.X,r.Curr.Y=d.Y,n.use_xyz&&(r.Curr.Z=d.Z),r.OutIdx=-1},n.ClipperBase.prototype.InitEdge2=function(r,a){r.Curr.Y>=r.Next.Curr.Y?(r.Bot.X=r.Curr.X,r.Bot.Y=r.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Curr.Z),r.Top.X=r.Next.Curr.X,r.Top.Y=r.Next.Curr.Y,n.use_xyz&&(r.Top.Z=r.Next.Curr.Z)):(r.Top.X=r.Curr.X,r.Top.Y=r.Curr.Y,n.use_xyz&&(r.Top.Z=r.Curr.Z),r.Bot.X=r.Next.Curr.X,r.Bot.Y=r.Next.Curr.Y,n.use_xyz&&(r.Bot.Z=r.Next.Curr.Z)),this.SetDx(r),r.PolyTyp=a},n.ClipperBase.prototype.FindNextLocMin=function(r){for(var a;;){for(;n.IntPoint.op_Inequality(r.Bot,r.Prev.Bot)||n.IntPoint.op_Equality(r.Curr,r.Top);)r=r.Next;if(r.Dx!==n.ClipperBase.horizontal&&r.Prev.Dx!==n.ClipperBase.horizontal)break;for(;r.Prev.Dx===n.ClipperBase.horizontal;)r=r.Prev;for(a=r;r.Dx===n.ClipperBase.horizontal;)r=r.Next;if(r.Top.Y!==r.Prev.Bot.Y){a.Prev.Bot.X<r.Bot.X&&(r=a);break}}return r},n.ClipperBase.prototype.ProcessBound=function(r,a){var c,d=r,_;if(d.OutIdx===n.ClipperBase.Skip){if(r=d,a){for(;r.Top.Y===r.Next.Bot.Y;)r=r.Next;for(;r!==d&&r.Dx===n.ClipperBase.horizontal;)r=r.Prev}else{for(;r.Top.Y===r.Prev.Bot.Y;)r=r.Prev;for(;r!==d&&r.Dx===n.ClipperBase.horizontal;)r=r.Next}if(r===d)a?d=r.Next:d=r.Prev;else{a?r=d.Next:r=d.Prev;var T=new n.LocalMinima;T.Next=null,T.Y=r.Bot.Y,T.LeftBound=null,T.RightBound=r,r.WindDelta=0,d=this.ProcessBound(r,a),this.InsertLocalMinima(T)}return d}if(r.Dx===n.ClipperBase.horizontal&&(a?c=r.Prev:c=r.Next,c.Dx===n.ClipperBase.horizontal?c.Bot.X!==r.Bot.X&&c.Top.X!==r.Bot.X&&this.ReverseHorizontal(r):c.Bot.X!==r.Bot.X&&this.ReverseHorizontal(r)),c=r,a){for(;d.Top.Y===d.Next.Bot.Y&&d.Next.OutIdx!==n.ClipperBase.Skip;)d=d.Next;if(d.Dx===n.ClipperBase.horizontal&&d.Next.OutIdx!==n.ClipperBase.Skip){for(_=d;_.Prev.Dx===n.ClipperBase.horizontal;)_=_.Prev;_.Prev.Top.X>d.Next.Top.X&&(d=_.Prev)}for(;r!==d;)r.NextInLML=r.Next,r.Dx===n.ClipperBase.horizontal&&r!==c&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),r=r.Next;r.Dx===n.ClipperBase.horizontal&&r!==c&&r.Bot.X!==r.Prev.Top.X&&this.ReverseHorizontal(r),d=d.Next}else{for(;d.Top.Y===d.Prev.Bot.Y&&d.Prev.OutIdx!==n.ClipperBase.Skip;)d=d.Prev;if(d.Dx===n.ClipperBase.horizontal&&d.Prev.OutIdx!==n.ClipperBase.Skip){for(_=d;_.Next.Dx===n.ClipperBase.horizontal;)_=_.Next;(_.Next.Top.X===d.Prev.Top.X||_.Next.Top.X>d.Prev.Top.X)&&(d=_.Next)}for(;r!==d;)r.NextInLML=r.Prev,r.Dx===n.ClipperBase.horizontal&&r!==c&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),r=r.Prev;r.Dx===n.ClipperBase.horizontal&&r!==c&&r.Bot.X!==r.Next.Top.X&&this.ReverseHorizontal(r),d=d.Prev}return d},n.ClipperBase.prototype.AddPath=function(r,a,c){n.use_lines?!c&&a===n.PolyType.ptClip&&n.Error("AddPath: Open paths must be subject."):c||n.Error("AddPath: Open paths have been disabled.");var d=r.length-1;if(c)for(;d>0&&n.IntPoint.op_Equality(r[d],r[0]);)--d;for(;d>0&&n.IntPoint.op_Equality(r[d],r[d-1]);)--d;if(c&&d<2||!c&&d<1)return!1;for(var _=new Array,T=0;T<=d;T++)_.push(new n.TEdge);var L=!0;_[1].Curr.X=r[1].X,_[1].Curr.Y=r[1].Y,n.use_xyz&&(_[1].Curr.Z=r[1].Z);var V={Value:this.m_UseFullRange};this.RangeTest(r[0],V),this.m_UseFullRange=V.Value,V.Value=this.m_UseFullRange,this.RangeTest(r[d],V),this.m_UseFullRange=V.Value,this.InitEdge(_[0],_[1],_[d],r[0]),this.InitEdge(_[d],_[0],_[d-1],r[d]);for(var T=d-1;T>=1;--T)V.Value=this.m_UseFullRange,this.RangeTest(r[T],V),this.m_UseFullRange=V.Value,this.InitEdge(_[T],_[T+1],_[T-1],r[T]);for(var k=_[0],ct=k,Dt=k;;){if(ct.Curr===ct.Next.Curr&&(c||ct.Next!==k)){if(ct===ct.Next)break;ct===k&&(k=ct.Next),ct=this.RemoveEdge(ct),Dt=ct;continue}if(ct.Prev===ct.Next)break;if(c&&n.ClipperBase.SlopesEqual4(ct.Prev.Curr,ct.Curr,ct.Next.Curr,this.m_UseFullRange)&&(!this.PreserveCollinear||!this.Pt2IsBetweenPt1AndPt3(ct.Prev.Curr,ct.Curr,ct.Next.Curr))){ct===k&&(k=ct.Next),ct=this.RemoveEdge(ct),ct=ct.Prev,Dt=ct;continue}if(ct=ct.Next,ct===Dt||!c&&ct.Next===k)break}if(!c&&ct===ct.Next||c&&ct.Prev===ct.Next)return!1;c||(this.m_HasOpenPaths=!0,k.Prev.OutIdx=n.ClipperBase.Skip),ct=k;do this.InitEdge2(ct,a),ct=ct.Next,L&&ct.Curr.Y!==k.Curr.Y&&(L=!1);while(ct!==k);if(L){if(c)return!1;ct.Prev.OutIdx=n.ClipperBase.Skip;var wt=new n.LocalMinima;for(wt.Next=null,wt.Y=ct.Bot.Y,wt.LeftBound=null,wt.RightBound=ct,wt.RightBound.Side=n.EdgeSide.esRight,wt.RightBound.WindDelta=0;ct.Bot.X!==ct.Prev.Top.X&&this.ReverseHorizontal(ct),ct.Next.OutIdx!==n.ClipperBase.Skip;)ct.NextInLML=ct.Next,ct=ct.Next;return this.InsertLocalMinima(wt),this.m_edges.push(_),!0}this.m_edges.push(_);var It,re=null;for(n.IntPoint.op_Equality(ct.Prev.Bot,ct.Prev.Top)&&(ct=ct.Next);ct=this.FindNextLocMin(ct),ct!==re;){re===null&&(re=ct);var wt=new n.LocalMinima;wt.Next=null,wt.Y=ct.Bot.Y,ct.Dx<ct.Prev.Dx?(wt.LeftBound=ct.Prev,wt.RightBound=ct,It=!1):(wt.LeftBound=ct,wt.RightBound=ct.Prev,It=!0),wt.LeftBound.Side=n.EdgeSide.esLeft,wt.RightBound.Side=n.EdgeSide.esRight,c?wt.LeftBound.Next===wt.RightBound?wt.LeftBound.WindDelta=-1:wt.LeftBound.WindDelta=1:wt.LeftBound.WindDelta=0,wt.RightBound.WindDelta=-wt.LeftBound.WindDelta,ct=this.ProcessBound(wt.LeftBound,It),ct.OutIdx===n.ClipperBase.Skip&&(ct=this.ProcessBound(ct,It));var ye=this.ProcessBound(wt.RightBound,!It);ye.OutIdx===n.ClipperBase.Skip&&(ye=this.ProcessBound(ye,!It)),wt.LeftBound.OutIdx===n.ClipperBase.Skip?wt.LeftBound=null:wt.RightBound.OutIdx===n.ClipperBase.Skip&&(wt.RightBound=null),this.InsertLocalMinima(wt),It||(ct=ye)}return!0},n.ClipperBase.prototype.AddPaths=function(r,a,c){for(var d=!1,_=0,T=r.length;_<T;++_)this.AddPath(r[_],a,c)&&(d=!0);return d},n.ClipperBase.prototype.Pt2IsBetweenPt1AndPt3=function(r,a,c){return n.IntPoint.op_Equality(r,c)||n.IntPoint.op_Equality(r,a)||n.IntPoint.op_Equality(c,a)?!1:r.X!==c.X?a.X>r.X==a.X<c.X:a.Y>r.Y==a.Y<c.Y},n.ClipperBase.prototype.RemoveEdge=function(r){r.Prev.Next=r.Next,r.Next.Prev=r.Prev;var a=r.Next;return r.Prev=null,a},n.ClipperBase.prototype.SetDx=function(r){r.Delta.X=r.Top.X-r.Bot.X,r.Delta.Y=r.Top.Y-r.Bot.Y,r.Delta.Y===0?r.Dx=n.ClipperBase.horizontal:r.Dx=r.Delta.X/r.Delta.Y},n.ClipperBase.prototype.InsertLocalMinima=function(r){if(this.m_MinimaList===null)this.m_MinimaList=r;else if(r.Y>=this.m_MinimaList.Y)r.Next=this.m_MinimaList,this.m_MinimaList=r;else{for(var a=this.m_MinimaList;a.Next!==null&&r.Y<a.Next.Y;)a=a.Next;r.Next=a.Next,a.Next=r}},n.ClipperBase.prototype.PopLocalMinima=function(r,a){return a.v=this.m_CurrentLM,this.m_CurrentLM!==null&&this.m_CurrentLM.Y===r?(this.m_CurrentLM=this.m_CurrentLM.Next,!0):!1},n.ClipperBase.prototype.ReverseHorizontal=function(r){var a=r.Top.X;r.Top.X=r.Bot.X,r.Bot.X=a,n.use_xyz&&(a=r.Top.Z,r.Top.Z=r.Bot.Z,r.Bot.Z=a)},n.ClipperBase.prototype.Reset=function(){if(this.m_CurrentLM=this.m_MinimaList,this.m_CurrentLM!==null){this.m_Scanbeam=null;for(var r=this.m_MinimaList;r!==null;){this.InsertScanbeam(r.Y);var a=r.LeftBound;a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),a=r.RightBound,a!==null&&(a.Curr.X=a.Bot.X,a.Curr.Y=a.Bot.Y,n.use_xyz&&(a.Curr.Z=a.Bot.Z),a.OutIdx=n.ClipperBase.Unassigned),r=r.Next}this.m_ActiveEdges=null}},n.ClipperBase.prototype.InsertScanbeam=function(r){if(this.m_Scanbeam===null)this.m_Scanbeam=new n.Scanbeam,this.m_Scanbeam.Next=null,this.m_Scanbeam.Y=r;else if(r>this.m_Scanbeam.Y){var a=new n.Scanbeam;a.Y=r,a.Next=this.m_Scanbeam,this.m_Scanbeam=a}else{for(var c=this.m_Scanbeam;c.Next!==null&&r<=c.Next.Y;)c=c.Next;if(r===c.Y)return;var d=new n.Scanbeam;d.Y=r,d.Next=c.Next,c.Next=d}},n.ClipperBase.prototype.PopScanbeam=function(r){return this.m_Scanbeam===null?(r.v=0,!1):(r.v=this.m_Scanbeam.Y,this.m_Scanbeam=this.m_Scanbeam.Next,!0)},n.ClipperBase.prototype.LocalMinimaPending=function(){return this.m_CurrentLM!==null},n.ClipperBase.prototype.CreateOutRec=function(){var r=new n.OutRec;return r.Idx=n.ClipperBase.Unassigned,r.IsHole=!1,r.IsOpen=!1,r.FirstLeft=null,r.Pts=null,r.BottomPt=null,r.PolyNode=null,this.m_PolyOuts.push(r),r.Idx=this.m_PolyOuts.length-1,r},n.ClipperBase.prototype.DisposeOutRec=function(r){var a=this.m_PolyOuts[r];a.Pts=null,a=null,this.m_PolyOuts[r]=null},n.ClipperBase.prototype.UpdateEdgeIntoAEL=function(r){r.NextInLML===null&&n.Error("UpdateEdgeIntoAEL: invalid call");var a=r.PrevInAEL,c=r.NextInAEL;return r.NextInLML.OutIdx=r.OutIdx,a!==null?a.NextInAEL=r.NextInLML:this.m_ActiveEdges=r.NextInLML,c!==null&&(c.PrevInAEL=r.NextInLML),r.NextInLML.Side=r.Side,r.NextInLML.WindDelta=r.WindDelta,r.NextInLML.WindCnt=r.WindCnt,r.NextInLML.WindCnt2=r.WindCnt2,r=r.NextInLML,r.Curr.X=r.Bot.X,r.Curr.Y=r.Bot.Y,r.PrevInAEL=a,r.NextInAEL=c,n.ClipperBase.IsHorizontal(r)||this.InsertScanbeam(r.Top.Y),r},n.ClipperBase.prototype.SwapPositionsInAEL=function(r,a){if(!(r.NextInAEL===r.PrevInAEL||a.NextInAEL===a.PrevInAEL)){if(r.NextInAEL===a){var c=a.NextInAEL;c!==null&&(c.PrevInAEL=r);var d=r.PrevInAEL;d!==null&&(d.NextInAEL=a),a.PrevInAEL=d,a.NextInAEL=r,r.PrevInAEL=a,r.NextInAEL=c}else if(a.NextInAEL===r){var _=r.NextInAEL;_!==null&&(_.PrevInAEL=a);var T=a.PrevInAEL;T!==null&&(T.NextInAEL=r),r.PrevInAEL=T,r.NextInAEL=a,a.PrevInAEL=r,a.NextInAEL=_}else{var L=r.NextInAEL,V=r.PrevInAEL;r.NextInAEL=a.NextInAEL,r.NextInAEL!==null&&(r.NextInAEL.PrevInAEL=r),r.PrevInAEL=a.PrevInAEL,r.PrevInAEL!==null&&(r.PrevInAEL.NextInAEL=r),a.NextInAEL=L,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=a),a.PrevInAEL=V,a.PrevInAEL!==null&&(a.PrevInAEL.NextInAEL=a)}r.PrevInAEL===null?this.m_ActiveEdges=r:a.PrevInAEL===null&&(this.m_ActiveEdges=a)}},n.ClipperBase.prototype.DeleteFromAEL=function(r){var a=r.PrevInAEL,c=r.NextInAEL;a===null&&c===null&&r!==this.m_ActiveEdges||(a!==null?a.NextInAEL=c:this.m_ActiveEdges=c,c!==null&&(c.PrevInAEL=a),r.NextInAEL=null,r.PrevInAEL=null)},n.Clipper=function(r){typeof r>"u"&&(r=0),this.m_PolyOuts=null,this.m_ClipType=n.ClipType.ctIntersection,this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=null,this.m_IntersectNodeComparer=null,this.m_ExecuteLocked=!1,this.m_ClipFillType=n.PolyFillType.pftEvenOdd,this.m_SubjFillType=n.PolyFillType.pftEvenOdd,this.m_Joins=null,this.m_GhostJoins=null,this.m_UsingPolyTree=!1,this.ReverseSolution=!1,this.StrictlySimple=!1,n.ClipperBase.call(this),this.m_Scanbeam=null,this.m_Maxima=null,this.m_ActiveEdges=null,this.m_SortedEdges=null,this.m_IntersectList=new Array,this.m_IntersectNodeComparer=n.MyIntersectNodeSort.Compare,this.m_ExecuteLocked=!1,this.m_UsingPolyTree=!1,this.m_PolyOuts=new Array,this.m_Joins=new Array,this.m_GhostJoins=new Array,this.ReverseSolution=(1&r)!==0,this.StrictlySimple=(2&r)!==0,this.PreserveCollinear=(4&r)!==0,n.use_xyz&&(this.ZFillFunction=null)},n.Clipper.ioReverseSolution=1,n.Clipper.ioStrictlySimple=2,n.Clipper.ioPreserveCollinear=4,n.Clipper.prototype.Clear=function(){this.m_edges.length!==0&&(this.DisposeAllPolyPts(),n.ClipperBase.prototype.Clear.call(this))},n.Clipper.prototype.InsertMaxima=function(r){var a=new n.Maxima;if(a.X=r,this.m_Maxima===null)this.m_Maxima=a,this.m_Maxima.Next=null,this.m_Maxima.Prev=null;else if(r<this.m_Maxima.X)a.Next=this.m_Maxima,a.Prev=null,this.m_Maxima=a;else{for(var c=this.m_Maxima;c.Next!==null&&r>=c.Next.X;)c=c.Next;if(r===c.X)return;a.Next=c.Next,a.Prev=c,c.Next!==null&&(c.Next.Prev=a),c.Next=a}},n.Clipper.prototype.Execute=function(){var r=arguments,a=r.length,c=r[1]instanceof n.PolyTree;if(a===4&&!c){var d=r[0],_=r[1],T=r[2],L=r[3];if(this.m_ExecuteLocked)return!1;this.m_HasOpenPaths&&n.Error("Error: PolyTree struct is needed for open path clipping."),this.m_ExecuteLocked=!0,n.Clear(_),this.m_SubjFillType=T,this.m_ClipFillType=L,this.m_ClipType=d,this.m_UsingPolyTree=!1;try{var V=this.ExecuteInternal();V&&this.BuildResult(_)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return V}else if(a===4&&c){var d=r[0],k=r[1],T=r[2],L=r[3];if(this.m_ExecuteLocked)return!1;this.m_ExecuteLocked=!0,this.m_SubjFillType=T,this.m_ClipFillType=L,this.m_ClipType=d,this.m_UsingPolyTree=!0;try{var V=this.ExecuteInternal();V&&this.BuildResult2(k)}finally{this.DisposeAllPolyPts(),this.m_ExecuteLocked=!1}return V}else if(a===2&&!c){var d=r[0],_=r[1];return this.Execute(d,_,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}else if(a===2&&c){var d=r[0],k=r[1];return this.Execute(d,k,n.PolyFillType.pftEvenOdd,n.PolyFillType.pftEvenOdd)}},n.Clipper.prototype.FixHoleLinkage=function(r){if(!(r.FirstLeft===null||r.IsHole!==r.FirstLeft.IsHole&&r.FirstLeft.Pts!==null)){for(var a=r.FirstLeft;a!==null&&(a.IsHole===r.IsHole||a.Pts===null);)a=a.FirstLeft;r.FirstLeft=a}},n.Clipper.prototype.ExecuteInternal=function(){try{this.Reset(),this.m_SortedEdges=null,this.m_Maxima=null;var r={},a={};if(!this.PopScanbeam(r))return!1;for(this.InsertLocalMinimaIntoAEL(r.v);this.PopScanbeam(a)||this.LocalMinimaPending();){if(this.ProcessHorizontals(),this.m_GhostJoins.length=0,!this.ProcessIntersections(a.v))return!1;this.ProcessEdgesAtTopOfScanbeam(a.v),r.v=a.v,this.InsertLocalMinimaIntoAEL(r.v)}var c,d,_;for(d=0,_=this.m_PolyOuts.length;d<_;d++)c=this.m_PolyOuts[d],!(c.Pts===null||c.IsOpen)&&(c.IsHole^this.ReverseSolution)==this.Area$1(c)>0&&this.ReversePolyPtLinks(c.Pts);for(this.JoinCommonEdges(),d=0,_=this.m_PolyOuts.length;d<_;d++)c=this.m_PolyOuts[d],c.Pts!==null&&(c.IsOpen?this.FixupOutPolyline(c):this.FixupOutPolygon(c));return this.StrictlySimple&&this.DoSimplePolygons(),!0}finally{this.m_Joins.length=0,this.m_GhostJoins.length=0}},n.Clipper.prototype.DisposeAllPolyPts=function(){for(var r=0,a=this.m_PolyOuts.length;r<a;++r)this.DisposeOutRec(r);n.Clear(this.m_PolyOuts)},n.Clipper.prototype.AddJoin=function(r,a,c){var d=new n.Join;d.OutPt1=r,d.OutPt2=a,d.OffPt.X=c.X,d.OffPt.Y=c.Y,n.use_xyz&&(d.OffPt.Z=c.Z),this.m_Joins.push(d)},n.Clipper.prototype.AddGhostJoin=function(r,a){var c=new n.Join;c.OutPt1=r,c.OffPt.X=a.X,c.OffPt.Y=a.Y,n.use_xyz&&(c.OffPt.Z=a.Z),this.m_GhostJoins.push(c)},n.Clipper.prototype.SetZ=function(r,a,c){if(this.ZFillFunction!==null){if(r.Z!==0||this.ZFillFunction===null)return;n.IntPoint.op_Equality(r,a.Bot)?r.Z=a.Bot.Z:n.IntPoint.op_Equality(r,a.Top)?r.Z=a.Top.Z:n.IntPoint.op_Equality(r,c.Bot)?r.Z=c.Bot.Z:n.IntPoint.op_Equality(r,c.Top)?r.Z=c.Top.Z:this.ZFillFunction(a.Bot,a.Top,c.Bot,c.Top,r)}},n.Clipper.prototype.InsertLocalMinimaIntoAEL=function(r){for(var a={},c,d;this.PopLocalMinima(r,a);){c=a.v.LeftBound,d=a.v.RightBound;var _=null;if(c===null?(this.InsertEdgeIntoAEL(d,null),this.SetWindingCount(d),this.IsContributing(d)&&(_=this.AddOutPt(d,d.Bot))):d===null?(this.InsertEdgeIntoAEL(c,null),this.SetWindingCount(c),this.IsContributing(c)&&(_=this.AddOutPt(c,c.Bot)),this.InsertScanbeam(c.Top.Y)):(this.InsertEdgeIntoAEL(c,null),this.InsertEdgeIntoAEL(d,c),this.SetWindingCount(c),d.WindCnt=c.WindCnt,d.WindCnt2=c.WindCnt2,this.IsContributing(c)&&(_=this.AddLocalMinPoly(c,d,c.Bot)),this.InsertScanbeam(c.Top.Y)),d!==null&&(n.ClipperBase.IsHorizontal(d)?(d.NextInLML!==null&&this.InsertScanbeam(d.NextInLML.Top.Y),this.AddEdgeToSEL(d)):this.InsertScanbeam(d.Top.Y)),!(c===null||d===null)){if(_!==null&&n.ClipperBase.IsHorizontal(d)&&this.m_GhostJoins.length>0&&d.WindDelta!==0)for(var T=0,L=this.m_GhostJoins.length;T<L;T++){var V=this.m_GhostJoins[T];this.HorzSegmentsOverlap(V.OutPt1.Pt.X,V.OffPt.X,d.Bot.X,d.Top.X)&&this.AddJoin(V.OutPt1,_,V.OffPt)}if(c.OutIdx>=0&&c.PrevInAEL!==null&&c.PrevInAEL.Curr.X===c.Bot.X&&c.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(c.PrevInAEL.Curr,c.PrevInAEL.Top,c.Curr,c.Top,this.m_UseFullRange)&&c.WindDelta!==0&&c.PrevInAEL.WindDelta!==0){var k=this.AddOutPt(c.PrevInAEL,c.Bot);this.AddJoin(_,k,c.Top)}if(c.NextInAEL!==d){if(d.OutIdx>=0&&d.PrevInAEL.OutIdx>=0&&n.ClipperBase.SlopesEqual5(d.PrevInAEL.Curr,d.PrevInAEL.Top,d.Curr,d.Top,this.m_UseFullRange)&&d.WindDelta!==0&&d.PrevInAEL.WindDelta!==0){var k=this.AddOutPt(d.PrevInAEL,d.Bot);this.AddJoin(_,k,d.Top)}var ct=c.NextInAEL;if(ct!==null)for(;ct!==d;)this.IntersectEdges(d,ct,c.Curr),ct=ct.NextInAEL}}}},n.Clipper.prototype.InsertEdgeIntoAEL=function(r,a){if(this.m_ActiveEdges===null)r.PrevInAEL=null,r.NextInAEL=null,this.m_ActiveEdges=r;else if(a===null&&this.E2InsertsBeforeE1(this.m_ActiveEdges,r))r.PrevInAEL=null,r.NextInAEL=this.m_ActiveEdges,this.m_ActiveEdges.PrevInAEL=r,this.m_ActiveEdges=r;else{for(a===null&&(a=this.m_ActiveEdges);a.NextInAEL!==null&&!this.E2InsertsBeforeE1(a.NextInAEL,r);)a=a.NextInAEL;r.NextInAEL=a.NextInAEL,a.NextInAEL!==null&&(a.NextInAEL.PrevInAEL=r),r.PrevInAEL=a,a.NextInAEL=r}},n.Clipper.prototype.E2InsertsBeforeE1=function(r,a){return a.Curr.X===r.Curr.X?a.Top.Y>r.Top.Y?a.Top.X<n.Clipper.TopX(r,a.Top.Y):r.Top.X>n.Clipper.TopX(a,r.Top.Y):a.Curr.X<r.Curr.X},n.Clipper.prototype.IsEvenOddFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType===n.PolyFillType.pftEvenOdd:this.m_ClipFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsEvenOddAltFillType=function(r){return r.PolyTyp===n.PolyType.ptSubject?this.m_ClipFillType===n.PolyFillType.pftEvenOdd:this.m_SubjFillType===n.PolyFillType.pftEvenOdd},n.Clipper.prototype.IsContributing=function(r){var a,c;switch(r.PolyTyp===n.PolyType.ptSubject?(a=this.m_SubjFillType,c=this.m_ClipFillType):(a=this.m_ClipFillType,c=this.m_SubjFillType),a){case n.PolyFillType.pftEvenOdd:if(r.WindDelta===0&&r.WindCnt!==1)return!1;break;case n.PolyFillType.pftNonZero:if(Math.abs(r.WindCnt)!==1)return!1;break;case n.PolyFillType.pftPositive:if(r.WindCnt!==1)return!1;break;default:if(r.WindCnt!==-1)return!1;break}switch(this.m_ClipType){case n.ClipType.ctIntersection:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctUnion:switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}case n.ClipType.ctDifference:if(r.PolyTyp===n.PolyType.ptSubject)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2!==0;case n.PolyFillType.pftPositive:return r.WindCnt2>0;default:return r.WindCnt2<0}case n.ClipType.ctXor:if(r.WindDelta===0)switch(c){case n.PolyFillType.pftEvenOdd:case n.PolyFillType.pftNonZero:return r.WindCnt2===0;case n.PolyFillType.pftPositive:return r.WindCnt2<=0;default:return r.WindCnt2>=0}else return!0}return!0},n.Clipper.prototype.SetWindingCount=function(r){for(var a=r.PrevInAEL;a!==null&&(a.PolyTyp!==r.PolyTyp||a.WindDelta===0);)a=a.PrevInAEL;if(a===null){var c=r.PolyTyp===n.PolyType.ptSubject?this.m_SubjFillType:this.m_ClipFillType;r.WindDelta===0?r.WindCnt=c===n.PolyFillType.pftNegative?-1:1:r.WindCnt=r.WindDelta,r.WindCnt2=0,a=this.m_ActiveEdges}else if(r.WindDelta===0&&this.m_ClipType!==n.ClipType.ctUnion)r.WindCnt=1,r.WindCnt2=a.WindCnt2,a=a.NextInAEL;else if(this.IsEvenOddFillType(r)){if(r.WindDelta===0){for(var d=!0,_=a.PrevInAEL;_!==null;)_.PolyTyp===a.PolyTyp&&_.WindDelta!==0&&(d=!d),_=_.PrevInAEL;r.WindCnt=d?0:1}else r.WindCnt=r.WindDelta;r.WindCnt2=a.WindCnt2,a=a.NextInAEL}else a.WindCnt*a.WindDelta<0?Math.abs(a.WindCnt)>1?a.WindDelta*r.WindDelta<0?r.WindCnt=a.WindCnt:r.WindCnt=a.WindCnt+r.WindDelta:r.WindCnt=r.WindDelta===0?1:r.WindDelta:r.WindDelta===0?r.WindCnt=a.WindCnt<0?a.WindCnt-1:a.WindCnt+1:a.WindDelta*r.WindDelta<0?r.WindCnt=a.WindCnt:r.WindCnt=a.WindCnt+r.WindDelta,r.WindCnt2=a.WindCnt2,a=a.NextInAEL;if(this.IsEvenOddAltFillType(r))for(;a!==r;)a.WindDelta!==0&&(r.WindCnt2=r.WindCnt2===0?1:0),a=a.NextInAEL;else for(;a!==r;)r.WindCnt2+=a.WindDelta,a=a.NextInAEL},n.Clipper.prototype.AddEdgeToSEL=function(r){this.m_SortedEdges===null?(this.m_SortedEdges=r,r.PrevInSEL=null,r.NextInSEL=null):(r.NextInSEL=this.m_SortedEdges,r.PrevInSEL=null,this.m_SortedEdges.PrevInSEL=r,this.m_SortedEdges=r)},n.Clipper.prototype.PopEdgeFromSEL=function(r){if(r.v=this.m_SortedEdges,r.v===null)return!1;var a=r.v;return this.m_SortedEdges=r.v.NextInSEL,this.m_SortedEdges!==null&&(this.m_SortedEdges.PrevInSEL=null),a.NextInSEL=null,a.PrevInSEL=null,!0},n.Clipper.prototype.CopyAELToSEL=function(){var r=this.m_ActiveEdges;for(this.m_SortedEdges=r;r!==null;)r.PrevInSEL=r.PrevInAEL,r.NextInSEL=r.NextInAEL,r=r.NextInAEL},n.Clipper.prototype.SwapPositionsInSEL=function(r,a){if(!(r.NextInSEL===null&&r.PrevInSEL===null)&&!(a.NextInSEL===null&&a.PrevInSEL===null)){if(r.NextInSEL===a){var c=a.NextInSEL;c!==null&&(c.PrevInSEL=r);var d=r.PrevInSEL;d!==null&&(d.NextInSEL=a),a.PrevInSEL=d,a.NextInSEL=r,r.PrevInSEL=a,r.NextInSEL=c}else if(a.NextInSEL===r){var c=r.NextInSEL;c!==null&&(c.PrevInSEL=a);var d=a.PrevInSEL;d!==null&&(d.NextInSEL=r),r.PrevInSEL=d,r.NextInSEL=a,a.PrevInSEL=r,a.NextInSEL=c}else{var c=r.NextInSEL,d=r.PrevInSEL;r.NextInSEL=a.NextInSEL,r.NextInSEL!==null&&(r.NextInSEL.PrevInSEL=r),r.PrevInSEL=a.PrevInSEL,r.PrevInSEL!==null&&(r.PrevInSEL.NextInSEL=r),a.NextInSEL=c,a.NextInSEL!==null&&(a.NextInSEL.PrevInSEL=a),a.PrevInSEL=d,a.PrevInSEL!==null&&(a.PrevInSEL.NextInSEL=a)}r.PrevInSEL===null?this.m_SortedEdges=r:a.PrevInSEL===null&&(this.m_SortedEdges=a)}},n.Clipper.prototype.AddLocalMaxPoly=function(r,a,c){this.AddOutPt(r,c),a.WindDelta===0&&this.AddOutPt(a,c),r.OutIdx===a.OutIdx?(r.OutIdx=-1,a.OutIdx=-1):r.OutIdx<a.OutIdx?this.AppendPolygon(r,a):this.AppendPolygon(a,r)},n.Clipper.prototype.AddLocalMinPoly=function(r,a,c){var d,_,T;if(n.ClipperBase.IsHorizontal(a)||r.Dx>a.Dx?(d=this.AddOutPt(r,c),a.OutIdx=r.OutIdx,r.Side=n.EdgeSide.esLeft,a.Side=n.EdgeSide.esRight,_=r,_.PrevInAEL===a?T=a.PrevInAEL:T=_.PrevInAEL):(d=this.AddOutPt(a,c),r.OutIdx=a.OutIdx,r.Side=n.EdgeSide.esRight,a.Side=n.EdgeSide.esLeft,_=a,_.PrevInAEL===r?T=r.PrevInAEL:T=_.PrevInAEL),T!==null&&T.OutIdx>=0&&T.Top.Y<c.Y&&_.Top.Y<c.Y){var L=n.Clipper.TopX(T,c.Y),V=n.Clipper.TopX(_,c.Y);if(L===V&&_.WindDelta!==0&&T.WindDelta!==0&&n.ClipperBase.SlopesEqual5(new n.IntPoint2(L,c.Y),T.Top,new n.IntPoint2(V,c.Y),_.Top,this.m_UseFullRange)){var k=this.AddOutPt(T,c);this.AddJoin(d,k,_.Top)}}return d},n.Clipper.prototype.AddOutPt=function(r,a){if(r.OutIdx<0){var c=this.CreateOutRec();c.IsOpen=r.WindDelta===0;var d=new n.OutPt;return c.Pts=d,d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=d,d.Prev=d,c.IsOpen||this.SetHoleState(r,c),r.OutIdx=c.Idx,d}else{var c=this.m_PolyOuts[r.OutIdx],_=c.Pts,T=r.Side===n.EdgeSide.esLeft;if(T&&n.IntPoint.op_Equality(a,_.Pt))return _;if(!T&&n.IntPoint.op_Equality(a,_.Prev.Pt))return _.Prev;var d=new n.OutPt;return d.Idx=c.Idx,d.Pt.X=a.X,d.Pt.Y=a.Y,n.use_xyz&&(d.Pt.Z=a.Z),d.Next=_,d.Prev=_.Prev,d.Prev.Next=d,_.Prev=d,T&&(c.Pts=d),d}},n.Clipper.prototype.GetLastOutPt=function(r){var a=this.m_PolyOuts[r.OutIdx];return r.Side===n.EdgeSide.esLeft?a.Pts:a.Pts.Prev},n.Clipper.prototype.SwapPoints=function(r,a){var c=new n.IntPoint1(r.Value);r.Value.X=a.Value.X,r.Value.Y=a.Value.Y,n.use_xyz&&(r.Value.Z=a.Value.Z),a.Value.X=c.X,a.Value.Y=c.Y,n.use_xyz&&(a.Value.Z=c.Z)},n.Clipper.prototype.HorzSegmentsOverlap=function(r,a,c,d){var _;return r>a&&(_=r,r=a,a=_),c>d&&(_=c,c=d,d=_),r<d&&c<a},n.Clipper.prototype.SetHoleState=function(r,a){for(var c=r.PrevInAEL,d=null;c!==null;)c.OutIdx>=0&&c.WindDelta!==0&&(d===null?d=c:d.OutIdx===c.OutIdx&&(d=null)),c=c.PrevInAEL;d===null?(a.FirstLeft=null,a.IsHole=!1):(a.FirstLeft=this.m_PolyOuts[d.OutIdx],a.IsHole=!a.FirstLeft.IsHole)},n.Clipper.prototype.GetDx=function(r,a){return r.Y===a.Y?n.ClipperBase.horizontal:(a.X-r.X)/(a.Y-r.Y)},n.Clipper.prototype.FirstIsBottomPt=function(r,a){for(var c=r.Prev;n.IntPoint.op_Equality(c.Pt,r.Pt)&&c!==r;)c=c.Prev;var d=Math.abs(this.GetDx(r.Pt,c.Pt));for(c=r.Next;n.IntPoint.op_Equality(c.Pt,r.Pt)&&c!==r;)c=c.Next;var _=Math.abs(this.GetDx(r.Pt,c.Pt));for(c=a.Prev;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Prev;var T=Math.abs(this.GetDx(a.Pt,c.Pt));for(c=a.Next;n.IntPoint.op_Equality(c.Pt,a.Pt)&&c!==a;)c=c.Next;var L=Math.abs(this.GetDx(a.Pt,c.Pt));return Math.max(d,_)===Math.max(T,L)&&Math.min(d,_)===Math.min(T,L)?this.Area(r)>0:d>=T&&d>=L||_>=T&&_>=L},n.Clipper.prototype.GetBottomPt=function(r){for(var a=null,c=r.Next;c!==r;)c.Pt.Y>r.Pt.Y?(r=c,a=null):c.Pt.Y===r.Pt.Y&&c.Pt.X<=r.Pt.X&&(c.Pt.X<r.Pt.X?(a=null,r=c):c.Next!==r&&c.Prev!==r&&(a=c)),c=c.Next;if(a!==null)for(;a!==c;)for(this.FirstIsBottomPt(c,a)||(r=a),a=a.Next;n.IntPoint.op_Inequality(a.Pt,r.Pt);)a=a.Next;return r},n.Clipper.prototype.GetLowermostRec=function(r,a){r.BottomPt===null&&(r.BottomPt=this.GetBottomPt(r.Pts)),a.BottomPt===null&&(a.BottomPt=this.GetBottomPt(a.Pts));var c=r.BottomPt,d=a.BottomPt;return c.Pt.Y>d.Pt.Y?r:c.Pt.Y<d.Pt.Y?a:c.Pt.X<d.Pt.X?r:c.Pt.X>d.Pt.X||c.Next===c?a:d.Next===d||this.FirstIsBottomPt(c,d)?r:a},n.Clipper.prototype.OutRec1RightOfOutRec2=function(r,a){do if(r=r.FirstLeft,r===a)return!0;while(r!==null);return!1},n.Clipper.prototype.GetOutRec=function(r){for(var a=this.m_PolyOuts[r];a!==this.m_PolyOuts[a.Idx];)a=this.m_PolyOuts[a.Idx];return a},n.Clipper.prototype.AppendPolygon=function(r,a){var c=this.m_PolyOuts[r.OutIdx],d=this.m_PolyOuts[a.OutIdx],_;this.OutRec1RightOfOutRec2(c,d)?_=d:this.OutRec1RightOfOutRec2(d,c)?_=c:_=this.GetLowermostRec(c,d);var T=c.Pts,L=T.Prev,V=d.Pts,k=V.Prev;r.Side===n.EdgeSide.esLeft?a.Side===n.EdgeSide.esLeft?(this.ReversePolyPtLinks(V),V.Next=T,T.Prev=V,L.Next=k,k.Prev=L,c.Pts=k):(k.Next=T,T.Prev=k,V.Prev=L,L.Next=V,c.Pts=V):a.Side===n.EdgeSide.esRight?(this.ReversePolyPtLinks(V),L.Next=k,k.Prev=L,V.Next=T,T.Prev=V):(L.Next=V,V.Prev=L,T.Prev=k,k.Next=T),c.BottomPt=null,_===d&&(d.FirstLeft!==c&&(c.FirstLeft=d.FirstLeft),c.IsHole=d.IsHole),d.Pts=null,d.BottomPt=null,d.FirstLeft=c;var ct=r.OutIdx,Dt=a.OutIdx;r.OutIdx=-1,a.OutIdx=-1;for(var wt=this.m_ActiveEdges;wt!==null;){if(wt.OutIdx===Dt){wt.OutIdx=ct,wt.Side=r.Side;break}wt=wt.NextInAEL}d.Idx=c.Idx},n.Clipper.prototype.ReversePolyPtLinks=function(r){if(r!==null){var a,c;a=r;do c=a.Next,a.Next=a.Prev,a.Prev=c,a=c;while(a!==r)}},n.Clipper.SwapSides=function(r,a){var c=r.Side;r.Side=a.Side,a.Side=c},n.Clipper.SwapPolyIndexes=function(r,a){var c=r.OutIdx;r.OutIdx=a.OutIdx,a.OutIdx=c},n.Clipper.prototype.IntersectEdges=function(r,a,c){var d=r.OutIdx>=0,_=a.OutIdx>=0;if(n.use_xyz&&this.SetZ(c,r,a),n.use_lines&&(r.WindDelta===0||a.WindDelta===0)){if(r.WindDelta===0&&a.WindDelta===0)return;r.PolyTyp===a.PolyTyp&&r.WindDelta!==a.WindDelta&&this.m_ClipType===n.ClipType.ctUnion?r.WindDelta===0?_&&(this.AddOutPt(r,c),d&&(r.OutIdx=-1)):d&&(this.AddOutPt(a,c),_&&(a.OutIdx=-1)):r.PolyTyp!==a.PolyTyp&&(r.WindDelta===0&&Math.abs(a.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||a.WindCnt2===0)?(this.AddOutPt(r,c),d&&(r.OutIdx=-1)):a.WindDelta===0&&Math.abs(r.WindCnt)===1&&(this.m_ClipType!==n.ClipType.ctUnion||r.WindCnt2===0)&&(this.AddOutPt(a,c),_&&(a.OutIdx=-1)));return}if(r.PolyTyp===a.PolyTyp)if(this.IsEvenOddFillType(r)){var T=r.WindCnt;r.WindCnt=a.WindCnt,a.WindCnt=T}else r.WindCnt+a.WindDelta===0?r.WindCnt=-r.WindCnt:r.WindCnt+=a.WindDelta,a.WindCnt-r.WindDelta===0?a.WindCnt=-a.WindCnt:a.WindCnt-=r.WindDelta;else this.IsEvenOddFillType(a)?r.WindCnt2=r.WindCnt2===0?1:0:r.WindCnt2+=a.WindDelta,this.IsEvenOddFillType(r)?a.WindCnt2=a.WindCnt2===0?1:0:a.WindCnt2-=r.WindDelta;var L,V,k,ct;r.PolyTyp===n.PolyType.ptSubject?(L=this.m_SubjFillType,k=this.m_ClipFillType):(L=this.m_ClipFillType,k=this.m_SubjFillType),a.PolyTyp===n.PolyType.ptSubject?(V=this.m_SubjFillType,ct=this.m_ClipFillType):(V=this.m_ClipFillType,ct=this.m_SubjFillType);var Dt,wt;switch(L){case n.PolyFillType.pftPositive:Dt=r.WindCnt;break;case n.PolyFillType.pftNegative:Dt=-r.WindCnt;break;default:Dt=Math.abs(r.WindCnt);break}switch(V){case n.PolyFillType.pftPositive:wt=a.WindCnt;break;case n.PolyFillType.pftNegative:wt=-a.WindCnt;break;default:wt=Math.abs(a.WindCnt);break}if(d&&_)Dt!==0&&Dt!==1||wt!==0&&wt!==1||r.PolyTyp!==a.PolyTyp&&this.m_ClipType!==n.ClipType.ctXor?this.AddLocalMaxPoly(r,a,c):(this.AddOutPt(r,c),this.AddOutPt(a,c),n.Clipper.SwapSides(r,a),n.Clipper.SwapPolyIndexes(r,a));else if(d)(wt===0||wt===1)&&(this.AddOutPt(r,c),n.Clipper.SwapSides(r,a),n.Clipper.SwapPolyIndexes(r,a));else if(_)(Dt===0||Dt===1)&&(this.AddOutPt(a,c),n.Clipper.SwapSides(r,a),n.Clipper.SwapPolyIndexes(r,a));else if((Dt===0||Dt===1)&&(wt===0||wt===1)){var It,re;switch(k){case n.PolyFillType.pftPositive:It=r.WindCnt2;break;case n.PolyFillType.pftNegative:It=-r.WindCnt2;break;default:It=Math.abs(r.WindCnt2);break}switch(ct){case n.PolyFillType.pftPositive:re=a.WindCnt2;break;case n.PolyFillType.pftNegative:re=-a.WindCnt2;break;default:re=Math.abs(a.WindCnt2);break}if(r.PolyTyp!==a.PolyTyp)this.AddLocalMinPoly(r,a,c);else if(Dt===1&&wt===1)switch(this.m_ClipType){case n.ClipType.ctIntersection:It>0&&re>0&&this.AddLocalMinPoly(r,a,c);break;case n.ClipType.ctUnion:It<=0&&re<=0&&this.AddLocalMinPoly(r,a,c);break;case n.ClipType.ctDifference:(r.PolyTyp===n.PolyType.ptClip&&It>0&&re>0||r.PolyTyp===n.PolyType.ptSubject&&It<=0&&re<=0)&&this.AddLocalMinPoly(r,a,c);break;case n.ClipType.ctXor:this.AddLocalMinPoly(r,a,c);break}else n.Clipper.SwapSides(r,a)}},n.Clipper.prototype.DeleteFromSEL=function(r){var a=r.PrevInSEL,c=r.NextInSEL;a===null&&c===null&&r!==this.m_SortedEdges||(a!==null?a.NextInSEL=c:this.m_SortedEdges=c,c!==null&&(c.PrevInSEL=a),r.NextInSEL=null,r.PrevInSEL=null)},n.Clipper.prototype.ProcessHorizontals=function(){for(var r={};this.PopEdgeFromSEL(r);)this.ProcessHorizontal(r.v)},n.Clipper.prototype.GetHorzDirection=function(r,a){r.Bot.X<r.Top.X?(a.Left=r.Bot.X,a.Right=r.Top.X,a.Dir=n.Direction.dLeftToRight):(a.Left=r.Top.X,a.Right=r.Bot.X,a.Dir=n.Direction.dRightToLeft)},n.Clipper.prototype.ProcessHorizontal=function(r){var a={Dir:null,Left:null,Right:null};this.GetHorzDirection(r,a);for(var c=a.Dir,d=a.Left,_=a.Right,T=r.WindDelta===0,L=r,V=null;L.NextInLML!==null&&n.ClipperBase.IsHorizontal(L.NextInLML);)L=L.NextInLML;L.NextInLML===null&&(V=this.GetMaximaPair(L));var k=this.m_Maxima;if(k!==null)if(c===n.Direction.dLeftToRight){for(;k!==null&&k.X<=r.Bot.X;)k=k.Next;k!==null&&k.X>=L.Top.X&&(k=null)}else{for(;k.Next!==null&&k.Next.X<r.Bot.X;)k=k.Next;k.X<=L.Top.X&&(k=null)}for(var ct=null;;){for(var Dt=r===L,wt=this.GetNextInAEL(r,c);wt!==null;){if(k!==null)if(c===n.Direction.dLeftToRight)for(;k!==null&&k.X<wt.Curr.X;)r.OutIdx>=0&&!T&&this.AddOutPt(r,new n.IntPoint2(k.X,r.Bot.Y)),k=k.Next;else for(;k!==null&&k.X>wt.Curr.X;)r.OutIdx>=0&&!T&&this.AddOutPt(r,new n.IntPoint2(k.X,r.Bot.Y)),k=k.Prev;if(c===n.Direction.dLeftToRight&&wt.Curr.X>_||c===n.Direction.dRightToLeft&&wt.Curr.X<d||wt.Curr.X===r.Top.X&&r.NextInLML!==null&&wt.Dx<r.NextInLML.Dx)break;if(r.OutIdx>=0&&!T){n.use_xyz&&(c===n.Direction.dLeftToRight?this.SetZ(wt.Curr,r,wt):this.SetZ(wt.Curr,wt,r)),ct=this.AddOutPt(r,wt.Curr);for(var It=this.m_SortedEdges;It!==null;){if(It.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,It.Bot.X,It.Top.X)){var re=this.GetLastOutPt(It);this.AddJoin(re,ct,It.Top)}It=It.NextInSEL}this.AddGhostJoin(ct,r.Bot)}if(wt===V&&Dt){r.OutIdx>=0&&this.AddLocalMaxPoly(r,V,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(V);return}if(c===n.Direction.dLeftToRight){var ye=new n.IntPoint2(wt.Curr.X,r.Curr.Y);this.IntersectEdges(r,wt,ye)}else{var ye=new n.IntPoint2(wt.Curr.X,r.Curr.Y);this.IntersectEdges(wt,r,ye)}var le=this.GetNextInAEL(wt,c);this.SwapPositionsInAEL(r,wt),wt=le}if(r.NextInLML===null||!n.ClipperBase.IsHorizontal(r.NextInLML))break;r=this.UpdateEdgeIntoAEL(r),r.OutIdx>=0&&this.AddOutPt(r,r.Bot),a={Dir:c,Left:d,Right:_},this.GetHorzDirection(r,a),c=a.Dir,d=a.Left,_=a.Right}if(r.OutIdx>=0&&ct===null){ct=this.GetLastOutPt(r);for(var It=this.m_SortedEdges;It!==null;){if(It.OutIdx>=0&&this.HorzSegmentsOverlap(r.Bot.X,r.Top.X,It.Bot.X,It.Top.X)){var re=this.GetLastOutPt(It);this.AddJoin(re,ct,It.Top)}It=It.NextInSEL}this.AddGhostJoin(ct,r.Top)}if(r.NextInLML!==null)if(r.OutIdx>=0){if(ct=this.AddOutPt(r,r.Top),r=this.UpdateEdgeIntoAEL(r),r.WindDelta===0)return;var Te=r.PrevInAEL,le=r.NextInAEL;if(Te!==null&&Te.Curr.X===r.Bot.X&&Te.Curr.Y===r.Bot.Y&&Te.WindDelta===0&&Te.OutIdx>=0&&Te.Curr.Y>Te.Top.Y&&n.ClipperBase.SlopesEqual3(r,Te,this.m_UseFullRange)){var re=this.AddOutPt(Te,r.Bot);this.AddJoin(ct,re,r.Top)}else if(le!==null&&le.Curr.X===r.Bot.X&&le.Curr.Y===r.Bot.Y&&le.WindDelta!==0&&le.OutIdx>=0&&le.Curr.Y>le.Top.Y&&n.ClipperBase.SlopesEqual3(r,le,this.m_UseFullRange)){var re=this.AddOutPt(le,r.Bot);this.AddJoin(ct,re,r.Top)}}else r=this.UpdateEdgeIntoAEL(r);else r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r)},n.Clipper.prototype.GetNextInAEL=function(r,a){return a===n.Direction.dLeftToRight?r.NextInAEL:r.PrevInAEL},n.Clipper.prototype.IsMinima=function(r){return r!==null&&r.Prev.NextInLML!==r&&r.Next.NextInLML!==r},n.Clipper.prototype.IsMaxima=function(r,a){return r!==null&&r.Top.Y===a&&r.NextInLML===null},n.Clipper.prototype.IsIntermediate=function(r,a){return r.Top.Y===a&&r.NextInLML!==null},n.Clipper.prototype.GetMaximaPair=function(r){return n.IntPoint.op_Equality(r.Next.Top,r.Top)&&r.Next.NextInLML===null?r.Next:n.IntPoint.op_Equality(r.Prev.Top,r.Top)&&r.Prev.NextInLML===null?r.Prev:null},n.Clipper.prototype.GetMaximaPairEx=function(r){var a=this.GetMaximaPair(r);return a===null||a.OutIdx===n.ClipperBase.Skip||a.NextInAEL===a.PrevInAEL&&!n.ClipperBase.IsHorizontal(a)?null:a},n.Clipper.prototype.ProcessIntersections=function(r){if(this.m_ActiveEdges===null)return!0;try{if(this.BuildIntersectList(r),this.m_IntersectList.length===0)return!0;if(this.m_IntersectList.length===1||this.FixupIntersectionOrder())this.ProcessIntersectList();else return!1}catch{this.m_SortedEdges=null,this.m_IntersectList.length=0,n.Error("ProcessIntersections error")}return this.m_SortedEdges=null,!0},n.Clipper.prototype.BuildIntersectList=function(r){if(this.m_ActiveEdges!==null){var a=this.m_ActiveEdges;for(this.m_SortedEdges=a;a!==null;)a.PrevInSEL=a.PrevInAEL,a.NextInSEL=a.NextInAEL,a.Curr.X=n.Clipper.TopX(a,r),a=a.NextInAEL;for(var c=!0;c&&this.m_SortedEdges!==null;){for(c=!1,a=this.m_SortedEdges;a.NextInSEL!==null;){var d=a.NextInSEL,_=new n.IntPoint0;if(a.Curr.X>d.Curr.X){this.IntersectPoint(a,d,_),_.Y<r&&(_=new n.IntPoint2(n.Clipper.TopX(a,r),r));var T=new n.IntersectNode;T.Edge1=a,T.Edge2=d,T.Pt.X=_.X,T.Pt.Y=_.Y,n.use_xyz&&(T.Pt.Z=_.Z),this.m_IntersectList.push(T),this.SwapPositionsInSEL(a,d),c=!0}else a=d}if(a.PrevInSEL!==null)a.PrevInSEL.NextInSEL=null;else break}this.m_SortedEdges=null}},n.Clipper.prototype.EdgesAdjacent=function(r){return r.Edge1.NextInSEL===r.Edge2||r.Edge1.PrevInSEL===r.Edge2},n.Clipper.IntersectNodeSort=function(r,a){return a.Pt.Y-r.Pt.Y},n.Clipper.prototype.FixupIntersectionOrder=function(){this.m_IntersectList.sort(this.m_IntersectNodeComparer),this.CopyAELToSEL();for(var r=this.m_IntersectList.length,a=0;a<r;a++){if(!this.EdgesAdjacent(this.m_IntersectList[a])){for(var c=a+1;c<r&&!this.EdgesAdjacent(this.m_IntersectList[c]);)c++;if(c===r)return!1;var d=this.m_IntersectList[a];this.m_IntersectList[a]=this.m_IntersectList[c],this.m_IntersectList[c]=d}this.SwapPositionsInSEL(this.m_IntersectList[a].Edge1,this.m_IntersectList[a].Edge2)}return!0},n.Clipper.prototype.ProcessIntersectList=function(){for(var r=0,a=this.m_IntersectList.length;r<a;r++){var c=this.m_IntersectList[r];this.IntersectEdges(c.Edge1,c.Edge2,c.Pt),this.SwapPositionsInAEL(c.Edge1,c.Edge2)}this.m_IntersectList.length=0};var xe=function(r){return r<0?Math.ceil(r-.5):Math.round(r)},Re=function(r){return r<0?Math.ceil(r-.5):Math.floor(r+.5)},ce=function(r){return r<0?-Math.round(Math.abs(r)):Math.round(r)},Pe=function(r){return r<0?(r-=.5,r<-2147483648?Math.ceil(r):r|0):(r+=.5,r>2147483647?Math.floor(r):r|0)};s.msie?n.Clipper.Round=xe:s.chromium?n.Clipper.Round=ce:s.safari?n.Clipper.Round=Pe:n.Clipper.Round=Re,n.Clipper.TopX=function(r,a){return a===r.Top.Y?r.Top.X:r.Bot.X+n.Clipper.Round(r.Dx*(a-r.Bot.Y))},n.Clipper.prototype.IntersectPoint=function(r,a,c){c.X=0,c.Y=0;var d,_;if(r.Dx===a.Dx){c.Y=r.Curr.Y,c.X=n.Clipper.TopX(r,c.Y);return}if(r.Delta.X===0)c.X=r.Bot.X,n.ClipperBase.IsHorizontal(a)?c.Y=a.Bot.Y:(_=a.Bot.Y-a.Bot.X/a.Dx,c.Y=n.Clipper.Round(c.X/a.Dx+_));else if(a.Delta.X===0)c.X=a.Bot.X,n.ClipperBase.IsHorizontal(r)?c.Y=r.Bot.Y:(d=r.Bot.Y-r.Bot.X/r.Dx,c.Y=n.Clipper.Round(c.X/r.Dx+d));else{d=r.Bot.X-r.Bot.Y*r.Dx,_=a.Bot.X-a.Bot.Y*a.Dx;var T=(_-d)/(r.Dx-a.Dx);c.Y=n.Clipper.Round(T),Math.abs(r.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.Round(r.Dx*T+d):c.X=n.Clipper.Round(a.Dx*T+_)}if(c.Y<r.Top.Y||c.Y<a.Top.Y){if(r.Top.Y>a.Top.Y)return c.Y=r.Top.Y,c.X=n.Clipper.TopX(a,r.Top.Y),c.X<r.Top.X;c.Y=a.Top.Y,Math.abs(r.Dx)<Math.abs(a.Dx)?c.X=n.Clipper.TopX(r,c.Y):c.X=n.Clipper.TopX(a,c.Y)}c.Y>r.Curr.Y&&(c.Y=r.Curr.Y,Math.abs(r.Dx)>Math.abs(a.Dx)?c.X=n.Clipper.TopX(a,c.Y):c.X=n.Clipper.TopX(r,c.Y))},n.Clipper.prototype.ProcessEdgesAtTopOfScanbeam=function(r){for(var a=this.m_ActiveEdges;a!==null;){var c=this.IsMaxima(a,r);if(c){var d=this.GetMaximaPairEx(a);c=d===null||!n.ClipperBase.IsHorizontal(d)}if(c){this.StrictlySimple&&this.InsertMaxima(a.Top.X);var _=a.PrevInAEL;this.DoMaxima(a),_===null?a=this.m_ActiveEdges:a=_.NextInAEL}else{if(this.IsIntermediate(a,r)&&n.ClipperBase.IsHorizontal(a.NextInLML)?(a=this.UpdateEdgeIntoAEL(a),a.OutIdx>=0&&this.AddOutPt(a,a.Bot),this.AddEdgeToSEL(a)):(a.Curr.X=n.Clipper.TopX(a,r),a.Curr.Y=r),n.use_xyz&&(a.Top.Y===r?a.Curr.Z=a.Top.Z:a.Bot.Y===r?a.Curr.Z=a.Bot.Z:a.Curr.Z=0),this.StrictlySimple){var _=a.PrevInAEL;if(a.OutIdx>=0&&a.WindDelta!==0&&_!==null&&_.OutIdx>=0&&_.Curr.X===a.Curr.X&&_.WindDelta!==0){var T=new n.IntPoint1(a.Curr);n.use_xyz&&this.SetZ(T,_,a);var L=this.AddOutPt(_,T),V=this.AddOutPt(a,T);this.AddJoin(L,V,T)}}a=a.NextInAEL}}for(this.ProcessHorizontals(),this.m_Maxima=null,a=this.m_ActiveEdges;a!==null;){if(this.IsIntermediate(a,r)){var L=null;a.OutIdx>=0&&(L=this.AddOutPt(a,a.Top)),a=this.UpdateEdgeIntoAEL(a);var _=a.PrevInAEL,k=a.NextInAEL;if(_!==null&&_.Curr.X===a.Bot.X&&_.Curr.Y===a.Bot.Y&&L!==null&&_.OutIdx>=0&&_.Curr.Y===_.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,_.Curr,_.Top,this.m_UseFullRange)&&a.WindDelta!==0&&_.WindDelta!==0){var V=this.AddOutPt(ePrev2,a.Bot);this.AddJoin(L,V,a.Top)}else if(k!==null&&k.Curr.X===a.Bot.X&&k.Curr.Y===a.Bot.Y&&L!==null&&k.OutIdx>=0&&k.Curr.Y===k.Top.Y&&n.ClipperBase.SlopesEqual5(a.Curr,a.Top,k.Curr,k.Top,this.m_UseFullRange)&&a.WindDelta!==0&&k.WindDelta!==0){var V=this.AddOutPt(k,a.Bot);this.AddJoin(L,V,a.Top)}}a=a.NextInAEL}},n.Clipper.prototype.DoMaxima=function(r){var a=this.GetMaximaPairEx(r);if(a===null){r.OutIdx>=0&&this.AddOutPt(r,r.Top),this.DeleteFromAEL(r);return}for(var c=r.NextInAEL;c!==null&&c!==a;)this.IntersectEdges(r,c,r.Top),this.SwapPositionsInAEL(r,c),c=r.NextInAEL;r.OutIdx===-1&&a.OutIdx===-1?(this.DeleteFromAEL(r),this.DeleteFromAEL(a)):r.OutIdx>=0&&a.OutIdx>=0?(r.OutIdx>=0&&this.AddLocalMaxPoly(r,a,r.Top),this.DeleteFromAEL(r),this.DeleteFromAEL(a)):n.use_lines&&r.WindDelta===0?(r.OutIdx>=0&&(this.AddOutPt(r,r.Top),r.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(r),a.OutIdx>=0&&(this.AddOutPt(a,r.Top),a.OutIdx=n.ClipperBase.Unassigned),this.DeleteFromAEL(a)):n.Error("DoMaxima error")},n.Clipper.ReversePaths=function(r){for(var a=0,c=r.length;a<c;a++)r[a].reverse()},n.Clipper.Orientation=function(r){return n.Clipper.Area(r)>=0},n.Clipper.prototype.PointCount=function(r){if(r===null)return 0;var a=0,c=r;do a++,c=c.Next;while(c!==r);return a},n.Clipper.prototype.BuildResult=function(r){n.Clear(r);for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];if(d.Pts!==null){var _=d.Pts.Prev,T=this.PointCount(_);if(!(T<2)){for(var L=new Array(T),V=0;V<T;V++)L[V]=_.Pt,_=_.Prev;r.push(L)}}}},n.Clipper.prototype.BuildResult2=function(r){r.Clear();for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a],_=this.PointCount(d.Pts);if(!(d.IsOpen&&_<2||!d.IsOpen&&_<3)){this.FixHoleLinkage(d);var T=new n.PolyNode;r.m_AllPolys.push(T),d.PolyNode=T,T.m_polygon.length=_;for(var L=d.Pts.Prev,V=0;V<_;V++)T.m_polygon[V]=L.Pt,L=L.Prev}}for(var a=0,c=this.m_PolyOuts.length;a<c;a++){var d=this.m_PolyOuts[a];d.PolyNode!==null&&(d.IsOpen?(d.PolyNode.IsOpen=!0,r.AddChild(d.PolyNode)):d.FirstLeft!==null&&d.FirstLeft.PolyNode!==null?d.FirstLeft.PolyNode.AddChild(d.PolyNode):r.AddChild(d.PolyNode))}},n.Clipper.prototype.FixupOutPolyline=function(r){for(var a=r.Pts,c=a.Prev;a!==c;)if(a=a.Next,n.IntPoint.op_Equality(a.Pt,a.Prev.Pt)){a===c&&(c=a.Prev);var d=a.Prev;d.Next=a.Next,a.Next.Prev=d,a=d}a===a.Prev&&(r.Pts=null)},n.Clipper.prototype.FixupOutPolygon=function(r){var a=null;r.BottomPt=null;for(var c=r.Pts,d=this.PreserveCollinear||this.StrictlySimple;;){if(c.Prev===c||c.Prev===c.Next){r.Pts=null;return}if(n.IntPoint.op_Equality(c.Pt,c.Next.Pt)||n.IntPoint.op_Equality(c.Pt,c.Prev.Pt)||n.ClipperBase.SlopesEqual4(c.Prev.Pt,c.Pt,c.Next.Pt,this.m_UseFullRange)&&(!d||!this.Pt2IsBetweenPt1AndPt3(c.Prev.Pt,c.Pt,c.Next.Pt)))a=null,c.Prev.Next=c.Next,c.Next.Prev=c.Prev,c=c.Prev;else{if(c===a)break;a===null&&(a=c),c=c.Next}}r.Pts=c},n.Clipper.prototype.DupOutPt=function(r,a){var c=new n.OutPt;return c.Pt.X=r.Pt.X,c.Pt.Y=r.Pt.Y,n.use_xyz&&(c.Pt.Z=r.Pt.Z),c.Idx=r.Idx,a?(c.Next=r.Next,c.Prev=r,r.Next.Prev=c,r.Next=c):(c.Prev=r.Prev,c.Next=r,r.Prev.Next=c,r.Prev=c),c},n.Clipper.prototype.GetOverlap=function(r,a,c,d,_){return r<a?c<d?(_.Left=Math.max(r,c),_.Right=Math.min(a,d)):(_.Left=Math.max(r,d),_.Right=Math.min(a,c)):c<d?(_.Left=Math.max(a,c),_.Right=Math.min(r,d)):(_.Left=Math.max(a,d),_.Right=Math.min(r,c)),_.Left<_.Right},n.Clipper.prototype.JoinHorz=function(r,a,c,d,_,T){var L=r.Pt.X>a.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight,V=c.Pt.X>d.Pt.X?n.Direction.dRightToLeft:n.Direction.dLeftToRight;if(L===V)return!1;if(L===n.Direction.dLeftToRight){for(;r.Next.Pt.X<=_.X&&r.Next.Pt.X>=r.Pt.X&&r.Next.Pt.Y===_.Y;)r=r.Next;T&&r.Pt.X!==_.X&&(r=r.Next),a=this.DupOutPt(r,!T),n.IntPoint.op_Inequality(a.Pt,_)&&(r=a,r.Pt.X=_.X,r.Pt.Y=_.Y,n.use_xyz&&(r.Pt.Z=_.Z),a=this.DupOutPt(r,!T))}else{for(;r.Next.Pt.X>=_.X&&r.Next.Pt.X<=r.Pt.X&&r.Next.Pt.Y===_.Y;)r=r.Next;!T&&r.Pt.X!==_.X&&(r=r.Next),a=this.DupOutPt(r,T),n.IntPoint.op_Inequality(a.Pt,_)&&(r=a,r.Pt.X=_.X,r.Pt.Y=_.Y,n.use_xyz&&(r.Pt.Z=_.Z),a=this.DupOutPt(r,T))}if(V===n.Direction.dLeftToRight){for(;c.Next.Pt.X<=_.X&&c.Next.Pt.X>=c.Pt.X&&c.Next.Pt.Y===_.Y;)c=c.Next;T&&c.Pt.X!==_.X&&(c=c.Next),d=this.DupOutPt(c,!T),n.IntPoint.op_Inequality(d.Pt,_)&&(c=d,c.Pt.X=_.X,c.Pt.Y=_.Y,n.use_xyz&&(c.Pt.Z=_.Z),d=this.DupOutPt(c,!T))}else{for(;c.Next.Pt.X>=_.X&&c.Next.Pt.X<=c.Pt.X&&c.Next.Pt.Y===_.Y;)c=c.Next;!T&&c.Pt.X!==_.X&&(c=c.Next),d=this.DupOutPt(c,T),n.IntPoint.op_Inequality(d.Pt,_)&&(c=d,c.Pt.X=_.X,c.Pt.Y=_.Y,n.use_xyz&&(c.Pt.Z=_.Z),d=this.DupOutPt(c,T))}return L===n.Direction.dLeftToRight===T?(r.Prev=c,c.Next=r,a.Next=d,d.Prev=a):(r.Next=c,c.Prev=r,a.Prev=d,d.Next=a),!0},n.Clipper.prototype.JoinPoints=function(r,a,c){var d=r.OutPt1,_=new n.OutPt,T=r.OutPt2,L=new n.OutPt,V=r.OutPt1.Pt.Y===r.OffPt.Y;if(V&&n.IntPoint.op_Equality(r.OffPt,r.OutPt1.Pt)&&n.IntPoint.op_Equality(r.OffPt,r.OutPt2.Pt)){if(a!==c)return!1;for(_=r.OutPt1.Next;_!==d&&n.IntPoint.op_Equality(_.Pt,r.OffPt);)_=_.Next;var k=_.Pt.Y>r.OffPt.Y;for(L=r.OutPt2.Next;L!==T&&n.IntPoint.op_Equality(L.Pt,r.OffPt);)L=L.Next;var ct=L.Pt.Y>r.OffPt.Y;return k===ct?!1:k?(_=this.DupOutPt(d,!1),L=this.DupOutPt(T,!0),d.Prev=T,T.Next=d,_.Next=L,L.Prev=_,r.OutPt1=d,r.OutPt2=_,!0):(_=this.DupOutPt(d,!0),L=this.DupOutPt(T,!1),d.Next=T,T.Prev=d,_.Prev=L,L.Next=_,r.OutPt1=d,r.OutPt2=_,!0)}else if(V){for(_=d;d.Prev.Pt.Y===d.Pt.Y&&d.Prev!==_&&d.Prev!==T;)d=d.Prev;for(;_.Next.Pt.Y===_.Pt.Y&&_.Next!==d&&_.Next!==T;)_=_.Next;if(_.Next===d||_.Next===T)return!1;for(L=T;T.Prev.Pt.Y===T.Pt.Y&&T.Prev!==L&&T.Prev!==_;)T=T.Prev;for(;L.Next.Pt.Y===L.Pt.Y&&L.Next!==T&&L.Next!==d;)L=L.Next;if(L.Next===T||L.Next===d)return!1;var Dt={Left:null,Right:null};if(!this.GetOverlap(d.Pt.X,_.Pt.X,T.Pt.X,L.Pt.X,Dt))return!1;var wt=Dt.Left,It=Dt.Right,re=new n.IntPoint0,ye;return d.Pt.X>=wt&&d.Pt.X<=It?(re.X=d.Pt.X,re.Y=d.Pt.Y,n.use_xyz&&(re.Z=d.Pt.Z),ye=d.Pt.X>_.Pt.X):T.Pt.X>=wt&&T.Pt.X<=It?(re.X=T.Pt.X,re.Y=T.Pt.Y,n.use_xyz&&(re.Z=T.Pt.Z),ye=T.Pt.X>L.Pt.X):_.Pt.X>=wt&&_.Pt.X<=It?(re.X=_.Pt.X,re.Y=_.Pt.Y,n.use_xyz&&(re.Z=_.Pt.Z),ye=_.Pt.X>d.Pt.X):(re.X=L.Pt.X,re.Y=L.Pt.Y,n.use_xyz&&(re.Z=L.Pt.Z),ye=L.Pt.X>T.Pt.X),r.OutPt1=d,r.OutPt2=T,this.JoinHorz(d,_,T,L,re,ye)}else{for(_=d.Next;n.IntPoint.op_Equality(_.Pt,d.Pt)&&_!==d;)_=_.Next;var le=_.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,_.Pt,r.OffPt,this.m_UseFullRange);if(le){for(_=d.Prev;n.IntPoint.op_Equality(_.Pt,d.Pt)&&_!==d;)_=_.Prev;if(_.Pt.Y>d.Pt.Y||!n.ClipperBase.SlopesEqual4(d.Pt,_.Pt,r.OffPt,this.m_UseFullRange))return!1}for(L=T.Next;n.IntPoint.op_Equality(L.Pt,T.Pt)&&L!==T;)L=L.Next;var Te=L.Pt.Y>T.Pt.Y||!n.ClipperBase.SlopesEqual4(T.Pt,L.Pt,r.OffPt,this.m_UseFullRange);if(Te){for(L=T.Prev;n.IntPoint.op_Equality(L.Pt,T.Pt)&&L!==T;)L=L.Prev;if(L.Pt.Y>T.Pt.Y||!n.ClipperBase.SlopesEqual4(T.Pt,L.Pt,r.OffPt,this.m_UseFullRange))return!1}return _===d||L===T||_===L||a===c&&le===Te?!1:le?(_=this.DupOutPt(d,!1),L=this.DupOutPt(T,!0),d.Prev=T,T.Next=d,_.Next=L,L.Prev=_,r.OutPt1=d,r.OutPt2=_,!0):(_=this.DupOutPt(d,!0),L=this.DupOutPt(T,!1),d.Next=T,T.Prev=d,_.Prev=L,L.Next=_,r.OutPt1=d,r.OutPt2=_,!0)}},n.Clipper.GetBounds=function(r){for(var a=0,c=r.length;a<c&&r[a].length===0;)a++;if(a===c)return new n.IntRect(0,0,0,0);var d=new n.IntRect;for(d.left=r[a][0].X,d.right=d.left,d.top=r[a][0].Y,d.bottom=d.top;a<c;a++)for(var _=0,T=r[a].length;_<T;_++)r[a][_].X<d.left?d.left=r[a][_].X:r[a][_].X>d.right&&(d.right=r[a][_].X),r[a][_].Y<d.top?d.top=r[a][_].Y:r[a][_].Y>d.bottom&&(d.bottom=r[a][_].Y);return d},n.Clipper.prototype.GetBounds2=function(r){var a=r,c=new n.IntRect;for(c.left=r.Pt.X,c.right=r.Pt.X,c.top=r.Pt.Y,c.bottom=r.Pt.Y,r=r.Next;r!==a;)r.Pt.X<c.left&&(c.left=r.Pt.X),r.Pt.X>c.right&&(c.right=r.Pt.X),r.Pt.Y<c.top&&(c.top=r.Pt.Y),r.Pt.Y>c.bottom&&(c.bottom=r.Pt.Y),r=r.Next;return c},n.Clipper.PointInPolygon=function(r,a){var c=0,d=a.length;if(d<3)return 0;for(var _=a[0],T=1;T<=d;++T){var L=T===d?a[0]:a[T];if(L.Y===r.Y&&(L.X===r.X||_.Y===r.Y&&L.X>r.X==_.X<r.X))return-1;if(_.Y<r.Y!=L.Y<r.Y){if(_.X>=r.X)if(L.X>r.X)c=1-c;else{var V=(_.X-r.X)*(L.Y-r.Y)-(L.X-r.X)*(_.Y-r.Y);if(V===0)return-1;V>0==L.Y>_.Y&&(c=1-c)}else if(L.X>r.X){var V=(_.X-r.X)*(L.Y-r.Y)-(L.X-r.X)*(_.Y-r.Y);if(V===0)return-1;V>0==L.Y>_.Y&&(c=1-c)}}_=L}return c},n.Clipper.prototype.PointInPolygon=function(r,a){var c=0,d=a,_=r.X,T=r.Y,L=a.Pt.X,V=a.Pt.Y;do{a=a.Next;var k=a.Pt.X,ct=a.Pt.Y;if(ct===T&&(k===_||V===T&&k>_==L<_))return-1;if(V<T!=ct<T){if(L>=_)if(k>_)c=1-c;else{var Dt=(L-_)*(ct-T)-(k-_)*(V-T);if(Dt===0)return-1;Dt>0==ct>V&&(c=1-c)}else if(k>_){var Dt=(L-_)*(ct-T)-(k-_)*(V-T);if(Dt===0)return-1;Dt>0==ct>V&&(c=1-c)}}L=k,V=ct}while(d!==a);return c},n.Clipper.prototype.Poly2ContainsPoly1=function(r,a){var c=r;do{var d=this.PointInPolygon(c.Pt,a);if(d>=0)return d>0;c=c.Next}while(c!==r);return!0},n.Clipper.prototype.FixupFirstLefts1=function(r,a){for(var c,d,_=0,T=this.m_PolyOuts.length;_<T;_++)c=this.m_PolyOuts[_],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===r&&this.Poly2ContainsPoly1(c.Pts,a.Pts)&&(c.FirstLeft=a)},n.Clipper.prototype.FixupFirstLefts2=function(r,a){for(var c=a.FirstLeft,d,_,T=0,L=this.m_PolyOuts.length;T<L;T++)d=this.m_PolyOuts[T],!(d.Pts===null||d===a||d===r)&&(_=n.Clipper.ParseFirstLeft(d.FirstLeft),!(_!==c&&_!==r&&_!==a)&&(this.Poly2ContainsPoly1(d.Pts,r.Pts)?d.FirstLeft=r:this.Poly2ContainsPoly1(d.Pts,a.Pts)?d.FirstLeft=a:(d.FirstLeft===r||d.FirstLeft===a)&&(d.FirstLeft=c)))},n.Clipper.prototype.FixupFirstLefts3=function(r,a){for(var c,d,_=0,T=this.m_PolyOuts.length;_<T;_++)c=this.m_PolyOuts[_],d=n.Clipper.ParseFirstLeft(c.FirstLeft),c.Pts!==null&&d===r&&(c.FirstLeft=a)},n.Clipper.ParseFirstLeft=function(r){for(;r!==null&&r.Pts===null;)r=r.FirstLeft;return r},n.Clipper.prototype.JoinCommonEdges=function(){for(var r=0,a=this.m_Joins.length;r<a;r++){var c=this.m_Joins[r],d=this.GetOutRec(c.OutPt1.Idx),_=this.GetOutRec(c.OutPt2.Idx);if(!(d.Pts===null||_.Pts===null)&&!(d.IsOpen||_.IsOpen)){var T;d===_?T=d:this.OutRec1RightOfOutRec2(d,_)?T=_:this.OutRec1RightOfOutRec2(_,d)?T=d:T=this.GetLowermostRec(d,_),this.JoinPoints(c,d,_)&&(d===_?(d.Pts=c.OutPt1,d.BottomPt=null,_=this.CreateOutRec(),_.Pts=c.OutPt2,this.UpdateOutPtIdxs(_),this.Poly2ContainsPoly1(_.Pts,d.Pts)?(_.IsHole=!d.IsHole,_.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts2(_,d),(_.IsHole^this.ReverseSolution)==this.Area$1(_)>0&&this.ReversePolyPtLinks(_.Pts)):this.Poly2ContainsPoly1(d.Pts,_.Pts)?(_.IsHole=d.IsHole,d.IsHole=!_.IsHole,_.FirstLeft=d.FirstLeft,d.FirstLeft=_,this.m_UsingPolyTree&&this.FixupFirstLefts2(d,_),(d.IsHole^this.ReverseSolution)==this.Area$1(d)>0&&this.ReversePolyPtLinks(d.Pts)):(_.IsHole=d.IsHole,_.FirstLeft=d.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(d,_))):(_.Pts=null,_.BottomPt=null,_.Idx=d.Idx,d.IsHole=T.IsHole,T===_&&(d.FirstLeft=_.FirstLeft),_.FirstLeft=d,this.m_UsingPolyTree&&this.FixupFirstLefts3(_,d)))}}},n.Clipper.prototype.UpdateOutPtIdxs=function(r){var a=r.Pts;do a.Idx=r.Idx,a=a.Prev;while(a!==r.Pts)},n.Clipper.prototype.DoSimplePolygons=function(){for(var r=0;r<this.m_PolyOuts.length;){var a=this.m_PolyOuts[r++],c=a.Pts;if(!(c===null||a.IsOpen))do{for(var d=c.Next;d!==a.Pts;){if(n.IntPoint.op_Equality(c.Pt,d.Pt)&&d.Next!==c&&d.Prev!==c){var _=c.Prev,T=d.Prev;c.Prev=T,T.Next=c,d.Prev=_,_.Next=d,a.Pts=c;var L=this.CreateOutRec();L.Pts=d,this.UpdateOutPtIdxs(L),this.Poly2ContainsPoly1(L.Pts,a.Pts)?(L.IsHole=!a.IsHole,L.FirstLeft=a,this.m_UsingPolyTree&&this.FixupFirstLefts2(L,a)):this.Poly2ContainsPoly1(a.Pts,L.Pts)?(L.IsHole=a.IsHole,a.IsHole=!L.IsHole,L.FirstLeft=a.FirstLeft,a.FirstLeft=L,this.m_UsingPolyTree&&this.FixupFirstLefts2(a,L)):(L.IsHole=a.IsHole,L.FirstLeft=a.FirstLeft,this.m_UsingPolyTree&&this.FixupFirstLefts1(a,L)),d=c}d=d.Next}c=c.Next}while(c!==a.Pts)}},n.Clipper.Area=function(r){if(!Array.isArray(r))return 0;var a=r.length;if(a<3)return 0;for(var c=0,d=0,_=a-1;d<a;++d)c+=(r[_].X+r[d].X)*(r[_].Y-r[d].Y),_=d;return-c*.5},n.Clipper.prototype.Area=function(r){var a=r;if(r===null)return 0;var c=0;do c=c+(r.Prev.Pt.X+r.Pt.X)*(r.Prev.Pt.Y-r.Pt.Y),r=r.Next;while(r!==a);return c*.5},n.Clipper.prototype.Area$1=function(r){return this.Area(r.Pts)},n.Clipper.SimplifyPolygon=function(r,a){var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPath(r,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.SimplifyPolygons=function(r,a){typeof a>"u"&&(a=n.PolyFillType.pftEvenOdd);var c=new Array,d=new n.Clipper(0);return d.StrictlySimple=!0,d.AddPaths(r,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,a,a),c},n.Clipper.DistanceSqrd=function(r,a){var c=r.X-a.X,d=r.Y-a.Y;return c*c+d*d},n.Clipper.DistanceFromLineSqrd=function(r,a,c){var d=a.Y-c.Y,_=c.X-a.X,T=d*a.X+_*a.Y;return T=d*r.X+_*r.Y-T,T*T/(d*d+_*_)},n.Clipper.SlopesNearCollinear=function(r,a,c,d){return Math.abs(r.X-a.X)>Math.abs(r.Y-a.Y)?r.X>a.X==r.X<c.X?n.Clipper.DistanceFromLineSqrd(r,a,c)<d:a.X>r.X==a.X<c.X?n.Clipper.DistanceFromLineSqrd(a,r,c)<d:n.Clipper.DistanceFromLineSqrd(c,r,a)<d:r.Y>a.Y==r.Y<c.Y?n.Clipper.DistanceFromLineSqrd(r,a,c)<d:a.Y>r.Y==a.Y<c.Y?n.Clipper.DistanceFromLineSqrd(a,r,c)<d:n.Clipper.DistanceFromLineSqrd(c,r,a)<d},n.Clipper.PointsAreClose=function(r,a,c){var d=r.X-a.X,_=r.Y-a.Y;return d*d+_*_<=c},n.Clipper.ExcludeOp=function(r){var a=r.Prev;return a.Next=r.Next,r.Next.Prev=a,a.Idx=0,a},n.Clipper.CleanPolygon=function(r,a){typeof a>"u"&&(a=1.415);var c=r.length;if(c===0)return new Array;for(var d=new Array(c),_=0;_<c;++_)d[_]=new n.OutPt;for(var _=0;_<c;++_)d[_].Pt=r[_],d[_].Next=d[(_+1)%c],d[_].Next.Prev=d[_],d[_].Idx=0;for(var T=a*a,L=d[0];L.Idx===0&&L.Next!==L.Prev;)n.Clipper.PointsAreClose(L.Pt,L.Prev.Pt,T)?(L=n.Clipper.ExcludeOp(L),c--):n.Clipper.PointsAreClose(L.Prev.Pt,L.Next.Pt,T)?(n.Clipper.ExcludeOp(L.Next),L=n.Clipper.ExcludeOp(L),c-=2):n.Clipper.SlopesNearCollinear(L.Prev.Pt,L.Pt,L.Next.Pt,T)?(L=n.Clipper.ExcludeOp(L),c--):(L.Idx=1,L=L.Next);c<3&&(c=0);for(var V=new Array(c),_=0;_<c;++_)V[_]=new n.IntPoint1(L.Pt),L=L.Next;return d=null,V},n.Clipper.CleanPolygons=function(r,a){for(var c=new Array(r.length),d=0,_=r.length;d<_;d++)c[d]=n.Clipper.CleanPolygon(r[d],a);return c},n.Clipper.Minkowski=function(r,a,c,d){var _=d?1:0,T=r.length,L=a.length,V=new Array;if(c)for(var k=0;k<L;k++){for(var ct=new Array(T),Dt=0,wt=r.length,It=r[Dt];Dt<wt;Dt++,It=r[Dt])ct[Dt]=new n.IntPoint2(a[k].X+It.X,a[k].Y+It.Y);V.push(ct)}else for(var k=0;k<L;k++){for(var ct=new Array(T),Dt=0,wt=r.length,It=r[Dt];Dt<wt;Dt++,It=r[Dt])ct[Dt]=new n.IntPoint2(a[k].X-It.X,a[k].Y-It.Y);V.push(ct)}for(var re=new Array,k=0;k<L-1+_;k++)for(var Dt=0;Dt<T;Dt++){var ye=new Array;ye.push(V[k%L][Dt%T]),ye.push(V[(k+1)%L][Dt%T]),ye.push(V[(k+1)%L][(Dt+1)%T]),ye.push(V[k%L][(Dt+1)%T]),n.Clipper.Orientation(ye)||ye.reverse(),re.push(ye)}return re},n.Clipper.MinkowskiSum=function(r,a,c){if(a[0]instanceof Array){for(var _=a,L=new n.Paths,T=new n.Clipper,V=0;V<_.length;++V){var k=n.Clipper.Minkowski(r,_[V],!0,c);if(T.AddPaths(k,n.PolyType.ptSubject,!0),c){var d=n.Clipper.TranslatePath(_[V],r[0]);T.AddPath(d,n.PolyType.ptClip,!0)}}return T.Execute(n.ClipType.ctUnion,L,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),L}else{var d=a,_=n.Clipper.Minkowski(r,d,!0,c),T=new n.Clipper;return T.AddPaths(_,n.PolyType.ptSubject,!0),T.Execute(n.ClipType.ctUnion,_,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),_}},n.Clipper.TranslatePath=function(r,a){for(var c=new n.Path,d=0;d<r.length;d++)c.push(new n.IntPoint2(r[d].X+a.X,r[d].Y+a.Y));return c},n.Clipper.MinkowskiDiff=function(r,a){var c=n.Clipper.Minkowski(r,a,!1,!0),d=new n.Clipper;return d.AddPaths(c,n.PolyType.ptSubject,!0),d.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNonZero,n.PolyFillType.pftNonZero),c},n.Clipper.PolyTreeToPaths=function(r){var a=new Array;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntAny,a),a},n.Clipper.AddPolyNodeToPaths=function(r,a,c){var d=!0;switch(a){case n.Clipper.NodeType.ntOpen:return;case n.Clipper.NodeType.ntClosed:d=!r.IsOpen;break;default:break}r.m_polygon.length>0&&d&&c.push(r.m_polygon);for(var _=0,T=r.Childs(),L=T.length,V=T[_];_<L;_++,V=T[_])n.Clipper.AddPolyNodeToPaths(V,a,c)},n.Clipper.OpenPathsFromPolyTree=function(r){for(var a=new n.Paths,c=0,d=r.ChildCount();c<d;c++)r.Childs()[c].IsOpen&&a.push(r.Childs()[c].m_polygon);return a},n.Clipper.ClosedPathsFromPolyTree=function(r){var a=new n.Paths;return n.Clipper.AddPolyNodeToPaths(r,n.Clipper.NodeType.ntClosed,a),a},fe(n.Clipper,n.ClipperBase),n.Clipper.NodeType={ntAny:0,ntOpen:1,ntClosed:2},n.ClipperOffset=function(r,a){typeof r>"u"&&(r=2),typeof a>"u"&&(a=n.ClipperOffset.def_arc_tolerance),this.m_destPolys=new n.Paths,this.m_srcPoly=new n.Path,this.m_destPoly=new n.Path,this.m_normals=new Array,this.m_delta=0,this.m_sinA=0,this.m_sin=0,this.m_cos=0,this.m_miterLim=0,this.m_StepsPerRad=0,this.m_lowest=new n.IntPoint0,this.m_polyNodes=new n.PolyNode,this.MiterLimit=r,this.ArcTolerance=a,this.m_lowest.X=-1},n.ClipperOffset.two_pi=6.28318530717959,n.ClipperOffset.def_arc_tolerance=.25,n.ClipperOffset.prototype.Clear=function(){n.Clear(this.m_polyNodes.Childs()),this.m_lowest.X=-1},n.ClipperOffset.Round=n.Clipper.Round,n.ClipperOffset.prototype.AddPath=function(r,a,c){var d=r.length-1;if(!(d<0)){var _=new n.PolyNode;if(_.m_jointype=a,_.m_endtype=c,c===n.EndType.etClosedLine||c===n.EndType.etClosedPolygon)for(;d>0&&n.IntPoint.op_Equality(r[0],r[d]);)d--;_.m_polygon.push(r[0]);for(var T=0,L=0,V=1;V<=d;V++)n.IntPoint.op_Inequality(_.m_polygon[T],r[V])&&(T++,_.m_polygon.push(r[V]),(r[V].Y>_.m_polygon[L].Y||r[V].Y===_.m_polygon[L].Y&&r[V].X<_.m_polygon[L].X)&&(L=T));if(!(c===n.EndType.etClosedPolygon&&T<2)&&(this.m_polyNodes.AddChild(_),c===n.EndType.etClosedPolygon))if(this.m_lowest.X<0)this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,L);else{var k=this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon[this.m_lowest.Y];(_.m_polygon[L].Y>k.Y||_.m_polygon[L].Y===k.Y&&_.m_polygon[L].X<k.X)&&(this.m_lowest=new n.IntPoint2(this.m_polyNodes.ChildCount()-1,L))}}},n.ClipperOffset.prototype.AddPaths=function(r,a,c){for(var d=0,_=r.length;d<_;d++)this.AddPath(r[d],a,c)},n.ClipperOffset.prototype.FixOrientations=function(){if(this.m_lowest.X>=0&&!n.Clipper.Orientation(this.m_polyNodes.Childs()[this.m_lowest.X].m_polygon))for(var r=0;r<this.m_polyNodes.ChildCount();r++){var a=this.m_polyNodes.Childs()[r];(a.m_endtype===n.EndType.etClosedPolygon||a.m_endtype===n.EndType.etClosedLine&&n.Clipper.Orientation(a.m_polygon))&&a.m_polygon.reverse()}else for(var r=0;r<this.m_polyNodes.ChildCount();r++){var a=this.m_polyNodes.Childs()[r];a.m_endtype===n.EndType.etClosedLine&&!n.Clipper.Orientation(a.m_polygon)&&a.m_polygon.reverse()}},n.ClipperOffset.GetUnitNormal=function(r,a){var c=a.X-r.X,d=a.Y-r.Y;if(c===0&&d===0)return new n.DoublePoint2(0,0);var _=1/Math.sqrt(c*c+d*d);return c*=_,d*=_,new n.DoublePoint2(d,-c)},n.ClipperOffset.prototype.DoOffset=function(r){if(this.m_destPolys=new Array,this.m_delta=r,n.ClipperBase.near_zero(r)){for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];c.m_endtype===n.EndType.etClosedPolygon&&this.m_destPolys.push(c.m_polygon)}return}this.MiterLimit>2?this.m_miterLim=2/(this.MiterLimit*this.MiterLimit):this.m_miterLim=.5;var d;this.ArcTolerance<=0?d=n.ClipperOffset.def_arc_tolerance:this.ArcTolerance>Math.abs(r)*n.ClipperOffset.def_arc_tolerance?d=Math.abs(r)*n.ClipperOffset.def_arc_tolerance:d=this.ArcTolerance;var _=3.14159265358979/Math.acos(1-d/Math.abs(r));this.m_sin=Math.sin(n.ClipperOffset.two_pi/_),this.m_cos=Math.cos(n.ClipperOffset.two_pi/_),this.m_StepsPerRad=_/n.ClipperOffset.two_pi,r<0&&(this.m_sin=-this.m_sin);for(var a=0;a<this.m_polyNodes.ChildCount();a++){var c=this.m_polyNodes.Childs()[a];this.m_srcPoly=c.m_polygon;var T=this.m_srcPoly.length;if(!(T===0||r<=0&&(T<3||c.m_endtype!==n.EndType.etClosedPolygon))){if(this.m_destPoly=new Array,T===1){if(c.m_jointype===n.JoinType.jtRound)for(var L=1,V=0,k=1;k<=_;k++){this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+L*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+V*r)));var ct=L;L=L*this.m_cos-this.m_sin*V,V=ct*this.m_sin+V*this.m_cos}else for(var L=-1,V=-1,k=0;k<4;++k)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+L*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+V*r))),L<0?L=1:V<0?V=1:L=-1;this.m_destPolys.push(this.m_destPoly);continue}this.m_normals.length=0;for(var k=0;k<T-1;k++)this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[k],this.m_srcPoly[k+1]));if(c.m_endtype===n.EndType.etClosedLine||c.m_endtype===n.EndType.etClosedPolygon?this.m_normals.push(n.ClipperOffset.GetUnitNormal(this.m_srcPoly[T-1],this.m_srcPoly[0])):this.m_normals.push(new n.DoublePoint1(this.m_normals[T-2])),c.m_endtype===n.EndType.etClosedPolygon){for(var Dt=T-1,k=0;k<T;k++)Dt=this.OffsetPoint(k,Dt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else if(c.m_endtype===n.EndType.etClosedLine){for(var Dt=T-1,k=0;k<T;k++)Dt=this.OffsetPoint(k,Dt,c.m_jointype);this.m_destPolys.push(this.m_destPoly),this.m_destPoly=new Array;for(var wt=this.m_normals[T-1],k=T-1;k>0;k--)this.m_normals[k]=new n.DoublePoint2(-this.m_normals[k-1].X,-this.m_normals[k-1].Y);this.m_normals[0]=new n.DoublePoint2(-wt.X,-wt.Y),Dt=0;for(var k=T-1;k>=0;k--)Dt=this.OffsetPoint(k,Dt,c.m_jointype);this.m_destPolys.push(this.m_destPoly)}else{for(var Dt=0,k=1;k<T-1;++k)Dt=this.OffsetPoint(k,Dt,c.m_jointype);var It;if(c.m_endtype===n.EndType.etOpenButt){var k=T-1;It=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[k].X+this.m_normals[k].X*r),n.ClipperOffset.Round(this.m_srcPoly[k].Y+this.m_normals[k].Y*r)),this.m_destPoly.push(It),It=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[k].X-this.m_normals[k].X*r),n.ClipperOffset.Round(this.m_srcPoly[k].Y-this.m_normals[k].Y*r)),this.m_destPoly.push(It)}else{var k=T-1;Dt=T-2,this.m_sinA=0,this.m_normals[k]=new n.DoublePoint2(-this.m_normals[k].X,-this.m_normals[k].Y),c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(k,Dt):this.DoRound(k,Dt)}for(var k=T-1;k>0;k--)this.m_normals[k]=new n.DoublePoint2(-this.m_normals[k-1].X,-this.m_normals[k-1].Y);this.m_normals[0]=new n.DoublePoint2(-this.m_normals[1].X,-this.m_normals[1].Y),Dt=T-1;for(var k=Dt-1;k>0;--k)Dt=this.OffsetPoint(k,Dt,c.m_jointype);c.m_endtype===n.EndType.etOpenButt?(It=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X-this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y-this.m_normals[0].Y*r)),this.m_destPoly.push(It),It=new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[0].X+this.m_normals[0].X*r),n.ClipperOffset.Round(this.m_srcPoly[0].Y+this.m_normals[0].Y*r)),this.m_destPoly.push(It)):(Dt=1,this.m_sinA=0,c.m_endtype===n.EndType.etOpenSquare?this.DoSquare(0,1):this.DoRound(0,1)),this.m_destPolys.push(this.m_destPoly)}}}},n.ClipperOffset.prototype.Execute=function(){var r=arguments,a=r[0]instanceof n.PolyTree;if(a){var c=r[0],d=r[1];c.Clear(),this.FixOrientations(),this.DoOffset(d);var _=new n.Clipper(0);if(_.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)_.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var T=n.Clipper.GetBounds(this.m_destPolys),L=new n.Path;if(L.push(new n.IntPoint2(T.left-10,T.bottom+10)),L.push(new n.IntPoint2(T.right+10,T.bottom+10)),L.push(new n.IntPoint2(T.right+10,T.top-10)),L.push(new n.IntPoint2(T.left-10,T.top-10)),_.AddPath(L,n.PolyType.ptSubject,!0),_.ReverseSolution=!0,_.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.ChildCount()===1&&c.Childs()[0].ChildCount()>0){var V=c.Childs()[0];c.Childs()[0]=V.Childs()[0],c.Childs()[0].m_Parent=c;for(var k=1;k<V.ChildCount();k++)c.AddChild(V.Childs()[k])}else c.Clear()}}else{var c=r[0],d=r[1];n.Clear(c),this.FixOrientations(),this.DoOffset(d);var _=new n.Clipper(0);if(_.AddPaths(this.m_destPolys,n.PolyType.ptSubject,!0),d>0)_.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftPositive,n.PolyFillType.pftPositive);else{var T=n.Clipper.GetBounds(this.m_destPolys),L=new n.Path;L.push(new n.IntPoint2(T.left-10,T.bottom+10)),L.push(new n.IntPoint2(T.right+10,T.bottom+10)),L.push(new n.IntPoint2(T.right+10,T.top-10)),L.push(new n.IntPoint2(T.left-10,T.top-10)),_.AddPath(L,n.PolyType.ptSubject,!0),_.ReverseSolution=!0,_.Execute(n.ClipType.ctUnion,c,n.PolyFillType.pftNegative,n.PolyFillType.pftNegative),c.length>0&&c.splice(0,1)}}},n.ClipperOffset.prototype.OffsetPoint=function(r,a,c){if(this.m_sinA=this.m_normals[a].X*this.m_normals[r].Y-this.m_normals[r].X*this.m_normals[a].Y,Math.abs(this.m_sinA*this.m_delta)<1){var d=this.m_normals[a].X*this.m_normals[r].X+this.m_normals[r].Y*this.m_normals[a].Y;if(d>0)return this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[a].Y*this.m_delta))),a}else this.m_sinA>1?this.m_sinA=1:this.m_sinA<-1&&(this.m_sinA=-1);if(this.m_sinA*this.m_delta<0)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[a].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[a].Y*this.m_delta))),this.m_destPoly.push(new n.IntPoint1(this.m_srcPoly[r])),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)));else switch(c){case n.JoinType.jtMiter:{var _=1+(this.m_normals[r].X*this.m_normals[a].X+this.m_normals[r].Y*this.m_normals[a].Y);_>=this.m_miterLim?this.DoMiter(r,a,_):this.DoSquare(r,a);break}case n.JoinType.jtSquare:this.DoSquare(r,a);break;case n.JoinType.jtRound:this.DoRound(r,a);break}return a=r,a},n.ClipperOffset.prototype.DoSquare=function(r,a){var c=Math.tan(Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[r].X+this.m_normals[a].Y*this.m_normals[r].Y)/4);this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[a].X-this.m_normals[a].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[a].Y+this.m_normals[a].X*c)))),this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_delta*(this.m_normals[r].X+this.m_normals[r].Y*c)),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_delta*(this.m_normals[r].Y-this.m_normals[r].X*c))))},n.ClipperOffset.prototype.DoMiter=function(r,a,c){var d=this.m_delta/c;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+(this.m_normals[a].X+this.m_normals[r].X)*d),n.ClipperOffset.Round(this.m_srcPoly[r].Y+(this.m_normals[a].Y+this.m_normals[r].Y)*d)))},n.ClipperOffset.prototype.DoRound=function(r,a){for(var c=Math.atan2(this.m_sinA,this.m_normals[a].X*this.m_normals[r].X+this.m_normals[a].Y*this.m_normals[r].Y),d=Math.max(n.Cast_Int32(n.ClipperOffset.Round(this.m_StepsPerRad*Math.abs(c))),1),_=this.m_normals[a].X,T=this.m_normals[a].Y,L,V=0;V<d;++V)this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+_*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+T*this.m_delta))),L=_,_=_*this.m_cos-this.m_sin*T,T=L*this.m_sin+T*this.m_cos;this.m_destPoly.push(new n.IntPoint2(n.ClipperOffset.Round(this.m_srcPoly[r].X+this.m_normals[r].X*this.m_delta),n.ClipperOffset.Round(this.m_srcPoly[r].Y+this.m_normals[r].Y*this.m_delta)))},n.Error=function(r){try{throw new Error(r)}catch(a){alert(a.message)}},n.JS={},n.JS.AreaOfPolygon=function(r,a){return a||(a=1),n.Clipper.Area(r)/(a*a)},n.JS.AreaOfPolygons=function(r,a){a||(a=1);for(var c=0,d=0;d<r.length;d++)c+=n.Clipper.Area(r[d]);return c/(a*a)},n.JS.BoundsOfPath=function(r,a){return n.JS.BoundsOfPaths([r],a)},n.JS.BoundsOfPaths=function(r,a){a||(a=1);var c=n.Clipper.GetBounds(r);return c.left/=a,c.bottom/=a,c.right/=a,c.top/=a,c},n.JS.Clean=function(d,a){if(!(d instanceof Array))return[];var c=d[0]instanceof Array,d=n.JS.Clone(d);if(typeof a!="number"||a===null)return n.Error("Delta is not a number in Clean()."),d;if(d.length===0||d.length===1&&d[0].length===0||a<0)return d;c||(d=[d]);for(var _=d.length,T,L,V,k,ct,Dt,wt,It=[],re=0;re<_;re++)if(L=d[re],T=L.length,T!==0){if(T<3){V=L,It.push(V);continue}for(V=L,k=a*a,ct=L[0],Dt=1,wt=1;wt<T;wt++)(L[wt].X-ct.X)*(L[wt].X-ct.X)+(L[wt].Y-ct.Y)*(L[wt].Y-ct.Y)<=k||(V[Dt]=L[wt],ct=L[wt],Dt++);ct=L[Dt-1],(L[0].X-ct.X)*(L[0].X-ct.X)+(L[0].Y-ct.Y)*(L[0].Y-ct.Y)<=k&&Dt--,Dt<T&&V.splice(Dt,T-Dt),V.length&&It.push(V)}return!c&&It.length?It=It[0]:!c&&It.length===0?It=[]:c&&It.length===0&&(It=[[]]),It},n.JS.Clone=function(r){if(!(r instanceof Array))return[];if(r.length===0)return[];if(r.length===1&&r[0].length===0)return[[]];var a=r[0]instanceof Array;a||(r=[r]);var c=r.length,d,_,T,L,V=new Array(c);for(_=0;_<c;_++){for(d=r[_].length,L=new Array(d),T=0;T<d;T++)L[T]={X:r[_][T].X,Y:r[_][T].Y};V[_]=L}return a||(V=V[0]),V},n.JS.Lighten=function(r,a){if(!(r instanceof Array))return[];if(typeof a!="number"||a===null)return n.Error("Tolerance is not a number in Lighten()."),n.JS.Clone(r);if(r.length===0||r.length===1&&r[0].length===0||a<0)return n.JS.Clone(r);var c=r[0]instanceof Array;c||(r=[r]);var d,_,T,L,V,k,ct,Dt,wt,It,re,ye,le,Te,Xe,wn,bs,Pd=r.length,Cd=a*a,Ts=[];for(d=0;d<Pd;d++)if(T=r[d],k=T.length,k!==0){for(L=0;L<1e6;L++){for(V=[],k=T.length,T[k-1].X!==T[0].X||T[k-1].Y!==T[0].Y?(ye=1,T.push({X:T[0].X,Y:T[0].Y}),k=T.length):ye=0,re=[],_=0;_<k-2;_++)ct=T[_],wt=T[_+1],Dt=T[_+2],wn=ct.X,bs=ct.Y,le=Dt.X-wn,Te=Dt.Y-bs,(le!==0||Te!==0)&&(Xe=((wt.X-wn)*le+(wt.Y-bs)*Te)/(le*le+Te*Te),Xe>1?(wn=Dt.X,bs=Dt.Y):Xe>0&&(wn+=le*Xe,bs+=Te*Xe)),le=wt.X-wn,Te=wt.Y-bs,It=le*le+Te*Te,It<=Cd&&(re[_+1]=1,_++);for(V.push({X:T[0].X,Y:T[0].Y}),_=1;_<k-1;_++)re[_]||V.push({X:T[_].X,Y:T[_].Y});if(V.push({X:T[k-1].X,Y:T[k-1].Y}),ye&&T.pop(),re.length)T=V;else break}k=V.length,V[k-1].X===V[0].X&&V[k-1].Y===V[0].Y&&V.pop(),V.length>2&&Ts.push(V)}return c||(Ts=Ts[0]),typeof Ts>"u"&&(Ts=[]),Ts},n.JS.PerimeterOfPath=function(r,a,c){if(typeof r>"u")return 0;var d=Math.sqrt,_=0,T,L,V=0,k=0,ct=0,Dt=0,wt=r.length;if(wt<2)return 0;for(a&&(r[wt]=r[0],wt++);--wt;)T=r[wt],V=T.X,k=T.Y,L=r[wt-1],ct=L.X,Dt=L.Y,_+=d((V-ct)*(V-ct)+(k-Dt)*(k-Dt));return a&&r.pop(),_/c},n.JS.PerimeterOfPaths=function(r,a,c){c||(c=1);for(var d=0,_=0;_<r.length;_++)d+=n.JS.PerimeterOfPath(r[_],a,c);return d},n.JS.ScaleDownPath=function(r,a){var c,d;for(a||(a=1),c=r.length;c--;)d=r[c],d.X=d.X/a,d.Y=d.Y/a},n.JS.ScaleDownPaths=function(r,a){var c,d,_;for(a||(a=1),c=r.length;c--;)for(d=r[c].length;d--;)_=r[c][d],_.X=_.X/a,_.Y=_.Y/a},n.JS.ScaleUpPath=function(r,a){var c,d,_=Math.round;for(a||(a=1),c=r.length;c--;)d=r[c],d.X=_(d.X*a),d.Y=_(d.Y*a)},n.JS.ScaleUpPaths=function(r,a){var c,d,_,T=Math.round;for(a||(a=1),c=r.length;c--;)for(d=r[c].length;d--;)_=r[c][d],_.X=T(_.X*a),_.Y=T(_.Y*a)},n.ExPolygons=function(){return[]},n.ExPolygon=function(){this.outer=null,this.holes=null},n.JS.AddOuterPolyNodeToExPolygons=function(r,a){var c=new n.ExPolygon;c.outer=r.Contour();var d=r.Childs(),_=d.length;c.holes=new Array(_);var T,L,V,k,ct,Dt;for(V=0;V<_;V++)for(T=d[V],c.holes[V]=T.Contour(),k=0,ct=T.Childs(),Dt=ct.length;k<Dt;k++)L=ct[k],n.JS.AddOuterPolyNodeToExPolygons(L,a);a.push(c)},n.JS.ExPolygonsToPaths=function(r){var a,c,d,_,T=new n.Paths;for(a=0,d=r.length;a<d;a++)for(T.push(r[a].outer),c=0,_=r[a].holes.length;c<_;c++)T.push(r[a].holes[c]);return T},n.JS.PolyTreeToExPolygons=function(r){var a=new n.ExPolygons,c,d,_,T;for(d=0,_=r.Childs(),T=_.length;d<T;d++)c=_[d],n.JS.AddOuterPolyNodeToExPolygons(c,a);return a}})()});var Vi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Hi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Cu=0,Xc=1,Iu=2;var ls=1,Ru=2,nr=3,oi=0,an=1,ln=2,Ti=0,ir=1,Wc=2,Yc=3,qc=4,Ha=5;var cs=100,Lu=101,Du=102,Nu=103,Ou=104,Fu=200,hs=201,Uu=202,Bu=203,Zc=204,Jc=205,zu=206,ku=207,Gu=208,Vu=209,Hu=210,Xu=211,Wu=212,Yu=213,qu=214,ha=0,ua=1,fa=2,ks=3,da=4,pa=5,ma=6,ga=7,Xa=0,Zu=1,Ju=2,ai=0,$c=1,Kc=2,jc=3,Qc=4,th=5,eh=6,ro=7;var nh=300,wi=301,Xi=302,oo=303,ao=304,Oi=1e3,Qn=1001,_a=1002,Je=1003,Wa=1004;var ih=1005;var gn=1006,$u=1007;var us=1008;var Mn=1009,sh=1010,rh=1011,sr=1012,Ya=1013,Jn=1014,Sn=1015,Nn=1016,qa=1017,Za=1018,fs=1020,oh=35902,ah=35899,lh=1021,ch=1022,$n=1023,ei=1026,li=1027,Ja=1028,$a=1029,Wi=1030,Ka=1031;var ja=1033,lo=33776,co=33777,ho=33778,uo=33779,Qa=35840,tl=35841,el=35842,nl=35843,il=36196,sl=37492,rl=37496,ol=37488,al=37489,fo=37490,ll=37491,cl=37808,hl=37809,ul=37810,fl=37811,dl=37812,pl=37813,ml=37814,gl=37815,_l=37816,xl=37817,yl=37818,vl=37819,Ml=37820,Sl=37821,bl=36492,Tl=36494,wl=36495,Al=36283,El=36284,po=36285,Pl=36286;var Cr=2300,xa=2301,la=2302,Lc=2303,Dc=2400,Nc=2401,Oc=2402;var Ku=3200;var mo=0,ju=1,Ai="",je="srgb",Ir="srgb-linear",Rr="linear",ze="srgb";var ca=7680;var Qu=519,tf=512,ef=513,nf=514,hh=515,sf=516,rf=517,uh=518,fh=519,of=35044;var dh="300 es",Un=2e3,Gs=2001;function Ud(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Bd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bd.Float16Array=Float16Array);function zd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Lr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function af(){let n=Lr("canvas");return n.style.display="block",n}var Yh={},Vs=null;function ph(...n){let t="THREE."+n.shift();Vs?Vs("log",t,...n):console.log(t,...n)}function lf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ve(...n){n=lf(n);let t="THREE."+n.shift();if(Vs)Vs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function _e(...n){n=lf(n);let t="THREE."+n.shift();if(Vs)Vs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ti(...n){let t=n.join(" ");t in Yh||(Yh[t]=!0,ve(...n))}function cf(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}var hf={[ha]:ha,[fa]:ma,[da]:da,[ks]:pa,[ua]:ua,[ma]:fa,[ga]:ga,[pa]:ks},Yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,l=s.length;o<l;o++)s[o].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qh=1234567,wr=Math.PI/180,Hs=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function Ee(n,t,e){return Math.max(t,Math.min(e,n))}function mh(n,t){return(n%t+t)%t}function kd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Gd(n,t,e){return n!==t?(e-n)/(t-n):0}function Ar(n,t,e){return(1-e)*n+e*t}function Vd(n,t,e,i){return Ar(n,t,1-Math.exp(-e*i))}function Hd(n,t=1){return t-Math.abs(mh(n,t*2)-t)}function Xd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Wd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Yd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function qd(n,t){return n+Math.random()*(t-n)}function Zd(n){return n*(.5-Math.random())}function Jd(n){n!==void 0&&(qh=n);let t=qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function $d(n){return n*wr}function Kd(n){return n*Hs}function jd(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Qd(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function go(n){return Math.pow(2,Math.floor(Math.log2(n)))}function tp(n,t,e,i,s){let o=Math.cos,l=Math.sin,h=o(e/2),u=l(e/2),f=o((t+i)/2),p=l((t+i)/2),g=o((t-i)/2),m=l((t-i)/2),x=o((i-t)/2),y=l((i-t)/2);switch(s){case"XYX":n.set(h*p,u*g,u*m,h*f);break;case"YZY":n.set(u*m,h*p,u*g,h*f);break;case"ZXZ":n.set(u*g,u*m,h*p,h*f);break;case"XZX":n.set(h*p,u*y,u*x,h*f);break;case"YXY":n.set(u*x,h*p,u*y,h*f);break;case"ZYZ":n.set(u*y,u*x,h*p,h*f);break;default:ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ff(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Cl={DEG2RAD:wr,RAD2DEG:Hs,generateUUID:ds,clamp:Ee,euclideanModulo:mh,mapLinear:kd,inverseLerp:Gd,lerp:Ar,damp:Vd,pingpong:Hd,smoothstep:Xd,smootherstep:Wd,randInt:Yd,randFloat:qd,randFloatSpread:Zd,seededRandom:Jd,degToRad:$d,radToDeg:Kd,isPowerOfTwo:jd,ceilPowerOfTwo:Qd,floorPowerOfTwo:go,setQuaternionFromProperEuler:tp,normalize:ff,denormalize:uf},Pt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,l=this.y-t.y;return this.x=o*i-l*s+t.x,this.y=o*s+l*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_n=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,l,h){let u=i[s+0],f=i[s+1],p=i[s+2],g=i[s+3],m=o[l+0],x=o[l+1],y=o[l+2],b=o[l+3];if(g!==b||u!==m||f!==x||p!==y){let v=u*m+f*x+p*y+g*b;v<0&&(m=-m,x=-x,y=-y,b=-b,v=-v);let M=1-h;if(v<.9995){let w=Math.acos(v),R=Math.sin(w);M=Math.sin(M*w)/R,h=Math.sin(h*w)/R,u=u*M+m*h,f=f*M+x*h,p=p*M+y*h,g=g*M+b*h}else{u=u*M+m*h,f=f*M+x*h,p=p*M+y*h,g=g*M+b*h;let w=1/Math.sqrt(u*u+f*f+p*p+g*g);u*=w,f*=w,p*=w,g*=w}}t[e]=u,t[e+1]=f,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,i,s,o,l){let h=i[s],u=i[s+1],f=i[s+2],p=i[s+3],g=o[l],m=o[l+1],x=o[l+2],y=o[l+3];return t[e]=h*y+p*g+u*x-f*m,t[e+1]=u*y+p*m+f*g-h*x,t[e+2]=f*y+p*x+h*m-u*g,t[e+3]=p*y-h*g-u*m-f*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,l=t._order,h=Math.cos,u=Math.sin,f=h(i/2),p=h(s/2),g=h(o/2),m=u(i/2),x=u(s/2),y=u(o/2);switch(l){case"XYZ":this._x=m*p*g+f*x*y,this._y=f*x*g-m*p*y,this._z=f*p*y+m*x*g,this._w=f*p*g-m*x*y;break;case"YXZ":this._x=m*p*g+f*x*y,this._y=f*x*g-m*p*y,this._z=f*p*y-m*x*g,this._w=f*p*g+m*x*y;break;case"ZXY":this._x=m*p*g-f*x*y,this._y=f*x*g+m*p*y,this._z=f*p*y+m*x*g,this._w=f*p*g-m*x*y;break;case"ZYX":this._x=m*p*g-f*x*y,this._y=f*x*g+m*p*y,this._z=f*p*y-m*x*g,this._w=f*p*g+m*x*y;break;case"YZX":this._x=m*p*g+f*x*y,this._y=f*x*g+m*p*y,this._z=f*p*y-m*x*g,this._w=f*p*g-m*x*y;break;case"XZY":this._x=m*p*g-f*x*y,this._y=f*x*g-m*p*y,this._z=f*p*y+m*x*g,this._w=f*p*g+m*x*y;break;default:ve("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],l=e[1],h=e[5],u=e[9],f=e[2],p=e[6],g=e[10],m=i+h+g;if(m>0){let x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(p-u)*x,this._y=(o-f)*x,this._z=(l-s)*x}else if(i>h&&i>g){let x=2*Math.sqrt(1+i-h-g);this._w=(p-u)/x,this._x=.25*x,this._y=(s+l)/x,this._z=(o+f)/x}else if(h>g){let x=2*Math.sqrt(1+h-i-g);this._w=(o-f)/x,this._x=(s+l)/x,this._y=.25*x,this._z=(u+p)/x}else{let x=2*Math.sqrt(1+g-i-h);this._w=(l-s)/x,this._x=(o+f)/x,this._y=(u+p)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,l=t._w,h=e._x,u=e._y,f=e._z,p=e._w;return this._x=i*p+l*h+s*f-o*u,this._y=s*p+l*u+o*h-i*f,this._z=o*p+l*f+i*u-s*h,this._w=l*p-i*h-s*u-o*f,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,l=t._w,h=this.dot(t);h<0&&(i=-i,s=-s,o=-o,l=-l,h=-h);let u=1-e;if(h<.9995){let f=Math.acos(h),p=Math.sin(f);u=Math.sin(u*f)/p,e=Math.sin(e*f)/p,this._x=this._x*u+i*e,this._y=this._y*u+s*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this._onChangeCallback()}else this._x=this._x*u+i*e,this._y=this._y*u+s*e,this._z=this._z*u+o*e,this._w=this._w*u+l*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,l=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*l,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*l,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*l,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,l=t.y,h=t.z,u=t.w,f=2*(l*s-h*i),p=2*(h*e-o*s),g=2*(o*i-l*e);return this.x=e+u*f+l*g-h*p,this.y=i+u*p+h*f-o*g,this.z=s+u*g+o*p-l*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,l=e.x,h=e.y,u=e.z;return this.x=s*u-o*h,this.y=o*l-i*u,this.z=i*h-s*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new W,Zh=new _n,Ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,o,l,h,u,f){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,l,h,u,f)}set(t,e,i,s,o,l,h,u,f){let p=this.elements;return p[0]=t,p[1]=s,p[2]=h,p[3]=e,p[4]=o,p[5]=u,p[6]=i,p[7]=l,p[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,l=i[0],h=i[3],u=i[6],f=i[1],p=i[4],g=i[7],m=i[2],x=i[5],y=i[8],b=s[0],v=s[3],M=s[6],w=s[1],R=s[4],I=s[7],N=s[2],E=s[5],S=s[8];return o[0]=l*b+h*w+u*N,o[3]=l*v+h*R+u*E,o[6]=l*M+h*I+u*S,o[1]=f*b+p*w+g*N,o[4]=f*v+p*R+g*E,o[7]=f*M+p*I+g*S,o[2]=m*b+x*w+y*N,o[5]=m*v+x*R+y*E,o[8]=m*M+x*I+y*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],l=t[4],h=t[5],u=t[6],f=t[7],p=t[8];return e*l*p-e*h*f-i*o*p+i*h*u+s*o*f-s*l*u}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],l=t[4],h=t[5],u=t[6],f=t[7],p=t[8],g=p*l-h*f,m=h*u-p*o,x=f*o-l*u,y=e*g+i*m+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return t[0]=g*b,t[1]=(s*f-p*i)*b,t[2]=(h*i-s*l)*b,t[3]=m*b,t[4]=(p*e-s*u)*b,t[5]=(s*o-h*e)*b,t[6]=x*b,t[7]=(i*u-f*e)*b,t[8]=(l*e-i*o)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,l,h){let u=Math.cos(o),f=Math.sin(o);return this.set(i*u,i*f,-i*(u*l+f*h)+l+t,-s*f,s*u,-s*(-f*l+u*h)+h+e,0,0,1),this}scale(t,e){return ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lc=new Ae,Jh=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$h=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ep(){let n={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===ze&&(s.r=vi(s.r),s.g=vi(s.g),s.b=vi(s.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===ze&&(s.r=zs(s.r),s.g=zs(s.g),s.b=zs(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,l){return s.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ir]:{primaries:t,whitePoint:i,transfer:Rr,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:Jh,fromXYZ:$h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),n}var Le=ep();function vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ws,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ws===void 0&&(ws=Lr("canvas")),ws.width=t.width,ws.height=t.height;let s=ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ws}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let l=0;l<o.length;l++)o[l]=vi(o[l]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vi(e[i]/255)*255):e[i]=vi(e[i]);return{data:e,width:t.width,height:t.height}}else return ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},np=0,Xs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let l=0,h=s.length;l<h;l++)s[l].isDataTexture?o.push(cc(s[l].image)):o.push(cc(s[l]))}else o=cc(s);i.url=o}return e||(t.images[this.uuid]=i),i}};function cc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ya.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ve("Texture: Unable to serialize Texture."),{})}var ip=0,hc=new W,xn=class n extends Yn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qn,s=Qn,o=gn,l=us,h=$n,u=Mn,f=n.DEFAULT_ANISOTROPY,p=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ds(),this.name="",this.source=new Xs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=u,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ve(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=nh;xn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,l=t.elements;return this.x=l[0]*e+l[4]*i+l[8]*s+l[12]*o,this.y=l[1]*e+l[5]*i+l[9]*s+l[13]*o,this.z=l[2]*e+l[6]*i+l[10]*s+l[14]*o,this.w=l[3]*e+l[7]*i+l[11]*s+l[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,u=t.elements,f=u[0],p=u[4],g=u[8],m=u[1],x=u[5],y=u[9],b=u[2],v=u[6],M=u[10];if(Math.abs(p-m)<.01&&Math.abs(g-b)<.01&&Math.abs(y-v)<.01){if(Math.abs(p+m)<.1&&Math.abs(g+b)<.1&&Math.abs(y+v)<.1&&Math.abs(f+x+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(f+1)/2,I=(x+1)/2,N=(M+1)/2,E=(p+m)/4,S=(g+b)/4,P=(y+v)/4;return R>I&&R>N?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=E/i,o=S/i):I>N?I<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(I),i=E/s,o=P/s):N<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),i=S/o,s=P/o),this.set(i,s,o,e),this}let w=Math.sqrt((v-y)*(v-y)+(g-b)*(g-b)+(m-p)*(m-p));return Math.abs(w)<.001&&(w=1),this.x=(v-y)/w,this.y=(g-b)/w,this.z=(m-p)/w,this.w=Math.acos((f+x+M-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},va=class extends Yn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=new xn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let o=0,l=this.textures.length;o<l;o++){let h=this.textures[o],u=h.images?h.images[0]:h.image;u.width=t,u.height=e,u.depth=i,h.isData3DTexture!==!0&&(h.isArrayTexture=u.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends va{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Dr=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends xn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,o,l,h,u,f,p,g,m,x,y,b,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,l,h,u,f,p,g,m,x,y,b,v)}set(t,e,i,s,o,l,h,u,f,p,g,m,x,y,b,v){let M=this.elements;return M[0]=t,M[4]=e,M[8]=i,M[12]=s,M[1]=o,M[5]=l,M[9]=h,M[13]=u,M[2]=f,M[6]=p,M[10]=g,M[14]=m,M[3]=x,M[7]=y,M[11]=b,M[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/As.setFromMatrixColumn(t,0).length(),o=1/As.setFromMatrixColumn(t,1).length(),l=1/As.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*l,e[9]=i[9]*l,e[10]=i[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,l=Math.cos(i),h=Math.sin(i),u=Math.cos(s),f=Math.sin(s),p=Math.cos(o),g=Math.sin(o);if(t.order==="XYZ"){let m=l*p,x=l*g,y=h*p,b=h*g;e[0]=u*p,e[4]=-u*g,e[8]=f,e[1]=x+y*f,e[5]=m-b*f,e[9]=-h*u,e[2]=b-m*f,e[6]=y+x*f,e[10]=l*u}else if(t.order==="YXZ"){let m=u*p,x=u*g,y=f*p,b=f*g;e[0]=m+b*h,e[4]=y*h-x,e[8]=l*f,e[1]=l*g,e[5]=l*p,e[9]=-h,e[2]=x*h-y,e[6]=b+m*h,e[10]=l*u}else if(t.order==="ZXY"){let m=u*p,x=u*g,y=f*p,b=f*g;e[0]=m-b*h,e[4]=-l*g,e[8]=y+x*h,e[1]=x+y*h,e[5]=l*p,e[9]=b-m*h,e[2]=-l*f,e[6]=h,e[10]=l*u}else if(t.order==="ZYX"){let m=l*p,x=l*g,y=h*p,b=h*g;e[0]=u*p,e[4]=y*f-x,e[8]=m*f+b,e[1]=u*g,e[5]=b*f+m,e[9]=x*f-y,e[2]=-f,e[6]=h*u,e[10]=l*u}else if(t.order==="YZX"){let m=l*u,x=l*f,y=h*u,b=h*f;e[0]=u*p,e[4]=b-m*g,e[8]=y*g+x,e[1]=g,e[5]=l*p,e[9]=-h*p,e[2]=-f*p,e[6]=x*g+y,e[10]=m-b*g}else if(t.order==="XZY"){let m=l*u,x=l*f,y=h*u,b=h*f;e[0]=u*p,e[4]=-g,e[8]=f*p,e[1]=m*g+b,e[5]=l*p,e[9]=x*g-y,e[2]=y*g-x,e[6]=h*p,e[10]=b*g+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,i){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ri.crossVectors(i,An),Ri.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ri.crossVectors(i,An)),Ri.normalize(),No.crossVectors(An,Ri),s[0]=Ri.x,s[4]=No.x,s[8]=An.x,s[1]=Ri.y,s[5]=No.y,s[9]=An.y,s[2]=Ri.z,s[6]=No.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,l=i[0],h=i[4],u=i[8],f=i[12],p=i[1],g=i[5],m=i[9],x=i[13],y=i[2],b=i[6],v=i[10],M=i[14],w=i[3],R=i[7],I=i[11],N=i[15],E=s[0],S=s[4],P=s[8],B=s[12],O=s[1],X=s[5],Z=s[9],z=s[13],q=s[2],$=s[6],et=s[10],tt=s[14],dt=s[3],st=s[7],ot=s[11],Mt=s[15];return o[0]=l*E+h*O+u*q+f*dt,o[4]=l*S+h*X+u*$+f*st,o[8]=l*P+h*Z+u*et+f*ot,o[12]=l*B+h*z+u*tt+f*Mt,o[1]=p*E+g*O+m*q+x*dt,o[5]=p*S+g*X+m*$+x*st,o[9]=p*P+g*Z+m*et+x*ot,o[13]=p*B+g*z+m*tt+x*Mt,o[2]=y*E+b*O+v*q+M*dt,o[6]=y*S+b*X+v*$+M*st,o[10]=y*P+b*Z+v*et+M*ot,o[14]=y*B+b*z+v*tt+M*Mt,o[3]=w*E+R*O+I*q+N*dt,o[7]=w*S+R*X+I*$+N*st,o[11]=w*P+R*Z+I*et+N*ot,o[15]=w*B+R*z+I*tt+N*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],l=t[1],h=t[5],u=t[9],f=t[13],p=t[2],g=t[6],m=t[10],x=t[14],y=t[3],b=t[7],v=t[11],M=t[15],w=u*x-f*m,R=h*x-f*g,I=h*m-u*g,N=l*x-f*p,E=l*m-u*p,S=l*g-h*p;return e*(b*w-v*R+M*I)-i*(y*w-v*N+M*E)+s*(y*R-b*N+M*S)-o*(y*I-b*E+v*S)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],l=t[5],h=t[9],u=t[2],f=t[6],p=t[10];return e*(l*p-h*f)-i*(o*p-h*u)+s*(o*f-l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],l=t[4],h=t[5],u=t[6],f=t[7],p=t[8],g=t[9],m=t[10],x=t[11],y=t[12],b=t[13],v=t[14],M=t[15],w=e*h-i*l,R=e*u-s*l,I=e*f-o*l,N=i*u-s*h,E=i*f-o*h,S=s*f-o*u,P=p*b-g*y,B=p*v-m*y,O=p*M-x*y,X=g*v-m*b,Z=g*M-x*b,z=m*M-x*v,q=w*z-R*Z+I*X+N*O-E*B+S*P;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/q;return t[0]=(h*z-u*Z+f*X)*$,t[1]=(s*Z-i*z-o*X)*$,t[2]=(b*S-v*E+M*N)*$,t[3]=(m*E-g*S-x*N)*$,t[4]=(u*O-l*z-f*B)*$,t[5]=(e*z-s*O+o*B)*$,t[6]=(v*I-y*S-M*R)*$,t[7]=(p*S-m*I+x*R)*$,t[8]=(l*Z-h*O+f*P)*$,t[9]=(i*O-e*Z-o*P)*$,t[10]=(y*E-b*I+M*w)*$,t[11]=(g*I-p*E-x*w)*$,t[12]=(h*B-l*X-u*P)*$,t[13]=(e*X-i*B+s*P)*$,t[14]=(b*R-y*N-v*w)*$,t[15]=(p*N-g*R+m*w)*$,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,l=t.x,h=t.y,u=t.z,f=o*l,p=o*h;return this.set(f*l+i,f*h-s*u,f*u+s*h,0,f*h+s*u,p*h+i,p*u-s*l,0,f*u-s*h,p*u+s*l,o*u*u+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,l){return this.set(1,i,o,0,t,1,l,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,l=e._y,h=e._z,u=e._w,f=o+o,p=l+l,g=h+h,m=o*f,x=o*p,y=o*g,b=l*p,v=l*g,M=h*g,w=u*f,R=u*p,I=u*g,N=i.x,E=i.y,S=i.z;return s[0]=(1-(b+M))*N,s[1]=(x+I)*N,s[2]=(y-R)*N,s[3]=0,s[4]=(x-I)*E,s[5]=(1-(m+M))*E,s[6]=(v+w)*E,s[7]=0,s[8]=(y+R)*S,s[9]=(v-w)*S,s[10]=(1-(m+b))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let l=As.set(s[0],s[1],s[2]).length(),h=As.set(s[4],s[5],s[6]).length(),u=As.set(s[8],s[9],s[10]).length();o<0&&(l=-l),Vn.copy(this);let f=1/l,p=1/h,g=1/u;return Vn.elements[0]*=f,Vn.elements[1]*=f,Vn.elements[2]*=f,Vn.elements[4]*=p,Vn.elements[5]*=p,Vn.elements[6]*=p,Vn.elements[8]*=g,Vn.elements[9]*=g,Vn.elements[10]*=g,e.setFromRotationMatrix(Vn),i.x=l,i.y=h,i.z=u,this}makePerspective(t,e,i,s,o,l,h=Un,u=!1){let f=this.elements,p=2*o/(e-t),g=2*o/(i-s),m=(e+t)/(e-t),x=(i+s)/(i-s),y,b;if(u)y=o/(l-o),b=l*o/(l-o);else if(h===Un)y=-(l+o)/(l-o),b=-2*l*o/(l-o);else if(h===Gs)y=-l/(l-o),b=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=m,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,s,o,l,h=Un,u=!1){let f=this.elements,p=2/(e-t),g=2/(i-s),m=-(e+t)/(e-t),x=-(i+s)/(i-s),y,b;if(u)y=1/(l-o),b=l/(l-o);else if(h===Un)y=-2/(l-o),b=-(l+o)/(l-o);else if(h===Gs)y=-1/(l-o),b=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=p,f[4]=0,f[8]=0,f[12]=m,f[1]=0,f[5]=g,f[9]=0,f[13]=x,f[2]=0,f[6]=0,f[10]=y,f[14]=b,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},As=new W,Vn=new Fe,sp=new W(0,0,0),rp=new W(1,1,1),Ri=new W,No=new W,An=new W,Kh=new Fe,jh=new _n,Bn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],l=s[4],h=s[8],u=s[1],f=s[5],p=s[9],g=s[2],m=s[6],x=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,x),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(m,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(u,f)):(this._y=Math.atan2(-g,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(u,o));break;case"ZYX":this._y=Math.asin(-Ee(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(u,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(Ee(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,f),this._y=Math.atan2(-g,o)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(m,f),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-p,x),this._y=0);break;default:ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jh.setFromEuler(this),this.setFromQuaternion(jh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},op=0,Qh=new W,Es=new _n,mi=new Fe,Oo=new W,xr=new W,ap=new W,lp=new _n,tu=new W(1,0,0),eu=new W(0,1,0),nu=new W(0,0,1),iu={type:"added"},cp={type:"removed"},Ps={type:"childadded",child:null},uc={type:"childremoved",child:null},fc=!0,dc=!0,yn=class n extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Bn,i=new _n,s=new W(1,1,1);function o(){i.setFromEuler(e,!1)}function l(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new Ae}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=fc,this.matrixWorldAutoUpdate=dc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis(tu,t)}rotateY(t){return this.rotateOnAxis(eu,t)}rotateZ(t){return this.rotateOnAxis(nu,t)}translateOnAxis(t,e){return Qh.copy(t).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tu,t)}translateY(t){return this.translateOnAxis(eu,t)}translateZ(t){return this.translateOnAxis(nu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oo.copy(t):Oo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(xr,Oo,this.up):mi.lookAt(Oo,xr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(mi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(iu),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cp),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(iu),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let l=this.children[i].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,u){return h[u.uuid]===void 0&&(h[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let u=h.shapes;if(Array.isArray(u))for(let f=0,p=u.length;f<p;f++){let g=u[f];o(t.shapes,g)}else o(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let u=0,f=this.material.length;u<f;u++)h.push(o(t.materials,this.material[u]));s.material=h}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){let u=this.animations[h];s.animations.push(o(t.animations,u))}}if(e){let h=l(t.geometries),u=l(t.materials),f=l(t.textures),p=l(t.images),g=l(t.shapes),m=l(t.skeletons),x=l(t.animations),y=l(t.nodes);h.length>0&&(i.geometries=h),u.length>0&&(i.materials=u),f.length>0&&(i.textures=f),p.length>0&&(i.images=p),g.length>0&&(i.shapes=g),m.length>0&&(i.skeletons=m),x.length>0&&(i.animations=x),y.length>0&&(i.nodes=y)}return i.object=s,i;function l(h){let u=[];for(let f in h){let p=h[f];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dc=t}};yn.DEFAULT_UP=new W(0,1,0);var Be=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},Ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,l=null,h=this._targetRay,u=this._grip,f=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(f&&t.hand){l=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,i),M=this._getHandJoint(f,b);v!==null&&(M.matrix.fromArray(v.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=v.radius),M.visible=v!==null}let p=f.joints["index-finger-tip"],g=f.joints["thumb-tip"],m=p.position.distanceTo(g.position),x=.02,y=.005;f.inputState.pinching&&m>x+y?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!f.inputState.pinching&&m<=x-y&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(u.matrix.fromArray(o.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,o.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(o.linearVelocity)):u.hasLinearVelocity=!1,o.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(o.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return h!==null&&(h.visible=s!==null),u!==null&&(u.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function pc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Se=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=mh(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,l=2*i-o;this.r=pc(l,o,t+1/3),this.g=pc(l,o,t),this.b=pc(l,o,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function i(o){o!==void 0&&parseFloat(o)<1&&ve("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,l=s[1],h=s[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ve("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(o,16),e);ve("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let i=df[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ve("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return Le.workingToColorSpace(hn.copy(this),t),Math.round(Ee(hn.r*255,0,255))*65536+Math.round(Ee(hn.g*255,0,255))*256+Math.round(Ee(hn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,o=hn.b,l=Math.max(i,s,o),h=Math.min(i,s,o),u,f,p=(h+l)/2;if(h===l)u=0,f=0;else{let g=l-h;switch(f=p<=.5?g/(l+h):g/(2-l-h),l){case i:u=(s-o)/g+(s<o?6:0);break;case s:u=(o-i)/g+2;break;case o:u=(i-s)/g+4;break}u/=6}return t.h=u,t.s=f,t.l=p,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=je){Le.workingToColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ji),Hn.s===0&&(Hn.h=ji.h),ji.s===0&&(ji.h=Hn.h);let i=Ar(Hn.h,ji.h,e),s=Ar(Hn.s,ji.s,e),o=Ar(Hn.l,ji.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Se;Se.NAMES=df;var Fi=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xn=new W,gi=new W,mc=new W,_i=new W,Cs=new W,Is=new W,su=new W,gc=new W,_c=new W,xc=new W,yc=new Ge,vc=new Ge,Mc=new Ge,Nr=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Xn.subVectors(t,e),s.cross(Xn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Xn.subVectors(s,e),gi.subVectors(i,e),mc.subVectors(t,e);let l=Xn.dot(Xn),h=Xn.dot(gi),u=Xn.dot(mc),f=gi.dot(gi),p=gi.dot(mc),g=l*f-h*h;if(g===0)return o.set(0,0,0),null;let m=1/g,x=(f*u-h*p)*m,y=(l*p-h*u)*m;return o.set(1-x-y,y,x)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,i,s,o,l,h,u){return this.getBarycoord(t,e,i,s,_i)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(o,_i.x),u.addScaledVector(l,_i.y),u.addScaledVector(h,_i.z),u)}static getInterpolatedAttribute(t,e,i,s,o,l){return yc.setScalar(0),vc.setScalar(0),Mc.setScalar(0),yc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,i),Mc.fromBufferAttribute(t,s),l.setScalar(0),l.addScaledVector(yc,o.x),l.addScaledVector(vc,o.y),l.addScaledVector(Mc,o.z),l}static isFrontFacing(t,e,i,s){return Xn.subVectors(i,e),gi.subVectors(t,e),Xn.cross(gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Xn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,l,h;Cs.subVectors(s,i),Is.subVectors(o,i),gc.subVectors(t,i);let u=Cs.dot(gc),f=Is.dot(gc);if(u<=0&&f<=0)return e.copy(i);_c.subVectors(t,s);let p=Cs.dot(_c),g=Is.dot(_c);if(p>=0&&g<=p)return e.copy(s);let m=u*g-p*f;if(m<=0&&u>=0&&p<=0&&u-p>0)return l=u/(u-p),e.copy(i).addScaledVector(Cs,l);xc.subVectors(t,o);let x=Cs.dot(xc),y=Is.dot(xc);if(y>=0&&x<=y)return e.copy(o);let b=x*f-u*y;if(b<=0&&f>=0&&y<=0)return h=f/(f-y),e.copy(i).addScaledVector(Is,h);let v=p*y-x*g;if(v<=0&&g-p>=0&&x-y>=0)return su.subVectors(o,s),h=(g-p)/(g-p+(x-y)),e.copy(s).addScaledVector(su,h);let M=1/(v+b+m);return l=b*M,h=m*M,e.copy(i).addScaledVector(Cs,l).addScaledVector(Is,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ni=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let l=0,h=o.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,Wn):Wn.fromBufferAttribute(o,l),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fo.copy(i.boundingBox)),Fo.applyMatrix4(t.matrixWorld),this.union(Fo)}let s=t.children;for(let o=0,l=s.length;o<l;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(yr),Uo.subVectors(this.max,yr),Rs.subVectors(t.a,yr),Ls.subVectors(t.b,yr),Ds.subVectors(t.c,yr),!Sc(up,Rs,Ls,Ds,Uo)))return!1;Li.subVectors(Ls,Rs),Di.subVectors(Ds,Ls),Qi.subVectors(Rs,Ds);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Qi.y,Qi.x,0];return Sc(e,Rs,Ls,Ds,Uo)?(Bo.crossVectors(Li,Di),e=[Bo.x,Bo.y,Bo.z],Sc(e,Rs,Ls,Ds,Uo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new W,new W,new W,new W,new W,new W,new W,new W],Wn=new W,Fo=new ni,Rs=new W,Ls=new W,Ds=new W,Li=new W,Di=new W,Qi=new W,yr=new W,Uo=new W,Bo=new W,ts=new W,up=[1,0,0,0,1,0,0,0,1];function Sc(n,t,e,i,s){for(let o=0,l=n.length-3;o<=l;o+=3){ts.fromArray(n,o);let h=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),u=t.dot(ts),f=e.dot(ts),p=i.dot(ts);if(Math.max(-Math.max(u,f,p),Math.min(u,f,p))>h)return!1}return!0}var Ke=new W,zo=new Pt,fp=0,mn=class extends Yn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=Sn,this.version=0,this._normalizationScale=t!==void 0?gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):uf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ff(t,this.array)}};var qs=class extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Zs=class extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var be=class extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},dp=new ni,vr=new W,bc=new W,Ui=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):dp.setFromPoints(t).getCenter(i);let s=0;for(let o=0,l=t.length;o<l;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vr.subVectors(t,this.center);let e=vr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vr.copy(t.center).add(bc)),this.expandByPoint(vr.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pp=0,Fn=new Fe,Tc=new yn,Ns=new W,En=new ni,Mr=new ni,Kn=new W,ko=new W,Go=new W,$e=class n extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?Zs:qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new Ae().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,i){return Fn.makeTranslation(t,e,i),this.applyMatrix4(Fn),this}scale(t,e,i){return Fn.makeScale(t,e,i),this.applyMatrix4(Fn),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let l=t[s];i.push(l.x,l.y,l.z||0)}this.setAttribute("position",new be(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];En.setFromBufferAttribute(o),this.morphTargetsRelative?(ko.addVectors(this.boundingBox.min,En.min),Go.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(ko),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let o=0,l=e.length;o<l;o++){let h=e[o];Mr.setFromBufferAttribute(h),this.morphTargetsRelative?(ko.addVectors(En.min,Mr.min),Go.addVectors(En.max,Mr.max),En.expandByPoint(ko),En.expandByPoint(Go)):(En.expandByPoint(Mr.min),En.expandByPoint(Mr.max))}En.getCenter(i);let s=0;for(let o=0,l=t.count;o<l;o++)Kn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(Kn));if(e)for(let o=0,l=e.length;o<l;o++){let h=e[o],u=this.morphTargetsRelative;for(let f=0,p=h.count;f<p;f++)Kn.fromBufferAttribute(h,f),u&&(Ns.fromBufferAttribute(t,f),Kn.add(Ns)),s=Math.max(s,i.distanceToSquared(Kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==i.count)&&(l=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",l));let h=[],u=[],f=new Uint8Array(i.count);for(let B=0;B<i.count;B++)h[B]=new W,u[B]=new W;let p=new W,g=new W,m=new W,x=new Pt,y=new Pt,b=new Pt,v=new W,M=new W;function w(B,O,X){f[B]=f[O]=f[X]=1,p.fromBufferAttribute(i,B),g.fromBufferAttribute(i,O),m.fromBufferAttribute(i,X),x.fromBufferAttribute(o,B),y.fromBufferAttribute(o,O),b.fromBufferAttribute(o,X),g.sub(p),m.sub(p),y.sub(x),b.sub(x);let Z=1/(y.x*b.y-b.x*y.y);isFinite(Z)&&(v.copy(g).multiplyScalar(b.y).addScaledVector(m,-y.y).multiplyScalar(Z),M.copy(m).multiplyScalar(y.x).addScaledVector(g,-b.x).multiplyScalar(Z),h[B].add(v),h[O].add(v),h[X].add(v),u[B].add(M),u[O].add(M),u[X].add(M))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let B=0,O=R.length;B<O;++B){let X=R[B],Z=X.start,z=X.count;for(let q=Z,$=Math.min(t.count,Z+z);q<$;q+=3)w(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let I=new W,N=new W,E=new W,S=new W;function P(B){E.fromBufferAttribute(s,B),S.copy(E);let O=h[B];I.copy(O),I.sub(E.multiplyScalar(E.dot(O))).normalize(),I.lengthSq()===0&&(Math.abs(S.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(S,I).normalize()),N.crossVectors(S,O);let Z=N.dot(u[B])<0?-1:1;l.setXYZW(B,I.x,I.y,I.z,Z)}for(let B=0,O=i.count;B<O;++B)f[B]&&P(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let m=0,x=i.count;m<x;m++)i.setXYZ(m,0,0,0);let s=new W,o=new W,l=new W,h=new W,u=new W,f=new W,p=new W,g=new W;if(t)for(let m=0,x=t.count;m<x;m+=3){let y=t.getX(m+0),b=t.getX(m+1),v=t.getX(m+2);s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,b),l.fromBufferAttribute(e,v),p.subVectors(l,o),g.subVectors(s,o),p.cross(g),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,b),f.fromBufferAttribute(i,v),h.add(p),u.add(p),f.add(p),i.setXYZ(y,h.x,h.y,h.z),i.setXYZ(b,u.x,u.y,u.z),i.setXYZ(v,f.x,f.y,f.z)}else for(let m=0,x=e.count;m<x;m+=3)s.fromBufferAttribute(e,m+0),o.fromBufferAttribute(e,m+1),l.fromBufferAttribute(e,m+2),p.subVectors(l,o),g.subVectors(s,o),p.cross(g),i.setXYZ(m+0,p.x,p.y,p.z),i.setXYZ(m+1,p.x,p.y,p.z),i.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Kn.fromBufferAttribute(t,e),Kn.normalize(),t.setXYZ(e,Kn.x,Kn.y,Kn.z)}toNonIndexed(){function t(h,u){let f=h.array,p=h.itemSize,g=h.normalized,m=new f.constructor(u.length*p),x=0,y=0;for(let b=0,v=u.length;b<v;b++){h.isInterleavedBufferAttribute?x=u[b]*h.data.stride+h.offset:x=u[b]*p;for(let M=0;M<p;M++)m[y++]=f[x++]}return new mn(m,p,g)}if(this.index===null)return ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let h in s){let u=s[h],f=t(u,i);e.setAttribute(h,f)}let o=this.morphAttributes;for(let h in o){let u=[],f=o[h];for(let p=0,g=f.length;p<g;p++){let m=f[p],x=t(m,i);u.push(x)}e.morphAttributes[h]=u}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,u=l.length;h<u;h++){let f=l[h];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let f in u)u[f]!==void 0&&(t[f]=u[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let u in i){let f=i[u];t.data.attributes[u]=f.toJSON(t.data)}let s={},o=!1;for(let u in this.morphAttributes){let f=this.morphAttributes[u],p=[];for(let g=0,m=f.length;g<m;g++){let x=f[g];p.push(x.toJSON(t.data))}p.length>0&&(s[u]=p,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let f in s){let p=s[f];this.setAttribute(f,p.clone(e))}let o=t.morphAttributes;for(let f in o){let p=[],g=o[f];for(let m=0,x=g.length;m<x;m++)p.push(g[m].clone(e));this.morphAttributes[f]=p}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let f=0,p=l.length;f<p;f++){let g=l[f];this.addGroup(g.start,g.count,g.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wc=new W,mp=new W,gp=new Ae,pn=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=wc.subVectors(i,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(wc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let l=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(l<0||l>1)?null:e.copy(t.start).addScaledVector(s,l)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||gp.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_p=0,ii=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=ir,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ve(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ve(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}if(e){let o=s(t.textures),l=s(t.images);o.length>0&&(i.textures=o),l.length>0&&(i.images=l)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var yi=new W,Ac=new W,Vo=new W,Ho=new W,ss=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ac.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Ho.copy(this.origin).sub(Ac);let o=t.distanceTo(e)*.5,l=-this.direction.dot(Vo),h=Ho.dot(this.direction),u=-Ho.dot(Vo),f=Ho.lengthSq(),p=Math.abs(1-l*l),g,m,x,y;if(p>0)if(g=l*u-h,m=l*h-u,y=o*p,g>=0)if(m>=-y)if(m<=y){let b=1/p;g*=b,m*=b,x=g*(g+l*m+2*h)+m*(l*g+m+2*u)+f}else m=o,g=Math.max(0,-(l*m+h)),x=-g*g+m*(m+2*u)+f;else m=-o,g=Math.max(0,-(l*m+h)),x=-g*g+m*(m+2*u)+f;else m<=-y?(g=Math.max(0,-(-l*o+h)),m=g>0?-o:Math.min(Math.max(-o,-u),o),x=-g*g+m*(m+2*u)+f):m<=y?(g=0,m=Math.min(Math.max(-o,-u),o),x=m*(m+2*u)+f):(g=Math.max(0,-(l*o+h)),m=g>0?o:Math.min(Math.max(-o,-u),o),x=-g*g+m*(m+2*u)+f);else m=l>0?-o:o,g=Math.max(0,-(l*m+h)),x=-g*g+m*(m+2*u)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Ac).addScaledVector(Vo,m),x}intersectSphere(t,e){if(t.radius<0)return null;yi.subVectors(t.center,this.origin);let i=yi.dot(this.direction),s=yi.dot(yi)-i*i,o=t.radius*t.radius;if(s>o)return null;let l=Math.sqrt(o-s),h=i-l,u=i+l;return u<0?null:h<0?this.at(u,e):this.at(h,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,l,h,u,f=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,m=this.origin;return f>=0?(i=(t.min.x-m.x)*f,s=(t.max.x-m.x)*f):(i=(t.max.x-m.x)*f,s=(t.min.x-m.x)*f),p>=0?(o=(t.min.y-m.y)*p,l=(t.max.y-m.y)*p):(o=(t.max.y-m.y)*p,l=(t.min.y-m.y)*p),i>l||o>s||((o>i||isNaN(i))&&(i=o),(l<s||isNaN(s))&&(s=l),g>=0?(h=(t.min.z-m.z)*g,u=(t.max.z-m.z)*g):(h=(t.max.z-m.z)*g,u=(t.min.z-m.z)*g),i>u||h>s)||((h>i||i!==i)&&(i=h),(u<s||s!==s)&&(s=u),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,s,o){let l=this.origin,h=this.direction,u=h.x,f=h.y,p=h.z,g=t.x-l.x,m=t.y-l.y,x=t.z-l.z,y=e.x-l.x,b=e.y-l.y,v=e.z-l.z,M=i.x-l.x,w=i.y-l.y,R=i.z-l.z,I=Math.abs(u),N=Math.abs(f),E=Math.abs(p),S,P,B,O,X,Z,z,q,$,et,tt,dt;if(I>=N&&I>=E?(B=u,Z=g,$=y,dt=M,u>=0?(S=f,P=p,O=m,X=x,z=b,q=v,et=w,tt=R):(S=p,P=f,O=x,X=m,z=v,q=b,et=R,tt=w)):N>=E?(B=f,Z=m,$=b,dt=w,f>=0?(S=p,P=u,O=x,X=g,z=v,q=y,et=R,tt=M):(S=u,P=p,O=g,X=x,z=y,q=v,et=M,tt=R)):(B=p,Z=x,$=v,dt=R,p>=0?(S=u,P=f,O=g,X=m,z=y,q=b,et=M,tt=w):(S=f,P=u,O=m,X=g,z=b,q=y,et=w,tt=M)),B===0)return null;let st=S/B,ot=P/B,Mt=1/B,Rt=O-st*Z,nt=X-ot*Z,Y=z-st*$,yt=q-ot*$,Et=et-st*dt,Xt=tt-ot*dt,At=Et*yt-Xt*Y,kt=Rt*Xt-nt*Et,ne=Y*nt-yt*Rt;if(s){if(At<0||kt<0||ne<0)return null}else if((At<0||kt<0||ne<0)&&(At>0||kt>0||ne>0))return null;let Bt=At+kt+ne;if(Bt===0)return null;let Zt=Mt*(At*Z+kt*$+ne*dt);return(Bt>0?Zt<0:Zt>0)?null:this.at(Zt/Bt,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sa=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ru=new Fe,es=new ss,Xo=new Ui,ou=new W,Wo=new W,Yo=new W,qo=new W,au=new W,lu=new W,cu=new W,Zo=new Pt,Jo=new Pt,$o=new Pt,Ec=new Ge,Ko=new Ge,hu=new W,jo=new W,Oe=class extends yn{constructor(t=new $e,e=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,o=s.attributes[t],l=s.morphAttributes[t],h=s.morphTargetsRelative;i.fromBufferAttribute(o,e);let u=this.morphTargetInfluences;if(l&&u){Ko.setScalar(0);for(let f=0,p=l.length;f<p;f++){let g=u[f];g!==0&&(Ec.fromBufferAttribute(l[f],e),h?Ko.addScaledVector(Ec,g):Ko.addScaledVector(Ec.sub(i),g))}i.add(Ko)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(o),es.copy(t.ray).recast(t.near),!(Xo.containsPoint(es.origin)===!1&&(es.intersectSphere(Xo,ou)===null||es.origin.distanceToSquared(ou)>(t.far-t.near)**2))&&(ru.copy(o).invert(),es.copy(t.ray).applyMatrix4(ru),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,i){let s,o=this.geometry,l=this.material,h=o.index,u=o.attributes.position,f=o.attributes.uv,p=o.attributes.uv1,g=o.attributes.normal,m=o.groups,x=o.drawRange;if(h!==null)if(Array.isArray(l))for(let y=0,b=m.length;y<b;y++){let v=m[y],M=l[v.materialIndex],w=Math.max(v.start,x.start),R=Math.min(h.count,Math.min(v.start+v.count,x.start+x.count));for(let I=w,N=R;I<N;I+=3){let E=h.getX(I),S=h.getX(I+1),P=h.getX(I+2);s=Qo(this,M,t,i,f,p,g,E,S,P),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(h.count,x.start+x.count);for(let v=y,M=b;v<M;v+=3){let w=h.getX(v),R=h.getX(v+1),I=h.getX(v+2);s=Qo(this,l,t,i,f,p,g,w,R,I),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(l))for(let y=0,b=m.length;y<b;y++){let v=m[y],M=l[v.materialIndex],w=Math.max(v.start,x.start),R=Math.min(u.count,Math.min(v.start+v.count,x.start+x.count));for(let I=w,N=R;I<N;I+=3){let E=I,S=I+1,P=I+2;s=Qo(this,M,t,i,f,p,g,E,S,P),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,x.start),b=Math.min(u.count,x.start+x.count);for(let v=y,M=b;v<M;v+=3){let w=v,R=v+1,I=v+2;s=Qo(this,l,t,i,f,p,g,w,R,I),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function xp(n,t,e,i,s,o,l,h){let u;if(t.side===an?u=i.intersectTriangle(l,o,s,!0,h):u=i.intersectTriangle(s,o,l,t.side===oi,h),u===null)return null;jo.copy(h),jo.applyMatrix4(n.matrixWorld);let f=e.ray.origin.distanceTo(jo);return f<e.near||f>e.far?null:{distance:f,point:jo.clone(),object:n}}function Qo(n,t,e,i,s,o,l,h,u,f){n.getVertexAttribute("position",h,Wo),n.getVertexAttribute("position",u,Yo),n.getVertexAttribute("position",f,qo);let p=xp(n,t,e,i,Wo,Yo,qo,hu);if(p){let g=new W;Nr.getBarycoord(hu,Wo,Yo,qo,g),s&&(n.getVertexAttribute("uv",h,Zo),n.getVertexAttribute("uv",u,Jo),n.getVertexAttribute("uv",f,$o),p.uv=new Pt().addScaledVector(Zo,g.x).addScaledVector(Jo,g.y).addScaledVector($o,g.z)),o&&(n.getVertexAttribute("uv1",h,Zo),n.getVertexAttribute("uv1",u,Jo),n.getVertexAttribute("uv1",f,$o),p.uv1=new Pt().addScaledVector(Zo,g.x).addScaledVector(Jo,g.y).addScaledVector($o,g.z)),l&&(n.getVertexAttribute("normal",h,au),n.getVertexAttribute("normal",u,lu),n.getVertexAttribute("normal",f,cu),p.normal=new W().addScaledVector(au,g.x).addScaledVector(lu,g.y).addScaledVector(cu,g.z),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));let m={a:h,b:u,c:f,normal:new W,materialIndex:0};Nr.getNormal(Wo,Yo,qo,m.normal),p.face=m,p.barycoord=g}return p}var Or=class extends xn{constructor(t=null,e=1,i=1,s,o,l,h,u,f=Je,p=Je,g,m){super(null,l,h,u,f,p,s,o,g,m),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Js=class extends mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new Fe,uu=new Fe,ta=[],fu=new ni,yp=new Fe,Sr=new Oe,br=new Ui,rs=class extends Oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Os),fu.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Os),br.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,l=t*o+1;for(let h=0;h<i.length;h++)i[h]=s[l+h]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(i),t.ray.intersectsSphere(br)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Os),uu.multiplyMatrices(i,Os),Sr.matrixWorld=uu,Sr.raycast(t,ta);for(let l=0,h=ta.length;l<h;l++){let u=ta[l];u.instanceId=o,u.object=this,e.push(u)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,Ja,Sn));let o=this.morphTexture.source.data.data,l=0;for(let f=0;f<i.length;f++)l+=i[f];let h=this.geometry.morphTargetsRelative?1:1-l,u=s*t;return o[u]=h,o.set(i,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ns=new Ui,vp=new Pt(.5,.5),ea=new W,Bi=class{constructor(t=new pn,e=new pn,i=new pn,s=new pn,o=new pn,l=new pn){this.planes=[t,e,i,s,o,l]}set(t,e,i,s,o,l){let h=this.planes;return h[0].copy(t),h[1].copy(e),h[2].copy(i),h[3].copy(s),h[4].copy(o),h[5].copy(l),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Un,i=!1){let s=this.planes,o=t.elements,l=o[0],h=o[1],u=o[2],f=o[3],p=o[4],g=o[5],m=o[6],x=o[7],y=o[8],b=o[9],v=o[10],M=o[11],w=o[12],R=o[13],I=o[14],N=o[15];if(s[0].setComponents(f-l,x-p,M-y,N-w).normalize(),s[1].setComponents(f+l,x+p,M+y,N+w).normalize(),s[2].setComponents(f+h,x+g,M+b,N+R).normalize(),s[3].setComponents(f-h,x-g,M-b,N-R).normalize(),i)s[4].setComponents(u,m,v,I).normalize(),s[5].setComponents(f-u,x-m,M-v,N-I).normalize();else if(s[4].setComponents(f-u,x-m,M-v,N-I).normalize(),e===Un)s[5].setComponents(f+u,x+m,M+v,N+I).normalize();else if(e===Gs)s[5].setComponents(u,m,v,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=vp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},du=new Fe,ba=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let o=e[s];du.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new Bi),i[s].setFromProjectionMatrix(du,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Fr=class extends xn{constructor(t=[],e=wi,i,s,o,l,h,u,f,p){super(t,e,i,s,o,l,h,u,f,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mi=class extends xn{constructor(t,e,i,s,o,l,h,u,f){super(t,e,i,s,o,l,h,u,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends xn{constructor(t,e,i=Jn,s,o,l,h=Je,u=Je,f,p=ei,g=1){if(p!==ei&&p!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:g};super(m,s,o,l,h,u,p,i,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends Si{constructor(t,e=Jn,i=wi,s,o,l=Je,h=Je,u,f=ei){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,i,s,o,l,h,u,f),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Br=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qn=class n extends $e{constructor(t=1,e=1,i=1,s=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:l};let h=this;s=Math.floor(s),o=Math.floor(o),l=Math.floor(l);let u=[],f=[],p=[],g=[],m=0,x=0;y("z","y","x",-1,-1,i,e,t,l,o,0),y("z","y","x",1,-1,i,e,-t,l,o,1),y("x","z","y",1,1,t,i,e,s,l,2),y("x","z","y",1,-1,t,i,-e,s,l,3),y("x","y","z",1,-1,t,e,i,s,o,4),y("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(u),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(p,3)),this.setAttribute("uv",new be(g,2));function y(b,v,M,w,R,I,N,E,S,P,B){let O=I/S,X=N/P,Z=I/2,z=N/2,q=E/2,$=S+1,et=P+1,tt=0,dt=0,st=new W;for(let ot=0;ot<et;ot++){let Mt=ot*X-z;for(let Rt=0;Rt<$;Rt++){let nt=Rt*O-Z;st[b]=nt*w,st[v]=Mt*R,st[M]=q,f.push(st.x,st.y,st.z),st[b]=0,st[v]=0,st[M]=E>0?1:-1,p.push(st.x,st.y,st.z),g.push(Rt/S),g.push(1-ot/P),tt+=1}}for(let ot=0;ot<P;ot++)for(let Mt=0;Mt<S;Mt++){let Rt=m+Mt+$*ot,nt=m+Mt+$*(ot+1),Y=m+(Mt+1)+$*(ot+1),yt=m+(Mt+1)+$*ot;u.push(Rt,nt,yt),u.push(nt,Y,yt),dt+=6}h.addGroup(x,dt,B),x+=dt,m+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},zr=class n extends $e{constructor(t=1,e=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:o},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));let l=[],h=[],u=[],f=[],p=e/2,g=Math.PI/2*t,m=e,x=2*g+m,y=i*2+o,b=s+1,v=new W,M=new W;for(let w=0;w<=y;w++){let R=0,I=0,N=0,E=0;if(w<=i){let B=w/i,O=B*Math.PI/2;I=-p-t*Math.cos(O),N=t*Math.sin(O),E=-t*Math.cos(O),R=B*g}else if(w<=i+o){let B=(w-i)/o;I=-p+B*e,N=t,E=0,R=g+B*m}else{let B=(w-i-o)/i,O=B*Math.PI/2;I=p+t*Math.sin(O),N=t*Math.cos(O),E=t*Math.sin(O),R=g+m+B*g}let S=Math.max(0,Math.min(1,R/x)),P=0;w===0?P=-.5/s:w===y&&(P=.5/s);for(let B=0;B<=s;B++){let O=B/s,X=O*Math.PI*2,Z=Math.sin(X),z=Math.cos(X);M.x=-N*z,M.y=I,M.z=N*Z,h.push(M.x,M.y,M.z),v.set(-N*z,E,N*Z),v.normalize(),u.push(v.x,v.y,v.z),f.push(O+P,S)}if(w>0){let B=(w-1)*b;for(let O=0;O<s;O++){let X=B+O,Z=B+O+1,z=w*b+O,q=w*b+O+1;l.push(X,Z,z),l.push(Z,q,z)}}}this.setIndex(l),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},kr=class n extends $e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let o=[],l=[],h=[],u=[],f=new W,p=new Pt;l.push(0,0,0),h.push(0,0,1),u.push(.5,.5);for(let g=0,m=3;g<=e;g++,m+=3){let x=i+g/e*s;f.x=t*Math.cos(x),f.y=t*Math.sin(x),l.push(f.x,f.y,f.z),h.push(0,0,1),p.x=(l[m]/t+1)/2,p.y=(l[m+1]/t+1)/2,u.push(p.x,p.y)}for(let g=1;g<=e;g++)o.push(g,g+1,0);this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pn=class n extends $e{constructor(t=1,e=1,i=1,s=32,o=1,l=!1,h=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:h,thetaLength:u};let f=this;s=Math.floor(s),o=Math.floor(o);let p=[],g=[],m=[],x=[],y=0,b=[],v=i/2,M=0;w(),l===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(p),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(m,3)),this.setAttribute("uv",new be(x,2));function w(){let I=new W,N=new W,E=0,S=(e-t)/i;for(let P=0;P<=o;P++){let B=[],O=P/o,X=O*(e-t)+t;for(let Z=0;Z<=s;Z++){let z=Z/s,q=z*u+h,$=Math.sin(q),et=Math.cos(q);N.x=X*$,N.y=-O*i+v,N.z=X*et,g.push(N.x,N.y,N.z),I.set($,S,et).normalize(),m.push(I.x,I.y,I.z),x.push(z,1-O),B.push(y++)}b.push(B)}for(let P=0;P<s;P++)for(let B=0;B<o;B++){let O=b[B][P],X=b[B+1][P],Z=b[B+1][P+1],z=b[B][P+1];(t>0||B!==0)&&(p.push(O,X,z),E+=3),(e>0||B!==o-1)&&(p.push(X,Z,z),E+=3)}f.addGroup(M,E,0),M+=E}function R(I){let N=y,E=new Pt,S=new W,P=0,B=I===!0?t:e,O=I===!0?1:-1;for(let Z=1;Z<=s;Z++)g.push(0,v*O,0),m.push(0,O,0),x.push(.5,.5),y++;let X=y;for(let Z=0;Z<=s;Z++){let q=Z/s*u+h,$=Math.cos(q),et=Math.sin(q);S.x=B*et,S.y=v*O,S.z=B*$,g.push(S.x,S.y,S.z),m.push(0,O,0),E.x=$*.5+.5,E.y=et*.5*O+.5,x.push(E.x,E.y),y++}for(let Z=0;Z<s;Z++){let z=N+Z,q=X+Z;I===!0?p.push(q,q+1,z):p.push(q+1,q,z),P+=3}f.addGroup(M,P,I===!0?1:2),M+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ve("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),o=0;e.push(0);for(let l=1;l<=t;l++)i=this.getPoint(l/t),o+=i.distanceTo(s),e.push(o),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,o=i.length,l;e?l=e:l=t*i[o-1];let h=0,u=o-1,f;for(;h<=u;)if(s=Math.floor(h+(u-h)/2),f=i[s]-l,f<0)h=s+1;else if(f>0)u=s-1;else{u=s;break}if(s=u,i[s]===l)return s/(o-1);let p=i[s],m=i[s+1]-p,x=(l-p)/m;return(s+x)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);let l=this.getPoint(s),h=this.getPoint(o),u=e||(l.isVector2?new Pt:new W);return u.copy(h).sub(l).normalize(),u}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],o=[],l=[],h=new W,u=new Fe;for(let x=0;x<=t;x++){let y=x/t;s[x]=this.getTangentAt(y,new W)}o[0]=new W,l[0]=new W;let f=Number.MAX_VALUE,p=Math.abs(s[0].x),g=Math.abs(s[0].y),m=Math.abs(s[0].z);p<=f&&(f=p,i.set(1,0,0)),g<=f&&(f=g,i.set(0,1,0)),m<=f&&i.set(0,0,1),h.crossVectors(s[0],i).normalize(),o[0].crossVectors(s[0],h),l[0].crossVectors(s[0],o[0]);for(let x=1;x<=t;x++){if(o[x]=o[x-1].clone(),l[x]=l[x-1].clone(),h.crossVectors(s[x-1],s[x]),h.length()>Number.EPSILON){h.normalize();let y=Math.acos(Ee(s[x-1].dot(s[x]),-1,1));o[x].applyMatrix4(u.makeRotationAxis(h,y))}l[x].crossVectors(s[x],o[x])}if(e===!0){let x=Math.acos(Ee(o[0].dot(o[t]),-1,1));x/=t,s[0].dot(h.crossVectors(o[0],o[t]))>0&&(x=-x);for(let y=1;y<=t;y++)o[y].applyMatrix4(u.makeRotationAxis(s[y],x*y)),l[y].crossVectors(s[y],o[y])}return{tangents:s,normals:o,binormals:l}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},$s=class extends Cn{constructor(t=0,e=0,i=1,s=1,o=0,l=Math.PI*2,h=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=l,this.aClockwise=h,this.aRotation=u}getPoint(t,e=new Pt){let i=e,s=Math.PI*2,o=this.aEndAngle-this.aStartAngle,l=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(l?o=0:o=s),this.aClockwise===!0&&!l&&(o===s?o=-s:o=o-s);let h=this.aStartAngle+t*o,u=this.aX+this.xRadius*Math.cos(h),f=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),m=u-this.aX,x=f-this.aY;u=m*p-x*g+this.aX,f=m*g+x*p+this.aY}return i.set(u,f)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ta=class extends $s{constructor(t,e,i,s,o,l){super(t,e,i,i,s,o,l),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let n=0,t=0,e=0,i=0;function s(o,l,h,u){n=o,t=h,e=-3*o+3*l-2*h-u,i=2*o-2*l+h+u}return{initCatmullRom:function(o,l,h,u,f){s(l,h,f*(h-o),f*(u-l))},initNonuniformCatmullRom:function(o,l,h,u,f,p,g){let m=(l-o)/f-(h-o)/(f+p)+(h-l)/p,x=(h-l)/p-(u-l)/(p+g)+(u-h)/g;m*=p,x*=p,s(l,h,m,x)},calc:function(o){let l=o*o,h=l*o;return n+t*o+e*l+i*h}}}var pu=new W,mu=new W,Pc=new _h,Cc=new _h,Ic=new _h,Zn=class extends Cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,o=s.length,l=(o-(this.closed?0:1))*t,h=Math.floor(l),u=l-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/o)+1)*o:u===0&&h===o-1&&(h=o-2,u=1);let f,p;this.closed||h>0?f=s[(h-1)%o]:(mu.subVectors(s[0],s[1]).add(s[0]),f=mu);let g=s[h%o],m=s[(h+1)%o];if(this.closed||h+2<o?p=s[(h+2)%o]:(pu.subVectors(s[o-1],s[o-2]).add(s[o-1]),p=pu),this.curveType==="centripetal"||this.curveType==="chordal"){let x=this.curveType==="chordal"?.5:.25,y=Math.pow(f.distanceToSquared(g),x),b=Math.pow(g.distanceToSquared(m),x),v=Math.pow(m.distanceToSquared(p),x);b<1e-4&&(b=1),y<1e-4&&(y=b),v<1e-4&&(v=b),Pc.initNonuniformCatmullRom(f.x,g.x,m.x,p.x,y,b,v),Cc.initNonuniformCatmullRom(f.y,g.y,m.y,p.y,y,b,v),Ic.initNonuniformCatmullRom(f.z,g.z,m.z,p.z,y,b,v)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(f.x,g.x,m.x,p.x,this.tension),Cc.initCatmullRom(f.y,g.y,m.y,p.y,this.tension),Ic.initCatmullRom(f.z,g.z,m.z,p.z,this.tension));return i.set(Pc.calc(u),Cc.calc(u),Ic.calc(u)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gu(n,t,e,i,s){let o=(i-t)*.5,l=(s-e)*.5,h=n*n,u=n*h;return(2*e-2*i+o+l)*u+(-3*e+3*i-2*o-l)*h+o*n+e}function Mp(n,t){let e=1-n;return e*e*t}function Sp(n,t){return 2*(1-n)*n*t}function bp(n,t){return n*n*t}function Er(n,t,e,i){return Mp(n,t)+Sp(n,e)+bp(n,i)}function Tp(n,t){let e=1-n;return e*e*e*t}function wp(n,t){let e=1-n;return 3*e*e*n*t}function Ap(n,t){return 3*(1-n)*n*n*t}function Ep(n,t){return n*n*n*t}function Pr(n,t,e,i,s){return Tp(n,t)+wp(n,e)+Ap(n,i)+Ep(n,s)}var Gr=class extends Cn{constructor(t=new Pt,e=new Pt,i=new Pt,s=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Pt){let i=e,s=this.v0,o=this.v1,l=this.v2,h=this.v3;return i.set(Pr(t,s.x,o.x,l.x,h.x),Pr(t,s.y,o.y,l.y,h.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wa=class extends Cn{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,o=this.v1,l=this.v2,h=this.v3;return i.set(Pr(t,s.x,o.x,l.x,h.x),Pr(t,s.y,o.y,l.y,h.y),Pr(t,s.z,o.z,l.z,h.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vr=class extends Cn{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Cn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends Cn{constructor(t=new Pt,e=new Pt,i=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Pt){let i=e,s=this.v0,o=this.v1,l=this.v2;return i.set(Er(t,s.x,o.x,l.x),Er(t,s.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Cn{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,o=this.v1,l=this.v2;return i.set(Er(t,s.x,o.x,l.x),Er(t,s.y,o.y,l.y),Er(t,s.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){let i=e,s=this.points,o=(s.length-1)*t,l=Math.floor(o),h=o-l,u=s[l===0?l:l-1],f=s[l],p=s[l>s.length-2?s.length-1:l+1],g=s[l>s.length-3?s.length-1:l+2];return i.set(gu(h,u.x,f.x,p.x,g.x),gu(h,u.y,f.y,p.y,g.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Pt().fromArray(s))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Zn,CubicBezierCurve:Gr,CubicBezierCurve3:wa,EllipseCurve:$s,LineCurve:Vr,LineCurve3:Aa,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:Xr,SplineCurve:Wr}),Pa=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),o=0;for(;o<s.length;){if(s[o]>=i){let l=s[o]-i,h=this.curves[o],u=h.getLength(),f=u===0?0:1-l/u;return h.getPointAt(f,e)}o++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,o=this.curves;s<o.length;s++){let l=o[s],h=l.isEllipseCurve?t*2:l.isLineCurve||l.isLineCurve3?1:l.isSplineCurve?t*l.points.length:t,u=l.getPoints(h);for(let f=0;f<u.length;f++){let p=u[f];i&&i.equals(p)||(e.push(p),i=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ea[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bi=class extends Pa{constructor(t){super(),this.type="Path",this.currentPoint=new Pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Vr(this.currentPoint.clone(),new Pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let o=new Hr(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s));return this.curves.push(o),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,o,l){let h=new Gr(this.currentPoint.clone(),new Pt(t,e),new Pt(i,s),new Pt(o,l));return this.curves.push(h),this.currentPoint.set(o,l),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Wr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,o,l){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+h,e+u,i,s,o,l),this}absarc(t,e,i,s,o,l){return this.absellipse(t,e,i,i,s,o,l),this}ellipse(t,e,i,s,o,l,h,u){let f=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+f,e+p,i,s,o,l,h,u),this}absellipse(t,e,i,s,o,l,h,u){let f=new $s(t,e,i,s,o,l,h,u);if(this.curves.length>0){let g=f.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(f);let p=f.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},In=class extends bi{constructor(t){super(t),this.uuid=ds(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new bi().fromJSON(s))}return this}};function Pp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,o=pf(n,0,s,e,!0),l=[];if(!o||o.next===o.prev)return l;let h,u,f;if(i&&(o=Dp(n,t,o,e)),n.length>80*e){h=n[0],u=n[1];let p=h,g=u;for(let m=e;m<s;m+=e){let x=n[m],y=n[m+1];x<h&&(h=x),y<u&&(u=y),x>p&&(p=x),y>g&&(g=y)}f=Math.max(p-h,g-u),f=f!==0?32767/f:0}return Yr(o,l,e,h,u,f,0),l}function pf(n,t,e,i,s){let o;if(s===Xp(n,t,e,i)>0)for(let l=t;l<e;l+=i)o=_u(l/i|0,n[l],n[l+1],o);else for(let l=e-i;l>=t;l-=i)o=_u(l/i|0,n[l],n[l+1],o);return o&&Ks(o,o.next)&&(Zr(o),o=o.next),o}function os(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ks(e,e.next)||Ze(e.prev,e,e.next)===0)){if(Zr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Yr(n,t,e,i,s,o,l){if(!n)return;!l&&o&&Bp(n,i,s,o);let h=n;for(;n.prev!==n.next;){let u=n.prev,f=n.next;if(o?Ip(n,i,s,o):Cp(n)){t.push(u.i,n.i,f.i),Zr(n),n=f.next,h=f.next;continue}if(n=f,n===h){l?l===1?(n=Rp(os(n),t),Yr(n,t,e,i,s,o,2)):l===2&&Lp(n,t,e,i,s,o):Yr(os(n),t,e,i,s,o,1);break}}}function Cp(n){let t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;let s=t.x,o=e.x,l=i.x,h=t.y,u=e.y,f=i.y,p=Math.min(s,o,l),g=Math.min(h,u,f),m=Math.max(s,o,l),x=Math.max(h,u,f),y=i.next;for(;y!==t;){if(y.x>=p&&y.x<=m&&y.y>=g&&y.y<=x&&Tr(s,h,o,u,l,f,y.x,y.y)&&Ze(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Ip(n,t,e,i){let s=n.prev,o=n,l=n.next;if(Ze(s,o,l)>=0)return!1;let h=s.x,u=o.x,f=l.x,p=s.y,g=o.y,m=l.y,x=Math.min(h,u,f),y=Math.min(p,g,m),b=Math.max(h,u,f),v=Math.max(p,g,m),M=Fc(x,y,t,e,i),w=Fc(b,v,t,e,i),R=n.prevZ,I=n.nextZ;for(;R&&R.z>=M&&I&&I.z<=w;){if(R.x>=x&&R.x<=b&&R.y>=y&&R.y<=v&&R!==s&&R!==l&&Tr(h,p,u,g,f,m,R.x,R.y)&&Ze(R.prev,R,R.next)>=0||(R=R.prevZ,I.x>=x&&I.x<=b&&I.y>=y&&I.y<=v&&I!==s&&I!==l&&Tr(h,p,u,g,f,m,I.x,I.y)&&Ze(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;R&&R.z>=M;){if(R.x>=x&&R.x<=b&&R.y>=y&&R.y<=v&&R!==s&&R!==l&&Tr(h,p,u,g,f,m,R.x,R.y)&&Ze(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;I&&I.z<=w;){if(I.x>=x&&I.x<=b&&I.y>=y&&I.y<=v&&I!==s&&I!==l&&Tr(h,p,u,g,f,m,I.x,I.y)&&Ze(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function Rp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ks(i,s)&&gf(i,e,e.next,s)&&qr(i,s)&&qr(s,i)&&(t.push(i.i,e.i,s.i),Zr(e),Zr(e.next),e=n=s),e=e.next}while(e!==n);return os(e)}function Lp(n,t,e,i,s,o){let l=n;do{let h=l.next.next;for(;h!==l.prev;){if(l.i!==h.i&&Gp(l,h)){let u=_f(l,h);l=os(l,l.next),u=os(u,u.next),Yr(l,t,e,i,s,o,0),Yr(u,t,e,i,s,o,0);return}h=h.next}l=l.next}while(l!==n)}function Dp(n,t,e,i){let s=[];for(let o=0,l=t.length;o<l;o++){let h=t[o]*i,u=o<l-1?t[o+1]*i:n.length,f=pf(n,h,u,i,!1);f===f.next&&(f.steiner=!0),s.push(kp(f))}s.sort(Np);for(let o=0;o<s.length;o++)e=Op(s[o],e);return e}function Np(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Op(n,t){let e=Fp(n,t);if(!e)return t;let i=_f(e,n);return os(i,i.next),os(e,e.next)}function Fp(n,t){let e=t,i=n.x,s=n.y,o=-1/0,l;if(Ks(n,e))return e;do{if(Ks(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=i&&g>o&&(o=g,l=e.x<e.next.x?e:e.next,g===i))return l}e=e.next}while(e!==t);if(!l)return null;let h=l,u=l.x,f=l.y,p=1/0;e=l;do{if(i>=e.x&&e.x>=u&&i!==e.x&&mf(s<f?i:o,s,u,f,s<f?o:i,s,e.x,e.y)){let g=Math.abs(s-e.y)/(i-e.x);qr(e,n)&&(g<p||g===p&&(e.x>l.x||e.x===l.x&&Up(l,e)))&&(l=e,p=g)}e=e.next}while(e!==h);return l}function Up(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function Bp(n,t,e,i){let s=n;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zp(s)}function zp(n){let t,e=1;do{let i=n,s;n=null;let o=null;for(t=0;i;){t++;let l=i,h=0;for(let f=0;f<e&&(h++,l=l.nextZ,!!l);f++);let u=e;for(;h>0||u>0&&l;)h!==0&&(u===0||!l||i.z<=l.z)?(s=i,i=i.nextZ,h--):(s=l,l=l.nextZ,u--),o?o.nextZ=s:n=s,s.prevZ=o,o=s;i=l}o.nextZ=null,e*=2}while(t>1);return n}function Fc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function kp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function mf(n,t,e,i,s,o,l,h){return(s-l)*(t-h)>=(n-l)*(o-h)&&(n-l)*(i-h)>=(e-l)*(t-h)&&(e-l)*(o-h)>=(s-l)*(i-h)}function Tr(n,t,e,i,s,o,l,h){return!(n===l&&t===h)&&mf(n,t,e,i,s,o,l,h)}function Gp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vp(n,t)&&(qr(n,t)&&qr(t,n)&&Hp(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||Ks(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ks(n,t){return n.x===t.x&&n.y===t.y}function gf(n,t,e,i){let s=ia(Ze(n,t,e)),o=ia(Ze(n,t,i)),l=ia(Ze(e,i,n)),h=ia(Ze(e,i,t));return!!(s!==o&&l!==h||s===0&&na(n,e,t)||o===0&&na(n,i,t)||l===0&&na(e,n,i)||h===0&&na(e,t,i))}function na(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ia(n){return n>0?1:n<0?-1:0}function Vp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&gf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function qr(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function Hp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,o=(n.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&s<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function _f(n,t){let e=Uc(n.i,n.x,n.y),i=Uc(t.i,t.x,t.y),s=n.next,o=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,o.next=i,i.prev=o,i}function _u(n,t,e,i){let s=Uc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Zr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(n,t,e,i){let s=0;for(let o=t,l=e-i;o<e;o+=i)s+=(n[l]-n[o])*(n[o+1]+n[l+1]),l=o;return s}var Bc=class{static triangulate(t,e,i=2){return Pp(t,e,i)}},is=class n{static area(t){let e=t.length,i=0;for(let s=e-1,o=0;o<e;s=o++)i+=t[s].x*t[o].y-t[o].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],o=[];xu(t),yu(i,t);let l=t.length;e.forEach(xu);for(let u=0;u<e.length;u++)s.push(l),l+=e[u].length,yu(i,e[u]);let h=Bc.triangulate(i,s);for(let u=0;u<h.length;u+=3)o.push(h.slice(u,u+3));return o}};function xu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function yu(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Rn=class n extends $e{constructor(t=new In([new Pt(.5,.5),new Pt(-.5,.5),new Pt(-.5,-.5),new Pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],o=[];for(let h=0,u=t.length;h<u;h++){let f=t[h];l(f)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(o,2)),this.computeVertexNormals();function l(h){let u=[],f=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,x=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:x-.1,b=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,M=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Wp,R,I=!1,N,E,S,P;if(M){R=M.getSpacedPoints(p),I=!0,m=!1;let ht=M.isCatmullRomCurve3?M.closed:!1;N=M.computeFrenetFrames(p,ht),E=new W,S=new W,P=new W}m||(v=0,x=0,y=0,b=0);let B=h.extractPoints(f),O=B.shape,X=B.holes;!is.isClockWise(O)&&(O=O.reverse());for(let ht=0,lt=X.length;ht<lt;ht++){let gt=X[ht];is.isClockWise(gt)&&(X[ht]=gt.reverse())}function z(ht){let gt=10000000000000001e-36,Wt=ht[0];for(let Tt=1;Tt<=ht.length;Tt++){let se=Tt%ht.length,qt=ht[se],pe=qt.x-Wt.x,me=qt.y-Wt.y,Me=pe*pe+me*me,F=Math.max(Math.abs(qt.x),Math.abs(qt.y),Math.abs(Wt.x),Math.abs(Wt.y)),vt=gt*F*F;if(Me<=vt){ht.splice(se,1),Tt--;continue}Wt=qt}}z(O),X.forEach(z);let q=X.length,$=O;for(let ht=0;ht<q;ht++){let lt=X[ht];O=O.concat(lt)}function et(ht,lt,gt){return lt||_e("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(lt,gt)}let tt=O.length;function dt(ht,lt,gt){let Wt,Tt,se,qt=ht.x-lt.x,pe=ht.y-lt.y,me=gt.x-ht.x,Me=gt.y-ht.y,F=qt*qt+pe*pe,vt=qt*Me-pe*me;if(Math.abs(vt)>Number.EPSILON){let H=Math.sqrt(F),K=Math.sqrt(me*me+Me*Me),Q=lt.x-pe/H,zt=lt.y+qt/H,St=gt.x-Me/K,Gt=gt.y+me/K,C=((St-Q)*Me-(Gt-zt)*me)/(qt*Me-pe*me);Wt=Q+qt*C-ht.x,Tt=zt+pe*C-ht.y;let A=Wt*Wt+Tt*Tt;if(A<=2)return new Pt(Wt,Tt);se=Math.sqrt(A/2)}else{let H=!1;qt>Number.EPSILON?me>Number.EPSILON&&(H=!0):qt<-Number.EPSILON?me<-Number.EPSILON&&(H=!0):Math.sign(pe)===Math.sign(Me)&&(H=!0),H?(Wt=-pe,Tt=qt,se=Math.sqrt(F)):(Wt=qt,Tt=pe,se=Math.sqrt(F/2))}return new Pt(Wt/se,Tt/se)}let st=[];for(let ht=0,lt=$.length,gt=lt-1,Wt=ht+1;ht<lt;ht++,gt++,Wt++)gt===lt&&(gt=0),Wt===lt&&(Wt=0),st[ht]=dt($[ht],$[gt],$[Wt]);let ot=[],Mt,Rt=st.concat();for(let ht=0,lt=q;ht<lt;ht++){let gt=X[ht];Mt=[];for(let Wt=0,Tt=gt.length,se=Tt-1,qt=Wt+1;Wt<Tt;Wt++,se++,qt++)se===Tt&&(se=0),qt===Tt&&(qt=0),Mt[Wt]=dt(gt[Wt],gt[se],gt[qt]);ot.push(Mt),Rt=Rt.concat(Mt)}let nt;if(v===0)nt=is.triangulateShape($,X);else{let ht=[],lt=[];for(let gt=0;gt<v;gt++){let Wt=gt/v,Tt=x*Math.cos(Wt*Math.PI/2),se=y*Math.sin(Wt*Math.PI/2)+b;for(let qt=0,pe=$.length;qt<pe;qt++){let me=et($[qt],st[qt],se);kt(me.x,me.y,-Tt),Wt===0&&ht.push(me)}for(let qt=0,pe=q;qt<pe;qt++){let me=X[qt];Mt=ot[qt];let Me=[];for(let F=0,vt=me.length;F<vt;F++){let H=et(me[F],Mt[F],se);kt(H.x,H.y,-Tt),Wt===0&&Me.push(H)}Wt===0&&lt.push(Me)}}nt=is.triangulateShape(ht,lt)}let Y=nt.length,yt=y+b;for(let ht=0;ht<tt;ht++){let lt=m?et(O[ht],Rt[ht],yt):O[ht];I?(S.copy(N.normals[0]).multiplyScalar(lt.x),E.copy(N.binormals[0]).multiplyScalar(lt.y),P.copy(R[0]).add(S).add(E),kt(P.x,P.y,P.z)):kt(lt.x,lt.y,0)}for(let ht=1;ht<=p;ht++)for(let lt=0;lt<tt;lt++){let gt=m?et(O[lt],Rt[lt],yt):O[lt];I?(S.copy(N.normals[ht]).multiplyScalar(gt.x),E.copy(N.binormals[ht]).multiplyScalar(gt.y),P.copy(R[ht]).add(S).add(E),kt(P.x,P.y,P.z)):kt(gt.x,gt.y,g/p*ht)}for(let ht=v-1;ht>=0;ht--){let lt=ht/v,gt=x*Math.cos(lt*Math.PI/2),Wt=y*Math.sin(lt*Math.PI/2)+b;for(let Tt=0,se=$.length;Tt<se;Tt++){let qt=et($[Tt],st[Tt],Wt);kt(qt.x,qt.y,g+gt)}for(let Tt=0,se=X.length;Tt<se;Tt++){let qt=X[Tt];Mt=ot[Tt];for(let pe=0,me=qt.length;pe<me;pe++){let Me=et(qt[pe],Mt[pe],Wt);I?kt(Me.x,Me.y+R[p-1].y,R[p-1].x+gt):kt(Me.x,Me.y,g+gt)}}}Et(),Xt();function Et(){let ht=s.length/3;if(m){let lt=0,gt=tt*lt;for(let Wt=0;Wt<Y;Wt++){let Tt=nt[Wt];ne(Tt[2]+gt,Tt[1]+gt,Tt[0]+gt)}lt=p+v*2,gt=tt*lt;for(let Wt=0;Wt<Y;Wt++){let Tt=nt[Wt];ne(Tt[0]+gt,Tt[1]+gt,Tt[2]+gt)}}else{for(let lt=0;lt<Y;lt++){let gt=nt[lt];ne(gt[2],gt[1],gt[0])}for(let lt=0;lt<Y;lt++){let gt=nt[lt];ne(gt[0]+tt*p,gt[1]+tt*p,gt[2]+tt*p)}}i.addGroup(ht,s.length/3-ht,0)}function Xt(){let ht=s.length/3,lt=0;At($,lt),lt+=$.length;for(let gt=0,Wt=X.length;gt<Wt;gt++){let Tt=X[gt];At(Tt,lt),lt+=Tt.length}i.addGroup(ht,s.length/3-ht,1)}function At(ht,lt){let gt=ht.length;for(;--gt>=0;){let Wt=gt,Tt=gt-1;Tt<0&&(Tt=ht.length-1);for(let se=0,qt=p+v*2;se<qt;se++){let pe=tt*se,me=tt*(se+1),Me=lt+Wt+pe,F=lt+Tt+pe,vt=lt+Tt+me,H=lt+Wt+me;Bt(Me,F,vt,H)}}}function kt(ht,lt,gt){u.push(ht),u.push(lt),u.push(gt)}function ne(ht,lt,gt){Zt(ht),Zt(lt),Zt(gt);let Wt=s.length/3,Tt=w.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);Jt(Tt[0]),Jt(Tt[1]),Jt(Tt[2])}function Bt(ht,lt,gt,Wt){Zt(ht),Zt(lt),Zt(Wt),Zt(lt),Zt(gt),Zt(Wt);let Tt=s.length/3,se=w.generateSideWallUV(i,s,Tt-6,Tt-3,Tt-2,Tt-1);Jt(se[0]),Jt(se[1]),Jt(se[3]),Jt(se[1]),Jt(se[2]),Jt(se[3])}function Zt(ht){s.push(u[ht*3+0]),s.push(u[ht*3+1]),s.push(u[ht*3+2])}function Jt(ht){o.push(ht.x),o.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Yp(e,i,t)}static fromJSON(t,e){let i=[];for(let o=0,l=t.shapes.length;o<l;o++){let h=e[t.shapes[o]];i.push(h)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ea[s.type]().fromJSON(s)),new n(i,t.options)}},Wp={generateTopUV:function(n,t,e,i,s){let o=t[e*3],l=t[e*3+1],h=t[i*3],u=t[i*3+1],f=t[s*3],p=t[s*3+1];return[new Pt(o,l),new Pt(h,u),new Pt(f,p)]},generateSideWallUV:function(n,t,e,i,s,o){let l=t[e*3],h=t[e*3+1],u=t[e*3+2],f=t[i*3],p=t[i*3+1],g=t[i*3+2],m=t[s*3],x=t[s*3+1],y=t[s*3+2],b=t[o*3],v=t[o*3+1],M=t[o*3+2];return Math.abs(h-p)<Math.abs(l-f)?[new Pt(l,1-u),new Pt(f,1-g),new Pt(m,1-y),new Pt(b,1-M)]:[new Pt(h,1-u),new Pt(p,1-g),new Pt(x,1-y),new Pt(v,1-M)]}};function Yp(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let o=n[i];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Jr=class n extends $e{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let o=[],l=[],h=[],u=[],f=[],p=1/e,g=new W,m=new Pt,x=new W,y=new W,b=new W,v=0,M=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:v=t[w+1].x-t[w].x,M=t[w+1].y-t[w].y,x.x=M*1,x.y=-v,x.z=M*0,b.copy(x),x.normalize(),u.push(x.x,x.y,x.z);break;case t.length-1:b.normalize(),u.push(b.x,b.y,b.z);break;default:v=t[w+1].x-t[w].x,M=t[w+1].y-t[w].y,x.x=M*1,x.y=-v,x.z=M*0,y.copy(x),x.x+=b.x,x.y+=b.y,x.z+=b.z,x.normalize(),u.push(x.x,x.y,x.z),b.copy(y)}for(let w=0;w<=e;w++){let R=i+w*p*s,I=Math.sin(R),N=Math.cos(R);for(let E=0;E<=t.length-1;E++){g.x=t[E].x*I,g.y=t[E].y,g.z=t[E].x*N,l.push(g.x,g.y,g.z),m.x=w/e,m.y=E/(t.length-1),h.push(m.x,m.y);let S=u[3*E+0]*I,P=u[3*E+1],B=u[3*E+0]*N;f.push(S,P,B)}}for(let w=0;w<e;w++)for(let R=0;R<t.length-1;R++){let I=R+w*t.length,N=I,E=I+t.length,S=I+t.length+1,P=I+1;o.push(N,E,P),o.push(S,P,E)}this.setIndex(o),this.setAttribute("position",new be(l,3)),this.setAttribute("uv",new be(h,2)),this.setAttribute("normal",new be(f,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var si=class n extends $e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,l=e/2,h=Math.floor(i),u=Math.floor(s),f=h+1,p=u+1,g=t/h,m=e/u,x=[],y=[],b=[],v=[];for(let M=0;M<p;M++){let w=M*m-l;for(let R=0;R<f;R++){let I=R*g-o;y.push(I,-w,0),b.push(0,0,1),v.push(R/h),v.push(1-M/u)}}for(let M=0;M<u;M++)for(let w=0;w<h;w++){let R=w+f*M,I=w+f*(M+1),N=w+1+f*(M+1),E=w+1+f*M;x.push(R,I,E),x.push(I,N,E)}this.setIndex(x),this.setAttribute("position",new be(y,3)),this.setAttribute("normal",new be(b,3)),this.setAttribute("uv",new be(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var vn=class n extends $e{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:l,thetaLength:h},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let u=Math.min(l+h,Math.PI),f=0,p=[],g=new W,m=new W,x=[],y=[],b=[],v=[];for(let M=0;M<=i;M++){let w=[],R=M/i,I=l+R*h,N=t*Math.cos(I),E=Math.sqrt(t*t-N*N),S=0;M===0&&l===0?S=.5/e:M===i&&u===Math.PI&&(S=-.5/e);for(let P=0;P<=e;P++){let B=P/e,O=s+B*o;g.x=-E*Math.cos(O),g.y=N,g.z=E*Math.sin(O),y.push(g.x,g.y,g.z),m.copy(g).normalize(),b.push(m.x,m.y,m.z),v.push(B+S,1-R),w.push(f++)}p.push(w)}for(let M=0;M<i;M++)for(let w=0;w<e;w++){let R=p[M][w+1],I=p[M][w],N=p[M+1][w],E=p[M+1][w+1];(M!==0||l>0)&&x.push(R,I,E),(M!==i-1||u<Math.PI)&&x.push(I,N,E)}this.setIndex(x),this.setAttribute("position",new be(y,3)),this.setAttribute("normal",new be(b,3)),this.setAttribute("uv",new be(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var js=class n extends $e{constructor(t=1,e=.4,i=12,s=48,o=Math.PI*2,l=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:o,thetaStart:l,thetaLength:h},i=Math.floor(i),s=Math.floor(s);let u=[],f=[],p=[],g=[],m=new W,x=new W,y=new W;for(let b=0;b<=i;b++){let v=l+b/i*h;for(let M=0;M<=s;M++){let w=M/s*o;x.x=(t+e*Math.cos(v))*Math.cos(w),x.y=(t+e*Math.cos(v))*Math.sin(w),x.z=e*Math.sin(v),f.push(x.x,x.y,x.z),m.x=t*Math.cos(w),m.y=t*Math.sin(w),y.subVectors(x,m).normalize(),p.push(y.x,y.y,y.z),g.push(M/s),g.push(b/i)}}for(let b=1;b<=i;b++)for(let v=1;v<=s;v++){let M=(s+1)*b+v-1,w=(s+1)*(b-1)+v-1,R=(s+1)*(b-1)+v,I=(s+1)*b+v;u.push(M,w,I),u.push(w,R,I)}this.setIndex(u),this.setAttribute("position",new be(f,3)),this.setAttribute("normal",new be(p,3)),this.setAttribute("uv",new be(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var ri=class n extends $e{constructor(t=new Xr(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,i=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:o};let l=t.computeFrenetFrames(e,o);this.tangents=l.tangents,this.normals=l.normals,this.binormals=l.binormals;let h=new W,u=new W,f=new Pt,p=new W,g=[],m=[],x=[],y=[];b(),this.setIndex(y),this.setAttribute("position",new be(g,3)),this.setAttribute("normal",new be(m,3)),this.setAttribute("uv",new be(x,2));function b(){for(let R=0;R<e;R++)v(R);v(o===!1?e:0),w(),M()}function v(R){p=t.getPointAt(R/e,p);let I=l.normals[R],N=l.binormals[R];for(let E=0;E<=s;E++){let S=E/s*Math.PI*2,P=Math.sin(S),B=-Math.cos(S);u.x=B*I.x+P*N.x,u.y=B*I.y+P*N.y,u.z=B*I.z+P*N.z,u.normalize(),m.push(u.x,u.y,u.z),h.x=p.x+i*u.x,h.y=p.y+i*u.y,h.z=p.z+i*u.z,g.push(h.x,h.y,h.z)}}function M(){for(let R=1;R<=e;R++)for(let I=1;I<=s;I++){let N=(s+1)*(R-1)+(I-1),E=(s+1)*R+(I-1),S=(s+1)*R+I,P=(s+1)*(R-1)+I;y.push(N,E,P),y.push(E,S,P)}}function w(){for(let R=0;R<=e;R++)for(let I=0;I<=s;I++)f.x=R/e,f.y=I/s,x.push(f.x,f.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var $r=class extends ii{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Se(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function ps(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(vu(s))s.isRenderTargetTexture?(ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(vu(s[0])){let o=[];for(let l=0,h=s.length;l<h;l++)o[l]=s[l].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=ps(n[e]);for(let s in i)t[s]=i[s]}return t}function vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var xf={clone:ps,merge:fn},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?e.uniforms[s]={type:"t",value:l.toJSON(t).uuid}:l&&l.isColor?e.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?e.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?e.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?e.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?e.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?e.uniforms[s]={type:"m4",value:l.toArray()}:e.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Se().setHex(s.value);break;case"v2":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ke=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Kr=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Xa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ia=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fs(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function sa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let l;e:{i:if(!(t<s)){for(let h=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===h)break;if(o=s,s=e[++i],t<s)break t}l=e.length;break e}if(!(t>=o)){let h=e[1];t<h&&(i=2,o=h);for(let u=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===u)break;if(s=o,o=e[--i-1],t>=o)break t}l=i,i=0;break e}break n}for(;i<l;){let h=i+l>>>1;t<e[h]?l=h:i=h+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let l=0;l!==s;++l)e[l]=i[o+l];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends zi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,l=t+1,h=s[o],u=s[l];if(h===void 0)switch(this.getSettings_().endingStart){case Nc:o=t,h=2*e-i;break;case Oc:o=s.length-2,h=e+s[o]-s[o+1];break;default:o=t,h=i}if(u===void 0)switch(this.getSettings_().endingEnd){case Nc:l=t,u=2*i-e;break;case Oc:l=1,u=i+s[1]-s[0];break;default:l=t-1,u=e}let f=(i-e)*.5,p=this.valueSize;this._weightPrev=f/(e-h),this._weightNext=f/(u-i),this._offsetPrev=o*p,this._offsetNext=l*p}interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,f=u-h,p=this._offsetPrev,g=this._offsetNext,m=this._weightPrev,x=this._weightNext,y=(i-e)/(s-e),b=y*y,v=b*y,M=-m*v+2*m*b-m*y,w=(1+m)*v+(-1.5-2*m)*b+(-.5+m)*y+1,R=(-1-x)*v+(1.5+x)*b+.5*y,I=x*v-x*b;for(let N=0;N!==h;++N)o[N]=M*l[p+N]+w*l[f+N]+R*l[u+N]+I*l[g+N];return o}},Da=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,f=u-h,p=(i-e)/(s-e),g=1-p;for(let m=0;m!==h;++m)o[m]=l[f+m]*g+l[u+m]*p;return o}},Na=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends zi{interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=t*h,f=u-h,p=this.inTangents,g=this.outTangents;if(!p||!g){let y=(i-e)/(s-e),b=1-y;for(let v=0;v!==h;++v)o[v]=l[f+v]*b+l[u+v]*y;return o}let m=h*2,x=t-1;for(let y=0;y!==h;++y){let b=l[f+y],v=l[u+y],M=x*m+y*2,w=g[M],R=g[M+1],I=t*m+y*2,N=p[I],E=p[I+1],S=Kp(i,e,w,N,s);o[y]=yf(S,b,R,E,v)}return o}};function yf(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function $p(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function Kp(n,t,e,i,s){let o=(n-t)/(s-t);for(let l=0;l<8;l++){let h=yf(o,t,e,i,s)-n;if(Math.abs(h)<1e-10)break;let u=$p(o,t,e,i,s);if(Math.abs(u)<1e-10)break;o=Math.max(0,Math.min(1,o-h/u))}return o}var Dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fs(e,this.TimeBufferType),this.values=Fs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fs(t.times,Array),values:Fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),sa(t.settings)&&(i.settings={inTangents:Fs(t.settings.inTangents,Array),outTangents:Fs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cr:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case la:e=this.InterpolantFactoryMethodSmooth;break;case Lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ve("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return la;case this.InterpolantFactoryMethodBezier:return Lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;sa(this.settings)&&(Mu(this.settings.inTangents,t),Mu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;sa(this.settings)&&(Su(this.settings.inTangents,t),Su(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,l=s-1;for(;o!==s&&i[o]<t;)++o;for(;l!==-1&&i[l]>e;)--l;if(++l,o!==0||l!==s){o>=l&&(l=Math.max(l,1),o=l-1);let h=this.getValueSize();this.times=i.slice(o,l),this.values=this.values.slice(o*h,l*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(_e("KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let h=0;h!==o;h++){let u=i[h];if(typeof u=="number"&&isNaN(u)){_e("KeyframeTrack: Time is not a valid number.",this,h,u),t=!1;break}if(l!==null&&l>u){_e("KeyframeTrack: Out of order keys.",this,h,u,l),t=!1;break}l=u}if(s!==void 0&&zd(s))for(let h=0,u=s.length;h!==u;++h){let f=s[h];if(isNaN(f)){_e("KeyframeTrack: Value is not a valid number.",this,h,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===la,o=t.length-1,l=1;for(let h=1;h<o;++h){let u=!1,f=t[h],p=t[h+1];if(f!==p&&(h!==1||f!==t[0]))if(s)u=!0;else{let g=h*i,m=g-i,x=g+i;for(let y=0;y!==i;++y){let b=e[g+y];if(b!==e[m+y]||b!==e[x+y]){u=!0;break}}}if(u){if(h!==l){t[l]=t[h];let g=h*i,m=l*i;for(let x=0;x!==i;++x)e[m+x]=e[g+x]}++l}}if(o>0){t[l]=t[o];for(let h=o*i,u=l*i,f=0;f!==i;++f)e[u+f]=e[h+f];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,sa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Mu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Su(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=xa;var ki=class extends Dn{constructor(t,e,i){super(t,e,i)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Cr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};Fa.prototype.ValueTypeName="color";var Ua=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};Ua.prototype.ValueTypeName="number";var Ba=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,u=(i-e)/(s-e),f=t*h;for(let p=f+h;f!==p;f+=4)_n.slerpFlat(o,0,l,f-h,l,f,u);return o}},jr=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Dn{constructor(t,e,i){super(t,e,i)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Cr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};za.prototype.ValueTypeName="vector";var ka=class{constructor(t,e,i){let s=this,o=!1,l=0,h=0,u,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(p){h++,o===!1&&s.onStart!==void 0&&s.onStart(p,l,h),o=!0},this.itemEnd=function(p){l++,s.onProgress!==void 0&&s.onProgress(p,l,h),l===h&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,g){return f.push(p,g),this},this.removeHandler=function(p){let g=f.indexOf(p);return g!==-1&&f.splice(g,2),this},this.getHandler=function(p){for(let g=0,m=f.length;g<m;g+=2){let x=f[g],y=f[g+1];if(x.global&&(x.lastIndex=0),x.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new ka,Ga=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Rc=new Fe,bu=new W,Tu=new W,to=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(bu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Rc,t.coordinateSystem,t.reversedDepth);let o=this._frameExtents,l=s?s.z/o.x:1,h=s?s.w/o.y:1,u=s?s.x/o.x:0,f=s?s.y/o.y:0;t.coordinateSystem===Gs||t.reversedDepth?e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+f,0,0,1,0,0,0,0,1):e.set(.5*l,0,0,.5*l+u,0,.5*h,0,.5*h+f,0,0,.5,.5,0,0,0,1),e.multiply(Rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ra=new W,oa=new _n,jn=new W,eo=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ra,oa,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,jn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ra,oa,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,oa,jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new W,wu=new Pt,Au=new Pt,un=class extends eo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,wu,Au),e.subVectors(Au,wu)}setViewOffset(t,e,i,s,o,l){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let u=l.fullWidth,f=l.fullHeight;o+=l.offsetX*s/u,e-=l.offsetY*i/f,s*=l.width/u,i*=l.height/f}let h=this.filmOffset;h!==0&&(o+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zc=class extends to{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},no=class extends Qr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},as=class extends eo{constructor(t=-1,e=1,i=1,s=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,l=i+t,h=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,h-=p*this.view.offsetY,u=h-p*this.view.height}this.projectionMatrix.makeOrthographic(o,l,h,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kc=class extends to{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new kc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Bs=1,tr=class extends yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Us,Bs,t,e);s.layers=this.layers,this.add(s);let o=new un(Us,Bs,t,e);o.layers=this.layers,this.add(o);let l=new un(Us,Bs,t,e);l.layers=this.layers,this.add(l);let h=new un(Us,Bs,t,e);h.layers=this.layers,this.add(h);let u=new un(Us,Bs,t,e);u.layers=this.layers,this.add(u);let f=new un(Us,Bs,t,e);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,l,h,u]=e;for(let f of e)this.remove(f);if(t===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===Gs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let f of e)this.add(f),f.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,l,h,u,f,p]=this.children,g=t.getRenderTarget(),m=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,m,x),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Va=class extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var yh="\\[\\]\\.:\\/",jp=new RegExp("["+yh+"]","g"),vh="[^"+yh+"]",Qp="[^"+yh.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",vh),em=/(WCOD+)?/.source.replace("WCOD",Qp),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",vh),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",vh),sm=new RegExp("^"+tm+em+nm+im+"$"),rm=["material","materials","bones","map"],aa=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jp,"")}static parseTrackName(t){let e=sm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);rm.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let l=0;l<o.length;l++){let h=o[l];if(h.name===e||h.uuid===e)return h;let u=i(h.children);if(u)return u}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(aa.includes(i)||aa.includes(e.objectIndex)||aa.includes(s)||aa.includes(o)){_e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===f){f=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let l=t[s];if(l===void 0){let f=e.nodeName;_e("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?h=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}if(l[o]===void 0){_e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}u=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(u=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Gc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jy=new Float32Array(1);var Eu=new Fe,io=class{constructor(t,e,i=0,s=1/0){this.ray=new ss(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):_e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eu),this}intersectObject(t,e=!0,i=[]){return Vc(t,this,i,e),i.sort(Pu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,o=t.length;s<o;s++)Vc(t[s],this,i,e);return i.sort(Pu),i}};function Pu(n,t){return n.distance-t.distance}function Vc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let o=n.children;for(let l=0,h=o.length;l<h;l++)Vc(o[l],t,e,!0)}}var er=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ee(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Hc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}};var so=class extends Yn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Mh(n,t,e,i){let s=om(i);switch(e){case lh:return n*t;case Ja:return n*t/s.components*s.byteLength;case $a:return n*t/s.components*s.byteLength;case Wi:return n*t*2/s.components*s.byteLength;case Ka:return n*t*2/s.components*s.byteLength;case ch:return n*t*3/s.components*s.byteLength;case $n:return n*t*4/s.components*s.byteLength;case ja:return n*t*4/s.components*s.byteLength;case lo:case co:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ho:case uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tl:case nl:return Math.max(n,16)*Math.max(t,8)/4;case Qa:case el:return Math.max(n,8)*Math.max(t,8)/2;case il:case sl:case ol:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case rl:case fo:case ll:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case gl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bl:case Tl:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Al:case El:return Math.ceil(n/4)*Math.ceil(t/4)*8;case po:case Pl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(n){switch(n){case Mn:case sh:return{byteLength:1,components:1};case sr:case rh:case Nn:return{byteLength:2,components:1};case qa:case Za:return{byteLength:2,components:4};case Jn:case Ya:case Sn:return{byteLength:4,components:1};case oh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let n=null,t=!1,e=null,i=null;function s(o,l){i=n.requestAnimationFrame(s),e(o,l)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function dm(n){let t=new WeakMap;function e(u,f){let p=u.array,g=u.usage,m=p.byteLength,x=n.createBuffer();n.bindBuffer(f,x),n.bufferData(f,p,g),u.onUploadCallback();let y;if(p instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)y=n.HALF_FLOAT;else if(p instanceof Uint16Array)y=n.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=n.SHORT;else if(p instanceof Uint32Array)y=n.UNSIGNED_INT;else if(p instanceof Int32Array)y=n.INT;else if(p instanceof Int8Array)y=n.BYTE;else if(p instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:u.version,size:m}}function i(u,f,p){let g=f.array,m=f.updateRanges;if(n.bindBuffer(p,u),m.length===0)n.bufferSubData(p,0,g);else{m.sort(s);let x=0;for(let y=1;y<m.length;y++){let b=m[x],v=m[y];v.start<=b.start+b.count+1?b.count=Math.max(b.count,v.start+v.count-b.start):(++x,m[x]=v)}m.length=x+1;for(let y=0,b=m.length;y<b;y++){let v=m[y];n.bufferSubData(p,v.start*g.BYTES_PER_ELEMENT,g,v.start,v.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(u,f){return u.start-f.start}function o(u){return u.isInterleavedBufferAttribute&&(u=u.data),t.get(u)}function l(u){u.isInterleavedBufferAttribute&&(u=u.data);let f=t.get(u);f&&(n.deleteBuffer(f.buffer),t.delete(u))}function h(u,f){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){let g=t.get(u);(!g||g.version<u.version)&&t.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}let p=t.get(u);if(p===void 0)t.set(u,e(u,f));else if(p.version<u.version){if(p.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(p.buffer,u,f),p.version=u.version}}return{get:o,remove:l,update:h}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Tg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Eg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform float backgroundBlurriness;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`#include <common>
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
}`,v0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,R0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,k0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Ce={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:_m,alphatest_fragment:xm,alphatest_pars_fragment:ym,aomap_fragment:vm,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:bm,begin_vertex:Tm,beginnormal_vertex:wm,bsdfs:Am,iridescence_fragment:Em,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Rm,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Om,color_vertex:Fm,common:Um,defaultnormal_vertex:Bm,displacementmap_pars_vertex:zm,displacementmap_vertex:km,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Xm,envmap_fragment:Wm,envmap_common_pars_fragment:Ym,envmap_pars_fragment:qm,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:rg,envmap_vertex:Jm,fog_vertex:$m,fog_pars_vertex:Km,fog_fragment:jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:yg,map_fragment:vg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:bg,metalnessmap_fragment:Tg,metalnessmap_pars_fragment:wg,morphinstance_vertex:Ag,morphcolor_vertex:Eg,morphnormal_vertex:Pg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Ig,normal_fragment_begin:Rg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Og,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:kg,opaque_fragment:Gg,packing:Vg,premultiplied_alpha_fragment:Hg,project_vertex:Xg,dithering_fragment:Wg,dithering_pars_fragment:Yg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:$g,shadowmap_vertex:Kg,shadowmask_pars_fragment:jg,skinbase_vertex:Qg,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:f0,background_vert:d0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:_0,cube_frag:x0,depth_vert:y0,depth_frag:v0,distance_vert:M0,distance_frag:S0,equirect_vert:b0,equirect_frag:T0,linedashed_vert:w0,linedashed_frag:A0,meshbasic_vert:E0,meshbasic_frag:P0,meshlambert_vert:C0,meshlambert_frag:I0,meshmatcap_vert:R0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:N0,meshphong_vert:O0,meshphong_frag:F0,meshphysical_vert:U0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:k0,points_vert:G0,points_frag:V0,shadow_vert:H0,shadow_frag:X0,sprite_vert:W0,sprite_frag:Y0},yo=class extends on{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),o=new Ln({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:Ti});o.uniforms.tEquirect.value=e;let l=new Oe(s,o),h=e.minFilter;return e.minFilter===us&&(e.minFilter=gn),new tr(1,10,this).update(t,l),e.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let l=0;l<6;l++)t.setRenderTarget(this,l),t.clear(e,i,s);t.setRenderTarget(o)}},Ll=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new tr(1,10,null),this._boxMesh=new Oe(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===wi||t.mapping===Xi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let l=t.width>>e;t.viewport.set(0,0,l,l),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dl(n,t,e){return new yo(n,{minFilter:us,generateMipmaps:t,type:Nn,colorSpace:Ir,depthBuffer:e})}function ar(n,t,e){return new Ln({name:n,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:an,blending:Ti,depthTest:!1,depthWrite:!1})}function Mf(n){return ar(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Sf(n){return ar(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var q0=256,bf=256,Z0=512,Th=class{constructor(t){this._cubeMapGenerator=new Ll(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,o=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,l=Math.min(Math.max(go(6/o),16),q0),h=Math.min(2*l,bf),u=2/h,f=2/l,p=Math.max(Math.sqrt(Math.max(o*o-f*f/3-u*u/6,0)),.25*f);i!==null&&i.width!==l&&(i.dispose(),i=null),i===null&&(i=Dl(l,!1,!1),i.texture.minFilter=gn);let g=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=J0());let m=this._blurMaterial.uniforms;return m.envMap.value=g.texture,m.falloff.value=-.5/(p*p),m.level.value=Math.log2(g.width/h),m.sourceSize.value=h,m.radius.value=l>16?Math.ceil(4*p/u):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===wi||t.mapping===Xi?e[0].width||e[0].image.width:e.width/8,o=Math.min(Math.max(go(s),bf),Z0);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dl(o,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function J0(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ee={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},hi={basic:{uniforms:fn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:fn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:fn([ee.common,ee.specularmap,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,ee.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:fn([ee.common,ee.envmap,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.roughnessmap,ee.metalnessmap,ee.fog,ee.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:fn([ee.common,ee.aomap,ee.lightmap,ee.emissivemap,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.gradientmap,ee.fog,ee.lights,{emissive:{value:new Se(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:fn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,ee.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:fn([ee.points,ee.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:fn([ee.common,ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:fn([ee.common,ee.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:fn([ee.common,ee.bumpmap,ee.normalmap,ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:fn([ee.sprite,ee.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:fn([ee.common,ee.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:fn([ee.lights,ee.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};hi.physical={uniforms:fn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var Il={r:0,b:0,g:0},$0=new Fe,Hf=new Ae;Hf.set(-1,0,0,0,1,0,0,0,1);function K0(n,t,e,i,s,o){let l=new Se(0),h=s===!0?0:1,u,f,p=null,g=0,m=null,x=new WeakMap,y=null;function b(N){let E=N.isScene===!0?N.background:null;if(E&&E.isTexture){let S=E.mapping;(S===wi||S===Xi||S===oo||S===ao)&&N.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=v(N):E=t.get(E)}return E}function v(N){let E=N.background,S=x.get(N);S===void 0&&(S={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){S.texture.removeEventListener("dispose",S.onTextureDispose),S.texture=null,S.renderTarget.dispose(),S.renderTarget=null}},x.set(N,S));let P=N.backgroundBlurriness;if(S.texture!==E||S.version!==E.pmremVersion||S.blurriness!==P){let B=E.image;if(!(B&&(E.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;y===null&&(y=new Th(n)),S.renderTarget=y.fromTexture(E,P,S.renderTarget),S.texture!==E&&(S.texture!==null&&S.texture.removeEventListener("dispose",S.onTextureDispose),E.addEventListener("dispose",S.onTextureDispose),S.texture=E),S.version=E.pmremVersion,S.blurriness=P}return S.renderTarget.texture}function M(N){let E=!1,S=b(N);S===null?R(l,h):S&&S.isColor&&(R(S,1),E=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?e.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(N,E){let S=b(E);S&&S.isCubeTexture?(f===void 0&&(f=new Oe(new qn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:ps(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,B,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(f)),f.material.uniforms.envMap.value=S,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Hf),f.material.toneMapped=Le.getTransfer(S.colorSpace)!==ze,(p!==S||g!==S.version||m!==n.toneMapping)&&(f.material.needsUpdate=!0,p=S,g=S.version,m=n.toneMapping),f.layers.enableAll(),N.unshift(f,f.geometry,f.material,0,0,null)):S&&S.isTexture&&(u===void 0&&(u=new Oe(new si(2,2),new Ln({name:"BackgroundMaterial",uniforms:ps(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=S,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.toneMapped=Le.getTransfer(S.colorSpace)!==ze,S.matrixAutoUpdate===!0&&S.updateMatrix(),u.material.uniforms.uvTransform.value.copy(S.matrix),(p!==S||g!==S.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,p=S,g=S.version,m=n.toneMapping),u.layers.enableAll(),N.unshift(u,u.geometry,u.material,0,0,null))}function R(N,E){N.getRGB(Il,xh(n)),e.buffers.color.setClear(Il.r,Il.g,Il.b,E,o)}function I(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),x=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return l},setClearColor:function(N,E=1){l.set(N),h=E,R(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,R(l,h)},render:M,addToRenderList:w,dispose:I}}function j0(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=m(null),o=s,l=!1;function h(X,Z,z,q,$){let et=!1,tt=g(X,q,z,Z);o!==tt&&(o=tt,f(o.object)),et=x(X,q,z,$),et&&y(X,q,z,$),$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(et||l)&&(l=!1,I(X,Z,z,q),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function u(){return n.createVertexArray()}function f(X){return n.bindVertexArray(X)}function p(X){return n.deleteVertexArray(X)}function g(X,Z,z,q){let $=q.wireframe===!0,et=i[Z.id];et===void 0&&(et={},i[Z.id]=et);let tt=X.isInstancedMesh===!0?X.id:0,dt=et[tt];dt===void 0&&(dt={},et[tt]=dt);let st=dt[z.id];st===void 0&&(st={},dt[z.id]=st);let ot=st[$];return ot===void 0&&(ot=m(u()),st[$]=ot),ot}function m(X){let Z=[],z=[],q=[];for(let $=0;$<e;$++)Z[$]=0,z[$]=0,q[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:z,attributeDivisors:q,object:X,attributes:{},index:null}}function x(X,Z,z,q){let $=o.attributes,et=Z.attributes,tt=0,dt=z.getAttributes();for(let st in dt)if(dt[st].location>=0){let Mt=$[st],Rt=et[st];if(Rt===void 0&&(st==="instanceMatrix"&&X.instanceMatrix&&(Rt=X.instanceMatrix),st==="instanceColor"&&X.instanceColor&&(Rt=X.instanceColor)),Mt===void 0||Mt.attribute!==Rt||Rt&&Mt.data!==Rt.data)return!0;tt++}return o.attributesNum!==tt||o.index!==q}function y(X,Z,z,q){let $={},et=Z.attributes,tt=0,dt=z.getAttributes();for(let st in dt)if(dt[st].location>=0){let Mt=et[st];Mt===void 0&&(st==="instanceMatrix"&&X.instanceMatrix&&(Mt=X.instanceMatrix),st==="instanceColor"&&X.instanceColor&&(Mt=X.instanceColor));let Rt={};Rt.attribute=Mt,Mt&&Mt.data&&(Rt.data=Mt.data),$[st]=Rt,tt++}o.attributes=$,o.attributesNum=tt,o.index=q}function b(){let X=o.newAttributes;for(let Z=0,z=X.length;Z<z;Z++)X[Z]=0}function v(X){M(X,0)}function M(X,Z){let z=o.newAttributes,q=o.enabledAttributes,$=o.attributeDivisors;z[X]=1,q[X]===0&&(n.enableVertexAttribArray(X),q[X]=1),$[X]!==Z&&(n.vertexAttribDivisor(X,Z),$[X]=Z)}function w(){let X=o.newAttributes,Z=o.enabledAttributes;for(let z=0,q=Z.length;z<q;z++)Z[z]!==X[z]&&(n.disableVertexAttribArray(z),Z[z]=0)}function R(X,Z,z,q,$,et,tt){tt===!0?n.vertexAttribIPointer(X,Z,z,$,et):n.vertexAttribPointer(X,Z,z,q,$,et)}function I(X,Z,z,q){b();let $=q.attributes,et=z.getAttributes(),tt=Z.defaultAttributeValues;for(let dt in et){let st=et[dt];if(st.location>=0){let ot=$[dt];if(ot===void 0&&(dt==="instanceMatrix"&&X.instanceMatrix&&(ot=X.instanceMatrix),dt==="instanceColor"&&X.instanceColor&&(ot=X.instanceColor)),ot!==void 0){let Mt=ot.normalized,Rt=ot.itemSize,nt=t.get(ot);if(nt===void 0)continue;let Y=nt.buffer,yt=nt.type,Et=nt.bytesPerElement,Xt=yt===n.INT||yt===n.UNSIGNED_INT||ot.gpuType===Ya;if(ot.isInterleavedBufferAttribute){let At=ot.data,kt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,ne=ot.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Bt=0;Bt<st.locationSize;Bt++)M(st.location+Bt,At.meshPerAttribute);X.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Bt=0;Bt<st.locationSize;Bt++)v(st.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Bt=0;Bt<st.locationSize;Bt++)R(st.location+Bt,Rt/st.locationSize,yt,Mt,kt*Et,(ne+Rt/st.locationSize*Bt)*Et,Xt)}else{if(ot.isInstancedBufferAttribute){for(let At=0;At<st.locationSize;At++)M(st.location+At,ot.meshPerAttribute);X.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let At=0;At<st.locationSize;At++)v(st.location+At);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let At=0;At<st.locationSize;At++)R(st.location+At,Rt/st.locationSize,yt,Mt,Rt*Et,Rt/st.locationSize*At*Et,Xt)}}else if(tt!==void 0){let Mt=tt[dt];if(Mt!==void 0)switch(Mt.length){case 2:n.vertexAttrib2fv(st.location,Mt);break;case 3:n.vertexAttrib3fv(st.location,Mt);break;case 4:n.vertexAttrib4fv(st.location,Mt);break;default:n.vertexAttrib1fv(st.location,Mt)}}}}w()}function N(){B();for(let X in i){let Z=i[X];for(let z in Z){let q=Z[z];for(let $ in q){let et=q[$];for(let tt in et)p(et[tt].object),delete et[tt];delete q[$]}}delete i[X]}}function E(X){if(i[X.id]===void 0)return;let Z=i[X.id];for(let z in Z){let q=Z[z];for(let $ in q){let et=q[$];for(let tt in et)p(et[tt].object),delete et[tt];delete q[$]}}delete i[X.id]}function S(X){for(let Z in i){let z=i[Z];for(let q in z){let $=z[q];if($[X.id]===void 0)continue;let et=$[X.id];for(let tt in et)p(et[tt].object),delete et[tt];delete $[X.id]}}}function P(X){for(let Z in i){let z=i[Z],q=X.isInstancedMesh===!0?X.id:0,$=z[q];if($!==void 0){for(let et in $){let tt=$[et];for(let dt in tt)p(tt[dt].object),delete tt[dt];delete $[et]}delete z[q],Object.keys(z).length===0&&delete i[Z]}}}function B(){O(),l=!0,o!==s&&(o=s,f(o.object))}function O(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:B,resetDefaultState:O,dispose:N,releaseStatesOfGeometry:E,releaseStatesOfObject:P,releaseStatesOfProgram:S,initAttributes:b,enableAttribute:v,disableUnusedAttributes:w}}function Q0(n,t,e){let i;function s(u){i=u}function o(u,f){n.drawArrays(i,u,f),e.update(f,i,1)}function l(u,f,p){p!==0&&(n.drawArraysInstanced(i,u,f,p),e.update(f,i,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,f,0,p);let m=0;for(let x=0;x<p;x++)m+=f[x];e.update(m,i,1)}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function t_(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(S){return!(S!==$n&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(S){let P=S===Nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Mn&&S!==Sn&&!P&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function u(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=e.precision!==void 0?e.precision:"highp",p=u(f);p!==f&&(ve("WebGLRenderer:",f,"not supported, using",p,"instead."),f=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),M=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),I=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),N=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:u,textureFormatReadable:l,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:m,reversedDepthBuffer:g,maxTextures:x,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:v,maxAttributes:M,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:I,maxSamples:N,samples:E}}function e_(n){let t=this,e=null,i=0,s=!1,o=!1,l=new pn,h=new Ae,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(g,m){let x=g.length!==0||m||i!==0||s;return s=m,i=g.length,x},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(g,m){e=p(g,m,0)},this.setState=function(g,m,x){let y=g.clippingPlanes,b=g.clipIntersection,v=g.clipShadows,M=n.get(g);if(!s||y===null||y.length===0||o&&!v)o?p(null):f();else{let w=o?0:i,R=w*4,I=M.clippingState||null;u.value=I,I=p(y,m,R,x);for(let N=0;N!==R;++N)I[N]=e[N];M.clippingState=I,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function f(){u.value!==e&&(u.value=e,u.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function p(g,m,x,y){let b=g!==null?g.length:0,v=null;if(b!==0){if(v=u.value,y!==!0||v===null){let M=x+b*4,w=m.matrixWorldInverse;h.getNormalMatrix(w),(v===null||v.length<M)&&(v=new Float32Array(M));for(let R=0,I=x;R!==b;++R,I+=4)l.copy(g[R]).applyMatrix4(w,h),l.normal.toArray(v,I),v[I+3]=l.constant}u.value=v,u.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}var Tf=256,n_=3,i_=20,Xf=256,Wf=16,s_=3,r_=new W,o_=new Se,or=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ll(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:l=256,position:h=r_}=o,u=this._renderer;this._setSize(l);let f=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=u.autoClear,m=u.autoClearColor,x=u.autoClearDepth,y=u.autoClearStencil,b=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,b===null&&(t.background=u.getClearColor(o_));let v=new tr(i,s,p);return v.position.copy(h),v.update(u,t),u.autoClear=g,u.autoClearColor=m,u.autoClearDepth=x,u.autoClearStencil=y,t.background=b,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(f,e)),this._applyPMREM(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tf,go(t))}_fromTexture(t,e){t.mapping===wi||t.mapping===Xi?this._setSize(t.image.length===0?Tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Dl(t,!1,!1),i=Math.log2(t)-n_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a_(),this._integrationMaterial=l_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/Wf);for(let l=0;l<=i;l++){let h=n.lodToRoughness(l,i);if(l>i-s_)o.roughness.value=h,this._cubeMapGenerator.render(t,l,this._integrationMaterial);else{let u=h>0?Math.log2(e)+.5*Math.log2(6/(Xf*Math.pow(h,4)))+.5:0;s.roughness.value=h,s.lodBias.value=u,this._cubeMapGenerator.render(t,l,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c_());let i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(o,0,i)}};function a_(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xf}u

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
	`)}function l_(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wf}},`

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
	`)}function c_(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function h_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(m,x=!1){return m==null?null:x?l(m):o(m)}function o(m){if(m&&m.isTexture){let x=m.mapping;if(x===oo||x===ao)if(t.has(m)){let y=t.get(m).texture;return h(y,m.mapping)}else{let y=m.image;if(y&&y.height>0){let b=new yo(y.height);return b.fromEquirectangularTexture(n,m),t.set(m,b),m.addEventListener("dispose",f),h(b.texture,m.mapping)}else return null}}return m}function l(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let x=m.mapping,y=x===oo||x===ao,b=x===wi||x===Xi;if(y||b){let v=e.get(m),M=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==M)return i===null&&(i=new or(n)),v=y?i.fromEquirectangular(m,v):i.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,e.set(m,v),v.texture;if(v!==void 0)return v.texture;{let w=m.image;return y&&w&&w.height>0||b&&w&&u(w)?(i===null&&(i=new or(n)),v=y?i.fromEquirectangular(m):i.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,e.set(m,v),m.addEventListener("dispose",p),v.texture):null}}}return m}function h(m,x){return x===oo?m.mapping=wi:x===ao&&(m.mapping=Xi),m}function u(m){let x=0,y=6;for(let b=0;b<y;b++)m[b]!==void 0&&x++;return x===y}function f(m){let x=m.target;x.removeEventListener("dispose",f);let y=t.get(x);y!==void 0&&(t.delete(x),y.dispose())}function p(m){let x=m.target;x.removeEventListener("dispose",p);let y=e.get(x);y!==void 0&&(e.delete(x),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function u_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ti("WebGLRenderer: "+i+" extension not supported."),s}}}function f_(n,t,e,i){let s={},o=new WeakMap,l=new FinalizationRegistry(y=>delete s[y]);function h(y){u(y.target)}function u(y){y.index!==null&&t.remove(y.index);for(let v in y.attributes)t.remove(y.attributes[v]);y.removeEventListener("dispose",h),delete s[y.id],l.unregister(y);let b=o.get(y);b&&(t.remove(b),o.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function f(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",h),s[b.id]=new WeakRef(b),l.register(b,b.id,b),e.memory.geometries++),b}function p(y){let b=y.attributes;for(let v in b)t.update(b[v],n.ARRAY_BUFFER)}function g(y){let b=y.index,v=y.attributes.position,M=0;if(v===void 0)return;let w=b!==null?b.count:v.count-1,R=v.count>=65535?Zs:qs,I=new R(Math.ceil(w/3)*6,1),N=I.array;if(b!==null){let S=b.array;M=b.version;for(let P=0,B=0;P<w;P+=3){let O=S[P+0],X=S[P+1],Z=S[P+2];N[B++]=O,N[B++]=X,N[B++]=X,N[B++]=Z,N[B++]=Z,N[B++]=O}}else{M=v.version;for(let S=0,P=0;S<w;S+=3){let B=S+0,O=S+1,X=S+2;N[P++]=B,N[P++]=O,N[P++]=O,N[P++]=X,N[P++]=X,N[P++]=B}}I.version=M;let E=o.get(y);E&&t.remove(E),o.set(y,I)}function m(y){let b=o.get(y);if(b){let v=y.index;v!==null&&b.version<v.version&&g(y)}else g(y);return o.get(y)}function x(){for(let y in s){let b=s[y].deref();b!==void 0&&u(b)}}return{get:f,update:p,getWireframeAttribute:m,dispose:x}}function d_(n,t,e){let i;function s(g){i=g}let o,l;function h(g){o=g.type,l=g.bytesPerElement}function u(g,m){n.drawElements(i,m,o,g*l),e.update(m,i,1)}function f(g,m,x){x!==0&&(n.drawElementsInstanced(i,m,o,g*l,x),e.update(m,i,x))}function p(g,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,o,g,0,x);let b=0;for(let v=0;v<x;v++)b+=m[v];e.update(b,i,1)}this.setMode=s,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=p}function p_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,l,h){switch(e.calls++,l){case n.TRIANGLES:e.triangles+=h*(o/3);break;case n.LINES:e.lines+=h*(o/2);break;case n.LINE_STRIP:e.lines+=h*(o-1);break;case n.LINE_LOOP:e.lines+=h*o;break;case n.POINTS:e.points+=h*o;break;default:_e("WebGLInfo: Unknown draw mode:",l);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function m_(n,t,e){let i=new WeakMap,s=new Ge;function o(l,h,u){let f=l.morphTargetInfluences,p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=p!==void 0?p.length:0,m=i.get(h);if(m===void 0||m.count!==g){let B=function(){S.dispose(),i.delete(h),h.removeEventListener("dispose",B)};m!==void 0&&m.texture.dispose();let x=h.morphAttributes.position!==void 0,y=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,v=h.morphAttributes.position||[],M=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],R=0;x===!0&&(R=1),y===!0&&(R=2),b===!0&&(R=3);let I=h.attributes.position.count*R,N=1;I>t.maxTextureSize&&(N=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let E=new Float32Array(I*N*4*g),S=new Dr(E,I,N,g);S.type=Sn,S.needsUpdate=!0;let P=R*4;for(let O=0;O<g;O++){let X=v[O],Z=M[O],z=w[O],q=I*N*4*O;for(let $=0;$<X.count;$++){let et=$*P;x===!0&&(s.fromBufferAttribute(X,$),E[q+et+0]=s.x,E[q+et+1]=s.y,E[q+et+2]=s.z,E[q+et+3]=0),y===!0&&(s.fromBufferAttribute(Z,$),E[q+et+4]=s.x,E[q+et+5]=s.y,E[q+et+6]=s.z,E[q+et+7]=0),b===!0&&(s.fromBufferAttribute(z,$),E[q+et+8]=s.x,E[q+et+9]=s.y,E[q+et+10]=s.z,E[q+et+11]=z.itemSize===4?s.w:1)}}m={count:g,texture:S,size:new Pt(I,N)},i.set(h,m),h.addEventListener("dispose",B)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",l.morphTexture,e);else{let x=0;for(let b=0;b<f.length;b++)x+=f[b];let y=h.morphTargetsRelative?1:1-x;u.getUniforms().setValue(n,"morphTargetBaseInfluence",y),u.getUniforms().setValue(n,"morphTargetInfluences",f)}u.getUniforms().setValue(n,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:o}}function g_(n,t,e,i,s){let o=new WeakMap;function l(f){let p=s.render.frame,g=f.geometry,m=t.get(f,g);if(o.get(m)!==p&&(t.update(m),o.set(m,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",u)===!1&&f.addEventListener("dispose",u),o.get(f)!==p&&(e.update(f.instanceMatrix,n.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,n.ARRAY_BUFFER),o.set(f,p))),f.isSkinnedMesh){let x=f.skeleton;o.get(x)!==p&&(x.update(),o.set(x,p))}return m}function h(){o=new WeakMap}function u(f){let p=f.target;p.removeEventListener("dispose",u),i.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:l,dispose:h}}var __={[$c]:"LINEAR_TONE_MAPPING",[Kc]:"REINHARD_TONE_MAPPING",[jc]:"CINEON_TONE_MAPPING",[Qc]:"ACES_FILMIC_TONE_MAPPING",[eh]:"AGX_TONE_MAPPING",[ro]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function x_(n,t,e,i,s,o){let l=new on(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,u=null,f=null,p=new $e;p.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new be([0,2,0,0,2,0],2));let g=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Oe(p,g),x=new as(-1,1,1,-1,0,1),y=null,b=null,v=!1,M,w=null,R=[],I=!1,N=performance.now();this.setSize=function(E,S){l.setSize(E,S),h!==null&&h.setSize(E,S),u!==null&&u.setSize(E,S);for(let P=0;P<R.length;P++){let B=R[P];B.setSize&&B.setSize(E,S)}},this.setEffects=function(E){R=E,I=R.length>0&&R[0].isRenderPass===!0;let S=l.width,P=l.height;R.length>0&&h===null&&(h=new on(S,P,{type:Nn,depthBuffer:!1,stencilBuffer:!1}),u=new on(S,P,{type:Nn,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&R.some(O=>O.needsDepthTexture===!0);B!==(l.depthTexture!==null)&&(B===!0&&f===null&&(f=new Si(S,P),o===!0&&(f.format=li,f.type=fs)),l.dispose(),l.depthTexture=B?f:null,l.resolveDepthBuffer=B,l.storeMultisampledDepthBuffer=B);for(let O=0;O<R.length;O++){let X=R[O];X.setSize&&X.setSize(S,P),B&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(f)}},this.begin=function(E,S){if(v||E.toneMapping===ai&&R.length===0)return!1;if(w=S,S!==null){let P=S.width,B=S.height;(l.width!==P||l.height!==B)&&this.setSize(P,B)}return I===!1&&E.setRenderTarget(l),M=E.toneMapping,E.toneMapping=ai,!0},this.hasRenderPass=function(){return I},this.end=function(E){E.toneMapping=M,v=!0;let S=performance.now(),P=(S-N)/1e3;N=S;let B=l,O=h;for(let X=0;X<R.length;X++){let Z=R[X];Z.enabled!==!1&&(Z.render(E,O,B,P),Z.needsSwap!==!1&&(B=O,O=O===h?u:h))}if(y!==E.outputColorSpace||b!==E.toneMapping){y=E.outputColorSpace,b=E.toneMapping,g.defines={},Le.getTransfer(y)===ze&&(g.defines.SRGB_TRANSFER="");let X=__[b];X&&(g.defines[X]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=B.texture,E.setRenderTarget(w),E.render(m,x),w=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),u!==null&&u.dispose(),f!==null&&f.dispose(),p.dispose(),g.dispose()}}var Yf=new xn,qf=new Si(1,1),Zf=new Ur(1),Jf=new Dr,$f=new Ma,Kf=new Fr,wf=[],Af=[],Ef=new Float32Array(16),Pf=new Float32Array(9),Cf=new Float32Array(4);function lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=wf[s];if(o===void 0&&(o=new Float32Array(s),wf[s]=o),t!==0){i.toArray(o,0);for(let l=1,h=0;l!==t;++l)h+=e,n[l].toArray(o,h)}return o}function Qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function tn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ol(n,t){let e=Af[t];e===void 0&&(e=new Int32Array(t),Af[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function y_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2fv(this.addr,t),tn(e,t)}}function M_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;n.uniform3fv(this.addr,t),tn(e,t)}}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4fv(this.addr,t),tn(e,t)}}function b_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Cf.set(i),n.uniformMatrix2fv(this.addr,!1,Cf),tn(e,i)}}function T_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Pf.set(i),n.uniformMatrix3fv(this.addr,!1,Pf),tn(e,i)}}function w_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,i))return;Ef.set(i),n.uniformMatrix4fv(this.addr,!1,Ef),tn(e,i)}}function A_(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function E_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2iv(this.addr,t),tn(e,t)}}function P_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3iv(this.addr,t),tn(e,t)}}function C_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4iv(this.addr,t),tn(e,t)}}function I_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function R_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;n.uniform2uiv(this.addr,t),tn(e,t)}}function L_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;n.uniform3uiv(this.addr,t),tn(e,t)}}function D_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;n.uniform4uiv(this.addr,t),tn(e,t)}}function Fl(n){return n.version===0&&(n.compareFunction=fh,n.needsUpdate=!0),n}function N_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=Fl(qf):o=Yf,e.setTexture2D(t||o,s)}function O_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||$f,s)}function F_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Fl(Zf):o=Kf,e.setTextureCube(t||o,s)}function U_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jf,s)}function B_(n){switch(n){case 5126:return y_;case 35664:return v_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return T_;case 35676:return w_;case 5124:case 35670:return A_;case 35667:case 35671:return E_;case 35668:case 35672:return P_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return R_;case 36295:return L_;case 36296:return D_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return U_}}function z_(n,t){n.uniform1fv(this.addr,t)}function k_(n,t){let e=lr(t,this.size,2);n.uniform2fv(this.addr,e)}function G_(n,t){let e=lr(t,this.size,3);n.uniform3fv(this.addr,e)}function V_(n,t){let e=lr(t,this.size,4);n.uniform4fv(this.addr,e)}function H_(n,t){let e=lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function X_(n,t){let e=lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function W_(n,t){let e=lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Y_(n,t){n.uniform1iv(this.addr,t)}function q_(n,t){n.uniform2iv(this.addr,t)}function Z_(n,t){n.uniform3iv(this.addr,t)}function J_(n,t){n.uniform4iv(this.addr,t)}function $_(n,t){n.uniform1uiv(this.addr,t)}function K_(n,t){n.uniform2uiv(this.addr,t)}function j_(n,t){n.uniform3uiv(this.addr,t)}function Q_(n,t){n.uniform4uiv(this.addr,t)}function tx(n,t,e){let i=this.cache,s=t.length,o=Ol(e,s);Qe(i,o)||(n.uniform1iv(this.addr,o),tn(i,o));let l;this.type===n.SAMPLER_2D_SHADOW?l=Fl(qf):l=Yf;for(let h=0;h!==s;++h)e.setTexture2D(t[h]||l,o[h])}function ex(n,t,e){let i=this.cache,s=t.length,o=Ol(e,s);Qe(i,o)||(n.uniform1iv(this.addr,o),tn(i,o));for(let l=0;l!==s;++l)e.setTexture3D(t[l]||$f,o[l])}function nx(n,t,e){let i=this.cache,s=t.length,o=Ol(e,s);Qe(i,o)||(n.uniform1iv(this.addr,o),tn(i,o));let l;this.type===n.SAMPLER_CUBE_SHADOW?l=Fl(Zf):l=Kf;for(let h=0;h!==s;++h)e.setTextureCube(t[h]||l,o[h])}function ix(n,t,e){let i=this.cache,s=t.length,o=Ol(e,s);Qe(i,o)||(n.uniform1iv(this.addr,o),tn(i,o));for(let l=0;l!==s;++l)e.setTexture2DArray(t[l]||Jf,o[l])}function sx(n){switch(n){case 5126:return z_;case 35664:return k_;case 35665:return G_;case 35666:return V_;case 35674:return H_;case 35675:return X_;case 35676:return W_;case 5124:case 35670:return Y_;case 35667:case 35671:return q_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return $_;case 36294:return K_;case 36295:return j_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}var wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=B_(e.type)}},Ah=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,l=s.length;o!==l;++o){let h=s[o];h.setValue(t,e[h.id],i)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function If(n,t){n.seq.push(t),n.map[t.id]=t}function rx(n,t,e){let i=n.name,s=i.length;for(Sh.lastIndex=0;;){let o=Sh.exec(i),l=Sh.lastIndex,h=o[1],u=o[2]==="]",f=o[3];if(u&&(h=h|0),f===void 0||f==="["&&l+2===s){If(e,f===void 0?new wh(h,n,t):new Ah(h,n,t));break}else{let g=e.map[h];g===void 0&&(g=new Eh(h),If(e,g)),e=g}}}var rr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let l=0;l<i;++l){let h=t.getActiveUniform(e,l),u=t.getUniformLocation(e,h.name);rx(h,u,this)}let s=[],o=[];for(let l of this.seq)l.type===t.SAMPLER_2D_SHADOW||l.type===t.SAMPLER_CUBE_SHADOW||l.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(l):o.push(l);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,l=e.length;o!==l;++o){let h=e[o],u=i[h.id];u.needsUpdate!==!1&&h.setValue(t,u.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let l=t[s];l.id in e&&i.push(l)}return i}};function Rf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ox=37297,ax=0;function lx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let l=s;l<o;l++){let h=l+1;i.push(`${h===t?">":" "} ${h}: ${e[l]}`)}return i.join(`
`)}var Lf=new Ae;function cx(n){Le._getMatrix(Lf,Le.workingColorSpace,n);let t=`mat3( ${Lf.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case Rr:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ve("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Df(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let h=parseInt(l[1]);return e.toUpperCase()+`

`+o+`

`+lx(n.getShaderSource(t),h)}else return o}function hx(n,t){let e=cx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ux={[$c]:"Linear",[Kc]:"Reinhard",[jc]:"Cineon",[Qc]:"ACESFilmic",[eh]:"AgX",[ro]:"Neutral",[th]:"Custom"};function fx(n,t){let e=ux[t];return e===void 0?(ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rl=new W;function dx(){Le.getLuminanceCoefficients(Rl);let n=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function mx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function gx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),l=o.name,h=1;o.type===n.FLOAT_MAT2&&(h=2),o.type===n.FLOAT_MAT3&&(h=3),o.type===n.FLOAT_MAT4&&(h=4),e[l]={type:o.type,location:n.getAttribLocation(t,l),locationSize:h}}return e}function xo(n){return n!==""}function Nf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Of(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ph(n){return n.replace(_x,xx)}function xx(n,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ph(e)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(n){return n.replace(yx,vx)}function vx(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Uf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Mx={[ls]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function Sx(n){return Mx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[Xi]:"ENVMAP_MODE_REFRACTION"};function Tx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":bx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wx={[Xa]:"ENVMAP_BLENDING_MULTIPLY",[Zu]:"ENVMAP_BLENDING_MIX",[Ju]:"ENVMAP_BLENDING_ADD"};function Ax(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ex(n,t,e,i){let s=n.getContext(),o=e.defines,l=e.vertexShader,h=e.fragmentShader,u=Sx(e),f=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Tx(e),g=Ax(e),m=px(e),x=mx(o),y=s.createProgram(),b,v,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(xo).join(`
`),b.length>0&&(b+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(xo).join(`
`),v.length>0&&(v+=`
`)):(b=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),v=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?Ce.tonemapping_pars_fragment:"",e.toneMapping!==ai?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,hx("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xo).join(`
`)),l=Ph(l),l=Nf(l,e),l=Of(l,e),h=Ph(h),h=Nf(h,e),h=Of(h,e),l=Ff(l),h=Ff(h),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,b=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,v=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let w=M+b+l,R=M+v+h,I=Rf(s,s.VERTEX_SHADER,w),N=Rf(s,s.FRAGMENT_SHADER,R);s.attachShader(y,I),s.attachShader(y,N),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function E(O){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(y)||"",Z=s.getShaderInfoLog(I)||"",z=s.getShaderInfoLog(N)||"",q=X.trim(),$=Z.trim(),et=z.trim(),tt=!0,dt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(tt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,I,N);else{let st=Df(s,I,"vertex"),ot=Df(s,N,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+q+`
`+st+`
`+ot)}else q!==""?ve("WebGLProgram: Program Info Log:",q):($===""||et==="")&&(dt=!1);dt&&(O.diagnostics={runnable:tt,programLog:q,vertexShader:{log:$,prefix:b},fragmentShader:{log:et,prefix:v}})}s.deleteShader(I),s.deleteShader(N),S=new rr(s,y),P=gx(s,y)}let S;this.getUniforms=function(){return S===void 0&&E(this),S};let P;this.getAttributes=function(){return P===void 0&&E(this),P};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(y,ox)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ax++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=N,this}var Px=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ih(t),e.set(t,i)),i}},Ih=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Cx(n){return n===Wi||n===fo||n===po}function Ix(n,t,e,i,s,o){let l=new Ws,h=new Ch,u=new Set,f=[],p=new Map,g=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return u.add(S),S===0?"uv":`uv${S}`}function y(S,P,B,O,X,Z){let z=O.fog,q=X.geometry,$=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,et=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,tt=t.get(S.envMap||$,et),dt=m[S.type],st=i.precision;S.precision!==null&&(st=i.getMaxPrecision(S.precision),st!==S.precision&&ve("WebGLProgram.getParameters:",S.precision,"not supported, using",st,"instead."));let ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mt=ot!==void 0?ot.length:0,Rt=0;q.morphAttributes.position!==void 0&&(Rt=1),q.morphAttributes.normal!==void 0&&(Rt=2),q.morphAttributes.color!==void 0&&(Rt=3);let nt,Y,yt,Et;if(dt){let U=hi[dt];nt=U.vertexShader,Y=U.fragmentShader}else{nt=S.vertexShader,Y=S.fragmentShader;let U=h.getVertexShaderStage(S),it=h.getFragmentShaderStage(S);h.update(S,U,it),yt=U.id,Et=it.id}let Xt=n.getRenderTarget(),At=n.state.buffers.depth.getReversed(),kt=X.isInstancedMesh===!0,ne=X.isBatchedMesh===!0,Bt=!!S.map,Zt=!!S.matcap,Jt=!!tt,ht=Jt&&tt.isPMREMTexture===!0,lt=!!S.aoMap,gt=!!S.lightMap,Wt=!!S.bumpMap&&S.wireframe===!1,Tt=!!S.normalMap,se=!!S.displacementMap,qt=!!S.emissiveMap,pe=!!S.metalnessMap,me=!!S.roughnessMap,Me=S.anisotropy>0,F=S.clearcoat>0,vt=S.diffuseRoughness>0,H=S.dispersion>0,K=S.retroreflectivity>0,Q=S.iridescence>0,zt=S.sheen>0,St=S.transmission>0,Gt=Me&&!!S.anisotropyMap,C=F&&!!S.clearcoatMap,A=F&&!!S.clearcoatNormalMap,j=F&&!!S.clearcoatRoughnessMap,xt=vt&&!!S.diffuseRoughnessMap,ut=Q&&!!S.iridescenceMap,Ut=Q&&!!S.iridescenceThicknessMap,Nt=zt&&!!S.sheenColorMap,mt=zt&&!!S.sheenRoughnessMap,ft=!!S.specularMap,Vt=!!S.specularColorMap,ie=!!S.specularIntensityMap,G=St&&!!S.transmissionMap,_t=St&&!!S.thicknessMap,Lt=!!S.gradientMap,Yt=!!S.alphaMap,$t=S.alphaTest>0,Kt=!!S.alphaHash,de=!!S.extensions,Ot=ai;S.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let we=ht?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,oe={shaderID:dt,shaderType:S.type,shaderName:S.name,vertexShader:nt,fragmentShader:Y,defines:S.defines,customVertexShaderID:yt,customFragmentShaderID:Et,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:st,batching:ne,batchingColor:ne&&X._colorsTexture!==null,instancing:kt,instancingColor:kt&&X.instanceColor!==null,instancingMorph:kt&&X.morphTexture!==null,outputColorSpace:Xt===null?n.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Bt,matcap:Zt,envMap:Jt,envMapMode:Jt&&tt.mapping,envMapPMREM:ht,envMapMaxLod:ht?we.length-1:null,envMapSize:ht?we[0].width:null,aoMap:lt,lightMap:gt,bumpMap:Wt,normalMap:Tt,displacementMap:se,emissiveMap:qt,normalMapObjectSpace:Tt&&S.normalMapType===ju,normalMapTangentSpace:Tt&&S.normalMapType===mo,packedNormalMap:Tt&&S.normalMapType===mo&&Cx(S.normalMap.format),metalnessMap:pe,roughnessMap:me,anisotropy:Me,anisotropyMap:Gt,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:j,diffuseRoughness:vt,diffuseRoughnessMap:xt,dispersion:H,retroreflection:K,iridescence:Q,iridescenceMap:ut,iridescenceThicknessMap:Ut,sheen:zt,sheenColorMap:Nt,sheenRoughnessMap:mt,specularMap:ft,specularColorMap:Vt,specularIntensityMap:ie,transmission:St,transmissionMap:G,thicknessMap:_t,gradientMap:Lt,opaque:S.transparent===!1&&S.blending===ir&&S.alphaToCoverage===!1,alphaMap:Yt,alphaTest:$t,alphaHash:Kt,combine:S.combine,mapUv:Bt&&x(S.map.channel),aoMapUv:lt&&x(S.aoMap.channel),lightMapUv:gt&&x(S.lightMap.channel),bumpMapUv:Wt&&x(S.bumpMap.channel),normalMapUv:Tt&&x(S.normalMap.channel),displacementMapUv:se&&x(S.displacementMap.channel),emissiveMapUv:qt&&x(S.emissiveMap.channel),metalnessMapUv:pe&&x(S.metalnessMap.channel),roughnessMapUv:me&&x(S.roughnessMap.channel),anisotropyMapUv:Gt&&x(S.anisotropyMap.channel),clearcoatMapUv:C&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&x(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&x(S.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:mt&&x(S.sheenRoughnessMap.channel),specularMapUv:ft&&x(S.specularMap.channel),specularColorMapUv:Vt&&x(S.specularColorMap.channel),specularIntensityMapUv:ie&&x(S.specularIntensityMap.channel),transmissionMapUv:G&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:Yt&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Tt||Me),vertexNormals:!!q.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!q.attributes.uv&&(Bt||Yt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||q.attributes.normal===void 0&&Tt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:At,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Rt,numSunLights:P.sun.length,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numSunLightShadows:P.sunShadowMap.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(U=>U.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Bt&&S.map.isVideoTexture===!0&&Le.getTransfer(S.map.colorSpace)===ze,decodeVideoTextureEmissive:qt&&S.emissiveMap.isVideoTexture===!0&&Le.getTransfer(S.emissiveMap.colorSpace)===ze,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ln,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:de&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&S.extensions.multiDraw===!0||ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return oe.vertexUv1s=u.has(1),oe.vertexUv2s=u.has(2),oe.vertexUv3s=u.has(3),u.clear(),oe}function b(S){let P=[];if(S.shaderID?P.push(S.shaderID):(P.push(S.customVertexShaderID),P.push(S.customFragmentShaderID)),S.defines!==void 0)for(let B in S.defines)P.push(B),P.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(v(P,S),M(P,S)),P.push(S.customProgramCacheKey),P.join()}function v(S,P){S.push(P.precision),S.push(P.outputColorSpace),S.push(P.envMapMode),S.push(P.envMapPMREM),S.push(P.envMapMaxLod),S.push(P.envMapSize),S.push(P.mapUv),S.push(P.alphaMapUv),S.push(P.lightMapUv),S.push(P.aoMapUv),S.push(P.bumpMapUv),S.push(P.normalMapUv),S.push(P.displacementMapUv),S.push(P.emissiveMapUv),S.push(P.metalnessMapUv),S.push(P.roughnessMapUv),S.push(P.anisotropyMapUv),S.push(P.clearcoatMapUv),S.push(P.clearcoatNormalMapUv),S.push(P.clearcoatRoughnessMapUv),S.push(P.diffuseRoughnessMapUv),S.push(P.iridescenceMapUv),S.push(P.iridescenceThicknessMapUv),S.push(P.sheenColorMapUv),S.push(P.sheenRoughnessMapUv),S.push(P.specularMapUv),S.push(P.specularColorMapUv),S.push(P.specularIntensityMapUv),S.push(P.transmissionMapUv),S.push(P.thicknessMapUv),S.push(P.combine),S.push(P.fogExp2),S.push(P.sizeAttenuation),S.push(P.morphTargetsCount),S.push(P.numSunLights),S.push(P.numDirLights),S.push(P.numPointLights),S.push(P.numSpotLights),S.push(P.numSpotLightMaps),S.push(P.numHemiLights),S.push(P.numRectAreaLights),S.push(P.numSunLightShadows),S.push(P.numDirLightShadows),S.push(P.numPointLightShadows),S.push(P.numSpotLightShadows),S.push(P.numSpotLightShadowsWithMaps),S.push(P.numLightProbeGrids),S.push(P.shadowMapType),S.push(P.toneMapping),S.push(P.numClippingPlanes),S.push(P.numClipIntersection),S.push(P.depthPacking)}function M(S,P){l.disableAll(),P.instancing&&l.enable(0),P.instancingColor&&l.enable(1),P.instancingMorph&&l.enable(2),P.matcap&&l.enable(3),P.envMap&&l.enable(4),P.normalMapObjectSpace&&l.enable(5),P.normalMapTangentSpace&&l.enable(6),P.clearcoat&&l.enable(7),P.iridescence&&l.enable(8),P.alphaTest&&l.enable(9),P.vertexColors&&l.enable(10),P.vertexAlphas&&l.enable(11),P.vertexUv1s&&l.enable(12),P.vertexUv2s&&l.enable(13),P.vertexUv3s&&l.enable(14),P.vertexTangents&&l.enable(15),P.anisotropy&&l.enable(16),P.alphaHash&&l.enable(17),P.batching&&l.enable(18),P.dispersion&&l.enable(19),P.retroreflection&&l.enable(24),P.diffuseRoughness&&l.enable(25),P.batchingColor&&l.enable(20),P.gradientMap&&l.enable(21),P.packedNormalMap&&l.enable(22),P.vertexNormals&&l.enable(23),S.push(l.mask),l.disableAll(),P.fog&&l.enable(0),P.useFog&&l.enable(1),P.flatShading&&l.enable(2),P.logarithmicDepthBuffer&&l.enable(3),P.reversedDepthBuffer&&l.enable(4),P.skinning&&l.enable(5),P.morphTargets&&l.enable(6),P.morphNormals&&l.enable(7),P.morphColors&&l.enable(8),P.premultipliedAlpha&&l.enable(9),P.shadowMapEnabled&&l.enable(10),P.doubleSided&&l.enable(11),P.flipSided&&l.enable(12),P.useDepthPacking&&l.enable(13),P.dithering&&l.enable(14),P.transmission&&l.enable(15),P.sheen&&l.enable(16),P.opaque&&l.enable(17),P.pointsUvs&&l.enable(18),P.decodeVideoTexture&&l.enable(19),P.decodeVideoTextureEmissive&&l.enable(20),P.alphaToCoverage&&l.enable(21),P.numLightProbeGrids>0&&l.enable(22),P.hasPositionAttribute&&l.enable(23),S.push(l.mask)}function w(S){let P=m[S.type],B;if(P){let O=hi[P];B=xf.clone(O.uniforms)}else B=S.uniforms;return B}function R(S,P){let B=p.get(P);return B!==void 0?++B.usedTimes:(B=new Ex(n,P,S,s),f.push(B),p.set(P,B)),B}function I(S){if(--S.usedTimes===0){let P=f.indexOf(S);f[P]=f[f.length-1],f.pop(),p.delete(S.cacheKey),S.destroy()}}function N(S){h.remove(S)}function E(){h.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:w,acquireProgram:R,releaseProgram:I,releaseShaderCache:N,programs:f,dispose:E}}function Rx(){let n=new WeakMap;function t(l){return n.has(l)}function e(l){let h=n.get(l);return h===void 0&&(h={},n.set(l,h)),h}function i(l){n.delete(l)}function s(l,h,u){n.get(l)[h]=u}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function Lx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Bf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zf(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function l(m){let x=0;return m.isInstancedMesh&&(x+=2),m.isSkinnedMesh&&(x+=1),x}function h(m,x,y,b,v,M){let w=n[t];return w===void 0?(w={id:m.id,object:m,geometry:x,material:y,materialVariant:l(m),groupOrder:b,renderOrder:m.renderOrder,z:v,group:M},n[t]=w):(w.id=m.id,w.object=m,w.geometry=x,w.material=y,w.materialVariant=l(m),w.groupOrder=b,w.renderOrder=m.renderOrder,w.z=v,w.group=M),t++,w}function u(m,x,y,b,v,M,w){w.reversedDepth===!0&&(v=-v);let R=h(m,x,y,b,v,M);y.transmission>0?i.push(R):y.transparent===!0?s.push(R):e.push(R)}function f(m,x,y,b,v,M){let w=h(m,x,y,b,v,M);y.transmission>0?i.unshift(w):y.transparent===!0?s.unshift(w):e.unshift(w)}function p(m,x){e.length>1&&e.sort(m||Lx),i.length>1&&i.sort(x||Bf),s.length>1&&s.sort(x||Bf)}function g(){for(let m=t,x=n.length;m<x;m++){let y=n[m];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:u,unshift:f,finish:g,sort:p}}function Dx(){let n=new WeakMap;function t(i,s){let o=n.get(i),l;return o===void 0?(l=new zf,n.set(i,[l])):s>=o.length?(l=new zf,o.push(l)):l=o[s],l}function e(){n=new WeakMap}return{get:t,dispose:e}}function Nx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Se};break;case"SpotLight":e={position:new W,direction:new W,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function Ox(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Fx=0;function Ux(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Bx(n){let t=new Nx,e=Ox(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,o=new Fe,l=new Fe;function h(f){let p=0,g=0,m=0,x=0,y=0,b=0,v=0,M=0,w=0,R=0,I=0,N=0,E=0,S=0,P=0,B=0;f.sort(Ux);for(let X=0,Z=f.length;X<Z;X++){let z=f[X],q=z.color,$=z.intensity,et=z.distance,tt=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Wi?tt=z.shadow.map.texture:tt=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)p+=q.r*$,g+=q.g*$,m+=q.b*$;else if(z.isSunLight){let dt=t.get(z);if(dt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,ot=e.get(z);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[y]=ot,i.sunShadowMap[y]=tt;let Mt=st.getViewportCount();for(let Rt=0;Rt<Mt;Rt++)i.sunShadowMatrix[b+Rt]=st.getMatrix(Rt),i.sunShadowCascade[b+Rt]=st._cascadeData[Rt];b+=Mt,y++}i.sun[x]=dt,x++}else if(z.isDirectionalLight){let dt=t.get(z);if(dt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let st=z.shadow,ot=e.get(z);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,i.directionalShadow[v]=ot,i.directionalShadowMap[v]=tt,i.directionalShadowMatrix[v]=z.shadow.matrix,N++}i.directional[v]=dt,v++}else if(z.isSpotLight){let dt=t.get(z);dt.position.setFromMatrixPosition(z.matrixWorld),dt.color.copy(q).multiplyScalar($),dt.distance=et,dt.coneCos=Math.cos(z.angle),dt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),dt.decay=z.decay,i.spot[w]=dt;let st=z.shadow;if(z.map&&(i.spotLightMap[P]=z.map,P++,st.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[w]=st.matrix,z.castShadow){let ot=e.get(z);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,i.spotShadow[w]=ot,i.spotShadowMap[w]=tt,S++}w++}else if(z.isRectAreaLight){let dt=t.get(z);dt.color.copy(q).multiplyScalar($),dt.halfWidth.set(z.width*.5,0,0),dt.halfHeight.set(0,z.height*.5,0),i.rectArea[R]=dt,R++}else if(z.isPointLight){let dt=t.get(z);if(dt.color.copy(z.color).multiplyScalar(z.intensity),dt.distance=z.distance,dt.decay=z.decay,z.castShadow){let st=z.shadow,ot=e.get(z);ot.shadowIntensity=st.intensity,ot.shadowBias=st.bias,ot.shadowNormalBias=st.normalBias,ot.shadowRadius=st.radius,ot.shadowMapSize=st.mapSize,ot.shadowCameraNear=st.camera.near,ot.shadowCameraFar=st.camera.far,i.pointShadow[M]=ot,i.pointShadowMap[M]=tt,i.pointShadowMatrix[M]=z.shadow.matrix,E++}i.point[M]=dt,M++}else if(z.isHemisphereLight){let dt=t.get(z);dt.skyColor.copy(z.color).multiplyScalar($),dt.groundColor.copy(z.groundColor).multiplyScalar($),i.hemi[I]=dt,I++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ee.LTC_FLOAT_1,i.rectAreaLTC2=ee.LTC_FLOAT_2):(i.rectAreaLTC1=ee.LTC_HALF_1,i.rectAreaLTC2=ee.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=g,i.ambient[2]=m;let O=i.hash;(O.sunLength!==x||O.directionalLength!==v||O.pointLength!==M||O.spotLength!==w||O.rectAreaLength!==R||O.hemiLength!==I||O.numSunShadows!==y||O.numDirectionalShadows!==N||O.numPointShadows!==E||O.numSpotShadows!==S||O.numSpotMaps!==P)&&(i.sun.length=x,i.directional.length=v,i.spot.length=w,i.rectArea.length=R,i.point.length=M,i.hemi.length=I,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=N,i.directionalShadowMap.length=N,i.directionalShadowMatrix.length=N,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=S,i.spotShadowMap.length=S,i.spotLightMatrix.length=S+P-B,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=B,O.sunLength=x,O.directionalLength=v,O.pointLength=M,O.spotLength=w,O.rectAreaLength=R,O.hemiLength=I,O.numSunShadows=y,O.numDirectionalShadows=N,O.numPointShadows=E,O.numSpotShadows=S,O.numSpotMaps=P,i.version=Fx++)}function u(f,p){let g=0,m=0,x=0,y=0,b=0,v=0,M=p.matrixWorldInverse;for(let w=0,R=f.length;w<R;w++){let I=f[w];if(I.isSunLight){let N=i.sun[g];N.direction.setFromMatrixPosition(I.matrixWorld),N.direction.transformDirection(M),g++}else if(I.isDirectionalLight){let N=i.directional[m];N.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(M),m++}else if(I.isSpotLight){let N=i.spot[y];N.position.setFromMatrixPosition(I.matrixWorld),N.position.applyMatrix4(M),N.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),N.direction.sub(s),N.direction.transformDirection(M),y++}else if(I.isRectAreaLight){let N=i.rectArea[b];N.position.setFromMatrixPosition(I.matrixWorld),N.position.applyMatrix4(M),l.identity(),o.copy(I.matrixWorld),o.premultiply(M),l.extractRotation(o),N.halfWidth.set(I.width*.5,0,0),N.halfHeight.set(0,I.height*.5,0),N.halfWidth.applyMatrix4(l),N.halfHeight.applyMatrix4(l),b++}else if(I.isPointLight){let N=i.point[x];N.position.setFromMatrixPosition(I.matrixWorld),N.position.applyMatrix4(M),x++}else if(I.isHemisphereLight){let N=i.hemi[v];N.direction.setFromMatrixPosition(I.matrixWorld),N.direction.transformDirection(M),v++}}}return{setup:h,setupView:u,state:i}}function kf(n){let t=new Bx(n),e=[],i=[],s=[];function o(g){p.camera=g,e.length=0,i.length=0,s.length=0}function l(g){g.isLightProbeGrid?s.push(g):e.push(g)}function h(g){i.push(g)}function u(){t.setup(e),s.sort((g,m)=>g.priority-m.priority||g.id-m.id)}function f(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:p,setupLights:u,setupLightsView:f,pushLight:l,pushShadow:h}}function zx(n){let t=new WeakMap;function e(s,o=0){let l=t.get(s),h;return l===void 0?(h=new kf(n),t.set(s,[h])):o>=l.length?(h=new kf(n),l.push(h)):h=l[o],h}function i(){t=new WeakMap}return{get:e,dispose:i}}var kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,Vx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Hx=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Gf=new Fe,_o=new W,bh=new W;function Xx(n,t,e){let i=new Bi,s=new Pt,o=new Pt,l=new Ge,h=new Ia,u=new Ra,f={},p=e.maxTextureSize,g={[oi]:an,[an]:oi,[ln]:ln},m=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:kx,fragmentShader:Gx}),x=m.clone();x.defines.HORIZONTAL_PASS=1;let y=new $e;y.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Oe(y,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let M=this.type;this.render=function(E,S,P){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===Ru&&(ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let B=n.getRenderTarget(),O=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Ti),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let z=M!==this.type;z&&S.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach($=>$.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,$=E.length;q<$;q++){let et=E[q],tt=et.shadow;if(tt===void 0){ve("WebGLShadowMap:",et,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let dt=tt.getFrameExtents();s.multiply(dt),o.copy(tt.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(o.x=Math.floor(p/dt.x),s.x=o.x*dt.x,tt.mapSize.x=o.x),s.y>p&&(o.y=Math.floor(p/dt.y),s.y=o.y*dt.y,tt.mapSize.y=o.y));let st=n.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=st,tt.map===null||z===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===nr){if(et.isPointLight){ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new on(s.x,s.y,{format:Wi,type:Nn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),tt.map.texture.name=et.name+".shadowMap",tt.map.depthTexture=new Si(s.x,s.y,Sn),tt.map.depthTexture.name=et.name+".shadowMapDepth",tt.map.depthTexture.format=ei,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Je,tt.map.depthTexture.magFilter=Je}else et.isPointLight?(tt.map=new yo(s.x),tt.map.depthTexture=new Ur(s.x,Jn)):(tt.map=new on(s.x,s.y),tt.map.depthTexture=new Si(s.x,s.y,Jn)),tt.map.depthTexture.name=et.name+".shadowMap",tt.map.depthTexture.format=ei,this.type===ls?(tt.map.depthTexture.compareFunction=st?uh:hh,tt.map.depthTexture.minFilter=gn,tt.map.depthTexture.magFilter=gn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=Je,tt.map.depthTexture.magFilter=Je);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let ot=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();et.isPointLight!==!0&&tt.updateMatrices(et,P);let Mt=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:P.layers;for(let Rt=0;Rt<ot;Rt++){let nt=tt.getCamera(Rt);if(et.isPointLight){let Y=tt.camera,yt=tt.matrix,Et=et.distance||Y.far;Et!==Y.far&&(Y.far=Et,Y.updateProjectionMatrix()),_o.setFromMatrixPosition(et.matrixWorld),Y.position.copy(_o),bh.copy(Y.position),bh.add(Vx[Rt]),Y.up.copy(Hx[Rt]),Y.lookAt(bh),Y.updateMatrixWorld(),yt.makeTranslation(-_o.x,-_o.y,-_o.z),Gf.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Gf,Y.coordinateSystem,Y.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)n.setRenderTarget(tt.map,Rt),n.clear();else{Rt===0&&(n.setRenderTarget(tt.map),n.clear());let Y=tt.getViewport(Rt);l.set(o.x*Y.x,o.y*Y.y,o.x*Y.z,o.y*Y.w),Z.viewport(l)}i=tt.getFrustum(Rt),I(S,P,nt,et,Mt,this.type)}tt.isPointLightShadow!==!0&&this.type===nr&&w(tt,P),tt.needsUpdate=!1}M=this.type,v.needsUpdate=!1,n.setRenderTarget(B,O,X)};function w(E,S){let P=t.update(b);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,x.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),E.mapPass===null?E.mapPass=new on(s.x,s.y,{format:Wi,type:Nn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),m.uniforms.shadow_pass.value=E.map.depthTexture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(S,null,P,m,b,null),x.uniforms.shadow_pass.value=E.mapPass.texture,x.uniforms.resolution.value.set(E.map.width,E.map.height),x.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(S,null,P,x,b,null)}function R(E,S,P,B){let O=null,X=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(X!==void 0)O=X;else if(O=P.isPointLight===!0?u:h,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let Z=O.uuid,z=S.uuid,q=f[Z];q===void 0&&(q={},f[Z]=q);let $=q[z];$===void 0&&($=O.clone(),q[z]=$,S.addEventListener("dispose",N)),O=$}if(O.visible=S.visible,O.wireframe=S.wireframe,B===nr?O.side=S.shadowSide!==null?S.shadowSide:S.side:O.side=S.shadowSide!==null?S.shadowSide:g[S.side],O.alphaMap=S.alphaMap,O.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,O.map=S.map,O.clipShadows=S.clipShadows,O.clippingPlanes=S.clippingPlanes,O.clipIntersection=S.clipIntersection,O.displacementMap=S.displacementMap,O.displacementScale=S.displacementScale,O.displacementBias=S.displacementBias,O.wireframeLinewidth=S.wireframeLinewidth,O.linewidth=S.linewidth,P.isPointLight===!0&&O.isMeshDistanceMaterial===!0){let Z=n.properties.get(O);Z.light=P}return O}function I(E,S,P,B,O,X){if(E.visible===!1)return;if(E.layers.test(O)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&X===nr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let q=t.update(E),$=E.material;if(Array.isArray($)){let et=q.groups;for(let tt=0,dt=et.length;tt<dt;tt++){let st=et[tt],ot=$[st.materialIndex];if(ot&&ot.visible){let Mt=R(E,ot,B,X);E.onBeforeShadow(n,E,S,P,q,Mt,st),n.renderBufferDirect(P,null,q,Mt,E,st),E.onAfterShadow(n,E,S,P,q,Mt,st)}}}else if($.visible){let et=R(E,$,B,X);E.onBeforeShadow(n,E,S,P,q,et,null),n.renderBufferDirect(P,null,q,et,E,null),E.onAfterShadow(n,E,S,P,q,et,null)}}let z=E.children;for(let q=0,$=z.length;q<$;q++)I(z[q],S,P,B,O,X)}function N(E){E.target.removeEventListener("dispose",N);for(let P in f){let B=f[P],O=E.target.uuid;O in B&&(B[O].dispose(),delete B[O])}}}function Wx(n,t){function e(){let G=!1,_t=new Ge,Lt=null,Yt=new Ge(0,0,0,0);return{setMask:function($t){Lt!==$t&&!G&&(n.colorMask($t,$t,$t,$t),Lt=$t)},setLocked:function($t){G=$t},setClear:function($t,Kt,de,Ot,we){we===!0&&($t*=Ot,Kt*=Ot,de*=Ot),_t.set($t,Kt,de,Ot),Yt.equals(_t)===!1&&(n.clearColor($t,Kt,de,Ot),Yt.copy(_t))},reset:function(){G=!1,Lt=null,Yt.set(-1,0,0,0)}}}function i(){let G=!1,_t=!1,Lt=null,Yt=null,$t=null;return{setReversed:function(Kt){if(_t!==Kt){let de=t.get("EXT_clip_control");Kt?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),_t=Kt;let Ot=$t;$t=null,this.setClear(Ot)}},getReversed:function(){return _t},setTest:function(Kt){Kt?At(n.DEPTH_TEST):kt(n.DEPTH_TEST)},setMask:function(Kt){Lt!==Kt&&!G&&(n.depthMask(Kt),Lt=Kt)},setFunc:function(Kt){if(_t&&(Kt=hf[Kt]),Yt!==Kt){switch(Kt){case ha:n.depthFunc(n.NEVER);break;case ua:n.depthFunc(n.ALWAYS);break;case fa:n.depthFunc(n.LESS);break;case ks:n.depthFunc(n.LEQUAL);break;case da:n.depthFunc(n.EQUAL);break;case pa:n.depthFunc(n.GEQUAL);break;case ma:n.depthFunc(n.GREATER);break;case ga:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Yt=Kt}},setLocked:function(Kt){G=Kt},setClear:function(Kt){$t!==Kt&&($t=Kt,_t&&(Kt=1-Kt),n.clearDepth(Kt))},reset:function(){G=!1,Lt=null,Yt=null,$t=null,_t=!1}}}function s(){let G=!1,_t=null,Lt=null,Yt=null,$t=null,Kt=null,de=null,Ot=null,we=null;return{setTest:function(oe){G||(oe?At(n.STENCIL_TEST):kt(n.STENCIL_TEST))},setMask:function(oe){_t!==oe&&!G&&(n.stencilMask(oe),_t=oe)},setFunc:function(oe,U,it){(Lt!==oe||Yt!==U||$t!==it)&&(n.stencilFunc(oe,U,it),Lt=oe,Yt=U,$t=it)},setOp:function(oe,U,it){(Kt!==oe||de!==U||Ot!==it)&&(n.stencilOp(oe,U,it),Kt=oe,de=U,Ot=it)},setLocked:function(oe){G=oe},setClear:function(oe){we!==oe&&(n.clearStencil(oe),we=oe)},reset:function(){G=!1,_t=null,Lt=null,Yt=null,$t=null,Kt=null,de=null,Ot=null,we=null}}}let o=new e,l=new i,h=new s,u={},f=new WeakMap,p={},g={},m={},x=new WeakMap,y=[],b=null,v=!1,M=null,w=null,R=null,I=null,N=null,E=null,S=null,P=new Se(0,0,0),B=0,O=!1,X=null,Z=null,z=null,q=null,$=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,dt=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(st)[1]),tt=dt>=1):st.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),tt=dt>=2);let ot=null,Mt={},Rt=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),Y=new Ge().fromArray(Rt),yt=new Ge().fromArray(nt);function Et(G,_t,Lt,Yt){let $t=new Uint8Array(4),Kt=n.createTexture();n.bindTexture(G,Kt),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let de=0;de<Lt;de++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,Yt,0,n.RGBA,n.UNSIGNED_BYTE,$t):n.texImage2D(_t+de,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,$t);return Kt}let Xt={};Xt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Xt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Xt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),At(n.DEPTH_TEST),l.setFunc(ks),Tt(!1),se(Xc),At(n.CULL_FACE),gt(Ti);function At(G){p[G]!==!0&&(n.enable(G),p[G]=!0)}function kt(G){p[G]!==!1&&(n.disable(G),p[G]=!1)}function ne(G,_t){return G===n.FRAMEBUFFER?m[n.DRAW_FRAMEBUFFER]===_t&&m[n.READ_FRAMEBUFFER]===_t?!1:(n.bindFramebuffer(n.FRAMEBUFFER,_t),m[n.DRAW_FRAMEBUFFER]=_t,m[n.READ_FRAMEBUFFER]=_t,!0):m[G]===_t?!1:(n.bindFramebuffer(G,_t),m[G]=_t,!0)}function Bt(G){return G===n.FRAMEBUFFER&&(G=n.DRAW_FRAMEBUFFER),m[G]||null}function Zt(G,_t){let Lt=y,Yt=!1;if(G){Lt=x.get(_t),Lt===void 0&&(Lt=[],x.set(_t,Lt));let $t=G.textures;if(Lt.length!==$t.length||Lt[0]!==n.COLOR_ATTACHMENT0){for(let Kt=0,de=$t.length;Kt<de;Kt++)Lt[Kt]=n.COLOR_ATTACHMENT0+Kt;Lt.length=$t.length,Yt=!0}}else Lt[0]!==n.BACK&&(Lt[0]=n.BACK,Yt=!0);Yt&&n.drawBuffers(Lt)}function Jt(G){return b!==G?(n.useProgram(G),b=G,!0):!1}let ht={[cs]:n.FUNC_ADD,[Lu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};ht[Nu]=n.MIN,ht[Ou]=n.MAX;let lt={[Fu]:n.ZERO,[hs]:n.ONE,[Uu]:n.SRC_COLOR,[Zc]:n.SRC_ALPHA,[Hu]:n.SRC_ALPHA_SATURATE,[Gu]:n.DST_COLOR,[zu]:n.DST_ALPHA,[Bu]:n.ONE_MINUS_SRC_COLOR,[Jc]:n.ONE_MINUS_SRC_ALPHA,[Vu]:n.ONE_MINUS_DST_COLOR,[ku]:n.ONE_MINUS_DST_ALPHA,[Xu]:n.CONSTANT_COLOR,[Wu]:n.ONE_MINUS_CONSTANT_COLOR,[Yu]:n.CONSTANT_ALPHA,[qu]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(G,_t,Lt,Yt,$t,Kt,de,Ot,we,oe){if(G===Ti){v===!0&&(kt(n.BLEND),v=!1);return}if(v===!1&&(At(n.BLEND),v=!0),G!==Ha){if(G!==M||oe!==O){if((w!==cs||N!==cs)&&(n.blendEquation(n.FUNC_ADD),w=cs,N=cs),oe)switch(G){case ir:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFunc(n.ONE,n.ONE);break;case Yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_e("WebGLState: Invalid blending: ",G);break}else switch(G){case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Yc:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",G);break}R=null,I=null,E=null,S=null,P.set(0,0,0),B=0,M=G,O=oe}return}$t=$t||_t,Kt=Kt||Lt,de=de||Yt,(_t!==w||$t!==N)&&(n.blendEquationSeparate(ht[_t],ht[$t]),w=_t,N=$t),(Lt!==R||Yt!==I||Kt!==E||de!==S)&&(n.blendFuncSeparate(lt[Lt],lt[Yt],lt[Kt],lt[de]),R=Lt,I=Yt,E=Kt,S=de),(Ot.equals(P)===!1||we!==B)&&(n.blendColor(Ot.r,Ot.g,Ot.b,we),P.copy(Ot),B=we),M=G,O=!1}function Wt(G,_t){G.side===ln?kt(n.CULL_FACE):At(n.CULL_FACE);let Lt=G.side===an;_t&&(Lt=!Lt),Tt(Lt),G.blending===ir&&G.transparent===!1?gt(Ti):gt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),l.setFunc(G.depthFunc),l.setTest(G.depthTest),l.setMask(G.depthWrite),o.setMask(G.colorWrite);let Yt=G.stencilWrite;h.setTest(Yt),Yt&&(h.setMask(G.stencilWriteMask),h.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),h.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),pe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?At(n.SAMPLE_ALPHA_TO_COVERAGE):kt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(G){X!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),X=G)}function se(G){G!==Cu?(At(n.CULL_FACE),G!==Z&&(G===Xc?n.cullFace(n.BACK):G===Iu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):kt(n.CULL_FACE),Z=G}function qt(G){G!==z&&(tt&&n.lineWidth(G),z=G)}function pe(G,_t,Lt){G?(At(n.POLYGON_OFFSET_FILL),(q!==_t||$!==Lt)&&(q=_t,$=Lt,l.getReversed()&&(_t=-_t,Lt=-Lt),n.polygonOffset(_t,Lt))):kt(n.POLYGON_OFFSET_FILL)}function me(G){G?At(n.SCISSOR_TEST):kt(n.SCISSOR_TEST)}function Me(G){G===void 0&&(G=n.TEXTURE0+et-1),ot!==G&&(n.activeTexture(G),ot=G)}function F(G,_t,Lt){Lt===void 0&&(ot===null?Lt=n.TEXTURE0+et-1:Lt=ot);let Yt=Mt[Lt];Yt===void 0&&(Yt={type:void 0,texture:void 0},Mt[Lt]=Yt),(Yt.type!==G||Yt.texture!==_t)&&(ot!==Lt&&(n.activeTexture(Lt),ot=Lt),n.bindTexture(G,_t||Xt[G]),Yt.type=G,Yt.texture=_t)}function vt(){let G=Mt[ot];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function H(){try{n.compressedTexImage2D(...arguments)}catch(G){_e("WebGLState:",G)}}function K(){try{n.compressedTexImage3D(...arguments)}catch(G){_e("WebGLState:",G)}}function Q(){try{n.texSubImage2D(...arguments)}catch(G){_e("WebGLState:",G)}}function zt(){try{n.texSubImage3D(...arguments)}catch(G){_e("WebGLState:",G)}}function St(){try{n.compressedTexSubImage2D(...arguments)}catch(G){_e("WebGLState:",G)}}function Gt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){_e("WebGLState:",G)}}function C(){try{n.texStorage2D(...arguments)}catch(G){_e("WebGLState:",G)}}function A(){try{n.texStorage3D(...arguments)}catch(G){_e("WebGLState:",G)}}function j(){try{n.texImage2D(...arguments)}catch(G){_e("WebGLState:",G)}}function xt(){try{n.texImage3D(...arguments)}catch(G){_e("WebGLState:",G)}}function ut(G){return g[G]!==void 0?g[G]:n.getParameter(G)}function Ut(G,_t){g[G]!==_t&&(n.pixelStorei(G,_t),g[G]=_t)}function Nt(G){Y.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function mt(G){yt.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),yt.copy(G))}function ft(G,_t){let Lt=f.get(_t);Lt===void 0&&(Lt=new WeakMap,f.set(_t,Lt));let Yt=Lt.get(G);Yt===void 0&&(Yt=n.getUniformBlockIndex(_t,G.name),n.uniformBlockBinding(_t,Yt,Yt),Lt.set(G,Yt))}function Vt(G,_t,Lt){let $t=f.get(_t).get(G);u[$t]!==Lt&&(n.bindBufferBase(n.UNIFORM_BUFFER,$t,Lt),u[$t]=Lt)}function ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),l.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),p={},g={},ot=null,Mt={},m={},u={},x=new WeakMap,y=[],b=null,v=!1,M=null,w=null,R=null,I=null,N=null,E=null,S=null,P=new Se(0,0,0),B=0,O=!1,X=null,Z=null,z=null,q=null,$=null,Y.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:At,disable:kt,bindFramebuffer:ne,getBoundFramebuffer:Bt,drawBuffers:Zt,useProgram:Jt,setBlending:gt,setMaterial:Wt,setFlipSided:Tt,setCullFace:se,setLineWidth:qt,setPolygonOffset:pe,setScissorTest:me,activeTexture:Me,bindTexture:F,unbindTexture:vt,compressedTexImage2D:H,compressedTexImage3D:K,texImage2D:j,texImage3D:xt,pixelStorei:Ut,getParameter:ut,updateUBOMapping:ft,uniformBlockBinding:Vt,texStorage2D:C,texStorage3D:A,texSubImage2D:Q,texSubImage3D:zt,compressedTexSubImage2D:St,compressedTexSubImage3D:Gt,scissor:Nt,viewport:mt,reset:ie}}function Yx(n,t,e,i,s,o,l){let h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Pt,p=new WeakMap,g=new Set,m,x=new WeakMap,y=new Set,b=new FinalizationRegistry(C=>y.delete(C)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(C,A){return v?new OffscreenCanvas(C,A):Lr("canvas")}function w(C,A,j){let xt=1,ut=Gt(C);if((ut.width>j||ut.height>j)&&(xt=j/Math.max(ut.width,ut.height)),xt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Ut=Math.floor(xt*ut.width),Nt=Math.floor(xt*ut.height);m===void 0&&(m=M(Ut,Nt));let mt=A?M(Ut,Nt):m;return mt.width=Ut,mt.height=Nt,mt.getContext("2d").drawImage(C,0,0,Ut,Nt),ve("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Ut+"x"+Nt+")."),mt}else return"data"in C&&ve("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),C;return C}function R(C){return C.type===Sn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function I(C){n.generateMipmap(C)}function N(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,A,j,xt,ut,Ut=!1){if(C!==null){if(n[C]!==void 0)return n[C];ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Nt;xt&&(Nt=t.get("EXT_texture_norm16"),Nt||ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let mt=A;if(A===n.RED&&(j===n.FLOAT&&(mt=n.R32F),j===n.HALF_FLOAT&&(mt=n.R16F),j===n.UNSIGNED_BYTE&&(mt=n.R8),j===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.R16_EXT),j===n.SHORT&&Nt&&(mt=Nt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(mt=n.R8UI),j===n.UNSIGNED_SHORT&&(mt=n.R16UI),j===n.UNSIGNED_INT&&(mt=n.R32UI),j===n.BYTE&&(mt=n.R8I),j===n.SHORT&&(mt=n.R16I),j===n.INT&&(mt=n.R32I)),A===n.RG&&(j===n.FLOAT&&(mt=n.RG32F),j===n.HALF_FLOAT&&(mt=n.RG16F),j===n.UNSIGNED_BYTE&&(mt=n.RG8),j===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.RG16_EXT),j===n.SHORT&&Nt&&(mt=Nt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(mt=n.RG8UI),j===n.UNSIGNED_SHORT&&(mt=n.RG16UI),j===n.UNSIGNED_INT&&(mt=n.RG32UI),j===n.BYTE&&(mt=n.RG8I),j===n.SHORT&&(mt=n.RG16I),j===n.INT&&(mt=n.RG32I)),A===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(mt=n.RGB8UI),j===n.UNSIGNED_SHORT&&(mt=n.RGB16UI),j===n.UNSIGNED_INT&&(mt=n.RGB32UI),j===n.BYTE&&(mt=n.RGB8I),j===n.SHORT&&(mt=n.RGB16I),j===n.INT&&(mt=n.RGB32I)),A===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(mt=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(mt=n.RGBA16UI),j===n.UNSIGNED_INT&&(mt=n.RGBA32UI),j===n.BYTE&&(mt=n.RGBA8I),j===n.SHORT&&(mt=n.RGBA16I),j===n.INT&&(mt=n.RGBA32I)),A===n.RGB&&(j===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.RGB16_EXT),j===n.SHORT&&Nt&&(mt=Nt.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(mt=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(mt=n.R11F_G11F_B10F)),A===n.RGBA){let ft=Ut?Rr:Le.getTransfer(ut);j===n.FLOAT&&(mt=n.RGBA32F),j===n.HALF_FLOAT&&(mt=n.RGBA16F),j===n.UNSIGNED_BYTE&&(mt=ft===ze?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Nt&&(mt=Nt.RGBA16_EXT),j===n.SHORT&&Nt&&(mt=Nt.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(mt=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(mt=n.RGB5_A1)}return(mt===n.R16F||mt===n.R32F||mt===n.RG16F||mt===n.RG32F||mt===n.RGBA16F||mt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function S(C,A){let j;return C?A===null||A===Jn||A===fs?j=n.DEPTH24_STENCIL8:A===Sn?j=n.DEPTH32F_STENCIL8:A===sr&&(j=n.DEPTH24_STENCIL8,ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Jn||A===fs?j=n.DEPTH_COMPONENT24:A===Sn?j=n.DEPTH_COMPONENT32F:A===sr&&(j=n.DEPTH_COMPONENT16),j}function P(C,A){return R(C)===!0||C.isFramebufferTexture&&C.minFilter!==Je&&C.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function B(C){let A=new WeakRef(C);i.get(C).__ref=A,y.add(A),b.register(C,A,A)}function O(C){let A=i.get(C).__ref;A!==void 0&&(y.delete(A),b.unregister(A))}function X(C){z(C.target)}function Z(C){q(C.target)}function z(C){C.removeEventListener("dispose",X),O(C),et(C),C.isVideoTexture&&p.delete(C),C.isHTMLTexture&&g.delete(C)}function q(C){C.removeEventListener("dispose",Z),O(C),dt(C)}function $(){for(let C of y){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?q(A):z(A))}y.clear(),g.clear()}function et(C){let A=i.get(C);if(A.__webglInit===void 0)return;let j=C.source,xt=x.get(j);if(xt){let ut=xt[A.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&tt(C),Object.keys(xt).length===0&&x.delete(j)}i.remove(C)}function tt(C){let A=i.get(C);n.deleteTexture(A.__webglTexture);let j=C.source,xt=x.get(j);delete xt[A.__cacheKey],l.memory.textures--}function dt(C){let A=i.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let j=C.depthTexture;if(j&&j.renderTarget===C&&z(j),C.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(A.__webglFramebuffer[ut]))for(let Ut=0;Ut<A.__webglFramebuffer[ut].length;Ut++)n.deleteFramebuffer(A.__webglFramebuffer[ut][Ut]);else n.deleteFramebuffer(A.__webglFramebuffer[ut]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ut])}else{if(Array.isArray(A.__webglFramebuffer))for(let ut=0;ut<A.__webglFramebuffer.length;ut++)n.deleteFramebuffer(A.__webglFramebuffer[ut]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ut=0;ut<A.__webglColorRenderbuffer.length;ut++)A.__webglColorRenderbuffer[ut]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ut]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let xt=C.textures;for(let ut=0,Ut=xt.length;ut<Ut;ut++){let Nt=i.get(xt[ut]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),l.memory.textures--),i.remove(xt[ut])}i.remove(C)}let st=0;function ot(){st=0}function Mt(){return st}function Rt(C){st=C}function nt(){let C=st;return C>=s.maxTextures&&ve("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,C}function Y(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function yt(C,A){let j=i.get(C);if(C.isVideoTexture&&zt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&j.__version!==C.version){let xt=C.image;if(xt===null)ve("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)ve("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(j,C,A);return}}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+A)}function Et(C,A){let j=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){gt(j,C,A);return}else C.isExternalTexture&&(j.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+A)}function Xt(C,A){let j=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&j.__version!==C.version){gt(j,C,A);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+A)}function At(C,A){let j=i.get(C);if(C.version>0&&j.__version!==C.version){Wt(j,C,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+A)}let kt={[Oi]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[_a]:n.MIRRORED_REPEAT},ne={[Je]:n.NEAREST,[Wa]:n.NEAREST_MIPMAP_NEAREST,[ih]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[$u]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},Bt={[tf]:n.NEVER,[fh]:n.ALWAYS,[ef]:n.LESS,[hh]:n.LEQUAL,[nf]:n.EQUAL,[uh]:n.GEQUAL,[sf]:n.GREATER,[rf]:n.NOTEQUAL};function Zt(C,A){let j=A.magFilter,xt=A.minFilter;if(A.type===Sn&&A.format!==ei&&A.format!==li&&t.has("OES_texture_float_linear")===!1&&((j!==Je||xt!==Je&&xt!==Wa)&&ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=Je,xt=xt!==Je&&xt!==gn&&A.mipmaps.length>0?Wa:Je),n.texParameteri(C,n.TEXTURE_WRAP_S,kt[A.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,kt[A.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,kt[A.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ne[j]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ne[xt]),A.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Bt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Je||A.minFilter!==ih&&A.minFilter!==us||A.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Jt(C,A){let j=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",X),B(A));let xt=A.source,ut=x.get(xt);ut===void 0&&(ut={},x.set(xt,ut));let Ut=Y(A);if(Ut!==C.__cacheKey){ut[Ut]===void 0&&(ut[Ut]={texture:n.createTexture(),usedTimes:0},l.memory.textures++,j=!0),ut[Ut].usedTimes++;let Nt=ut[C.__cacheKey];Nt!==void 0&&(ut[C.__cacheKey].usedTimes--,Nt.usedTimes===0&&tt(A)),C.__cacheKey=Ut,C.__webglTexture=ut[Ut].texture}return j}function ht(C,A,j){return Math.floor(Math.floor(C/j)/A)}function lt(C,A,j,xt){let Ut=C.updateRanges;if(Ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,j,xt,A.data);else{Ut.sort((ie,G)=>ie.start-G.start);let Nt=0;for(let ie=1;ie<Ut.length;ie++){let G=Ut[Nt],_t=Ut[ie],Lt=G.start+G.count,Yt=ht(_t.start,A.width,4),$t=ht(G.start,A.width,4);_t.start<=Lt+1&&Yt===$t&&ht(_t.start+_t.count-1,A.width,4)===Yt?G.count=Math.max(G.count,_t.start+_t.count-G.start):(++Nt,Ut[Nt]=_t)}Ut.length=Nt+1;let mt=e.getParameter(n.UNPACK_ROW_LENGTH),ft=e.getParameter(n.UNPACK_SKIP_PIXELS),Vt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ie=0,G=Ut.length;ie<G;ie++){let _t=Ut[ie],Lt=Math.floor(_t.start/4),Yt=Math.ceil(_t.count/4),$t=Lt%A.width,Kt=Math.floor(Lt/A.width),de=Yt,Ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,$t),e.pixelStorei(n.UNPACK_SKIP_ROWS,Kt),e.texSubImage2D(n.TEXTURE_2D,0,$t,Kt,de,Ot,j,xt,A.data)}C.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,mt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Vt)}}function gt(C,A,j){let xt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(xt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(xt=n.TEXTURE_3D);let ut=Jt(C,A),Ut=A.source;e.bindTexture(xt,C.__webglTexture,n.TEXTURE0+j);let Nt=i.get(Ut);if(Ut.version!==Nt.__version||ut===!0){if(e.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Ot=Le.getPrimaries(Le.workingColorSpace),we=A.colorSpace===Ai?null:Le.getPrimaries(A.colorSpace),oe=A.colorSpace===Ai||Ot===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let ft=w(A.image,!1,s.maxTextureSize);ft=St(A,ft);let Vt=o.convert(A.format,A.colorSpace),ie=o.convert(A.type),G=E(A.internalFormat,Vt,ie,A.normalized,A.colorSpace,A.isVideoTexture);Zt(xt,A);let _t,Lt=A.mipmaps,Yt=A.isVideoTexture!==!0,$t=Nt.__version===void 0||ut===!0,Kt=Ut.dataReady,de=P(A,ft);if(A.isDepthTexture)G=S(A.format===li,A.type),$t&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,G,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,G,ft.width,ft.height,0,Vt,ie,null));else if(A.isDataTexture)if(Lt.length>0){Yt&&$t&&e.texStorage2D(n.TEXTURE_2D,de,G,Lt[0].width,Lt[0].height);for(let Ot=0,we=Lt.length;Ot<we;Ot++)_t=Lt[Ot],Yt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,_t.width,_t.height,Vt,ie,_t.data):e.texImage2D(n.TEXTURE_2D,Ot,G,_t.width,_t.height,0,Vt,ie,_t.data);A.generateMipmaps=!1}else Yt?($t&&e.texStorage2D(n.TEXTURE_2D,de,G,ft.width,ft.height),Kt&&lt(A,ft,Vt,ie)):e.texImage2D(n.TEXTURE_2D,0,G,ft.width,ft.height,0,Vt,ie,ft.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Yt&&$t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,de,G,Lt[0].width,Lt[0].height,ft.depth);for(let Ot=0,we=Lt.length;Ot<we;Ot++)if(_t=Lt[Ot],A.format!==$n)if(Vt!==null)if(Yt){if(Kt)if(A.layerUpdates.size>0){let oe=Mh(_t.width,_t.height,A.format,A.type);for(let U of A.layerUpdates){let it=_t.data.subarray(U*oe/_t.data.BYTES_PER_ELEMENT,(U+1)*oe/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,U,_t.width,_t.height,1,Vt,it)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,_t.width,_t.height,ft.depth,Vt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ot,G,_t.width,_t.height,ft.depth,0,_t.data,0,0);else ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?Kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,_t.width,_t.height,ft.depth,Vt,ie,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ot,G,_t.width,_t.height,ft.depth,0,Vt,ie,_t.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Yt&&$t&&e.texStorage2D(n.TEXTURE_2D,de,G,Lt[0].width,Lt[0].height);for(let Ot=0,we=Lt.length;Ot<we;Ot++)_t=Lt[Ot],A.format!==$n?Vt!==null?Yt?Kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ot,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,Ot,G,_t.width,_t.height,0,_t.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,_t.width,_t.height,Vt,ie,_t.data):e.texImage2D(n.TEXTURE_2D,Ot,G,_t.width,_t.height,0,Vt,ie,_t.data)}else if(A.isDataArrayTexture)if(Yt){if($t&&e.texStorage3D(n.TEXTURE_2D_ARRAY,de,G,ft.width,ft.height,ft.depth),Kt)if(A.layerUpdates.size>0){let Ot=Mh(ft.width,ft.height,A.format,A.type);for(let we of A.layerUpdates){let oe=ft.data.subarray(we*Ot/ft.data.BYTES_PER_ELEMENT,(we+1)*Ot/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,ft.width,ft.height,1,Vt,ie,oe)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Vt,ie,ft.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,G,ft.width,ft.height,ft.depth,0,Vt,ie,ft.data);else if(A.isData3DTexture)Yt?($t&&e.texStorage3D(n.TEXTURE_3D,de,G,ft.width,ft.height,ft.depth),Kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Vt,ie,ft.data)):e.texImage3D(n.TEXTURE_3D,0,G,ft.width,ft.height,ft.depth,0,Vt,ie,ft.data);else if(A.isFramebufferTexture){if($t)if(Yt)e.texStorage2D(n.TEXTURE_2D,de,G,ft.width,ft.height);else{let Ot=ft.width,we=ft.height;for(let oe=0;oe<de;oe++)e.texImage2D(n.TEXTURE_2D,oe,G,Ot,we,0,Vt,ie,null),Ot>>=1,we>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ot=n.canvas;if(Ot.getAttribute("content")!=="drawable"&&Ot.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==Ot){Ot.appendChild(ft),g.add(A),Ot.onpaint=it=>{let bt=it.changedElements;for(let Ft of g)bt.includes(Ft.image)&&(Ft.needsUpdate=!0)},Ot.requestPaint();return}let we;try{we=Ot.getElementImageDefaultSize(ft)}catch(it){if(it.name!=="InvalidStateError")throw it;Ot.requestPaint();return}let oe=Math.ceil(we.width),U=Math.ceil(we.height);if(oe===0||U===0)return;($t||C.__width!==oe||C.__height!==U)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,oe,U,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=oe,C.__height=U),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ft,{width:oe,height:U}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Yt&&$t){let Ot=Gt(Lt[0]);e.texStorage2D(n.TEXTURE_2D,de,G,Ot.width,Ot.height)}for(let Ot=0,we=Lt.length;Ot<we;Ot++)_t=Lt[Ot],Yt?Kt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,Vt,ie,_t):e.texImage2D(n.TEXTURE_2D,Ot,G,Vt,ie,_t);A.generateMipmaps=!1}else if(Yt){if($t){let Ot=Gt(ft);e.texStorage2D(n.TEXTURE_2D,de,G,Ot.width,Ot.height)}Kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Vt,ie,ft)}else e.texImage2D(n.TEXTURE_2D,0,G,Vt,ie,ft);R(A)&&A.mipmapsAutoUpdate===!0&&I(xt),Nt.__version=Ut.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Wt(C,A,j){if(A.image.length!==6)return;let xt=Jt(C,A),ut=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+j);let Ut=i.get(ut);if(ut.version!==Ut.__version||xt===!0){e.activeTexture(n.TEXTURE0+j);let Nt=Le.getPrimaries(Le.workingColorSpace),mt=A.colorSpace===Ai?null:Le.getPrimaries(A.colorSpace),ft=A.colorSpace===Ai||Nt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Vt=A.isCompressedTexture||A.image[0].isCompressedTexture,ie=A.image[0]&&A.image[0].isDataTexture,G=[];for(let U=0;U<6;U++)!Vt&&!ie?G[U]=w(A.image[U],!0,s.maxCubemapSize):G[U]=ie?A.image[U].image:A.image[U],G[U]=St(A,G[U]);let _t=G[0],Lt=o.convert(A.format,A.colorSpace),Yt=o.convert(A.type),$t=E(A.internalFormat,Lt,Yt,A.normalized,A.colorSpace),Kt=A.isVideoTexture!==!0,de=Ut.__version===void 0||xt===!0,Ot=ut.dataReady,we=P(A,_t);Zt(n.TEXTURE_CUBE_MAP,A);let oe;if(A.isDepthTexture){if($t=S(A.format===li,A.type),de)if(Kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,$t,_t.width,_t.height);else for(let U=0;U<6;U++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,$t,_t.width,_t.height,0,Lt,Yt,null)}else if(Vt){Kt&&de&&e.texStorage2D(n.TEXTURE_CUBE_MAP,we,$t,_t.width,_t.height);for(let U=0;U<6;U++){oe=G[U].mipmaps;for(let it=0;it<oe.length;it++){let bt=oe[it];A.format!==$n?Lt!==null?Kt?Ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,it,0,0,bt.width,bt.height,Lt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,it,$t,bt.width,bt.height,0,bt.data):ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,it,0,0,bt.width,bt.height,Lt,Yt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,it,$t,bt.width,bt.height,0,Lt,Yt,bt.data)}}}else{if(oe=A.mipmaps,Kt&&de){oe.length>0&&we++;let U=Gt(G[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,we,$t,U.width,U.height)}for(let U=0;U<6;U++)if(ie){Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,G[U].width,G[U].height,Lt,Yt,G[U].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,$t,G[U].width,G[U].height,0,Lt,Yt,G[U].data);for(let it=0;it<oe.length;it++){let Ft=oe[it].image[U].image;Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,it+1,0,0,Ft.width,Ft.height,Lt,Yt,Ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,it+1,$t,Ft.width,Ft.height,0,Lt,Yt,Ft.data)}}else{Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,Lt,Yt,G[U]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,$t,Lt,Yt,G[U]);for(let it=0;it<oe.length;it++){let bt=oe[it];Kt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,it+1,0,0,Lt,Yt,bt.image[U]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+U,it+1,$t,Lt,Yt,bt.image[U])}}}R(A)&&A.mipmapsAutoUpdate===!0&&I(n.TEXTURE_CUBE_MAP),Ut.__version=ut.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Tt(C,A,j,xt,ut,Ut){let Nt=o.convert(j.format,j.colorSpace),mt=o.convert(j.type),ft=E(j.internalFormat,Nt,mt,j.normalized,j.colorSpace),Vt=i.get(A),ie=i.get(j);if(ie.__renderTarget=A,!Vt.__hasExternalTextures){let G=Math.max(1,A.width>>Ut),_t=Math.max(1,A.height>>Ut);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,Ut,ft,G,_t,A.depth,0,Nt,mt,null):e.texImage2D(ut,Ut,ft,G,_t,0,Nt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),Q(A)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,ut,ie.__webglTexture,0,K(A)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,xt,ut,ie.__webglTexture,Ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function se(C,A,j){if(n.bindRenderbuffer(n.RENDERBUFFER,C),A.depthBuffer){let xt=A.depthTexture,ut=xt&&xt.isDepthTexture?xt.type:null,Ut=S(A.stencilBuffer,ut),Nt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Q(A)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K(A),Ut,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,K(A),Ut,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Ut,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,C)}else{let xt=A.textures;for(let ut=0;ut<xt.length;ut++){let Ut=xt[ut],Nt=o.convert(Ut.format,Ut.colorSpace),mt=o.convert(Ut.type),ft=E(Ut.internalFormat,Nt,mt,Ut.normalized,Ut.colorSpace);Q(A)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K(A),ft,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,K(A),ft,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ft,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qt(C,A,j){let xt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(A.depthTexture);ut.__renderTarget=A;let Ut=xt?A.depthTexture.image[0]:A.depthTexture.image;(!ut.__webglTexture||Ut.width!==A.width||Ut.height!==A.height)&&(Ut.width=A.width,Ut.height=A.height,A.depthTexture.needsUpdate=!0),xt?At(A.depthTexture,0):yt(A.depthTexture,0);let Nt=ut.__webglTexture,mt=K(A),ft=xt?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Vt=A.depthTexture.format===li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ei)Q(A)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Vt,ft,Nt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Vt,ft,Nt,0);else if(A.depthTexture.format===li)Q(A)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Vt,ft,Nt,0,mt):n.framebufferTexture2D(n.FRAMEBUFFER,Vt,ft,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(C){let A=i.get(C),j=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let xt=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),xt){let ut=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,xt.removeEventListener("dispose",ut)};xt.addEventListener("dispose",ut),A.__depthDisposeCallback=ut}A.__boundDepthTexture=xt}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(j)for(let xt=0;xt<6;xt++)qt(A.__webglFramebuffer[xt],C,xt);else C.texture.mipmaps.length>0?qt(A.__webglFramebuffer[0],C,0):qt(A.__webglFramebuffer,C,0);else if(j){A.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[xt]),A.__webglDepthbuffer[xt]===void 0)A.__webglDepthbuffer[xt]=n.createRenderbuffer(),se(A.__webglDepthbuffer[xt],C,!1);else{let ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=A.__webglDepthbuffer[xt];n.bindRenderbuffer(n.RENDERBUFFER,Ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Ut)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),se(A.__webglDepthbuffer,C,!1);else{let ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,ut,n.RENDERBUFFER,Ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(C,A,j){let xt=i.get(C);A!==void 0&&Tt(xt.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&pe(C)}function Me(C){let A=C.texture,j=i.get(C),xt=i.get(A);C.addEventListener("dispose",Z),B(C);let ut=C.textures,Ut=C.isWebGLCubeRenderTarget===!0,Nt=ut.length>1;if(Nt||(xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture()),xt.__version=A.version,l.memory.textures++),Ut){j.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(A.mipmaps.length>0){j.__webglFramebuffer[mt]=[];for(let ft=0;ft<A.mipmaps.length;ft++)j.__webglFramebuffer[mt][ft]=n.createFramebuffer()}else j.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){j.__webglFramebuffer=[];for(let mt=0;mt<A.mipmaps.length;mt++)j.__webglFramebuffer[mt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let mt=0,ft=ut.length;mt<ft;mt++){let Vt=i.get(ut[mt]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=n.createTexture(),l.memory.textures++)}if(C.samples>0&&Q(C)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let mt=0;mt<ut.length;mt++){let ft=ut[mt];j.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[mt]);let Vt=o.convert(ft.format,ft.colorSpace),ie=o.convert(ft.type),G=E(ft.internalFormat,Vt,ie,ft.normalized,ft.colorSpace,C.isXRRenderTarget===!0),_t=K(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,G,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,j.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),se(j.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ut){e.bindTexture(n.TEXTURE_CUBE_MAP,xt.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,A);for(let mt=0;mt<6;mt++)if(A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)Tt(j.__webglFramebuffer[mt][ft],C,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,ft);else Tt(j.__webglFramebuffer[mt],C,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);R(A)?I(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let mt=0,ft=ut.length;mt<ft;mt++){let Vt=ut[mt],ie=i.get(Vt),G=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(G=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(G,ie.__webglTexture),Zt(G,Vt),Tt(j.__webglFramebuffer,C,Vt,n.COLOR_ATTACHMENT0+mt,G,0),R(Vt)&&I(G)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(mt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,xt.__webglTexture),Zt(mt,A),A.mipmaps.length>0)for(let ft=0;ft<A.mipmaps.length;ft++)Tt(j.__webglFramebuffer[ft],C,A,n.COLOR_ATTACHMENT0,mt,ft);else Tt(j.__webglFramebuffer,C,A,n.COLOR_ATTACHMENT0,mt,0);R(A)?I(mt):A.mipmaps.length>0&&n.texParameteri(mt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&pe(C)}function F(C){let A=C.textures;for(let j=0,xt=A.length;j<xt;j++){let ut=A[j];if(R(ut)&&ut.mipmapsAutoUpdate===!0){let Ut=N(C),Nt=i.get(ut).__webglTexture;e.bindTexture(Ut,Nt),I(Ut),e.unbindTexture()}}}let vt=[];function H(C){if(C.samples>0){if(Q(C)===!1){let A=C.textures,j=C.width,xt=C.height,ut=n.COLOR_BUFFER_BIT,Ut=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(C),mt=A.length>1;if(mt)for(let Vt=0;Vt<A.length;Vt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Vt=0;Vt<A.length;Vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Vt]);let ie=i.get(A[Vt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,j,xt,0,0,j,xt,ut,n.NEAREST),u===!0&&(vt.length=0,vt.push(n.COLOR_ATTACHMENT0+Vt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&vt.push(Ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let Vt=0;Vt<A.length;Vt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Vt]);let ie=i.get(A[Vt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Vt,n.TEXTURE_2D,ie,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&u){let A=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function K(C){return Math.min(s.maxSamples,C.samples)}function Q(C){let A=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function zt(C){let A=l.render.frame;p.get(C)!==A&&(p.set(C,A),C.update())}function St(C,A){let j=C.colorSpace,xt=C.format,ut=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||j!==Ir&&j!==Ai&&(Le.getTransfer(j)===ze?(xt!==$n||ut!==Mn)&&ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",j)),A}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(f.width=C.naturalWidth||C.width,f.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(f.width=C.displayWidth,f.height=C.displayHeight):(f.width=C.width,f.height=C.height),f}this.allocateTextureUnit=nt,this.resetTextureUnits=ot,this.getTextureUnits=Mt,this.setTextureUnits=Rt,this.setTexture2D=yt,this.setTexture2DArray=Et,this.setTexture3D=Xt,this.setTextureCube=At,this.rebindTextures=me,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Q,this.dispose=$}function qx(n,t){function e(i,s=Ai){let o,l=Le.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===qa)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Za)return n.UNSIGNED_SHORT_5_5_5_1;if(i===oh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===sh)return n.BYTE;if(i===rh)return n.SHORT;if(i===sr)return n.UNSIGNED_SHORT;if(i===Ya)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===Sn)return n.FLOAT;if(i===Nn)return n.HALF_FLOAT;if(i===lh)return n.ALPHA;if(i===ch)return n.RGB;if(i===$n)return n.RGBA;if(i===ei)return n.DEPTH_COMPONENT;if(i===li)return n.DEPTH_STENCIL;if(i===Ja)return n.RED;if(i===$a)return n.RED_INTEGER;if(i===Wi)return n.RG;if(i===Ka)return n.RG_INTEGER;if(i===ja)return n.RGBA_INTEGER;if(i===lo||i===co||i===ho||i===uo)if(l===ze)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===lo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ho)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===lo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===co)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ho)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===tl||i===el||i===nl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Qa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===el)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===il||i===sl||i===rl||i===ol||i===al||i===fo||i===ll)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===il||i===sl)return l===ze?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===rl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return o.COMPRESSED_R11_EAC;if(i===al)return o.COMPRESSED_SIGNED_R11_EAC;if(i===fo)return o.COMPRESSED_RG11_EAC;if(i===ll)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cl||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===_l||i===xl||i===yl||i===vl||i===Ml||i===Sl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===cl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_l)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ml)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sl)return l===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Tl||i===wl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===bl)return l===ze?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Al||i===El||i===po||i===Pl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Al)return o.COMPRESSED_RED_RGTC1_EXT;if(i===El)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===po)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,Rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Br(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ln({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Yn{constructor(t,e){super();let i=this,s=null,o=1,l=null,h="local-floor",u=1,f=null,p=null,g=null,m=null,x=null,y=null,b=typeof XRWebGLBinding<"u",v=new Rh,M={},w=e.getContextAttributes(),R=null,I=null,N=[],E=[],S=new Pt,P=null,B=null,O=new un;O.viewport=new Ge;let X=new un;X.viewport=new Ge;let Z=[O,X],z=new Va,q=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let yt=N[Y];return yt===void 0&&(yt=new Ys,N[Y]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(Y){let yt=N[Y];return yt===void 0&&(yt=new Ys,N[Y]=yt),yt.getGripSpace()},this.getHand=function(Y){let yt=N[Y];return yt===void 0&&(yt=new Ys,N[Y]=yt),yt.getHandSpace()};function et(Y){let yt=E.indexOf(Y.inputSource);if(yt===-1)return;let Et=N[yt];Et!==void 0&&(Et.update(Y.inputSource,Y.frame,f||l),Et.dispatchEvent({type:Y.type,data:Y.inputSource}))}function tt(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",dt);for(let Y=0;Y<N.length;Y++){let yt=E[Y];yt!==null&&(E[Y]=null,N[Y].disconnect(yt))}q=null,$=null,v.reset();for(let Y in M)delete M[Y];if(t.setRenderTarget(R),x=null,m=null,g=null,s=null,I=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(S.width,S.height,!1),B!==null){let Y=B.camera;Y.fov=B.fov,Y.zoom=B.zoom,Y.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,i.isPresenting===!0&&ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){h=Y,i.isPresenting===!0&&ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(Y){f=Y},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",dt),w.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(S),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Xt=null,At=null;w.depth&&(At=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=w.stencil?li:ei,Xt=w.stencil?fs:Jn);let kt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:o};g=this.getBinding(),m=g.createProjectionLayer(kt),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),I=new on(m.textureWidth,m.textureHeight,{format:$n,type:Mn,depthTexture:new Si(m.textureWidth,m.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let Et={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new on(x.framebufferWidth,x.framebufferHeight,{format:$n,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(u),f=null,l=await s.requestReferenceSpace(h),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function dt(Y){for(let yt=0;yt<Y.removed.length;yt++){let Et=Y.removed[yt],Xt=E.indexOf(Et);Xt>=0&&(E[Xt]=null,N[Xt].disconnect(Et))}for(let yt=0;yt<Y.added.length;yt++){let Et=Y.added[yt],Xt=E.indexOf(Et);if(Xt===-1){for(let kt=0;kt<N.length;kt++)if(kt>=E.length){E.push(Et),Xt=kt;break}else if(E[kt]===null){E[kt]=Et,Xt=kt;break}if(Xt===-1)break}let At=N[Xt];At&&At.connect(Et)}}function st(Y,yt){yt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(yt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let yt=Y.near,Et=Y.far;v.texture!==null&&(v.depthNear>0&&(yt=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),z.near=X.near=O.near=yt,z.far=X.far=O.far=Et,(q!==z.near||$!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,$=z.far),z.layers.mask=Y.layers.mask|6,O.layers.mask=z.layers.mask&-5,X.layers.mask=z.layers.mask&-3;let Xt=Y.parent,At=z.cameras;st(z,Xt);for(let kt=0;kt<At.length;kt++)st(At[kt],Xt);z.projectionMatrix.copy(O.projectionMatrix),z.projectionMatrixInverse.copy(O.projectionMatrixInverse),B===null&&Y.isPerspectiveCamera&&(B={camera:Y,fov:Y.fov,zoom:Y.zoom}),ot(Y,z,Xt)};function ot(Y,yt,Et){Et===null?Y.matrix.copy(yt.matrixWorld):(Y.matrix.copy(Et.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(yt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(yt.projectionMatrix),Y.projectionMatrixInverse.copy(yt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Hs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(m===null&&x===null))return u},this.setFoveation=function(Y){u=Y,m!==null&&(m.fixedFoveation=Y),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(Y){return M[Y]};let Mt=null;function Rt(Y,yt){if(p=yt.getViewerPose(f||l),y=yt,p!==null){let Et=p.views;x!==null&&(t.setRenderTargetFramebuffer(I,x.framebuffer),t.setRenderTarget(I));let Xt=!1;Et.length!==z.cameras.length&&(z.cameras.length=0,Xt=!0);for(let Bt=0;Bt<Et.length;Bt++){let Zt=Et[Bt],Jt=null;if(x!==null)Jt=x.getViewport(Zt);else{let lt=g.getViewSubImage(m,Zt);Jt=lt.viewport,Bt===0&&(t.setRenderTargetTextures(I,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(I))}let ht=Z[Bt];ht===void 0&&(ht=new un,ht.layers.enable(Bt),ht.viewport=new Ge,Z[Bt]=ht),ht.matrix.fromArray(Zt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Zt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Bt===0&&(z.matrix.copy(ht.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Xt===!0&&z.cameras.push(ht)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=i.getBinding();let Bt=g.getDepthInformation(Et[0]);Bt&&Bt.isValid&&Bt.texture&&v.init(Bt,s.renderState)}if(At&&At.includes("camera-access")&&b){t.state.unbindTexture(),g=i.getBinding();for(let Bt=0;Bt<Et.length;Bt++){let Zt=Et[Bt].camera;if(Zt){let Jt=M[Zt];Jt||(Jt=new Br,M[Zt]=Jt);let ht=g.getCameraImage(Zt);Jt.sourceTexture=ht}}}}for(let Et=0;Et<N.length;Et++){let Xt=E[Et],At=N[Et];Xt!==null&&At!==void 0&&At.update(Xt,yt,f||l)}Mt&&Mt(Y,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),y=null}let nt=new Vf;nt.setAnimationLoop(Rt),this.setAnimationLoop=function(Y){Mt=Y},this.dispose=function(){}}},$x=new Fe,jf=new Ae;jf.set(-1,0,0,0,1,0,0,0,1);function Kx(n,t){function e(v,M){v.matrixAutoUpdate===!0&&v.updateMatrix(),M.value.copy(v.matrix)}function i(v,M){M.color.getRGB(v.fogColor.value,xh(n)),M.isFog?(v.fogNear.value=M.near,v.fogFar.value=M.far):M.isFogExp2&&(v.fogDensity.value=M.density)}function s(v,M,w,R,I){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?o(v,M):M.isMeshLambertMaterial?(o(v,M),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(o(v,M),g(v,M)):M.isMeshPhongMaterial?(o(v,M),p(v,M),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(o(v,M),m(v,M),M.isMeshPhysicalMaterial&&x(v,M,I)):M.isMeshMatcapMaterial?(o(v,M),y(v,M)):M.isMeshDepthMaterial?o(v,M):M.isMeshDistanceMaterial?(o(v,M),b(v,M)):M.isMeshNormalMaterial?o(v,M):M.isLineBasicMaterial?(l(v,M),M.isLineDashedMaterial&&h(v,M)):M.isPointsMaterial?u(v,M,w,R):M.isSpriteMaterial?f(v,M):M.isShadowMaterial?(v.color.value.copy(M.color),v.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function o(v,M){v.opacity.value=M.opacity,M.color&&v.diffuse.value.copy(M.color),M.emissive&&v.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(v.map.value=M.map,e(M.map,v.mapTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,e(M.alphaMap,v.alphaMapTransform)),M.bumpMap&&(v.bumpMap.value=M.bumpMap,e(M.bumpMap,v.bumpMapTransform),v.bumpScale.value=M.bumpScale,M.side===an&&(v.bumpScale.value*=-1)),M.normalMap&&(v.normalMap.value=M.normalMap,e(M.normalMap,v.normalMapTransform),v.normalScale.value.copy(M.normalScale),M.side===an&&v.normalScale.value.negate()),M.displacementMap&&(v.displacementMap.value=M.displacementMap,e(M.displacementMap,v.displacementMapTransform),v.displacementScale.value=M.displacementScale,v.displacementBias.value=M.displacementBias),M.emissiveMap&&(v.emissiveMap.value=M.emissiveMap,e(M.emissiveMap,v.emissiveMapTransform)),M.specularMap&&(v.specularMap.value=M.specularMap,e(M.specularMap,v.specularMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest);let w=t.get(M),R=w.envMap,I=w.envMapRotation;R&&(v.envMap.value=R,v.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(I)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(jf),v.reflectivity.value=M.reflectivity,v.ior.value=M.ior,v.refractionRatio.value=M.refractionRatio),M.lightMap&&(v.lightMap.value=M.lightMap,v.lightMapIntensity.value=M.lightMapIntensity,e(M.lightMap,v.lightMapTransform)),M.aoMap&&(v.aoMap.value=M.aoMap,v.aoMapIntensity.value=M.aoMapIntensity,e(M.aoMap,v.aoMapTransform))}function l(v,M){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,M.map&&(v.map.value=M.map,e(M.map,v.mapTransform))}function h(v,M){v.dashSize.value=M.dashSize,v.totalSize.value=M.dashSize+M.gapSize,v.scale.value=M.scale}function u(v,M,w,R){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.size.value=M.size*w,v.scale.value=R*.5,M.map&&(v.map.value=M.map,e(M.map,v.uvTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,e(M.alphaMap,v.alphaMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest)}function f(v,M){v.diffuse.value.copy(M.color),v.opacity.value=M.opacity,v.rotation.value=M.rotation,M.map&&(v.map.value=M.map,e(M.map,v.mapTransform)),M.alphaMap&&(v.alphaMap.value=M.alphaMap,e(M.alphaMap,v.alphaMapTransform)),M.alphaTest>0&&(v.alphaTest.value=M.alphaTest)}function p(v,M){v.specular.value.copy(M.specular),v.shininess.value=Math.max(M.shininess,1e-4)}function g(v,M){M.gradientMap&&(v.gradientMap.value=M.gradientMap)}function m(v,M){v.metalness.value=M.metalness,M.metalnessMap&&(v.metalnessMap.value=M.metalnessMap,e(M.metalnessMap,v.metalnessMapTransform)),v.roughness.value=M.roughness,M.roughnessMap&&(v.roughnessMap.value=M.roughnessMap,e(M.roughnessMap,v.roughnessMapTransform)),M.envMap&&(v.envMapIntensity.value=M.envMapIntensity)}function x(v,M,w){v.ior.value=M.ior,M.diffuseRoughness>0&&(v.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=M.diffuseRoughnessMap,e(M.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),M.sheen>0&&(v.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),v.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(v.sheenColorMap.value=M.sheenColorMap,e(M.sheenColorMap,v.sheenColorMapTransform)),M.sheenRoughnessMap&&(v.sheenRoughnessMap.value=M.sheenRoughnessMap,e(M.sheenRoughnessMap,v.sheenRoughnessMapTransform))),M.clearcoat>0&&(v.clearcoat.value=M.clearcoat,v.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(v.clearcoatMap.value=M.clearcoatMap,e(M.clearcoatMap,v.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,e(M.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(v.clearcoatNormalMap.value=M.clearcoatNormalMap,e(M.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===an&&v.clearcoatNormalScale.value.negate())),M.dispersion>0&&(v.dispersion.value=M.dispersion),M.retroreflectivity>0&&(v.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(v.iridescence.value=M.iridescence,v.iridescenceIOR.value=M.iridescenceIOR,v.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(v.iridescenceMap.value=M.iridescenceMap,e(M.iridescenceMap,v.iridescenceMapTransform)),M.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=M.iridescenceThicknessMap,e(M.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),M.transmission>0&&(v.transmission.value=M.transmission,v.transmissionSamplerMap.value=w.texture,v.transmissionSamplerSize.value.set(w.width,w.height),M.transmissionMap&&(v.transmissionMap.value=M.transmissionMap,e(M.transmissionMap,v.transmissionMapTransform)),v.thickness.value=M.thickness,M.thicknessMap&&(v.thicknessMap.value=M.thicknessMap,e(M.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=M.attenuationDistance,v.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(v.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(v.anisotropyMap.value=M.anisotropyMap,e(M.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=M.specularIntensity,v.specularColor.value.copy(M.specularColor),M.specularColorMap&&(v.specularColorMap.value=M.specularColorMap,e(M.specularColorMap,v.specularColorMapTransform)),M.specularIntensityMap&&(v.specularIntensityMap.value=M.specularIntensityMap,e(M.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,M){M.matcap&&(v.matcap.value=M.matcap)}function b(v,M){let w=t.get(M).light;v.referencePosition.value.setFromMatrixPosition(w.matrixWorld),v.nearDistance.value=w.shadow.camera.near,v.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jx(n,t,e,i){let s={},o={};function l(w,R){let I=R.program;i.uniformBlockBinding(w,I,s[w.id])}function h(w,R){let I=s[w.id];I===void 0&&(y(w),I=u(w),s[w.id]=I,w.addEventListener("dispose",v));let N=R.program;i.updateUBOMapping(w,N);let E=t.render.frame;o[w.id]!==E&&(f(w),o[w.id]=E)}function u(w){let R=n.createBuffer(),I=w.__size,N=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,I,N),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function f(w){let R=s[w.id],I=w.uniforms,N=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let E=0,S=I.length;E<S;E++){let P=I[E];if(Array.isArray(P))for(let B=0,O=P.length;B<O;B++)p(P[B],E,B,N);else p(P,E,0,N)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(w,R,I,N){if(m(w,R,I,N)===!0){let E=w.__offset,S=w.value;if(Array.isArray(S)){let P=0;for(let B=0;B<S.length;B++){let O=S[B],X=b(O,!0);g(O,w.__data,P),P+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else g(S,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,w.__data)}}function g(w,R,I){typeof w=="number"||typeof w=="boolean"?R[I]=w:w.isMatrix3?(R[I]=w.elements[0],R[I+1]=w.elements[1],R[I+2]=w.elements[2],R[I+3]=0,R[I+4]=w.elements[3],R[I+5]=w.elements[4],R[I+6]=w.elements[5],R[I+7]=0,R[I+8]=w.elements[6],R[I+9]=w.elements[7],R[I+10]=w.elements[8],R[I+11]=0):ArrayBuffer.isView(w)?R.set(w.subarray(0,R.length-I),I):w.toArray(R,I)}function m(w,R,I,N){let E=w.value,S=R+"_"+I;if(Array.isArray(E)){N[S]===void 0&&(N[S]=[]);let P=N[S],B=!1;for(let O=0;O<E.length;O++)x(E[O],P,O)===!0&&(B=!0);return B}return x(E,N,S)}function x(w,R,I){if(R[I]===void 0)return typeof w=="number"||typeof w=="boolean"?R[I]=w:ArrayBuffer.isView(w)?R[I]=w.slice():R[I]=w.clone(),!0;{let N=R[I];if(typeof w=="number"||typeof w=="boolean"){if(N!==w)return R[I]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(N.equals(w)===!1)return N.copy(w),!0}}return!1}function y(w){let R=w.uniforms,I=0,N=16;for(let S=0,P=R.length;S<P;S++){let B=Array.isArray(R[S])?R[S]:[R[S]];for(let O=0,X=B.length;O<X;O++){let Z=B[O],z=Array.isArray(Z.value)?Z.value:[Z.value],q=Array.isArray(R[S])||Array.isArray(Z.value),$=I;for(let tt=0,dt=z.length;tt<dt;tt++){let st=z[tt],ot=b(st,q),Mt=I%N,Rt=Mt%ot.boundary,nt=Mt+Rt;I+=Rt,nt!==0&&N-nt<ot.storage&&(I+=N-nt),tt===0&&($=I),I+=ot.storage}let et=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new et((I-$)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=$}}let E=I%N;return E>0&&(I+=N-E),w.__size=I,w.__cache={},this}function b(w,R){let I={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(I.boundary=4,I.storage=4):w.isVector2?(I.boundary=8,I.storage=8):w.isVector3||w.isColor?(I.boundary=16,I.storage=12):w.isVector4?(I.boundary=16,I.storage=16):w.isMatrix3?(I.boundary=16,I.storage=48):w.isMatrix4?(I.boundary=16,I.storage=64):w.isTexture?ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(I.boundary=16,I.storage=w.byteLength):ve("WebGLRenderer: Unsupported uniform value type.",w),R===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function v(w){let R=w.target;R.removeEventListener("dispose",v),n.deleteBuffer(s[R.id]),delete s[R.id],delete o[R.id]}function M(){for(let w in s)n.deleteBuffer(s[w]);s={},o={}}return{bind:l,update:h,dispose:M}}var Qx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function ty(){return ci===null&&(ci=new Or(Qx,16,16,Wi,Nn),ci.name="DFG_LUT",ci.minFilter=gn,ci.magFilter=gn,ci.wrapS=Qn,ci.wrapT=Qn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var Nl=class{constructor(t={}){let{canvas:e=af(),context:i=null,depth:s=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:f=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:m=!1,outputBufferType:x=Mn}=t;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=l;let b=x,v=new Set([ja,Ka,$a]),M=new Set([Mn,Jn,sr,fs,qa,Za]),w=new Uint32Array(4),R=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,E=null,S=[],P=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,X=!1,Z=null,z=null,q=null,$=null;this._outputColorSpace=je;let et=0,tt=0,dt=null,st=-1,ot=null,Mt=new Ge,Rt=new Ge,nt=null,Y=new Se(0),yt=0,Et=e.width,Xt=e.height,At=1,kt=null,ne=null,Bt=new Ge(0,0,Et,Xt),Zt=new Ge(0,0,Et,Xt),Jt=!1,ht=new Bi,lt=new ba,gt=!1,Wt=!1,Tt=new Fe,se=new W,qt=new Ge,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Me(){return dt===null?At:1}let F=i;function vt(D,J){return e.getContext(D,J)}let H,K,Q,zt,St,Gt,C,A,j,xt,ut,Ut,Nt,mt,ft,Vt,ie,G,_t,Lt,Yt,$t,Kt;try{let D={alpha:!0,depth:s,stencil:o,antialias:h,premultipliedAlpha:u,preserveDrawingBuffer:f,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",U,!1),F===null){let J="webgl2";if(F=vt(J,D),F===null)throw vt(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(D){throw e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",U,!1),_e("WebGLRenderer: "+D.message),D}function de(){H=new u_(F),H.init(),Yt=new qx(F,H),K=new t_(F,H,t,Yt),Q=new Wx(F,H),K.reversedDepthBuffer&&m&&Q.buffers.depth.setReversed(!0),z=F.createFramebuffer(),q=F.createFramebuffer(),$=F.createFramebuffer(),zt=new p_(F),St=new Rx,Gt=new Yx(F,H,Q,St,K,Yt,zt),C=new h_(O),A=new dm(F),$t=new j0(F,A),j=new f_(F,A,zt,$t),xt=new g_(F,j,A,$t,zt),G=new m_(F,K,Gt),ft=new e_(St),ut=new Ix(O,C,H,K,$t,ft),Ut=new Kx(O,St),Nt=new Dx,mt=new zx(H),ie=new K0(O,C,Q,xt,y,u),Vt=new Xx(O,xt,K),Kt=new jx(F,zt,K,Q),_t=new Q0(F,H,zt),Lt=new d_(F,H,zt),zt.programs=ut.programs,O.capabilities=K,O.extensions=H,O.properties=St,O.renderLists=Nt,O.shadowMap=Vt,O.state=Q,O.info=zt}b!==Mn&&(B=new x_(b,e.width,e.height,h,s,o));let Ot=new Lh(O,F);this.xr=Ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let D=H.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=H.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(D){D===void 0||D===At||(At=D,this.setSize(Et,Xt,!1))},this.getSize=function(D){return D.set(Et,Xt)},this.setSize=function(D,J,pt=!0){if(Ot.isPresenting){ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=D,Xt=J,e.width=Math.floor(D*At),e.height=Math.floor(J*At),pt===!0&&(e.style.width=D+"px",e.style.height=J+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,D,J)},this.getDrawingBufferSize=function(D){return D.set(Et*At,Xt*At).floor()},this.setDrawingBufferSize=function(D,J,pt){Et=D,Xt=J,At=pt,e.width=Math.floor(D*pt),e.height=Math.floor(J*pt),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,D,J)},this.setEffects=function(D){if(b===Mn){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let J=0;J<D.length;J++)if(D[J].isOutputPass===!0){ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(Mt)},this.getViewport=function(D){return D.copy(Bt)},this.setViewport=function(D,J,pt,at){D.isVector4?Bt.set(D.x,D.y,D.z,D.w):Bt.set(D,J,pt,at),Q.viewport(Mt.copy(Bt).multiplyScalar(Me()).round())},this.getScissor=function(D){return D.copy(Zt)},this.setScissor=function(D,J,pt,at){D.isVector4?Zt.set(D.x,D.y,D.z,D.w):Zt.set(D,J,pt,at),Q.scissor(Rt.copy(Zt).multiplyScalar(Me()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(D){Q.setScissorTest(Jt=D)},this.setOpaqueSort=function(D){kt=D},this.setTransparentSort=function(D){ne=D},this.getClearColor=function(D){return D.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(D=!0,J=!0,pt=!0){let at=0;if(D){let rt=!1;if(dt!==null){let jt=dt.texture.format;rt=v.has(jt)}if(rt){let jt=dt.texture.type,ae=M.has(jt),Qt=ie.getClearColor(),Ct=ie.getClearAlpha(),fe=Qt.r,xe=Qt.g,Re=Qt.b;ae?(w[0]=fe,w[1]=xe,w[2]=Re,w[3]=Ct,F.clearBufferuiv(F.COLOR,0,w)):(R[0]=fe,R[1]=xe,R[2]=Re,R[3]=Ct,F.clearBufferiv(F.COLOR,0,R))}else at|=F.COLOR_BUFFER_BIT}J&&(at|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(at|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&F.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),Z=D},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",U,!1),B!==null&&B.dispose(),ie.dispose(),Nt.dispose(),mt.dispose(),Gt.dispose(),St.dispose(),C.dispose(),xt.dispose(),j.dispose(),$t.dispose(),Kt.dispose(),ut.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",ge),Ot.removeEventListener("sessionend",Ie),De.stop()};function we(D){D.preventDefault(),ph("WebGLRenderer: Context Lost."),X=!0}function oe(){ph("WebGLRenderer: Context Restored."),X=!1;let D=zt.autoReset,J=Vt.enabled,pt=Vt.autoUpdate,at=Vt.needsUpdate,rt=Vt.type;de(),zt.autoReset=D,Vt.enabled=J,Vt.autoUpdate=pt,Vt.needsUpdate=at,Vt.type=rt}function U(D){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function it(D){let J=D.target;J.removeEventListener("dispose",it),bt(J)}function bt(D){Ft(D),St.remove(D)}function Ft(D){let J=St.get(D).programs;J!==void 0&&(J.forEach(function(pt){ut.releaseProgram(pt)}),(D.isShaderMaterial||D.isNodeMaterial)&&ut.releaseShaderCache(D))}this.renderBufferDirect=function(D,J,pt,at,rt,jt){J===null&&(J=pe);let ae=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Qt=sc(D,J,pt,at,rt);Q.setMaterial(at,ae);let Ct=pt.index,fe=1;if(at.wireframe===!0){if(Ct=j.getWireframeAttribute(pt),Ct===void 0)return;fe=2}let xe=pt.drawRange,Re=pt.attributes.position,ce=xe.start*fe,Pe=(xe.start+xe.count)*fe;jt!==null&&(ce=Math.max(ce,jt.start*fe),Pe=Math.min(Pe,(jt.start+jt.count)*fe)),Ct!==null?(ce=Math.max(ce,0),Pe=Math.min(Pe,Ct.count)):Re!=null&&(ce=Math.max(ce,0),Pe=Math.min(Pe,Re.count));let r=Pe-ce;if(r<0||r===1/0)return;$t.setup(rt,at,Qt,pt,Ct);let a,c=_t;if(Ct!==null&&(a=A.get(Ct),c=Lt,c.setIndex(a)),rt.isMesh)at.wireframe===!0?(Q.setLineWidth(at.wireframeLinewidth*Me()),c.setMode(F.LINES)):c.setMode(F.TRIANGLES);else if(rt.isLine){let d=at.linewidth;d===void 0&&(d=1),Q.setLineWidth(d*Me()),rt.isLineSegments?c.setMode(F.LINES):rt.isLineLoop?c.setMode(F.LINE_LOOP):c.setMode(F.LINE_STRIP)}else rt.isPoints?c.setMode(F.POINTS):rt.isSprite&&c.setMode(F.TRIANGLES);if(rt.isBatchedMesh)if(H.get("WEBGL_multi_draw"))c.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let d=rt._multiDrawStarts,_=rt._multiDrawCounts,T=rt._multiDrawCount,L=Ct?A.get(Ct).bytesPerElement:1,V=St.get(at).currentProgram.getUniforms();for(let k=0;k<T;k++)V.setValue(F,"_gl_DrawID",k),c.render(d[k]/L,_[k])}else if(rt.isInstancedMesh)c.renderInstances(ce,r,rt.count);else if(pt.isInstancedBufferGeometry){let d=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,_=Math.min(pt.instanceCount,d);c.renderInstances(ce,r,_)}else c.render(ce,r)};function Ht(D,J,pt,at){Z!==null&&D.isNodeMaterial&&Z.setObject(at,D),gt===!0&&ft.setState(D,pt,!1),D.transparent===!0&&D.side===ln&&D.forceSinglePass===!1?(D.side=an,D.needsUpdate=!0,qe(D,J,at),D.side=oi,D.needsUpdate=!0,qe(D,J,at),D.side=ln):qe(D,J,at)}this.compile=function(D,J,pt=null){pt===null&&(pt=D),Z!==null&&Z.renderStart(D,J,pt),E=mt.get(pt),E.init(J),P.push(E),pt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(E.pushLight(rt),rt.castShadow&&E.pushShadow(rt))}),D!==pt&&D.traverseVisible(function(rt){rt.isLight&&rt.layers.test(J.layers)&&(E.pushLight(rt),rt.castShadow&&E.pushShadow(rt))}),E.setupLights(),Z!==null&&Z.updateLights(E.state.lightsArray),Wt=this.localClippingEnabled,gt=ft.init(this.clippingPlanes,Wt),gt===!0&&ft.setGlobalState(this.clippingPlanes,J),Z!==null&&Vt.render(E.state.shadowsArray,pt,J);let at=new Set;return D.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let jt=rt.material;if(jt)if(Array.isArray(jt))for(let ae=0;ae<jt.length;ae++){let Qt=jt[ae];Ht(Qt,pt,J,rt),at.add(Qt)}else Ht(jt,pt,J,rt),at.add(jt)}),E=P.pop(),Z!==null&&Z.renderEnd(),at},this.compileAsync=function(D,J,pt=null){let at=this.compile(D,J,pt);return new Promise(rt=>{function jt(){if(at.forEach(function(ae){let Ct=St.get(ae).currentProgram;(Ct===void 0||Ct.isReady())&&at.delete(ae)}),at.size===0){rt(D);return}setTimeout(jt,10)}H.get("KHR_parallel_shader_compile")!==null?jt():setTimeout(jt,10)})};let te=null;function ue(D){te&&te(D)}function ge(){De.stop()}function Ie(){De.start()}let De=new Vf;De.setAnimationLoop(ue),typeof self<"u"&&De.setContext(self),this.setAnimationLoop=function(D){te=D,Ot.setAnimationLoop(D),D===null?De.stop():De.start()},Ot.addEventListener("sessionstart",ge),Ot.addEventListener("sessionend",Ie),this.render=function(D,J){if(J!==void 0&&J.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Z!==null&&Z.renderStart(D,J);let pt=Ot.enabled===!0&&Ot.isPresenting===!0,at=B!==null&&(dt===null||pt)&&B.begin(O,dt);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(J),J=Ot.getCamera()),D.isScene===!0&&D.onBeforeRender(O,D,J,dt),E=mt.get(D,P.length),E.init(J),E.state.textureUnits=Gt.getTextureUnits(),P.push(E),Tt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?lt.setFromArrayCamera(J):ht.setFromProjectionMatrix(Tt,Un,J.reversedDepth),Wt=this.localClippingEnabled,gt=ft.init(this.clippingPlanes,Wt),N=Nt.get(D,S.length),N.init(),S.push(N),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let ae=O.xr.getDepthSensingMesh();ae!==null&&Ne(ae,J,-1/0,O.sortObjects)}Ne(D,J,0,O.sortObjects),N.finish(),Z!==null&&Z.updateLights(E.state.lightsArray),O.sortObjects===!0&&N.sort(kt,ne),me=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,me&&ie.addToRenderList(N,D),this.info.autoReset===!0&&this.info.reset(),gt===!0&&ft.beginShadows();let rt=E.state.shadowsArray;if(Vt.render(rt,D,J),gt===!0&&ft.endShadows(),(at&&B.hasRenderPass())===!1){let ae=N.opaque,Qt=N.transmissive;if(E.setupLights(),J.isArrayCamera){let Ct=J.cameras;if(Qt.length>0)for(let fe=0,xe=Ct.length;fe<xe;fe++){let Re=Ct[fe];kn(ae,Qt,D,Re)}me&&ie.render(D);for(let fe=0,xe=Ct.length;fe<xe;fe++){let Re=Ct[fe];Ye(N,D,Re,Re.viewport)}}else Qt.length>0&&kn(ae,Qt,D,J),me&&ie.render(D),Ye(N,D,J)}dt!==null&&tt===0&&(Gt.updateMultisampleRenderTarget(dt),Gt.updateRenderTargetMipmap(dt)),at&&B.end(O),D.isScene===!0&&D.onAfterRender(O,D,J),$t.resetDefaultState(),st=-1,ot=null,P.pop(),P.length>0?(E=P[P.length-1],Gt.setTextureUnits(E.state.textureUnits),gt===!0&&ft.setGlobalState(O.clippingPlanes,E.state.camera)):E=null,S.pop(),S.length>0?N=S[S.length-1]:N=null,Z!==null&&Z.renderEnd()};function Ne(D,J,pt,at){if(D.visible===!1)return;if(D.layers.test(J.layers)){if(D.isGroup)pt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(J);else if(D.isLight)E.pushLight(D),D.castShadow&&E.pushShadow(D);else if(D.isSprite){let ae=J.isArrayCamera?lt:ht;if(!D.frustumCulled||D.intersectsFrustum(ae)){at&&qt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Tt);let Qt=xt.update(D),Ct=D.material;Ct.visible&&N.push(D,Qt,Ct,pt,qt.z,null,J)}}else if(D.isMesh||D.isLine||D.isPoints){let ae=J.isArrayCamera?lt:ht;if(!D.frustumCulled||D.intersectsFrustum(ae)){let Qt=xt.update(D),Ct=D.material;if(at&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),qt.copy(D.boundingSphere.center)):(Qt.boundingSphere===null&&Qt.computeBoundingSphere(),qt.copy(Qt.boundingSphere.center)),qt.applyMatrix4(D.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ct)){let fe=Qt.groups;for(let xe=0,Re=fe.length;xe<Re;xe++){let ce=fe[xe],Pe=Ct[ce.materialIndex];Pe&&Pe.visible&&N.push(D,Qt,Pe,pt,qt.z,ce,J)}}else Ct.visible&&N.push(D,Qt,Ct,pt,qt.z,null,J)}}}let jt=D.children;for(let ae=0,Qt=jt.length;ae<Qt;ae++)Ne(jt[ae],J,pt,at)}function Ye(D,J,pt,at){let{opaque:rt,transmissive:jt,transparent:ae}=D;E.setupLightsView(pt),gt===!0&&ft.setGlobalState(O.clippingPlanes,pt),at&&Q.viewport(Mt.copy(at)),rt.length>0&&Gn(rt,J,pt),jt.length>0&&Gn(jt,J,pt),ae.length>0&&Gn(ae,J,pt),Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function kn(D,J,pt,at){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[at.id]===void 0){let ce=H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[at.id]=new on(1,1,{generateMipmaps:!0,type:ce?Nn:Mn,minFilter:us,samples:Math.max(4,K.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let jt=E.state.transmissionRenderTarget[at.id],ae=at.viewport||Mt;jt.setSize(ae.z*O.transmissionResolutionScale,ae.w*O.transmissionResolutionScale);let Qt=O.getRenderTarget(),Ct=O.getActiveCubeFace(),fe=O.getActiveMipmapLevel();O.setRenderTarget(jt),O.getClearColor(Y),yt=O.getClearAlpha(),yt<1&&O.setClearColor(16777215,.5),O.clear(),me&&ie.render(pt);let xe=O.toneMapping;O.toneMapping=ai;let Re=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),E.setupLightsView(at),gt===!0&&ft.setGlobalState(O.clippingPlanes,at),Gn(D,pt,at),Gt.updateMultisampleRenderTarget(jt),Gt.updateRenderTargetMipmap(jt),H.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let Pe=0,r=J.length;Pe<r;Pe++){let a=J[Pe],{object:c,geometry:d,material:_,group:T}=a;if(_.side===ln&&c.layers.test(at.layers)){let L=_.side;_.side=an,_.needsUpdate=!0,On(c,pt,at,d,_,T),_.side=L,_.needsUpdate=!0,ce=!0}}ce===!0&&(Gt.updateMultisampleRenderTarget(jt),Gt.updateRenderTargetMipmap(jt))}O.setRenderTarget(Qt,Ct,fe),O.setClearColor(Y,yt),Re!==void 0&&(at.viewport=Re),O.toneMapping=xe}function Gn(D,J,pt){let at=J.isScene===!0?J.overrideMaterial:null;for(let rt=0,jt=D.length;rt<jt;rt++){let ae=D[rt],{object:Qt,geometry:Ct,group:fe}=ae,xe=ae.material;xe.allowOverride===!0&&at!==null&&(xe=at),Qt.layers.test(pt.layers)&&On(Qt,J,pt,Ct,xe,fe)}}function On(D,J,pt,at,rt,jt){Z!==null&&rt.isNodeMaterial&&Z.setObject(D,rt),D.onBeforeRender(O,J,pt,at,rt,jt),D.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),rt.onBeforeRender(O,J,pt,at,D,jt),rt.transparent===!0&&rt.side===ln&&rt.forceSinglePass===!1?(rt.side=an,rt.needsUpdate=!0,O.renderBufferDirect(pt,J,at,rt,D,jt),rt.side=oi,rt.needsUpdate=!0,O.renderBufferDirect(pt,J,at,rt,D,jt),rt.side=ln):O.renderBufferDirect(pt,J,at,rt,D,jt),D.onAfterRender(O,J,pt,at,rt,jt)}function Ve(D){let J=0;for(let pt of D)pt.texture!==null&&J++;return J}function qe(D,J,pt){J.isScene!==!0&&(J=pe);let at=St.get(D),rt=E.state.lights,jt=E.state.shadowsArray,ae=rt.state.version,Qt=ut.getParameters(D,rt.state,jt,J,pt,E.state.lightProbeGridArray),Ct=ut.getProgramCacheKey(Qt),fe=at.programs;at.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?J.environment:null,at.fog=J.fog;let xe=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;at.envMap=C.get(D.envMap||at.environment,xe),at.envMapRotation=at.environment!==null&&D.envMap===null?J.environmentRotation:D.envMapRotation,fe===void 0&&(D.addEventListener("dispose",it),fe=new Map,at.programs=fe,at.programVariants=new Map);let Re=fe.get(Ct);if(Re!==void 0){if(at.currentProgram===Re&&at.lightsStateVersion===ae)return Ro(D,Qt),Re}else Qt.uniforms=ut.getUniforms(D),Z!==null&&D.isNodeMaterial&&Z.build(D,pt,Qt),D.onBeforeCompile(Qt,O),Re=ut.acquireProgram(Qt,Ct),fe.set(Ct,Re),at.uniforms=Qt.uniforms;let ce=at.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ce.clippingPlanes=ft.uniform),Ro(D,Qt),at.needsLights=oc(D),at.lightsStateVersion=ae,at.needsLights&&(ce.ambientLightColor.value=rt.state.ambient,ce.sunLights.value=rt.state.sun,ce.sunLightShadows.value=rt.state.sunShadow,ce.directionalLights.value=rt.state.directional,ce.directionalLightShadows.value=rt.state.directionalShadow,ce.spotLights.value=rt.state.spot,ce.spotLightShadows.value=rt.state.spotShadow,ce.rectAreaLights.value=rt.state.rectArea,ce.ltc_1.value=rt.state.rectAreaLTC1,ce.ltc_2.value=rt.state.rectAreaLTC2,ce.pointLights.value=rt.state.point,ce.pointLightShadows.value=rt.state.pointShadow,ce.hemisphereLights.value=rt.state.hemi,ce.sunShadowMatrix.value=rt.state.sunShadowMatrix,ce.sunShadowCascade.value=rt.state.sunShadowCascade,ce.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,ce.spotLightMatrix.value=rt.state.spotLightMatrix,ce.spotLightMap.value=rt.state.spotLightMap,ce.pointShadowMatrix.value=rt.state.pointShadowMatrix),at.numLightProbeGrids=Ve(E.state.lightProbeGridArray),at.currentProgram=Re,at.uniformsList=null,Re}function Ss(D,J,pt,at,rt){let jt=St.get(D),ae=jt.currentProgram.id+","+at+","+rt,Qt=jt.programVariants.get(ae);return Qt===void 0?(Qt=qe(D,J,pt),jt.programVariants.set(ae,Qt)):(jt.currentProgram=Qt,jt.uniformsList=null,jt.outputColorSpace=at,jt.toneMapping=rt),Qt}function pi(D){if(D.uniformsList===null){let J=D.currentProgram.getUniforms();D.uniformsList=rr.seqWithValue(J.seq,D.uniforms)}return D.uniformsList}function Ro(D,J){let pt=St.get(D);pt.outputColorSpace=J.outputColorSpace,pt.batching=J.batching,pt.batchingColor=J.batchingColor,pt.instancing=J.instancing,pt.instancingColor=J.instancingColor,pt.instancingMorph=J.instancingMorph,pt.skinning=J.skinning,pt.morphTargets=J.morphTargets,pt.morphNormals=J.morphNormals,pt.morphColors=J.morphColors,pt.morphTargetsCount=J.morphTargetsCount,pt.numClippingPlanes=J.numClippingPlanes,pt.numIntersection=J.numClipIntersection,pt.vertexAlphas=J.vertexAlphas,pt.vertexTangents=J.vertexTangents,pt.toneMapping=J.toneMapping}function sc(D,J,pt,at,rt){J.isScene!==!0&&(J=pe),Gt.resetTextureUnits();let jt=J.fog,ae=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?J.environment:null,Qt=dt===null?O.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Le.workingColorSpace,Ct=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,fe=C.get(at.envMap||ae,Ct),xe=at.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Re=!!pt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ce=!!pt.morphAttributes.position,Pe=!!pt.morphAttributes.normal,r=!!pt.morphAttributes.color,a=ai;at.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(a=O.toneMapping);let c=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,d=c!==void 0?c.length:0,_=St.get(at),T=E.state.lights;if(gt===!0&&(Wt===!0||D!==ot)){let le=D===ot&&at.id===st;ft.setState(at,D,le)}let L=!1,V=!1;at.version===_.__version?_.needsLights&&_.lightsStateVersion!==T.state.version||rt.isBatchedMesh&&_.batching===!1||!rt.isBatchedMesh&&_.batching===!0||rt.isBatchedMesh&&_.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&_.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&_.instancing===!1||!rt.isInstancedMesh&&_.instancing===!0||rt.isSkinnedMesh&&_.skinning===!1||!rt.isSkinnedMesh&&_.skinning===!0||rt.isInstancedMesh&&_.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&_.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&_.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&_.instancingMorph===!1&&rt.morphTexture!==null||_.envMap!==fe||at.fog===!0&&_.fog!==jt||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==ft.numPlanes||_.numIntersection!==ft.numIntersection)||_.vertexAlphas!==xe||_.vertexTangents!==Re||_.morphTargets!==ce||_.morphNormals!==Pe||_.morphColors!==r||_.morphTargetsCount!==d||_.numLightProbeGrids!==Ve(E.state.lightProbeGridArray)?L=!0:(_.outputColorSpace!==Qt||_.toneMapping!==a)&&(V=!0):(L=!0,_.__version=at.version);let k=_.currentProgram;(L===!0||V===!0)&&(k=V===!0?Ss(at,J,rt,Qt,a):qe(at,J,rt),Z&&at.isNodeMaterial&&Z.onUpdateProgram(at,k,_));let ct=!1,Dt=!1,wt=!1,It=k.getUniforms(),re=_.uniforms;if(Q.useProgram(k.program)&&(ct=!0,Dt=!0,wt=!0),at.id!==st&&(st=at.id,Dt=!0),ct||ot!==D){Q.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),It.setValue(F,"projectionMatrix",D.projectionMatrix),It.setValue(F,"viewMatrix",D.matrixWorldInverse);let Te=It.map.cameraPosition;Te!==void 0&&Te.setValue(F,se.setFromMatrixPosition(D.matrixWorld)),K.logarithmicDepthBuffer&&It.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&It.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),ot!==D&&(ot=D,Dt=!0,wt=!0)}if(_.needsLights&&(T.state.sunShadowMap.length>0&&It.setValue(F,"sunShadowMap",T.state.sunShadowMap,Gt),T.state.directionalShadowMap.length>0&&It.setValue(F,"directionalShadowMap",T.state.directionalShadowMap,Gt),T.state.spotShadowMap.length>0&&It.setValue(F,"spotShadowMap",T.state.spotShadowMap,Gt),T.state.pointShadowMap.length>0&&It.setValue(F,"pointShadowMap",T.state.pointShadowMap,Gt)),rt.isSkinnedMesh){It.setOptional(F,rt,"bindMatrix"),It.setOptional(F,rt,"bindMatrixInverse");let le=rt.skeleton;le&&(le.boneTexture===null&&le.computeBoneTexture(),It.setValue(F,"boneTexture",le.boneTexture,Gt))}rt.isBatchedMesh&&(It.setOptional(F,rt,"batchingTexture"),It.setValue(F,"batchingTexture",rt._matricesTexture,Gt),It.setOptional(F,rt,"batchingIdTexture"),It.setValue(F,"batchingIdTexture",rt._indirectTexture,Gt),It.setOptional(F,rt,"batchingColorTexture"),rt._colorsTexture!==null&&It.setValue(F,"batchingColorTexture",rt._colorsTexture,Gt));let ye=pt.morphAttributes;if((ye.position!==void 0||ye.normal!==void 0||ye.color!==void 0)&&G.update(rt,pt,k),(Dt||_.receiveShadow!==rt.receiveShadow)&&(_.receiveShadow=rt.receiveShadow,It.setValue(F,"receiveShadow",rt.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&J.environment!==null&&(re.envMapIntensity.value=J.environmentIntensity),re.dfgLUT!==void 0&&(re.dfgLUT.value=ty()),Dt){if(It.setValue(F,"toneMappingExposure",O.toneMappingExposure),_.needsLights&&rc(re,wt),jt&&at.fog===!0&&Ut.refreshFogUniforms(re,jt),Ut.refreshMaterialUniforms(re,at,At,Xt,E.state.transmissionRenderTarget[D.id]),_.needsLights&&_.numLightProbeGrids>0){let le=I,Te=0;for(let Xe of E.state.lightProbeGridArray)Xe.texture!==null&&(le.textures[Te]=Xe.texture,le.min[Te]=Xe.boundingBox.min,le.max[Te]=Xe.boundingBox.max,le.resolution[Te]=Xe.resolution,le.intensity[Te]=Xe.intensity,Te++);for(let Xe in le)le[Xe].length=Te;re.probesSH.value=le.textures,re.probesMin.value=le.min,re.probesMax.value=le.max,re.probesResolution.value=le.resolution,re.probesIntensity.value=le.intensity}rr.upload(F,pi(_),re,Gt)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(rr.upload(F,pi(_),re,Gt),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&It.setValue(F,"center",rt.center),It.setValue(F,"modelViewMatrix",rt.modelViewMatrix),It.setValue(F,"normalMatrix",rt.normalMatrix),It.setValue(F,"modelMatrix",rt.matrixWorld),at.uniformsGroups!==void 0){let le=at.uniformsGroups;for(let Te=0,Xe=le.length;Te<Xe;Te++){let wn=le[Te];Kt.update(wn,k),Kt.bind(wn,k)}}return k}function rc(D,J){D.ambientLightColor.needsUpdate=J,D.sunLights.needsUpdate=J,D.sunLightShadows.needsUpdate=J,D.directionalLights.needsUpdate=J,D.directionalLightShadows.needsUpdate=J,D.pointLights.needsUpdate=J,D.pointLightShadows.needsUpdate=J,D.spotLights.needsUpdate=J,D.spotLightShadows.needsUpdate=J,D.rectAreaLights.needsUpdate=J,D.hemisphereLights.needsUpdate=J}function oc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return dt},this.setRenderTargetTextures=function(D,J,pt){let at=St.get(D);at.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),St.get(D.texture).__webglTexture=J,St.get(D.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:pt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,J){let pt=St.get(D);pt.__webglFramebuffer=J,pt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(D,J=0,pt=0){dt=D,et=J,tt=pt;let at=null,rt=!1,jt=!1;if(D){let Qt=St.get(D);if(Qt.__useDefaultFramebuffer!==void 0){Q.bindFramebuffer(F.FRAMEBUFFER,Qt.__webglFramebuffer),Mt.copy(D.viewport),Rt.copy(D.scissor),nt=D.scissorTest,Q.viewport(Mt),Q.scissor(Rt),Q.setScissorTest(nt),st=-1;return}else if(Qt.__webglFramebuffer===void 0)Gt.setupRenderTarget(D);else if(Qt.__hasExternalTextures)Gt.rebindTextures(D,St.get(D.texture).__webglTexture,St.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let xe=D.depthTexture;if(Qt.__boundDepthTexture!==xe){if(xe!==null&&St.has(xe)&&(D.width!==xe.image.width||D.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(D)}}let Ct=D.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(jt=!0);let fe=St.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(fe[J])?at=fe[J][pt]:at=fe[J],rt=!0):D.samples>0&&Gt.useMultisampledRTT(D)===!1?at=St.get(D).__webglMultisampledFramebuffer:Array.isArray(fe)?at=fe[pt]:at=fe,Mt.copy(D.viewport),Rt.copy(D.scissor),nt=D.scissorTest}else Mt.copy(Bt).multiplyScalar(At).round(),Rt.copy(Zt).multiplyScalar(At).round(),nt=Jt;if(pt!==0&&(at=z),Q.bindFramebuffer(F.FRAMEBUFFER,at)&&Q.drawBuffers(D,at),Q.viewport(Mt),Q.scissor(Rt),Q.setScissorTest(nt),rt){let Qt=St.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+J,Qt.__webglTexture,pt)}else if(jt){let Qt=J;for(let Ct=0;Ct<D.textures.length;Ct++){let fe=St.get(D.textures[Ct]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ct,fe.__webglTexture,pt,Qt)}}else if(D!==null&&pt!==0){let Qt=St.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qt.__webglTexture,pt)}st=-1};function Lo(D){let J=St.get(D);return(J.__readFormat!==D.format||J.__readType!==D.type)&&(J.__readFormat=D.format,J.__readType=D.type,J.__formatReadable=K.textureFormatReadable(D.format),J.__typeReadable=K.textureTypeReadable(D.type)),J}this.readRenderTargetPixels=function(D,J,pt,at,rt,jt,ae,Qt=0){if(!(D&&D.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ae!==void 0&&(Ct=Ct[ae]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct){let fe=Q.getBoundFramebuffer(F.READ_FRAMEBUFFER);Q.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);try{let xe=D.textures[Qt],Re=xe.format,ce=xe.type;D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Qt);let Pe=Lo(xe);if(Pe.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=D.width-at&&pt>=0&&pt<=D.height-rt&&F.readPixels(J,pt,at,rt,Yt.convert(Re),Yt.convert(ce),jt)}finally{Q.bindFramebuffer(F.READ_FRAMEBUFFER,fe)}}},this.readRenderTargetPixelsAsync=async function(D,J,pt,at,rt,jt,ae,Qt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=St.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ae!==void 0&&(Ct=Ct[ae]),Array.isArray(Ct)&&(Ct=Ct[0]),Ct)if(J>=0&&J<=D.width-at&&pt>=0&&pt<=D.height-rt){let fe=Q.getBoundFramebuffer(F.READ_FRAMEBUFFER);Q.bindFramebuffer(F.READ_FRAMEBUFFER,Ct);let xe=D.textures[Qt],Re=xe.format,ce=xe.type;D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Qt);let Pe=Lo(xe);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let r=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,r),F.bufferData(F.PIXEL_PACK_BUFFER,jt.byteLength,F.STREAM_READ),F.readPixels(J,pt,at,rt,Yt.convert(Re),Yt.convert(ce),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Q.bindFramebuffer(F.READ_FRAMEBUFFER,fe);let a=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cf(F,a,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,r),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,jt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(r),F.deleteSync(a),jt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,J=null,pt=0){let at=Math.pow(2,-pt),rt=Math.floor(D.image.width*at),jt=Math.floor(D.image.height*at),ae=J!==null?J.x:0,Qt=J!==null?J.y:0;Gt.setTexture2D(D,0),Q.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,pt,0,0,ae,Qt,rt,jt),Q.unbindTexture()},this.copyTextureToTexture=function(D,J,pt=null,at=null,rt=0,jt=0){let ae,Qt,Ct,fe,xe,Re,ce,Pe,r,a=D.isCompressedTexture?D.mipmaps[jt]:D.image;if(pt!==null)ae=pt.max.x-pt.min.x,Qt=pt.max.y-pt.min.y,Ct=pt.isBox3?pt.max.z-pt.min.z:1,fe=pt.min.x,xe=pt.min.y,Re=pt.isBox3?pt.min.z:0;else{let It=Math.pow(2,-rt);ae=Math.floor(D.width*It),Qt=Math.floor(D.height*It),D.isDataArrayTexture?Ct=a.depth:D.isData3DTexture?Ct=Math.floor(a.depth*It):Ct=1,fe=0,xe=0,Re=0}at!==null?(ce=at.x,Pe=at.y,r=at.z):(ce=0,Pe=0,r=0);let c=Yt.convert(J.format),d=Yt.convert(J.type),_;J.isData3DTexture?(Gt.setTexture3D(J,0),_=F.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Gt.setTexture2DArray(J,0),_=F.TEXTURE_2D_ARRAY):(Gt.setTexture2D(J,0),_=F.TEXTURE_2D),Q.activeTexture(F.TEXTURE0),Q.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,J.flipY),Q.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),Q.pixelStorei(F.UNPACK_ALIGNMENT,J.unpackAlignment);let T=Q.getParameter(F.UNPACK_ROW_LENGTH),L=Q.getParameter(F.UNPACK_IMAGE_HEIGHT),V=Q.getParameter(F.UNPACK_SKIP_PIXELS),k=Q.getParameter(F.UNPACK_SKIP_ROWS),ct=Q.getParameter(F.UNPACK_SKIP_IMAGES);Q.pixelStorei(F.UNPACK_ROW_LENGTH,a.width),Q.pixelStorei(F.UNPACK_IMAGE_HEIGHT,a.height),Q.pixelStorei(F.UNPACK_SKIP_PIXELS,fe),Q.pixelStorei(F.UNPACK_SKIP_ROWS,xe),Q.pixelStorei(F.UNPACK_SKIP_IMAGES,Re);let Dt=D.isDataArrayTexture||D.isData3DTexture,wt=J.isDataArrayTexture||J.isData3DTexture;if(D.isDepthTexture){let It=St.get(D),re=St.get(J),ye=St.get(It.__renderTarget),le=St.get(re.__renderTarget);Q.bindFramebuffer(F.READ_FRAMEBUFFER,ye.__webglFramebuffer),Q.bindFramebuffer(F.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let Te=0;Te<Ct;Te++)Dt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(D).__webglTexture,rt,Re+Te),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,St.get(J).__webglTexture,jt,r+Te)),F.blitFramebuffer(fe,xe,fe+ae,xe+Qt,ce,Pe,ce+ae,Pe+Qt,F.DEPTH_BUFFER_BIT,F.NEAREST);Q.bindFramebuffer(F.READ_FRAMEBUFFER,null),Q.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(rt!==0||D.isRenderTargetTexture||St.has(D)){let It=St.get(D),re=St.get(J);Q.bindFramebuffer(F.READ_FRAMEBUFFER,q),Q.bindFramebuffer(F.DRAW_FRAMEBUFFER,$);for(let ye=0;ye<Ct;ye++)Dt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,It.__webglTexture,rt,Re+ye):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,It.__webglTexture,rt),wt?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,re.__webglTexture,jt,r+ye):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,re.__webglTexture,jt),rt!==0?F.blitFramebuffer(fe,xe,fe+ae,xe+Qt,ce,Pe,ce+ae,Pe+Qt,F.COLOR_BUFFER_BIT,F.NEAREST):wt?F.copyTexSubImage3D(_,jt,ce,Pe,r+ye,fe,xe,ae,Qt):F.copyTexSubImage2D(_,jt,ce,Pe,fe,xe,ae,Qt);Q.bindFramebuffer(F.READ_FRAMEBUFFER,null),Q.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else wt?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(_,jt,ce,Pe,r,ae,Qt,Ct,c,d,a.data):J.isCompressedArrayTexture?F.compressedTexSubImage3D(_,jt,ce,Pe,r,a.width,a.height,Ct,c,a.data):F.texSubImage3D(_,jt,ce,Pe,r,ae,Qt,Ct,c,d,a):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,jt,ce,Pe,ae,Qt,c,d,a.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,jt,ce,Pe,a.width,a.height,c,a.data):F.texSubImage2D(F.TEXTURE_2D,jt,ce,Pe,ae,Qt,c,d,a);Q.pixelStorei(F.UNPACK_ROW_LENGTH,T),Q.pixelStorei(F.UNPACK_IMAGE_HEIGHT,L),Q.pixelStorei(F.UNPACK_SKIP_PIXELS,V),Q.pixelStorei(F.UNPACK_SKIP_ROWS,k),Q.pixelStorei(F.UNPACK_SKIP_IMAGES,ct),jt===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&F.generateMipmap(_),Q.unbindTexture()},this.initRenderTarget=function(D){St.get(D).__webglFramebuffer===void 0&&Gt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Gt.setTextureCube(D,0):D.isData3DTexture?Gt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Gt.setTexture2DArray(D,0):Gt.setTexture2D(D,0),Q.unbindTexture()},this.resetState=function(){et=0,tt=0,dt=null,Q.reset(),$t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var Qf={type:"change"},Nh={type:"start"},ed={type:"end"},Bl=new ss,td=new pn,ey=Math.cos(70*Cl.DEG2RAD),en=new W,bn=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Dh=1e-6,zl=class extends so{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.target=new W,this.cursor=new W,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Hi.ROTATE,TWO:Hi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new W,this._lastQuaternion=new _n,this._lastTargetPosition=new W,this._quat=new _n().setFromUnitVectors(t.up,new W(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new er,this._sphericalDelta=new er,this._scale=1,this._panOffset=new W,this._rotateStart=new Pt,this._rotateEnd=new Pt,this._rotateDelta=new Pt,this._panStart=new Pt,this._panEnd=new Pt,this._panDelta=new Pt,this._dollyStart=new Pt,this._dollyEnd=new Pt,this._dollyDelta=new Pt,this._dollyDirection=new W,this._mouse=new Pt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=iy.bind(this),this._onPointerDown=ny.bind(this),this._onPointerUp=sy.bind(this),this._onContextMenu=uy.bind(this),this._onMouseWheel=ay.bind(this),this._onKeyDown=ly.bind(this),this._onTouchStart=cy.bind(this),this._onTouchMove=hy.bind(this),this._onMouseDown=ry.bind(this),this._onMouseMove=oy.bind(this),this._interceptControlDown=fy.bind(this),this._interceptControlUp=dy.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ue.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Qf),this.update(),this.state=Ue.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;en.copy(e).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=bn:i>Math.PI&&(i-=bn),s<-Math.PI?s+=bn:s>Math.PI&&(s-=bn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let l=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=l!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),e.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let l=null;if(this.object.isPerspectiveCamera){let h=en.length();l=this._clampDistance(h*this._scale);let u=h-l;this.object.position.addScaledVector(this._dollyDirection,u),this.object.updateMatrixWorld(),o=!!u}else if(this.object.isOrthographicCamera){let h=new W(this._mouse.x,this._mouse.y,0);h.unproject(this.object);let u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=u!==this.object.zoom;let f=new W(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(h),this.object.updateMatrixWorld(),l=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;l!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(l).add(this.object.position):(Bl.origin.copy(this.object.position),Bl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bl.direction))<ey?this.object.lookAt(this.target):(td.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bl.intersectPlane(td,this.target))))}else if(this.object.isOrthographicCamera){let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),l!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>Dh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Dh||this._lastTargetPosition.distanceToSquared(this.target)>Dh?(this.dispatchEvent(Qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?bn/60*this.autoRotateSpeed*t:bn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){en.setFromMatrixColumn(e,0),en.multiplyScalar(-t),this._panOffset.add(en)}_panUp(t,e){this.screenSpacePanning===!0?en.setFromMatrixColumn(e,1):(en.setFromMatrixColumn(e,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(t),this._panOffset.add(en)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;en.copy(s).sub(this.target);let o=en.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/i.clientHeight,this.object.matrix),this._panUp(2*e*o/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,o=e-i.top,l=i.width,h=i.height;this._mouse.x=s/l*2-1,this._mouse.y=-(o/h)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-bn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),o=.5*(t.pageY+i.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(bn*this._rotateDelta.x/e.clientHeight),this._rotateUp(bn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let l=(t.pageX+e.x)*.5,h=(t.pageY+e.y)*.5;this._updateZoomParameters(l,h)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Pt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function ny(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function iy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function sy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ed),this.state=Ue.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function ry(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ue.DOLLY;break;case Vi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ue.ROTATE}break;case Vi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Nh)}function oy(n){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ay(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(n.preventDefault(),this.dispatchEvent(Nh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ed))}function ly(n){this.enabled!==!1&&this._handleKeyDown(n)}function cy(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Hi.ROTATE:if(this.enableRotate===!1){this.state=Ue.NONE;break}this._handleTouchStartRotate(n),this.state=Ue.TOUCH_ROTATE;break;case Hi.PAN:if(this.enablePan===!1){this.state=Ue.NONE;break}this._handleTouchStartPan(n),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case Hi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ue.TOUCH_DOLLY_PAN;break;case Hi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Nh)}function hy(n){switch(this._trackPointer(n),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ue.NONE}}function uy(n){this.enabled!==!1&&n.preventDefault()}function fy(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function dy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var kl=class{constructor(t=.1,e=6){this.maxEdgeLength=t,this.maxIterations=e}modify(t){t.index!==null&&(t=t.toNonIndexed());let e=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,s=new W,o=new W,l=new W,h=new W,u=[s,o,l,h],f=new W,p=new W,g=new W,m=new W,x=[f,p,g,m],y=new Se,b=new Se,v=new Se,M=new Se,w=[y,b,v,M],R=new Pt,I=new Pt,N=new Pt,E=new Pt,S=[R,I,N,E],P=new Pt,B=new Pt,O=new Pt,X=new Pt,Z=[P,B,O,X],z=t.attributes,q=z.normal!==void 0,$=z.color!==void 0,et=z.uv!==void 0,tt=z.uv1!==void 0,dt=z.position.array,st=q?z.normal.array:null,ot=$?z.color.array:null,Mt=et?z.uv.array:null,Rt=tt?z.uv1.array:null,nt=dt,Y=st,yt=ot,Et=Mt,Xt=Rt,At=0,kt=!0;function ne(Zt,Jt,ht){let lt=u[Zt],gt=u[Jt],Wt=u[ht];if(nt.push(lt.x,lt.y,lt.z),nt.push(gt.x,gt.y,gt.z),nt.push(Wt.x,Wt.y,Wt.z),q){let Tt=x[Zt],se=x[Jt],qt=x[ht];Y.push(Tt.x,Tt.y,Tt.z),Y.push(se.x,se.y,se.z),Y.push(qt.x,qt.y,qt.z)}if($){let Tt=w[Zt],se=w[Jt],qt=w[ht];yt.push(Tt.r,Tt.g,Tt.b),yt.push(se.r,se.g,se.b),yt.push(qt.r,qt.g,qt.b)}if(et){let Tt=S[Zt],se=S[Jt],qt=S[ht];Et.push(Tt.x,Tt.y),Et.push(se.x,se.y),Et.push(qt.x,qt.y)}if(tt){let Tt=Z[Zt],se=Z[Jt],qt=Z[ht];Xt.push(Tt.x,Tt.y),Xt.push(se.x,se.y),Xt.push(qt.x,qt.y)}}for(;kt&&At<e;){At++,kt=!1,dt=nt,nt=[],q&&(st=Y,Y=[]),$&&(ot=yt,yt=[]),et&&(Mt=Et,Et=[]),tt&&(Rt=Xt,Xt=[]);for(let Zt=0,Jt=0,ht=dt.length;Zt<ht;Zt+=9,Jt+=6){s.fromArray(dt,Zt+0),o.fromArray(dt,Zt+3),l.fromArray(dt,Zt+6),q&&(f.fromArray(st,Zt+0),p.fromArray(st,Zt+3),g.fromArray(st,Zt+6)),$&&(y.fromArray(ot,Zt+0),b.fromArray(ot,Zt+3),v.fromArray(ot,Zt+6)),et&&(R.fromArray(Mt,Jt+0),I.fromArray(Mt,Jt+2),N.fromArray(Mt,Jt+4)),tt&&(P.fromArray(Rt,Jt+0),B.fromArray(Rt,Jt+2),O.fromArray(Rt,Jt+4));let lt=s.distanceToSquared(o),gt=o.distanceToSquared(l),Wt=s.distanceToSquared(l);lt>i||gt>i||Wt>i?(kt=!0,lt>=gt&&lt>=Wt?(h.lerpVectors(s,o,.5),q&&m.lerpVectors(f,p,.5),$&&M.lerpColors(y,b,.5),et&&E.lerpVectors(R,I,.5),tt&&X.lerpVectors(P,B,.5),ne(0,3,2),ne(3,1,2)):gt>=lt&&gt>=Wt?(h.lerpVectors(o,l,.5),q&&m.lerpVectors(p,g,.5),$&&M.lerpColors(b,v,.5),et&&E.lerpVectors(I,N,.5),tt&&X.lerpVectors(B,O,.5),ne(0,1,3),ne(3,2,0)):(h.lerpVectors(s,l,.5),q&&m.lerpVectors(f,g,.5),$&&M.lerpColors(y,v,.5),et&&E.lerpVectors(R,N,.5),tt&&X.lerpVectors(P,O,.5),ne(0,1,3),ne(3,1,2))):ne(0,1,2)}}let Bt=new $e;return Bt.setAttribute("position",new be(nt,3)),q&&Bt.setAttribute("normal",new be(Y,3)),$&&Bt.setAttribute("color",new be(yt,3)),et&&Bt.setAttribute("uv",new be(Et,2)),tt&&Bt.setAttribute("uv1",new be(Xt,2)),Bt}};var py=new Float64Array(1),ib=new Int32Array(py.buffer);function nd(n,t=Math.PI/3,e=1e-4){e=Math.max(e,Number.EPSILON);let i=n.index?n.toNonIndexed():n,s=i.attributes.position,o=s.count,l;if(s.isBufferAttribute===!0&&s.itemSize===3&&s.normalized===!1)l=s.array;else{l=new Float64Array(o*3);for(let N=0;N<o;N++)l[3*N+0]=s.getX(N),l[3*N+1]=s.getY(N),l[3*N+2]=s.getZ(N)}let h=Math.cos(t),u=(1+1e-10)/e,f=o/3,p=new Float64Array(f*3);for(let N=0;N<f;N++){let E=9*N,S=l[E+0],P=l[E+1],B=l[E+2],O=l[E+3],X=l[E+4],Z=l[E+5],z=l[E+6],q=l[E+7],$=l[E+8],et=z-O,tt=q-X,dt=$-Z,st=S-O,ot=P-X,Mt=B-Z,Rt=tt*Mt-dt*ot,nt=dt*st-et*Mt,Y=et*ot-tt*st,yt=1/(Math.sqrt(Rt*Rt+nt*nt+Y*Y)||1);p[3*N+0]=Rt*yt,p[3*N+1]=nt*yt,p[3*N+2]=Y*yt}let g=new Int32Array(o),m=new Float64Array(o*3),x=1;for(;x<o*2;)x<<=1;let y=x-1,b=new Int32Array(x),v=0;for(let N=0;N<o;N++){let E=3*N,S=Math.trunc(l[E+0]*u),P=Math.trunc(l[E+1]*u),B=Math.trunc(l[E+2]*u),O=(Math.imul(S,73856093)^Math.imul(P,19349663)^Math.imul(B,83492791))&y;for(;;){let X=b[O];if(X===0){let z=3*v;m[z+0]=S,m[z+1]=P,m[z+2]=B,b[O]=v+1,g[N]=v++;break}let Z=3*(X-1);if(m[Z+0]===S&&m[Z+1]===P&&m[Z+2]===B){g[N]=X-1;break}O=O+1&y}}let M=new Int32Array(v+1);for(let N=0;N<o;N++)M[g[N]+1]++;for(let N=0;N<v;N++)M[N+1]+=M[N];let w=new Int32Array(o),R=M.slice(0,v);for(let N=0;N<f;N++){let E=3*N;w[R[g[E+0]]++]=N,w[R[g[E+1]]++]=N,w[R[g[E+2]]++]=N}let I=new Float32Array(o*3);for(let N=0;N<f;N++){let E=3*N,S=p[E+0],P=p[E+1],B=p[E+2];for(let O=0;O<3;O++){let X=E+O,Z=g[X],z=0,q=0,$=0;for(let tt=M[Z],dt=M[Z+1];tt<dt;tt++){let st=3*w[tt],ot=p[st+0],Mt=p[st+1],Rt=p[st+2];S*ot+P*Mt+B*Rt>h&&(z+=ot,q+=Mt,$+=Rt)}let et=1/(Math.sqrt(z*z+q*q+$*$)||1);I[3*X+0]=z*et,I[3*X+1]=q*et,I[3*X+2]=$*et}}return i.setAttribute("normal",new mn(I,3,!1)),i}var nn=Do(vo());function Hl(n){return()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var So=(n=2048,t=656)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e};function hr(n,t,e,i,s,o=.35,l=8,h=1,u=1){let f=s()*6.28,p=Array.from({length:l},(m,x)=>{let y=f+x/l*Math.PI*2,b=i*(1-o+s()*o*2);return[t+Math.cos(y)*b*h,e+Math.sin(y)*b*u]});n.beginPath();let g=(m,x)=>[(m[0]+x[0])/2,(m[1]+x[1])/2];n.moveTo(...g(p[l-1],p[0]));for(let m=0;m<l;m++)n.quadraticCurveTo(...p[m],...g(p[m],p[(m+1)%l]));n.closePath()}function Mo(n,t,e,i,s,o,l,h=1){n.fillStyle=i,n.fillRect(0,0,t,e);for(let p=0;p<9;p++){let g=n.createLinearGradient(0,l()*e,0,l()*e);g.addColorStop(0,"transparent"),g.addColorStop(.5,p%2?o:s),g.addColorStop(1,"transparent"),n.globalAlpha=.16,n.fillStyle=g,n.fillRect(0,0,t,e)}let u=t*(.2+l()*.6),f=e*(.2+l()*.6);for(let p=-20;p<e+20;p+=(3+l()*6)/h){n.globalAlpha=.05+l()*.22,n.strokeStyle=l()>.3?s:o,n.lineWidth=.6+l()*1.8,n.beginPath();let g=.002+l()*.001,m=l()*.5;for(let x=0;x<=t;x+=32){let y=(p-f)/90,b=Math.exp(-((x-u)**2)/9e4)*Math.exp(-y*y)*Math.sign(y||1)*26,v=p+Math.sin(x*g+p*.012+m)*9+b;x?n.lineTo(x,v):n.moveTo(x,v)}n.stroke()}n.globalAlpha=.22,n.fillStyle=s;for(let p=0;p<t*e/5200;p++)n.fillRect(l()*t,l()*e,7+l()*22,1);n.globalAlpha=1}function ms(n,t,e,i=.035){n.fillStyle=t,n.fillRect(0,0,2048,656);for(let s=0;s<900;s++)n.globalAlpha=e()*i,n.fillStyle=e()>.5?"#fff":"#6b5a4a",n.fillRect(e()*2048-100,e()*656,80+e()*420,1+e()*2);n.globalAlpha=1}function cr(n,t,e,i=2600){let s=[];for(let o=0;o<i;o++){let l=n()*2128-40,h=n()*736-40,u=t*(.82+n()*.36);s.every(f=>Math.hypot(f[0]-l,f[1]-h)>(f[2]+u)/2)&&s.push([l,h,u])}s.forEach((o,l)=>e(...o,l))}function id(n,t,e,i){cr(n,t,(s,o,l)=>{let h=l*.37,u=n()*6.28,f=2+(n()*2|0);i&&i(s,o,h);for(let p=0;p<f;p++){let g=u+p*6.28/f,m=6.28/f*(.55+n()*.22),x=[];for(let y=0;y<=7;y++){let b=g+m*y/7,v=h*(.93+n()*.16);x.push([s+Math.cos(b)*v*1.12,o+Math.sin(b)*v,h*(.34+.24*Math.sin(Math.PI*y/7)+n()*.08)])}e(x)}})}var Vl=n=>t=>t.forEach((e,i)=>{if(!i)return;let s=t[i-1];n.lineWidth=(e[2]+s[2])/2,n.beginPath(),n.moveTo(s[0],s[1]),n.lineTo(e[0],e[1]),n.stroke()});function ad(n,t,e,i,s,o,l,h="rgba(60,85,66,.35)"){n.save(),n.translate(t,e),n.rotate(i);let u=n.createLinearGradient(0,-o,0,o);u.addColorStop(0,l[0]),u.addColorStop(.5,l[1]),u.addColorStop(.52,l[2]),u.addColorStop(1,l[1]),n.fillStyle=u,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(s*.2,-o*1.25,s*.85,-o*1.1,s,0),n.bezierCurveTo(s*.85,o*1.1,s*.2,o*1.25,0,0),n.fill(),n.strokeStyle=h,n.lineWidth=2,n.beginPath(),n.moveTo(0,0),n.lineTo(s*.93,0),n.stroke(),n.lineWidth=1;for(let f=1;f<5;f++)for(let p of[-1,1])n.beginPath(),n.moveTo(s*f*.18,0),n.lineTo(s*(f*.18+.16),p*o*.62),n.stroke();n.restore()}function my(n,t,e,i,s,o,l=1){let h=[["#A9C0AE","#8FAC97","#7C9A86"],["#C2D2C4","#A8BEAE","#93AC9B"],["#8CA795","#738F7E","#64806F"]],u=t,f=e,p=i;n.lineCap="round";let g=[];for(let m=0;m<s;m++){let x=u+Math.cos(p)*46*l,y=f+Math.sin(p)*46*l;n.strokeStyle="#7E8B6E",n.lineWidth=(5-3*m/s)*l,n.beginPath(),n.moveTo(u,f),n.lineTo(x,y),n.stroke();for(let b of[-1,1])g.push([x,y,p+b*(.85+o()*.35),(76-m*3)*l*(.85+o()*.3),(30-m)*l,h[o()*3|0]]);u=x,f=y,p+=(o()-.5)*.28}g.push([u,f,p,66*l,25*l,h[1]]),g.forEach(m=>ad(n,...m))}function sd(n,t,e,i,s,o,l,h,u="rgba(120,60,60,.25)"){let f=h()*6;for(let p=0;p<2;p++)for(let g=0;g<s;g++){n.save(),n.translate(t,e),n.rotate(f+(g+p*.5)*6.283/s);let m=i*(p?.78:1),x=n.createLinearGradient(0,0,m,0);x.addColorStop(0,o[1]),x.addColorStop(1,o[0]),n.fillStyle=x,n.strokeStyle=u,n.lineWidth=1.6,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(m*.3,-m*.42,m*1.05,-m*.34,m,0),n.bezierCurveTo(m*1.05,m*.34,m*.3,m*.42,0,0),n.fill(),n.stroke(),n.restore()}n.fillStyle=l,n.beginPath(),n.arc(t,e,i*.23,0,7),n.fill(),n.fillStyle="rgba(80,45,10,.45)";for(let p=0;p<16;p++){let g=h()*7,m=h()*i*.19;n.beginPath(),n.arc(t+Math.cos(g)*m,e+Math.sin(g)*m,i*.022+.6,0,7),n.fill()}}function gy(n,t,e,i,s){for(let l=0;l<3;l++)for(let u=0;u<17;u++){n.save(),n.translate(t,e),n.rotate((u+l*.37)*6.283/17+(s()-.5)*.1);let f=i*(1-l*.13)*(.92+s()*.13),p=i*.15,g=n.createLinearGradient(i*.25,0,f,0);g.addColorStop(0,["#C77C10","#DB9214","#E5A11B"][l]),g.addColorStop(1,["#F0B326","#F9C534","#FFD24A"][l]),n.fillStyle=g,n.strokeStyle="#6B3D0B",n.lineWidth=2,n.beginPath(),n.moveTo(i*.2,0),n.quadraticCurveTo(f*.6,-p*1.5,f,0),n.quadraticCurveTo(f*.6,p*1.5,i*.2,0),n.fill(),n.stroke(),n.lineWidth=1,n.beginPath(),n.moveTo(i*.3,0),n.lineTo(f*.82,0),n.stroke(),n.restore()}let o=n.createRadialGradient(t,e,0,t,e,i*.36);o.addColorStop(0,"#2C1A10"),o.addColorStop(.6,"#4B2C16"),o.addColorStop(1,"#6E431D"),n.fillStyle=o,n.beginPath(),n.arc(t,e,i*.35,0,7),n.fill();for(let l=0;l<170;l++){let h=l*2.39996,u=Math.sqrt(l/170)*i*.33;n.fillStyle=l%3?"#8A5A28":"#2A180E",n.beginPath(),n.arc(t+Math.cos(h)*u,e+Math.sin(h)*u,i*.013,0,7),n.fill()}}function rd(n,t,e){n.fillStyle=e;let i=[];cr(t,175,(s,o,l)=>i.push([s,o,l]),900),i.forEach(([s,o,l])=>{hr(n,s,o,l*.44,t,.34,9,1.18,.82),n.fill(),t()>.55&&(hr(n,s+l*.56,o+l*.3,l*.1,t,.3,6),n.fill())})}var od={leopard(n,t,e){ms(n,"#F6EEE2",e),t.strokeStyle="#5a5a5a",t.lineCap=n.lineCap="round",id(e,118,i=>{n.strokeStyle="#4C3020",Vl(n)(i),Vl(t)(i)},(i,s,o)=>{n.fillStyle="#D3AE86",hr(n,i,s,o*.78,e,.2,8),n.fill()}),cr(e,150,(i,s)=>{e()>.62&&(n.fillStyle="#4C3020",hr(n,i,s,7,e,.3,6),n.fill())},500)},cow(n,t,e){ms(n,"#FCFAF6",e,.03),rd(n,e,"#1D1A19")},eucalyptus(n,t,e){ms(n,"#FBFAF6",e,.03),[[-40,600,-.5,7],[640,720,-1.2,6],[1010,-60,.7,6],[2100,60,2.6,7],[1480,720,-.75,6],[330,-60,.95,5],[1650,-50,1.3,4]].forEach(i=>my(n,...i,e,1.95))},wildflower(n,t,e){ms(n,"#F8DED8",e,.03);for(let s=0;s<46;s++)ad(n,e()*2048,e()*656,e()*6.3,62+e()*26,17,[["#A9BFAB","#8FAA93","#7D9A83"],["#BFCDB5","#A5B89B","#93A88A"]][s%2]);let i=[[["#FFFFFF","#F3E4DE"],"#E3B04B"],[["#E58E9B","#C96477"],"#F1C75B"],[["#C3A7D3","#9A7BB3"],"#F1C75B"],[["#F6C25B","#E29B2E"],"#7A4A20"],[["#8FB9C4","#6596A5"],"#F4E3B0"]];cr(e,170,(s,o,l,h)=>{let[u,f]=i[h%5];sd(n,s,o,l*.5,6+h%3,u,f,e)}),cr(e,120,(s,o,l)=>{e()>.72&&sd(n,s,o,21,5,["#fff","#F7D9D3"],"#E3B04B",e)},700)},sunflower(n,t,e){Mo(n,2048,656,"#E3C79A","#A67C48","#F6E6C8",e),n.globalAlpha=.93,rd(n,e,"#4A3230"),n.globalAlpha=1,[[120,520,225],[610,110,200],[1010,560,215],[1420,90,210],[1900,500,235],[1690,700,130],[330,-20,130]].forEach(i=>gy(n,...i,e))},camo(n,t,e){Mo(n,2048,656,"#B98A4C","#7A5427","#DDB67C",e),t.globalAlpha=.55,["#8B622F","#5E3F1D","#A5773B"].forEach((i,s)=>{n.globalAlpha=.82,n.fillStyle=i,cr(e,330-s*30,(o,l,h)=>{let u=e;hr(n,o,l,h*.4,u,.5,10,1.5,.62),n.fill()},260)}),n.globalAlpha=1},engraved(n,t,e){Mo(n,2048,656,"#C28D4B","#7C4F20","#E3B777",e),t.strokeStyle="#222",t.lineCap=n.lineCap="round",id(e,108,i=>{n.strokeStyle="rgba(74,43,17,.82)",Vl(n)(i),Vl(t)(i)})},gingham(n,t,e){n.fillStyle="#FCFAF6",n.fillRect(0,0,2048,656);let i=82;n.fillStyle="rgba(126,155,136,.5)";for(let s=0;s<2048;s+=i*2)n.fillRect(s,0,i,656);for(let s=0;s<656;s+=i*2)n.fillRect(0,s,2048,i);n.globalAlpha=.09,n.strokeStyle="#4d6455",n.lineWidth=1;for(let s=-656;s<2048;s+=7)n.beginPath(),n.moveTo(s,0),n.lineTo(s+656,656),n.stroke();n.globalAlpha=1},white(n,t,e){ms(n,"#FCF9F5",e,.05)},blush(n,t,e){ms(n,"#F2C3BB",e,.05)},sage(n,t,e){ms(n,"#ACBEB2",e,.05)},wood(n,t,e){Mo(n,2048,656,"#DDB47A","#A8783F","#F3D9AE",e)}};function gs(n){let t=So(),e=So(2048/2,656/2),i=t.getContext("2d"),s=e.getContext("2d");return s.fillStyle="#fff",s.fillRect(0,0,2048,656),s.scale(.5,.5),(od[n]||od.white)(i,s,Hl(n.length*97+n.charCodeAt(0)*7)),{color:t,height:e,cut:n==="leopard"||n==="engraved"}}function _s(n){let t={light:["#E0B77D","#A8783F","#F5DDB4"],walnut:["#6A452B","#3B2314","#8D6240"]}[n],e=So(1024,512);return Mo(e.getContext("2d"),1024,512,...t,Hl(n.length*31),1.1),e}function ld(){let n=So(1024,512),t=n.getContext("2d"),e=Hl(5);t.fillStyle="#B4681F",t.fillRect(0,0,1024,512);for(let i=0;i<90;i++)t.globalAlpha=.28+e()*.3,t.fillStyle=["#3A1B0A","#5B2B0E","#D98A33"][i%3],hr(t,e()*1024,e()*512,26+e()*60,e,.45,8,1.3,.8),t.fill();return n}function bo(){let n=So(512,512),t=n.getContext("2d"),e=Hl(23);t.fillStyle="#FAFAFA",t.fillRect(0,0,512,512);for(let i=0;i<1500;i++){t.globalAlpha=.05+e()*.1,t.strokeStyle=i%2?"#fff":"#C9C4C0",t.lineWidth=.6+e()*1.6;let s=e()*512,o=e()*512,l=40+e()*120;t.beginPath(),t.moveTo(s,o),t.quadraticCurveTo(s+l/2,o+e()*8-4,s+l,o+e()*6-3),t.stroke()}return n}var Xl=class extends Fi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new qn;t.deleteAttribute("uv");let e=new ke({side:an}),i=new ke,s=new no(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new Oe(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new rs(t,i,6),h=new yn;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),l.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),l.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),l.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),l.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),l.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),l.setMatrixAt(5,h.matrix),this.add(l);let u=new Oe(t,ur(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let f=new Oe(t,ur(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let p=new Oe(t,ur(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new Oe(t,ur(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let m=new Oe(t,ur(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let x=new Oe(t,ur(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ur(n){return new Kr({color:0,emissive:16777215,emissiveIntensity:n})}var To=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,_y=1.55,xy=1.2,yy=105e4,vy=16;function fr(n,{bg:t="#F3EDE6",fov:e=24,floor:i=0,reach:s=8,shade:o=.3,key:l=[-5,9,6],tick:h,place:u}){let f=new Nl({antialias:!1,alpha:!0,stencil:!1,depth:!1,powerPreference:"high-performance"});f.setClearColor(0,0),f.shadowMap.enabled=!0,f.shadowMap.type=ls,f.shadowMap.autoUpdate=!1,f.toneMapping=ro;let p=f.domElement;p.setAttribute("aria-hidden","true"),n.replaceChildren(p);let g=new Fi,m=new un(e,1,.5,120),x=new or(f);g.environment=x.fromScene(new Xl,.04,.1,100,{size:128}).texture,g.environmentIntensity=.46;let y=new Qs("#FFF7EE",_y),b=new Qs("#FFFFFF",xy),v=new W(...l).setLength(20);y.castShadow=!0,y.shadow.mapSize.set(1536,1536),y.shadow.normalBias=.014,y.shadow.bias=-3e-4,y.shadow.radius=5,Object.assign(y.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:1,far:42}),b.position.set(1,12,5),g.add(y,b);let M=new Oe(new si(120,120),new $r({color:"#5A3B2E",opacity:o}));M.rotation.x=-Math.PI/2,M.position.y=i-.004,M.receiveShadow=!0,g.add(M);let w=new as(-1,1,1,-1,0,1),R=new Oe(new si(2,2)),I=new Fi;I.add(R),R.frustumCulled=!1;let N="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",E={depthTest:!1,depthWrite:!1,vertexShader:N},S=new Ln({...E,uniforms:{t:{value:null}},fragmentShader:"uniform sampler2D t;varying vec2 vUv;void main(){gl_FragColor=min(texture2D(t,vUv),vec4(4.));}",blending:Ha,blendSrc:hs,blendDst:hs,blendSrcAlpha:hs,blendDstAlpha:hs,toneMapped:!1}),P=new Ln({...E,uniforms:{t:{value:null},s:{value:1}},fragmentShader:`uniform sampler2D t;uniform float s;varying vec2 vUv;void main(){vec4 p=texture2D(t,vUv)*s;gl_FragColor=vec4(p.a>.0001?p.rgb/p.a:vec3(0.),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*p.a,p.a);}`,blending:Ti,transparent:!0}),B={type:Nn},O=new on(1,1,{...B,samples:4}),X=new on(1,1,B),Z=new on(1,1,{...B,depthBuffer:!1}),z=new Set,q=new Pt,$=0,et=!0,tt=!1,dt=!0,st=!0,ot=H=>{f.getDrawingBufferSize(q),(H.width!==q.x||H.height!==q.y)&&H.setSize(q.x,q.y)},Mt=(H,K)=>{R.material=P,P.uniforms.t.value=H,P.uniforms.s.value=K,f.setRenderTarget(null),f.render(I,w)},Rt=(H,K)=>{let Q=1,zt=0;for(;H>0;)Q/=K,zt+=Q*(H%K),H=Math.floor(H/K);return zt},nt=()=>{z.forEach(H=>{H.castShadow=!1}),f.shadowMap.needsUpdate=!0};function Y(){tt&&($&&($=0,et=!0),et&&(y.position.copy(v),nt(),et=!1),ot(O),f.setRenderTarget(O),f.render(g,m),Mt(O.texture,1))}function yt(){ot(X),ot(Z);let H=q.x,K=q.y,Q=$+1,zt=Rt(Q,2),St=Rt(Q,3);y.position.copy(v),y.position.x+=(zt-.5)*5,y.position.y+=(St-.5)*3.6,y.position.z+=(Rt(Q,5)-.5)*5,nt(),m.setViewOffset(H,K,zt-.5,St-.5,H,K),f.setRenderTarget(X),f.render(g,m),m.clearViewOffset(),R.material=S,S.uniforms.t.value=X.texture,f.setRenderTarget(Z),$||f.clear(),f.autoClear=!1,f.render(I,w),f.autoClear=!0,f.setRenderTarget(null),$++,et=!0}let Et=0,Xt=0,At=0,kt=0,ne=0,Bt=()=>{!Et&&dt&&st&&(Et=requestAnimationFrame(Zt))};function Zt(H){if(Et=0,!dt)return;Wt(H-Xt);let K=Math.min(.045,(H-Xt)/1e3||.016);Xt=H;let Q=h?.(K);Q?(Q!==1&&(et=!0),Y(),Bt(),clearTimeout(At),At=0):(Y(),clearTimeout(At),At=setTimeout(Jt,220))}function Jt(){if(!(!dt||!st||Et||kt>1||!tt)){if($||(et=!0),yt(),$>=vy){Mt(Z.texture,1/$);return}At=setTimeout(()=>requestAnimationFrame(Jt),24)}}let ht=new Uint8Array(4),lt=f.getContext(),gt=()=>{lt.readPixels(0,0,1,1,lt.RGBA,lt.UNSIGNED_BYTE,ht);let H=performance.now();return Y(),lt.readPixels(0,0,1,1,lt.RGBA,lt.UNSIGNED_BYTE,ht),performance.now()-H};function Wt(H){if(!(H>600||document.hidden)){if(H<34){ne=Math.max(0,ne-.5);return}if(!(++ne<6||kt>2)){if(gt()<18){ne=-60;return}ne=0,kt++,kt===2&&(y.shadow.mapSize.set(768,768),y.shadow.map?.dispose(),y.shadow.map=null,et=!0),qt()}}}let Tt=()=>{clearTimeout(At),Et||(Xt=performance.now(),Bt())},se=(H,K)=>{m.aspect=H/K,m.updateProjectionMatrix(),u?.(m)};function qt(){let H=n.clientWidth,K=n.clientHeight;!H||!K||(f.setPixelRatio(Math.min(devicePixelRatio||1,1.5,Math.sqrt(yy/(H*K)))*[1,.8,.62,.5][kt]),f.setSize(H,K),se(H,K),et=!0,Y(),Tt())}let pe=0,me=0,Me=new ResizeObserver(()=>{(n.clientWidth!==pe||n.clientHeight!==me)&&(pe=n.clientWidth,me=n.clientHeight,qt())});Me.observe(n);let F=new IntersectionObserver(([H])=>{st=H.isIntersecting,st?Tt():(cancelAnimationFrame(Et),Et=0,clearTimeout(At))});return F.observe(n),{scene:g,cam:m,renderer:f,cv:p,soft:z,wake:Tt,size:qt,begin:()=>{f.setRenderTarget(O);let H=f.compileAsync(g,m);return f.setRenderTarget(null),H.catch(()=>{}).then(()=>{dt&&(tt=!0,qt())})},touch:()=>{et=!0,Tt()},quick:Y,photo(H,K,Q=20){let zt=f.getPixelRatio();f.setPixelRatio(1),f.setSize(H,K,!1),se(H,K),$=0;for(let C=0;C<Q;C++)yt();Mt(Z.texture,1/$);let St=document.createElement("canvas");St.width=H,St.height=K;let Gt=St.getContext("2d");return Gt.fillStyle=t,Gt.fillRect(0,0,H,K),Gt.drawImage(p,0,0),f.setPixelRatio(zt),St},dispose(){dt=!1,cancelAnimationFrame(Et),clearTimeout(At),Me.disconnect(),F.disconnect(),g.traverse(H=>{H.geometry?.dispose(),H.material&&[].concat(H.material).forEach(K=>K.dispose())}),[O,X,Z].forEach(H=>H.dispose()),x.dispose(),f.dispose(),f.forceContextLoss()}}}var Ei=(n,t,e,i=170,s=16)=>(n.v+=((t-n.x)*i-n.v*s)*e,n.x+=n.v*e,Math.abs(t-n.x)+Math.abs(n.v)*.05>.0015);var ui=17,ys=6.2,Ao=9.7,Zl=3.1,Tn=new W,xs=new W;function Oh(n){let t=n.y/ys,e=(ys+n.z)*Math.sin(t),i=(ys+n.z)*Math.cos(t)-ys,s=n.x/ui;return n.set((ui+i)*Math.sin(s),e,(ui+i)*Math.cos(s)-ui)}function Wl(n){let t=n.attributes.position,e=n.attributes.normal;for(let i=0;i<t.count;i++){Tn.fromBufferAttribute(t,i),xs.fromBufferAttribute(e,i);let s=Tn.y/ys,o=Tn.x/ui,l=xs.y*Math.cos(s)+xs.z*Math.sin(s),h=-xs.y*Math.sin(s)+xs.z*Math.cos(s);e.setXYZ(i,xs.x*Math.cos(o)+h*Math.sin(o),l,-xs.x*Math.sin(o)+h*Math.cos(o)),Oh(Tn),t.setXYZ(i,Tn.x,Tn.y,Tn.z)}return n.computeBoundingSphere(),n}var My=new kl(.6,18);function wo(n,t,e=.03,i=0,s=2,o=10){let l=new Rn(n,{depth:t,bevelEnabled:e>0,bevelThickness:e,bevelSize:e,bevelOffset:-e,bevelSegments:s,curveSegments:o});return[0,1].map(h=>{let u={position:[],normal:[],uv:[]};l.groups.filter(p=>p.materialIndex===h).forEach(p=>{for(let g in u){let m=l.attributes[g];for(let x=p.start*m.itemSize,y=(p.start+p.count)*m.itemSize;x<y;x++)u[g].push(m.array[x])}});let f=new $e;for(let p in u)f.setAttribute(p,new be(u[p],p==="uv"?2:3));return f=My.modify(f),f.translate(0,0,i),l.dispose(),f})}function Yl(n,t,e){let i=n.attributes.position,s=[];for(let o=0;o<i.count;o++)s.push(i.getX(o)/t+.5,i.getY(o)/e+.5);return n.setAttribute("uv",new be(s,2)),n}function ql(n,t,e){let i=new In,s=-n/2,o=-t/2;return i.moveTo(s+e,o),i.lineTo(s+n-e,o),i.absarc(s+n-e,o+e,e,-Math.PI/2,0),i.lineTo(s+n,o+t-e),i.absarc(s+n-e,o+t-e,e,0,Math.PI/2),i.lineTo(s+e,o+t),i.absarc(s+e,o+t-e,e,Math.PI/2,Math.PI),i.lineTo(s,o+e),i.absarc(s+e,o+e,e,Math.PI,Math.PI*1.5),i}var he=1e3;function vs(n,t){let e=[],i=0,s="";for(let o of t){let l=n[o];if(!l)continue;s&&n.kern&&(i+=n.kern(s,o)),s=o;let h=null,u=0,f=0,p=l.p.split(" ");for(let g=0;g<p.length;){let m=p[g++],x=()=>+p[g++];if(m==="M")h&&e.push(h),u=x(),f=x(),h=[[i+u,f]];else if(m==="L")u=x(),f=x(),h.push([i+u,f]);else if(m==="Q"||m==="C"){let y=x(),b=x(),v=x(),M=x(),w=m==="C",R=w?x():0,I=w?x():0;for(let N=1;N<=7;N++){let E=N/7,S=1-E;h.push(w?[i+S**3*u+3*S*S*E*y+3*S*E*E*v+E**3*R,S**3*f+3*S*S*E*b+3*S*E*E*M+E**3*I]:[i+S*S*u+2*S*E*y+E*E*v,S*S*f+2*S*E*b+E*E*M])}[u,f]=w?[R,I]:[v,M]}else g++}h&&e.push(h),i+=l.a}return e}function Ms(n){let t=new nn.default.Clipper,e=new nn.default.Paths;return t.AddPaths(n,nn.default.PolyType.ptSubject,!0),t.Execute(nn.default.ClipType.ctUnion,e,nn.default.PolyFillType.pftNonZero,nn.default.PolyFillType.pftNonZero),nn.default.Clipper.CleanPolygons(e,2)}function zn(n,t){let e=new nn.default.ClipperOffset(2,4),i=new nn.default.Paths;return e.AddPaths(n,nn.default.JoinType.jtRound,nn.default.EndType.etClosedPolygon),e.Execute(i,t*he),i}function Eo(n,t){let e=new nn.default.Clipper,i=new nn.default.PolyTree,s=[];e.AddPaths(n,nn.default.PolyType.ptSubject,!0),e.Execute(nn.default.ClipType.ctUnion,i,nn.default.PolyFillType.pftNonZero,nn.default.PolyFillType.pftNonZero);let o=h=>h.map(u=>new Pt(u.X/he,u.Y/he)),l=h=>h.Childs().forEach(u=>{if(u.Contour().length<3)return;let f=new In(o(u.Contour()));u.Childs().forEach(p=>{p.Contour().length>2&&(!t||Math.abs(nn.default.Clipper.Area(p.Contour()))/he/he>t)&&f.holes.push(new bi(o(p.Contour()))),l(p)}),s.push(f)});return l(i),s}function cd(n,t){let e=t.extra!=="none",i=e?6.5:8.9,s=(e?1.08:0)+(t.x||0),o=vs(n,t.name.trim()),l=o.flatMap(R=>R.map(I=>I[0])),h=o.flatMap(R=>R.map(I=>I[1]));if(!l.length)return null;let u=Math.min(...l),f=Math.max(...l),p=Math.min(...h),g=Math.max(...h),m=(u+f)/2,x=(p+g)/2,y=Math.min(Math.min((i-.3)/(f-u),2.32/(g-p),.0031)*(t.size||1),(i+.3)/(f-u),2.8/(g-p)),b=(f-u)*y/2,v=(g-p)*y/2,M=Math.max(-4.72+b,Math.min(4.72-b,s)),w=Math.max(-1.46+v,Math.min(1.46-v,t.y||0));return Ms(o.map(R=>R.map(I=>({X:Math.round(((I[0]-m)*y+M)*he),Y:Math.round(((I[1]-x)*y+w)*he)}))))}var hd=n=>{let t=new In;return t.moveTo(0,-.62*n),t.bezierCurveTo(-1.15*n,.05*n,-.62*n,.92*n,0,.36*n),t.bezierCurveTo(.62*n,.92*n,1.15*n,.05*n,0,-.62*n),t};function ud(n,t,e,i){let s=x=>x.map(y=>({X:Math.round(y.x*he),Y:Math.round(y.y*he)})),o=x=>x.flatMap(y=>[s(y.getPoints(24)),...y.holes.map(b=>s(b.getPoints(24)))]),l=n.name.trim()?cd(t[n.font]||t.brush,n):null,h=(x,y)=>x==="wood"||x==="walnut"?{n:y[x]?.[0]||x,k:"wood",dark:x==="walnut"}:{n:y[x]?.[0]||x,k:"paint",c:y[x]?.[1]||"#fff"},u=l&&n.back!=="none"?o(Eo(zn(l,.125),.03)):null,f=l?o(Eo(l)):null,p=h(n.color,i.colors),g=u||f,m=[{n:"Front",f:n.front==="wood"?h("wood",i.fronts):{n:i.fronts[n.front]?.[0]||n.front,k:"pattern",p:n.front},tile:[Ao,Zl],l:o([ql(Ao,Zl,.36)]),g:g?zn(g,-.05):[]}];return u&&m.push({n:"Edge",f:h(n.back,i.backs),l:u,g:zn(f,-.05)}),f&&m.push({n:"Letters",f:p,l:f}),n.extra==="heart"&&m.push({n:"Heart",f:p,l:o([hd(1.02)])}),{k:e/Ao,parts:m}}function Sy(n,{fonts:t,options:e,design:i,onReady:s,spin:o=!1,interactive:l=!0}){let h=()=>!1,u=()=>{},f=fr(n,{shade:e.shade??.3,bg:e.stage||"#F3EDE6",floor:-2.86,reach:9,key:[-7,11,10],tick:H=>h(H),place:()=>u()}),{scene:p,cam:g,renderer:m,cv:x}=f,y=new Be;y.position.y=.25,p.add(y);let b={},v=m.capabilities.getMaxAnisotropy(),M=(H,K=!0,Q)=>{let zt=new Mi(H);return K&&(zt.colorSpace=je),zt.anisotropy=v,Q&&(zt.wrapS=zt.wrapT=Oi),zt},w=(H,K)=>b[H]||=K(),R=H=>new ke({roughness:.62,metalness:0,envMapIntensity:.8,...H}),I=H=>R({map:w("w"+H,()=>M(_s(H),!0,!0)),roughness:.72}),N=(H,K)=>H==="wood"?I("light"):H==="walnut"?I("walnut"):R({color:K[H]?.[1]||"#fff",map:w("pg",()=>M(bo(),!0,!0)),bumpMap:w("pb",()=>M(bo(),!1,!0)),bumpScale:.5,roughness:.52}),E=R({color:"#4A2C18",roughness:.85}),S=new ke({color:"#D9B25C",metalness:1,roughness:.28}),P=H=>R({color:H,roughness:.78});function B(H){let K={clear:["#EAF1F1",.46,.06],sage:["#8A9E8F",1,.42],blush:["#DFA7A2",1,.4],lavender:["#B79DBB",1,.36],cream:["#EFE4C9",1,.3],tortoise:["#ffffff",1,.1],black:["#171514",1,.16]}[H]||["#fff",1,.3];return new ke({color:K[0],transparent:K[1]<1,opacity:K[1],roughness:K[2],envMapIntensity:H==="clear"?1.9:1.15,map:H==="tortoise"?w("tort",()=>M(ld(),!0,!0)):null,side:H==="clear"?ln:oi,depthWrite:H!=="clear"})}let O=(H,K,Q=y,zt={})=>{let St=new Oe(H,K);return St.castShadow=zt.cast!==!1,St.receiveShadow=!0,Q.add(St),St},X=new Be,Z=[];y.add(X);let z=H=>{let K=O(H,null,X);return Z.push(K),K};function q(H,K){wo(ql(10.35,3.62,.5),.2,.09,-.34,4).forEach(St=>{Wl(St),Yl(St,7,3.5),H.add(z(St))});let Q=new In;Q.moveTo(.12,0),Q.bezierCurveTo(.16,-.62,-.18,-1.2,-1.42,-1.36),Q.quadraticCurveTo(-1.62,-1.36,-1.52,-1.2),Q.bezierCurveTo(-.62,-1.02,-.34,-.55,-.3,0),Q.closePath();for(let St=0;St<8;St++){let Gt=(St-3.5)*1.22+K;if(Math.abs(Gt)>4.8)continue;let C=new Rn(Q,{depth:.34,bevelEnabled:!0,bevelThickness:.07,bevelSize:.06,bevelSegments:3,curveSegments:14});if(C.translate(0,0,-.17),C.rotateY(-Math.PI/2),C.scale(-1,1,1),!C.index){let ut=C.attributes.position.array,Ut=C.attributes.normal.array;for(let Nt=0;Nt<ut.length;Nt+=9)for(let mt of[ut,Ut])for(let ft=0;ft<3;ft++){let Vt=mt[Nt+3+ft];mt[Nt+3+ft]=mt[Nt+6+ft],mt[Nt+6+ft]=Vt}}let j=nd(C,.7),xt=z(j);Oh(Tn.set(Gt,-1.62,-.24)),xt.position.copy(Tn),H.add(xt)}let zt=new Be;wo(ql(3,1.75,.42),.16,.07,0,3).forEach(St=>{Yl(St,7,3.5),zt.add(z(St))}),zt.position.set(0,2.32,-.72),zt.rotation.x=.2,H.add(zt);for(let St of[-.95,.95]){let Gt=new zr(.15,.5,6,12);Gt.rotateX(Math.PI/2);let C=z(Gt);C.position.set(St,1.62,-.98),H.add(C)}}let $=new Be,et=new Be,tt=new Be;tt.position.set(0,1.62,-1.375),X.add($,tt),tt.add(et),q($,0),q(et,.61),et.rotation.y=Math.PI,et.position.set(0,-1.62,-1.375);{let H=[];for(let Q=0;Q<=220;Q++){let zt=Q/220;H.push(new W(-.6+1.2*zt,1.62+.2*Math.sin(zt*56),-1.375+.2*Math.cos(zt*56)))}O(new ri(new Zn(H),330,.035,6),S);let K=O(new Pn(.05,.05,2.3,12),S);K.rotation.z=Math.PI/2,K.position.set(0,1.62,-1.375)}let[dt,st]=wo(ql(Ao,Zl,.36),.1,.025,-.01).map(Wl);Yl(dt,1,1);{let H=dt.attributes.position,K=[];for(let Q=0;Q<H.count;Q++){let zt=Math.atan2(H.getX(Q),ui+H.getZ(Q)),St=Math.hypot(H.getX(Q),ui+H.getZ(Q))-ui,Gt=Math.atan2(H.getY(Q),ys+St);K.push(zt*ui/Ao+.5,Gt*ys/Zl+.5)}dt.setAttribute("uv",new be(K,2))}let ot=O(dt,R({})),Mt=O(st,E);Mt.castShadow=!1;let Rt=new Be;y.add(Rt);let nt=[];function Y(H,K){let Q=new Be;if(H==="none")return Q;let zt=(St,Gt,C)=>new Rn(St,{depth:Gt,bevelEnabled:!0,bevelThickness:C,bevelSize:C,bevelOffset:-C*.5,bevelSegments:7,curveSegments:20});if(H==="bow"){let St=P("#E09A93");nt.push(St);for(let C of[-1,1]){let A=new In;A.moveTo(0,0),A.bezierCurveTo(.25*C,.5,.95*C,.78,1.12*C,.5),A.quadraticCurveTo(1.22*C,0,1.12*C,-.5),A.bezierCurveTo(.95*C,-.78,.25*C,-.5,0,0);let j=O(zt(A,.06,.15),St,Q);j.position.z=.14;let xt=new In;xt.moveTo(0,0),xt.bezierCurveTo(.1*C,-.5,.32*C,-.9,.5*C,-1.22),xt.lineTo(.66*C,-.98),xt.lineTo(.92*C,-1.02),xt.bezierCurveTo(.66*C,-.6,.4*C,-.25,.1*C,.05);let ut=O(zt(xt,.03,.08),St,Q);ut.position.z=.06}let Gt=O(new vn(.24,28,20),St,Q);Gt.scale.set(1,1.15,.85),Gt.position.z=.32,Q.scale.setScalar(.92),Q.position.y=.2}else if(H==="flowers"){let St=(C,A,j,xt,ut,Ut)=>{let Nt=P(xt),mt=P(ut);nt.push(Nt,mt);for(let Vt=0;Vt<2;Vt++)for(let ie=0;ie<Ut;ie++){let G=(ie+Vt*.5)*6.283/Ut,_t=O(new vn(j*.36,18,12),Nt,Q),Lt=j*(Vt?.38:.62);_t.scale.set(1.25,.8,.34),_t.rotation.z=G,_t.position.set(C+Math.cos(G)*Lt,A+Math.sin(G)*Lt,.08+Vt*.09)}let ft=O(new vn(j*.24,18,12),mt,Q);ft.position.set(C,A,.22),ft.scale.z=.6},Gt=P("#7E9A7C");nt.push(Gt);for(let[C,A,j]of[[-.78,-.62,3.9],[.82,-.5,-.5],[.1,.98,1.5],[-.88,.5,2.6]]){let xt=O(new vn(.3,16,12),Gt,Q);xt.scale.set(1.35,.55,.22),xt.rotation.z=j,xt.position.set(C,A,.05)}St(-.36,.3,.62,"#D9707F","#F0C04E",7),St(.48,.22,.48,"#FFF9F0","#E9B23C",8),St(.05,-.6,.5,"#B49CCB","#F6E3A6",7)}else{let[St,Gt]=wo(hd(1.02),.12,.03,.1),C=R({color:K,roughness:.4});nt.push(C),O(St,C,Q),O(Gt,E,Q)}return Q}let yt="",Et=null;function Xt(H){let K=JSON.stringify(H);if(K===yt)return;let Q=Et||{};if(yt=K,Et={...H},H.claw!==Q.claw){X.userData.m?.dispose();let C=X.userData.m=B(H.claw);Z.forEach(A=>{A.material=C;let j=H.claw==="clear";A.castShadow=!j,f.soft[j?"add":"delete"](A)})}if(H.front!==Q.front||H.own!==Q.own){let C;H.front==="own"?(b.own?.map.dispose(),C=b.own={map:M(e.own()),bump:null}):C=w("f"+H.front,()=>{let A=gs(H.front);return{map:M(A.color),bump:A.cut?M(A.height,!1):null}}),ot.material.dispose(),ot.material=R({map:C.map,bumpMap:C.bump,bumpScale:C.bump?2.4:0,roughness:.66})}Rt.traverse(C=>C.geometry?.dispose()),Rt.clear(),nt.forEach(C=>C.dispose()),nt=[];let zt=H.extra!=="none",St=H.name.trim(),Gt=t[H.font]||t.brush;if(St){let C=cd(Gt,H);if(C){let A=H.back==="none"?.11:.21,j=(xt,ut,Ut,Nt,mt)=>{let[ft,Vt]=wo(Eo(xt,mt),ut,.022,Ut);Yl(ft,6,3),Wl(ft),Wl(Vt),nt.push(Nt),O(ft,Nt,Rt),O(Vt,E,Rt)};H.back!=="none"&&j(zn(C,.125),.085,.11,N(H.back,e.backs),.03),j(C,.11,A,N(H.color,e.colors))}}if(zt){let C=Y(H.extra,e.colors[H.color==="wood"?"red":H.color][1]);Oh(Tn.set(St?-3.6:0,0,.1)),C.position.x+=Tn.x,C.position.y+=Tn.y,C.position.z+=Tn.z,C.rotation.y=Tn.x/ui,Rt.add(C)}Et&&Q.name!==void 0&&!To()&&(Tt.x=1,Tt.v=0),f.touch()}let At=new W(0,.1,-.7),kt=new zl(g,x);kt.target.copy(At),kt.enablePan=!1,kt.enableZoom=!1,kt.enableDamping=!0,kt.dampingFactor=.08,kt.minPolarAngle=.75,kt.maxPolarAngle=1.75,kt.rotateSpeed=.75,kt.enabled=l,x.style.touchAction="pan-y";let ne=1,Bt=-.34,Zt=1.4,Jt=null,ht=o,lt=0,gt=null,Wt=0,Tt={x:0,v:0},se={x:0,v:0},qt=()=>f.wake(),pe=To(),me=()=>{let H=Math.tan(g.fov*Math.PI/360);return Math.max(12.7/(2*H*g.aspect),7.6/(2*H))/ne+1.2};u=()=>{g.position.set(At.x+me()*Math.sin(Zt)*Math.sin(Bt),At.y+me()*Math.cos(Zt),At.z+me()*Math.sin(Zt)*Math.cos(Bt)),g.lookAt(At)};let Me={front:[0,1.5],angle:[-.34,1.4],side:[-1.12,1.36],back:[Math.PI-.25,1.32],top:[-.1,.85]};h=H=>{let K=!1;if(Jt){let St=Jt[0]-Bt;St=Math.atan2(Math.sin(St),Math.cos(St));let Gt=1-Math.exp(-H*7),C=Jt[2]-ne;Bt+=St*Gt,Zt+=(Jt[1]-Zt)*Gt,ne+=C*Gt,Math.abs(St)+Math.abs(Jt[1]-Zt)+Math.abs(C)<.002?Jt=null:K=!0,u()}else if(gt){gt.t=Math.min(1,gt.t+H/1.15);let St=gt.t<.5?4*gt.t**3:1-(2-2*gt.t)**3/2;if(Bt=gt.from+(gt.to-gt.from)*St,gt.d&&St>.45){let Gt=gt.d;gt.d=null,vt.set(Gt)}gt.t===1&&(Bt=gt.to-2*Math.PI,gt=null,Wt=0),u(),K=!0}else ht==="sway"?(Wt+=H,Bt+=(-.05+.42*Math.sin(Wt*1.1)-Bt)*Math.min(1,H*2.2),u(),K=!0):ht&&(Bt+=H*.6,u(),K=!0);let Q=g.position.clone();kt.update(),Jt||(Bt=kt.getAzimuthalAngle(),Zt=kt.getPolarAngle()),Q.distanceToSquared(g.position)>1e-6&&(K=!0);let zt=!1;return Ei(Tt,0,H,260,19)&&(zt=!0),Rt.position.z=Math.max(-.02,Tt.x*.9),lt>0&&(lt-=H,zt=!0),Ei(se,lt>0?.52:0,H,150,13)&&(zt=!0),tt.rotation.x=Math.max(-.02,se.x),zt?2:K?1:0},kt.addEventListener("start",()=>{Jt=null,gt=null,ht=!1,n.dispatchEvent(new CustomEvent("gx-drag")),qt()}),kt.addEventListener("change",qt);let F=H=>{ht=!1,gt=null,Jt=H,pe&&([Bt,Zt,ne]=H,Jt=null,u()),qt()},vt={set:Xt,view:H=>F([...Me[H],ne]),zoom:H=>F([Bt,Zt,Math.min(1.9,Math.max(.8,ne*H))]),turn:(H,K)=>F([Bt+H,Math.min(1.7,Math.max(.8,Zt+K)),ne]),twirl:H=>{gt={t:0,from:Bt,to:2*Math.PI-.05,d:H},qt()},spin:H=>{ht=H,qt()},get spinning(){return ht},squeeze:()=>{lt=.32,qt()},snapshot(H,K,Q="angle",zt=20){let St=[Bt,Zt,ne],Gt=Jt;Jt=null,Tt.x=0,Rt.position.z=0,[Bt,Zt]=Me[Q],ne=1;let C=f.photo(H,K,zt);return[Bt,Zt,ne]=St,Jt=Gt,f.size(),C},dispose(){kt.dispose(),Object.values(b).forEach(H=>H.map?(H.map.dispose(),H.bump?.dispose()):H.dispose()),f.dispose()}};return Xt(i),f.size(),vt.ready=f.begin(),s?.(vt),vt}var fd=1.72,Jl=1.06,Fh=.9,Po=n=>new W((n%3-1)*fd,0,((n/3|0)-.5)*fd),Co=(n,t,e,i=In)=>{let s=new i,o=-n/2,l=-t/2;return s.moveTo(o+e,l),s.lineTo(o+n-e,l),s.absarc(o+n-e,l+e,e,-Math.PI/2,0),s.lineTo(o+n,l+t-e),s.absarc(o+n-e,l+t-e,e,0,Math.PI/2),s.lineTo(o+e,l+t),s.absarc(o+e,l+t-e,e,Math.PI/2,Math.PI),s.lineTo(o,l+e),s.absarc(o+e,l+e,e,Math.PI,Math.PI*1.5),s};function by(n,t,e,i=.9,s=.1){let o=new Rn(Co(n,n,e),{depth:t-s*2,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelOffset:-s,bevelSegments:7,curveSegments:12});o.rotateX(-Math.PI/2),o.translate(0,s,0);let l=o.attributes.position;for(let h=0;h<l.count;h++){let u=i+(1-i)*l.getY(h)/t;l.setX(h,l.getX(h)*u),l.setZ(h,l.getZ(h)*u)}return o}function Ty(n,t,e,i=.9){let s=(p,g,m=n)=>Co(m*p,m*p,e*p).getPoints(10).map(x=>[x.x,g,x.y]),o=[s(1,t),s(.97,t*.7),s(i+.02,.12),s(i-.03,.03),s(i-.12,0),s(1,0).map(()=>[0,0,0])],l=[],h=[],u=o[0].length;o.forEach(p=>p.forEach(g=>l.push(...g)));for(let p=0;p<o.length-1;p++)for(let g=0;g<u-1;g++){let m=p*u+g;h.push(m,m+u,m+1,m+1,m+u,m+u+1)}let f=new $e;return f.setAttribute("position",new be(l,3)),f.setIndex(h),f.computeVertexNormals(),f}var wy=`
float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .55*n3(p)+.28*n3(p*2.1+3.)+.17*n3(p*4.3+7.);}`;function Ay(){let n={uA:{value:new Se("#fff")},uB:{value:new Se("#fff")},uMix:{value:0},uTwist:{value:0},uHeat:{value:0},uRip:{value:0},uTime:{value:0},uSeed:{value:0}},t=new ke({roughness:.5});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=position;vO=normal;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vO;uniform vec3 uA,uB;uniform float uMix,uTwist,uHeat,uRip,uTime,uSeed;`+wy).replace("#include <color_fragment>",`
        vec2 c=vW.xz;float rr=length(c),an=uTwist*(2.6-rr*1.9);c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;
        vec3 q=vec3(c.x*1.5,vW.y*.55,c.y*1.5)+uSeed;float w=fbm(q+1.6*vec3(fbm(q+4.),0.,fbm(q*1.2+9.)));
        float lim=mix(.86,.5,uMix*2.);float k=uMix<=0.?0.:smoothstep(lim-.045,lim+.045,w+.12*(w-.5));
        vec3 wax=mix(uA,uB,k);wax*=1.+.05*(fbm(vW*7.+uSeed)-.5)*(1.-uHeat);wax=mix(wax,wax*wax*1.04,uHeat*.45);diffuseColor.rgb=wax;`).replace("#include <normal_fragment_maps>",`
        if(vO.y>.6){float d=length(vW.xz);float a=uRip*.32*sin(d*19.-uTime*17.)*exp(-d*1.6);vec2 g=d>.001?vW.xz/d*a:vec2(0.);normal=normalize(normal+(viewMatrix*vec4(g.x,0.,g.y,0.)).xyz);}
        else normal=normalize(normal+.05*(1.-uHeat)*(vec3(n3(vW*9.),n3(vW*9.+5.),n3(vW*9.+9.))-.5));`)},t.userData.u=n,t}var dd=()=>new ke({color:"#FFFBF6",roughness:.16,side:ln});function Ey(n,{stage:t="#E9EEE8",label:e,onReady:i,sound:s=()=>{}}){let o=To(),l=o?6:1,h=()=>!1,u=()=>{},f=fr(n,{bg:t,fov:26,reach:7.5,key:[-6,11,4],tick:F=>h(F),place:()=>u()}),{scene:p,cam:g}=f,m=new ke({color:"#F2F7F6",transparent:!0,opacity:.13,roughness:.05,envMapIntensity:2.4,side:ln,depthWrite:!1}),x=m.clone();x.opacity=.24;let y=(F,vt,H,K)=>{let Q=new Oe(F,vt);return Q.receiveShadow=!K,K?f.soft.add(Q):Q.castShadow=!0,H.add(Q),Q},b=new Be;p.add(b);let v=Ty(1.5,Jl,.26),M=F=>{let vt=Co(5.56,3.84,.34);if(F)for(let K=0;K<6;K++){let Q=Po(K),zt=new bi;Co(1.5,1.5,.26).getPoints(8).reverse().forEach((Gt,C)=>C?zt.lineTo(Gt.x+Q.x,Gt.y-Q.z):zt.moveTo(Gt.x+Q.x,Gt.y-Q.z)),vt.holes.push(zt)}let H=new Rn(vt,{depth:.03,bevelEnabled:!0,bevelThickness:.015,bevelSize:.015,bevelSegments:3,curveSegments:16});return H.rotateX(-Math.PI/2),H};for(let F=0;F<6;F++)y(v,m,b,!0).position.copy(Po(F));y(M(!0),x,b,!0).position.y=Jl-.01;let w=new Be;w.position.set(0,Jl+.05,-1.92),b.add(w);{let F=new Be;F.position.z=1.92,w.add(F),y(M(!1),x,F,!0);let vt=new Rn(Co(5.1,3.4,.3),{depth:.02,bevelEnabled:!0,bevelThickness:.13,bevelSize:.13,bevelSegments:6,curveSegments:14});vt.rotateX(-Math.PI/2),y(vt,m,F,!0).position.y=.14}let R=document.createElement("canvas");R.width=1240,R.height=760;let I=new Mi(R);I.colorSpace=je,I.anisotropy=8;let N=new Oe(new si(3.1,1.9),new ke({map:I,roughness:.8,side:ln}));N.rotation.x=-Math.PI/2,N.position.set(0,.31,1.92),f.soft.add(N),N.receiveShadow=!0,w.add(N);let E=-1.95,S={x:E,v:0},P=!1,B=!1;w.rotation.x=E,w.visible=!1;let O=by(1.4,Fh,.22),X=[...Array(6)].map((F,vt)=>{let H=new Be,K=Ay(),Q=y(O,K,H);K.userData.u.uSeed.value=vt*3.7,H.position.copy(Po(vt)),H.position.y=.06,H.visible=!1,b.add(H);let zt=new Be;return H.add(zt),{g:H,c:Q,m:K,u:K.userData.u,tops:zt,level:0,mix:0,heat:0,rip:0,grow:0,mixTo:0,lift:{x:0,v:0},fly:-1,bits:[]}}),Z=new Be,z=new Be;Z.add(z),p.add(Z);{let F=new Jr([[0,0],[.62,0],[.7,.06],[.72,.2],[.68,1.25],[.66,1.62],[.7,1.68]].map(K=>new Pt(...K)),72),vt=F.attributes.position;for(let K=0;K<vt.count;K++){let Q=vt.getX(K),zt=vt.getY(K),St=vt.getZ(K),Gt=Math.atan2(St,-Q),C=Math.exp(-Gt*Gt*9)*Math.max(0,(zt-1.05)/.63)**1.6;vt.setX(K,Q-C*.42),vt.setZ(K,St*(1-C*.35)),vt.setY(K,zt+C*.1)}F.computeVertexNormals(),y(F,dd(),z);let H=new Zn([[.66,1.45,0],[1.05,1.5,0],[1.25,1.1,0],[1.1,.6,0],[.7,.42,0]].map(K=>new W(...K)));y(new ri(H,40,.075,10),dd(),z)}let q=new ke({color:"#fff",roughness:.1}),$=y(new kr(.655,48),q,z);$.rotation.x=-Math.PI/2,$.position.y=1.36,$.castShadow=!1;let et=y(new Pn(1,.72,1,18,1),q,p);et.visible=!1;let tt=new W(-1.1,1.72,0),dt=new W(5.6,0,1.4),st=dt.clone(),ot=new W,Mt=0,Rt=(()=>{let F=new vn(.12,10,8);F.scale(1,.16,.55);let vt=F.attributes.position;for(let H=0;H<vt.count;H++)vt.setY(H,vt.getY(H)+vt.getX(H)**2*2.2);return F.computeVertexNormals(),F})(),nt=new vn(.045,10,8);nt.scale(1.5,.8,.8);let Y=new Pn(.032,.032,.006,6),yt={petals:[Rt,()=>new ke({roughness:.85,side:ln}),15,["#D98C93","#E7B2AE","#C2707C","#F0D3C8"],1],lavender:[nt,()=>new ke({roughness:.9}),34,["#8C76A8","#A48FC0","#6F5C8D","#9AA37C"],1],shimmer:[Y,()=>new ke({metalness:1,roughness:.22}),90,["#E5BE6A","#F2DCA0","#D9A548"],.8]},Et=new Fe,Xt=new _n,At=new W,kt=new W,ne=new Bn;function Bt(F,vt,H){if(Zt(F),!yt[vt])return;let[K,Q,zt,St,Gt]=yt[vt],C=new rs(K,Q(),zt);C.castShadow=C.receiveShadow=!0,C.frustumCulled=!1,F.tops.add(C),F.bits=[];for(let A=0;A<zt;A++){let j=Math.sqrt(Math.random())*.54,xt=Math.random()*6.283;F.bits.push({x:Math.cos(xt)*j,z:Math.sin(xt)*j,y:H?0:1.7+Math.random()*1.1+A/zt*1.3,v:0,rx:(Math.random()-.5)*.5,ry:Math.random()*6.3,rz:(Math.random()-.5)*.5,s:Gt*(.75+Math.random()*.5),b:0}),C.setColorAt(A,new Se(St[A%St.length]))}F.inst=C,Jt(F,0)}function Zt(F){F.inst?.material.dispose(),F.inst?.dispose(),F.tops.clear(),F.inst=null,F.bits=[]}function Jt(F,vt){if(!F.inst)return!1;let H=!1,K=Fh+.012;return F.bits.forEach((Q,zt)=>{(Q.y>0||Q.v>0)&&(H=!0,Q.v-=15*vt,Q.y+=Q.v*vt,Q.ry+=vt*5,Q.y<=0&&(Q.y=0,Q.b++<2&&Q.v<-1?Q.v*=-.28:Q.v=0));let St=Math.min(1,Q.y);Et.compose(At.set(Q.x,K+Q.y,Q.z),Xt.setFromEuler(ne.set(Q.rx*(1+St*5),Q.ry,Q.rz*(1+St*5))),kt.setScalar(Q.s)),F.inst.setMatrixAt(zt,Et)}),F.inst.instanceMatrix.needsUpdate=!0,H}let ht=[],lt=null,gt=0,Wt=-1,Tt=new Se;function se(F){let vt=X[F.i];lt={...F,t:0,phase:"go",c:vt,second:vt.level>.5},Tt.set(F.color),lt.second?(vt.mix>.02&&vt.u.uA.value.lerp(vt.u.uB.value,.5),vt.u.uB.value.copy(Tt),vt.mix=0,vt.u.uTwist.value=0,Zt(vt)):(vt.u.uA.value.copy(Tt),vt.u.uMix.value=0,vt.mix=0,vt.u.uTwist.value=0),q.color.copy(Tt).multiply(Tt).lerp(Tt,.55)}function qt(F){let vt=(1+Math.min(ht.length,5)*.3)*l;F*=vt,!lt&&ht.length&&se(ht.shift());let H=new W,K=lt?.c,Q=0;if(lt){gt=0;let C=Po(lt.i);H.set(C.x+1.72,1.55,C.z),Q=lt.phase==="pour"?1.02:lt.phase==="go"?.55:.3}else gt+=F,H.copy(gt>.35?dt:st);let zt=1-Math.exp(-F*(lt?9:4.5));st.lerp(H,zt);let St=lt?0:Math.max(0,Math.sin(Math.min(1,gt)*Math.PI)*.02);Z.position.copy(st),Z.position.y+=St,Mt+=(Q-Mt)*(1-Math.exp(-F*11)),z.rotation.z=Mt,$.rotation.y=0;let Gt=st.distanceTo(H)>.012||Math.abs(Q-Mt)>.004;if(lt){Gt=!0,lt.t+=F,Z.updateMatrixWorld(!0),ot.copy(tt),z.localToWorld(ot);let C=.06+Math.max(.03,K.level*Fh),A=lt.second?.7:1.05;if(lt.phase==="go"&&Math.hypot(st.x-H.x,st.z-H.z)<.07)lt.phase="pour",lt.t=0;else if(lt.phase==="pour"){let j=lt.t-.1;if(j>0){lt.rang||(lt.rang=!0,s("pour",A/vt));let xt=Math.min(1,j/.13),ut=Math.max(0,(j-A)/.13),Ut=ot.y-(ot.y-C)*ut,Nt=ot.y-(ot.y-C)*xt,mt=.075+.008*Math.sin(lt.t*38);if(et.visible=ut<1,et.position.set(ot.x,(Ut+Nt)/2,ot.z),et.scale.set(mt,Math.max(.01,Ut-Nt),mt),xt>=1&&ut<1){K.g.visible=!0,K.heat=1,K.rip=1;let ft=Math.min(1,(j-.13)/A);lt.second?(K.mix=.5*ft,K.u.uTwist.value=ft*1.5):K.level=Math.max(K.level,ft)}ut>=1&&(K.level=1,lt.second&&(K.mix=.5),et.visible=!1,lt.phase="done",lt.t=0,s("plop"),n.dispatchEvent(new CustomEvent("wax-poured",{detail:lt.i})))}}else lt.phase==="done"&&(ht.length||lt.t>.12)&&(lt=null)}return Gt||ht.length>0}h=F=>{let vt=qt(F);X.forEach((K,Q)=>{if(K.fly>=0){K.fly+=F*l;let zt=K.fly/.55;K.g.position.y=.06+Math.sin(Math.min(1,zt)*1.9)*2.3,K.g.rotation.set(zt*2.2,zt*1.6,zt*.8),K.g.scale.setScalar(Math.max(.001,1-Math.max(0,zt-.45)/.55)),vt=!0,zt>=1&&(K.fly=-1,K.g.visible=!1,K.level=0,K.mix=0,K.lift.x=K.lift.v=0,K.g.rotation.set(0,0,0),K.g.scale.setScalar(1),K.g.position.y=.06,Zt(K));return}if(K.level>0){K.c.scale.y=Math.max(.03,K.level),K.heat>0&&lt?.c!==K&&(K.heat=Math.max(0,K.heat-F*.5*l),vt=!0),K.rip>0&&(lt?.c!==K&&(K.rip=Math.max(0,K.rip-F*1.1*l)),K.u.uTime.value+=F,K.mix>0&&K.heat>.2&&(K.u.uTwist.value+=F*K.heat*.35),vt=!0);let zt=K.heat*K.heat*(3-2*K.heat);K.u.uHeat.value=zt,K.u.uRip.value=K.rip,K.u.uMix.value=K.mix,K.m.roughness=.56-.46*zt,K.m.clearcoat=.15+.85*zt,K.m.clearcoatRoughness=.45-.4*zt}Ei(K.lift,Q===Wt&&K.level===1&&!P?.1:0,F,240,17)&&(vt=!0),K.g.position.y=.06+K.lift.x,Jt(K,F*l)&&(vt=!0)});let H=P?0:E;return(Math.abs(S.x-H)>.001||Math.abs(S.v)>.01)&&(vt=!0,S.v+=(P?1:-1)*15*(P?.6+(S.x-E):1)*F*l,S.x+=S.v*F,(P?S.x>=0:S.x<=E)&&(S.x=H,Math.abs(S.v)>.9?(S.v*=-.16,P&&!B&&(B=!0,s("snap"))):S.v=0),w.rotation.x=S.x,w.visible=P||S.x>E+.02),vt};let pe=0;u=()=>{let F=g.aspect,vt=Math.tan(g.fov*Math.PI/360),H=Math.max((F<1.1?6.3:8.2)/(2*vt*F),5.7/(2*vt)),K=pe===2?1.25:.9;g.position.set(0,.7+H*Math.sin(K),H*Math.cos(K)),g.lookAt(0,.55,-.05)};function me(F,vt){let H=R.getContext("2d");e(H,R.width,R.height,F,vt),I.needsUpdate=!0,f.touch()}let Me={pour:(F,vt)=>{ht.push({i:F,color:vt}),f.touch()},busy:()=>!!lt||ht.length>0,top:(F,vt)=>{Bt(X[F],vt),s("sprinkle"),f.touch()},pop:F=>{let vt=X[F];vt.level&&vt.fly<0&&(vt.fly=0,s("pop"),f.touch())},hover:F=>{F!==Wt&&(Wt=F,f.touch())},lid:F=>{P=F,F&&(w.visible=!0),B=!1,f.touch()},write:me,load(F){ht.length=0,lt=null,et.visible=!1,X.forEach((vt,H)=>{let K=F[H];vt.fly=-1,vt.g.rotation.set(0,0,0),vt.g.scale.setScalar(1),Zt(vt),vt.heat=0,vt.rip=0,vt.g.visible=!!K,vt.level=K?1:0,vt.c.scale.y=1,vt.mix=0,K&&(vt.u.uA.value.set(K.colors[0]),K.colors[1]&&(vt.u.uB.value.set(K.colors[1]),vt.mix=.5,vt.u.uTwist.value=1.9),K.top&&Bt(vt,K.top,!0)),vt.u.uMix.value=vt.mix,vt.u.uHeat.value=0,vt.u.uRip.value=0,vt.m.roughness=.56,vt.m.clearcoat=.15,vt.m.clearcoatRoughness=.45}),f.touch()},spots:()=>X.map((F,vt)=>{let H=Po(vt),K=[],Q=[];for(let[Gt,C]of[[-.72,-.72],[.72,-.72],[.72,.72],[-.72,.72]])for(let A of[.3,Jl]){let j=new W(H.x+Gt,A,H.z+C).project(g);K.push(j.x/2+.5),Q.push(.5-j.y/2)}let zt=Math.min(...K),St=Math.min(...Q);return{x:zt,y:St,w:Math.max(...K)-zt,h:Math.max(...Q)-St}}),snapshot(F,vt,H=20,K=1){let Q=Z.visible;Z.visible=!1,pe=K;let zt=f.photo(F,vt,H);return pe=0,Z.visible=Q,f.size(),zt},size:f.size,dispose:f.dispose};return f.size(),X.forEach(F=>{F.g.visible=!0}),Me.ready=f.begin(),X.forEach(F=>{F.g.visible=F.level>0}),i?.(Me),Me}var sn=Do(vo());var He=.13,Yi=7,Pi=(n,t=1)=>n.map(([e,i])=>({X:Math.round(e*t*he),Y:Math.round(i*t*he)}));function qi(n,t,e){let i=new sn.default.Clipper,s=new sn.default.Paths;return i.AddPaths(t,sn.default.PolyType.ptSubject,!0),e.length&&i.AddPaths(e,sn.default.PolyType.ptClip,!0),i.Execute(sn.default.ClipType[n],s,sn.default.PolyFillType.pftNonZero,sn.default.PolyFillType.pftNonZero),s}var Py=n=>n.map(t=>sn.default.Clipper.Orientation(t)?t:[...t].reverse()),dr=n=>qi("ctUnion",Py(n),[]),$l=(n,t)=>t.length?qi("ctDifference",n,dr(t)):n,Cy=n=>n.reduce((t,e)=>t+sn.default.Clipper.Area(e),0)/he/he,fi=n=>{let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let o of n)for(let l of o)t=Math.min(t,l.X),e=Math.max(e,l.X),i=Math.min(i,l.Y),s=Math.max(s,l.Y);return[t/he,e/he,i/he,s/he]},pr=(n,t)=>{let e=Math.cos(t.r||0),i=Math.sin(t.r||0);return n.map(s=>s.map(o=>({X:Math.round(o.X*e-o.Y*i+t.x*he),Y:Math.round(o.X*i+o.Y*e+t.y*he)})))};function Kl(n,t){let e;if(n.type==="text"){let s=vs(t.fonts[n.font]||t.fonts.brush,n.text||" ");if(!s.length)return[];e=Ms(s.map(f=>Pi(f,.0017)));let[o,l,h,u]=fi(e);e=e.map(f=>f.map(p=>({X:Math.round(p.X-(o+l)/2*he),Y:Math.round(p.Y-(h+u)/2*he)})))}else if(n.type==="shape"){let s=t.shapes[n.shape]||t.shapes.heart;e=$l(dr(s.add.map(o=>Pi(o,.026))),s.cut.map(o=>Pi(o,.026)))}else e=n.paths.map(s=>{let o=[];for(let l=0;l<s.length;l+=2)o.push({X:s[l]*10,Y:s[l+1]*10});return o});let i=n.s||1;return e=e.map(s=>s.map(o=>({X:Math.round(o.X*i*(n.flip?-1:1)),Y:Math.round(o.Y*i)}))),n.flip&&e.forEach(s=>s.reverse()),e}var Uh=n=>{let t=zn(n,.13);return qi("ctUnion",t,[]).filter(e=>sn.default.Clipper.Orientation(e)||Math.abs(sn.default.Clipper.Area(e))>.06*he*he)},pd=(n,t,e)=>{let i=0;for(let s of n)i+=sn.default.Clipper.PointInPolygon({X:Math.round(t*he),Y:Math.round(e*he)},s)?1:0;return i%2},Iy=(n,t,e)=>{let i=vs(n[t]||n.brush,e);if(!i.length)return 1;let s=i.flat().map(o=>o[0]);return(Math.max(...s)-Math.min(...s))*.0017};function Ry(n,t){let e=t.blanks[n.blank],i=(n.mm||e.mm)/Yi,s=(n.base==="hug"?n.pieces:[]).map(f=>{let p=Kl(f,t);return p.length?pr(p,f):null}).filter(Boolean),[o,l,h,u]=fi(jl(n,t,s).l);return[(l-o)*i,(u-h)*i]}function jl(n,t,e){let i=t.blanks[n.blank],s;if(n.base==="hug")s=e.length?zn(qi("ctUnion",zn(dr(e.flat()),.55),[]).filter(b=>sn.default.Clipper.Orientation(b)),-.22):dr([Pi(t.bases.circle[1][0],Yi/200)]);else{let b=t.bases[n.base]||t.bases.heart,v=M=>Pi(M,Yi/100);s=$l(dr(b[1].map(v)),(b[2]||[]).map(v))}if(i.hang==="clock"){let[b,v,M,w]=fi(s),R=(b+v)/2,I=(M+w)/2,N=4.5*Yi/(n.mm||i.mm),E=[];for(let S=0;S<32;S++)E.push([R+N*Math.cos(S/32*6.2832),I+N*Math.sin(S/32*6.2832)]);return{l:$l(s,[Pi(E)]),hole:[R,I]}}if(i.hang==="reel"){let[b,v,,M]=fi(s);return{l:s,hole:[(b+v)/2,M]}}if(!i.hang)return{l:s,hole:null};let[o,l,h,u]=fi(s),f=(b,v)=>pd(s,b,v),p=0,g=u,m=(o+l)/2;for(p={bunny:-1.05,sitbunny:1.54}[n.base]??m;g>h&&!f(p,g);)g-=.03;let x=g;if(g-=.42,n.base==="hug"||!f(p-.3,g)||!f(p+.3,g)){g=x+.08;let b=[];for(let v=0;v<40;v++)b.push([p+.46*Math.cos(v/40*6.2832),g+.46*Math.sin(v/40*6.2832)]);s=qi("ctUnion",s,[Pi(b)])}let y=[];for(let b=0;b<32;b++)y.push([p+.17*Math.cos(b/32*6.2832),g+.17*Math.sin(b/32*6.2832)]);return{l:$l(s,[Pi(y)]),hole:[p,g]}}function md(n,t){let e=t.blanks[n.blank],i=h=>({...t.finish(h),dark:h==="walnut"}),s=[],o=[];n.pieces.forEach((h,u)=>{let f=Kl(h,t);if(!f.length)return;let p=h.edge&&h.edge!=="none"?Uh(f):null,g=`${u+1} ${h.type==="text"?h.text:h.type==="shape"?t.shapes[h.shape].name:"drawing"}`;o.push(pr(p||f,h)),p&&s.push({n:`${g} edge, ${i(h.edge).n}`,f:i(h.edge),l:p,g:zn(f,-.05)}),s.push({n:`${g}, ${i(h.fill).n}`,f:i(h.fill),l:f})});let l=jl(n,t,o);return s.unshift({n:"Board, "+i(n.fill).n,f:i(n.fill),l:l.l,g:o.flatMap(h=>qi("ctIntersection",zn(dr(h),-.05),l.l))}),{k:(n.mm||e.mm)/Yi,parts:e.pair?[...s,...s.map(h=>({...h,n:h.n+" (second earring)"}))]:s}}function Ly(n,{lib:t,stage:e="#F3EDE6",onPick:i=()=>{},onEdit:s=()=>{},onStroke:o=()=>{},sound:l=()=>{},onReady:h,fixed:u}){let f=matchMedia("(prefers-reduced-motion: reduce)").matches,p=()=>!1,g=()=>{},m=fr(n,{bg:e,fov:26,reach:8.5,key:[-6,12,5],tick:U=>p(U),place:()=>g()}),{scene:x,cam:y,cv:b}=m,v=m.renderer.capabilities.getMaxAnisotropy();b.style.touchAction="none";let M=new Be,w=new Be;[M,w].forEach(U=>{U.rotation.x=-Math.PI/2,x.add(U)});let R={},I=U=>{let it=new Mi(U);return it.colorSpace=je,it.wrapS=it.wrapT=Oi,it.anisotropy=v,it},N={},E=()=>{let U=document.createElement("canvas");U.width=U.height=512;let it=U.getContext("2d");it.fillStyle="#DCDCDC",it.fillRect(0,0,512,512);for(let bt=0;bt<16e3;bt++){let Ft=150+Math.random()*105|0;it.fillStyle=`rgb(${Ft},${Ft},${Ft})`,it.fillRect(Math.random()*512,Math.random()*512,1.5+Math.random()*3,1.5+Math.random()*3)}return U};function S(U){if(N[U])return N[U];let it=t.finish(U),bt=te=>new ke({roughness:.6,metalness:0,envMapIntensity:.8,...te}),Ft=(te,ue)=>R[te]||=ue(),Ht;if(it.k==="wood")Ht=bt({map:Ft("w"+U,()=>I(_s(U==="walnut"?"walnut":"light"))),roughness:.74});else if(it.k==="pattern")Ht=bt({map:Ft(U,()=>I(gs(it.p).color)),roughness:.66}),Ht.userData.wide=1;else if(it.k==="metal")Ht=bt({color:it.c,metalness:.82,roughness:.2,envMapIntensity:2.6});else if(it.k==="glitter"){let te=Ft("gl",()=>I(E()));Ht=bt({color:it.c,map:te,metalness:.25,roughness:.45,roughnessMap:te,bumpMap:te,bumpScale:1.2,envMapIntensity:1.7})}else it.k==="acrylic"?Ht=new ke({color:it.c,transparent:!0,opacity:U==="clear"?.3:.62,roughness:.05,envMapIntensity:1.7}):Ht=bt({color:it.c,map:Ft("pg",()=>I(bo()))});return N[U]=Ht}let P=new ke({color:"#4A2C18",roughness:.85}),B=new ke({color:"#D9B25C",metalness:1,roughness:.25}),O=new ke({color:"#C9CDD0",metalness:1,roughness:.25}),X=new ke({color:"#B58F5E",roughness:.95}),Z=new ke({color:"#211E1D",roughness:.5}),z=new ke({color:"#D8DEE0",roughness:.2,transparent:!0,opacity:.75});function q(U,it,bt){let Ft=new Rn(Eo(U),{depth:He-.04,bevelEnabled:!0,bevelThickness:.02,bevelSize:.016,bevelSegments:2,curveSegments:4}),Ht=S(it),te=Ft.attributes.position,ue=new Float32Array(te.count*2),[ge,Ie]=Ht.userData.wide?[9.7,3.1]:t.finish(it).k==="wood"?[6,3]:[3,3];for(let Ye=0;Ye<te.count;Ye++)ue[Ye*2]=te.getX(Ye)/ge+.5,ue[Ye*2+1]=te.getY(Ye)/Ie+.5;Ft.setAttribute("uv",new mn(ue,2)),Ft.translate(0,0,.02);let De=t.finish(it).k,Ne=new Oe(Ft,[Ht,De==="acrylic"||De==="metal"?Ht:P]);return Ne.castShadow=Ne.receiveShadow=!0,Ne.position.z=bt,Ne}let $=null,et=[],tt=null,dt="",st=null,ot=null,Mt=null,Rt=[Yi,Yi],nt=[0,0],Y=null,yt=!1,Et=U=>et.find(it=>it.d.id===U),Xt=U=>{U.traverse(it=>it.geometry?.dispose()),U.clear()};function At(U){Xt(U.g),U.l=Kl(U.d,t),U.box=U.l.length?fi(U.l):[-.5,.5,-.5,.5],U.e=U.l.length&&U.d.edge&&U.d.edge!=="none"?Uh(U.l):null,U.l.length&&(U.e&&U.g.add(q(U.e,U.d.edge,0)),U.g.add(q(U.l,U.d.fill,U.e?He:0))),U.h=U.e?He*2:He,U.made=kt(U.d)}let kt=U=>JSON.stringify([U.type,U.text,U.font,U.shape,U.s,U.flip,U.fill,U.edge,U.paths?.length,U.paths?.[0]?.length]);function ne(){let U=et.map(ge=>ge.l.length?pr(ge.e||ge.l,ge.d):[]);et.forEach((ge,Ie)=>{let De=He;for(let Ne=0;Ne<Ie;Ne++)U[Ie].length&&U[Ne].length&&Math.abs(Cy(qi("ctIntersection",U[Ie],U[Ne])))>.004&&(De=Math.max(De,et[Ne].z+et[Ne].h));ge.z=De});let it=JSON.stringify([$.blank,$.base,$.fill,$.base==="hug"?et.map(ge=>[ge.made,ge.d.x,ge.d.y,ge.d.r]):0]);if(it===dt)return;dt=it;let bt=jl($,t,U.filter(ge=>ge.length));tt&&(tt.geometry.dispose(),M.remove(tt)),tt=q(bt.l,$.fill,0),M.add(tt),st&&(Xt(st),M.remove(st)),st=Bt(t.blanks[$.blank],bt),st&&M.add(st);let Ft=fi(bt.l),Ht={hook:1.9,ring:2.3,twine:2.2,chain:2.6,reel:1.9}[t.blanks[$.blank].hang]||0;Rt=[Ft[1]-Ft[0],Ft[3]-Ft[2]+Ht],nt=[(Ft[0]+Ft[1])/2,(Ft[2]+Ft[3]+Ht)/2];let te=t.blanks[$.blank].pair,ue=Rt[0]/2+.45;M.position.x=te?-ue-nt[0]:-nt[0],w.position.x=ue-nt[0],w.visible=!!te,M.position.z=w.position.z=nt[1],te&&(Rt[0]=Rt[0]*2+.9),g()}function Bt({hang:U,pegs:it},{l:bt,hole:Ft}){if(!Ft&&!it)return null;let Ht=new Be,te=(Ie,De)=>{let Ne=new Oe(Ie,De);return Ne.castShadow=Ne.receiveShadow=!0,Ht.add(Ne),Ne},ue=(Ie,De,Ne,Ye=60)=>te(new ri(new Zn(Ie.map(kn=>new W(...kn))),Ye,De,8),Ne);if(it){let[Ie,De,Ne,Ye]=fi(bt),kn=On=>{let Ve=Ne;for(;Ve<Ye&&!pd(bt,On,Ve);)Ve+=.04;return Ve},Gn=(De-Ie)*.78;for(let On=0;On<it;On++){let Ve=(Ie+De)/2-Gn/2+Gn*On/(it-1),qe=kn(Ve)+.42,Ss=te(new Pn(.12,.12,.05,20),B);Ss.rotation.x=Math.PI/2,Ss.position.set(Ve,qe,He+.02),ue([[Ve,qe,He],[Ve,qe,He+.3],[Ve,qe-.16,He+.4],[Ve,qe-.36,He+.42],[Ve,qe-.46,He+.56],[Ve,qe-.36,He+.7],[Ve,qe-.24,He+.72]],.04,B,30)}}if(!Ft)return Ht;let ge=new Be;return ge.position.set(Ft[0],Ft[1],0),Zt(U,ge),Ht.add(ge),Ht}function Zt(U,it){let bt=(te,ue)=>{let ge=new Oe(te,ue);return ge.castShadow=ge.receiveShadow=!0,it.add(ge),ge},Ft=(te,ue,ge,Ie=60)=>bt(new ri(new Zn(te.map(De=>new W(...De))),Ie,ue,8),ge),Ht=(te,ue,ge,Ie,De)=>{let Ne=bt(new js(ue,ge,12,48),Ie);Ne.position.set(0,te,He*.7),Ne.rotation.x=De};if(U==="hook")Ht(.24,.27,.035,B,.55),Ft([[0,.5,.16],[0,.95,.16],[.12,1.35,.16],[.42,1.5,.16],[.68,1.28,.14],[.72,.8,.1],[.7,.35,.06]],.032,B),bt(new vn(.09,16,12),B).position.set(0,.72,.16);else if(U==="ring")Ht(.26,.3,.05,O,.55),Ht(.72,.26,.045,O,-.5),Ht(1.5,.72,.07,O,.12);else if(U==="chain"){Ht(.2,.24,.035,B,.55);for(let te of[-1,1])for(let ue=0;ue<17;ue++){let ge=ue/16,Ie=bt(new js(.085,.022,8,18),B);Ie.scale.set(1,1.35,1),Ie.position.set(te*(.05+1.5*ge+.5*ge*ge),.5+2*ge-.1*ge*ge,.09),Ie.rotation.set(0,ue%2?1.1:.2,-te*(.65+.15*ge))}}else if(U==="reel"){let te=bt(new Pn(1.15,1.15,.12,48),Z);te.rotation.x=Math.PI/2,te.position.set(0,.15,-.07);let ue=new qn(.5,.8,.06);bt(ue,z).position.set(0,1.5,-.05);let Ie=bt(new Pn(.09,.09,.06,20),O);Ie.rotation.x=Math.PI/2,Ie.position.set(0,1.65,.01)}else if(U==="clock"){let te=(ge,Ie,De,Ne)=>{let Ye=bt(new qn(Ie,ge,.035),Z);Ye.position.set(Math.sin(De)*(ge/2-.22),Math.cos(De)*(ge/2-.22),Ne),Ye.rotation.z=-De};te(1.75,.17,-.98,He*3.4),te(2.6,.11,1.05,He*3.8);let ue=bt(new Pn(.16,.16,He*4,24),Z);ue.rotation.x=Math.PI/2,ue.position.z=He*2.2}else{for(let te of[-1,1])Ft([[0,-.02,.02],[.1*te,.25,.2],[.42*te,1,.1],[.3*te,1.75,.07],[0,2.05,.08+te*.02]],.05,X);for(let te=0;te<2;te++)bt(new vn(.17,20,16),S("wood")).position.set(0,.34+te*.3,.2)}return it}function Jt(){w.visible&&((yt||w.children.length!==M.children.length)&&(w.clear(),M.children.forEach(U=>w.add(U.clone(!0))),yt=!1),M.children.forEach((U,it)=>{w.children[it].position.copy(U.position),w.children[it].quaternion.copy(U.quaternion),w.children[it].scale.copy(U.scale)}))}function ht(U,it){let bt=et;$=U,et=U.pieces.map(Ft=>{let Ht=bt.find(ue=>ue.d.id===Ft.id),te=!Ht;return Ht||(Ht={g:new Be,z:He,lift:{x:it||f?0:1.6,v:0},wx:{x:0,v:0},wy:{x:0,v:0}}),Ht.d=Ft,te&&M.add(Ht.g),Ht.made!==kt(Ft)&&At(Ht),Ht}),bt.filter(Ft=>!et.includes(Ft)).forEach(Ft=>{Xt(Ft.g),M.remove(Ft.g)}),ot&&!Et(ot)&&(ot=null),Mt&&!et.includes(Mt.p)&&(Mt=null),ne(),et.forEach(Ft=>{Ft.at||=Ft.z}),yt=!0,m.touch()}let lt={x:0,y:.36},gt={x:0,y:.36},Wt=1;g=()=>{let U=Math.tan(y.fov*Math.PI/360),it=Math.max((Rt[0]+1.2)/(2*U*y.aspect),(Rt[1]+1.3)/(2*U))/Wt+.6,bt=Math.max(.015,lt.y);y.position.set(it*Math.sin(bt)*Math.sin(lt.x),it*Math.cos(bt),it*Math.sin(bt)*Math.cos(lt.x)),y.lookAt(0,0,0)},p=U=>{let it=!1,bt=1-Math.exp(-U*9);for(let Ht of["x","y"]){let te=gt[Ht]-lt[Ht];Math.abs(te)>8e-4&&(lt[Ht]+=te*bt,it=!0)}it&&g();let Ft=!1;return et.forEach(Ht=>{let te=Mt?.p===Ht;Ei(Ht.lift,te?.5:0,U,260,te?22:17)&&(Ft=!0),Ht.lift.x<0&&(Ht.lift.x=0,Ht.lift.v<-1.2&&!Ht.quiet&&l("click"),Ht.lift.v*=-.25);let ue=Ht.z-Ht.at;Math.abs(ue)>.001&&(Ht.at+=ue*bt*1.4,Ft=!0),Ei(Ht.wx,0,U,170,13)&&(Ft=!0),Ei(Ht.wy,0,U,170,13)&&(Ft=!0),Ht.g.position.set(Ht.d.x,Ht.d.y,Ht.at+Ht.lift.x+.002),Ht.g.rotation.set(Ht.wx.x,Ht.wy.x,Ht.d.r||0,"XYZ")}),(Mt||Ut||j)&&(Ft=!0),Jt(),H(),Ft?2:it?1:0};let Tt=document.createElement("div");Tt.className="bd-ov",Tt.innerHTML='<svg aria-hidden="true"><polygon/></svg><button type="button" class="bd-turn" aria-label="Turn and resize. Drag it."><svg viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9M20 3.5V8h-4.5"/></svg></button><button type="button" class="bd-del" aria-label="Remove this piece"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><canvas aria-hidden="true"></canvas>',Tt.hidden=!1,n.append(Tt);let se=Tt.querySelector("polygon"),qt=Tt.querySelector(".bd-turn"),pe=Tt.querySelector(".bd-del"),me=Tt.querySelector("canvas"),Me=new W,F=0,vt=(U,it,bt)=>(Me.set(U,it,bt),(F?w:M).updateWorldMatrix(!0,!1),Me.applyMatrix4((F?w:M).matrixWorld).project(y),[(Me.x/2+.5)*n.clientWidth,(.5-Me.y/2)*n.clientHeight]);function H(){let U=ot&&Et(ot);if(Tt.classList.toggle("on",!!U),!U)return;let it=.16,[bt,Ft,Ht,te]=U.box,ue=Math.cos(U.d.r||0),ge=Math.sin(U.d.r||0),Ie=U.at+U.h+U.lift.x,De=[[bt-it,te+it],[Ft+it,te+it],[Ft+it,Ht-it],[bt-it,Ht-it]].map(([Ve,qe])=>vt(U.d.x+Ve*ue-qe*ge,U.d.y+Ve*ge+qe*ue,Ie));se.setAttribute("points",De.map(Ve=>Ve.map(qe=>qe.toFixed(1)).join()).join(" "));let Ne=([Ve,qe])=>[Math.max(20,Math.min(n.clientWidth-20,Ve)),Math.max(20,Math.min(n.clientHeight-20,qe))],[Ye,kn]=Ne(De[1]),[Gn,On]=Ne(De[0]);qt.style.transform=`translate(${Ye}px,${kn}px)`,pe.style.transform=`translate(${Gn}px,${On}px)`}let K=new io,Q=new Pt,zt=new pn(new W(0,1,0),0),St=new W,Gt=U=>{let it=b.getBoundingClientRect();Q.set((U.clientX-it.left)/it.width*2-1,1-(U.clientY-it.top)/it.height*2),K.setFromCamera(Q,y)},C=(U,it)=>{if(Gt(U),zt.constant=-it,!K.ray.intersectPlane(zt,St))return null;let bt=F?w:M;return[St.x-bt.position.x,-(St.z-bt.position.z)]},A=new Map,j=null,xt=null,ut=null,Ut=null,Nt=!1;function mt(U){if(u)return null;Gt(U);for(let[it,bt]of[[0,M],[1,w]]){if(!bt.visible)continue;let Ft=[];et.forEach((te,ue)=>{(it?bt.children[M.children.indexOf(te.g)]:te.g)?.children.forEach(Ie=>{Ie.userData.p=ue,Ft.push(Ie)})});let Ht=K.intersectObjects(Ft,!1)[0];if(Ht)return F=it,et[Ht.object.userData.p]}return null}let ft=U=>{ot=U,H(),m.wake()};function Vt(U){if(U.button)return;if(b.setPointerCapture?.(U.pointerId),A.set(U.pointerId,U),Y){F=0;let bt=C(U,He);bt&&(w.visible&&bt[0]>Rt[0]/4+.5&&(F=1),ut=[C(U,He)],Ot());return}if(A.size===2&&ot){let bt=Et(ot),[Ft,Ht]=[...A.values()];Mt=null,j={p:bt,d:Math.hypot(Ft.clientX-Ht.clientX,Ft.clientY-Ht.clientY),a:Math.atan2(Ht.clientY-Ft.clientY,Ht.clientX-Ft.clientX),s:bt.d.s,r:bt.d.r||0};return}let it=mt(U);if(Nt=!1,it){let bt=it.at+it.h,Ft=C(U,bt);Mt={p:it,z:bt,dx:it.d.x-Ft[0],dy:it.d.y-Ft[1],x:it.d.x,y:it.d.y},ot!==it.d.id&&(ot=it.d.id,i(it.d.id)),b.classList.add("grab"),m.wake()}else xt={x:U.clientX,y:U.clientY,a:gt.x,b:gt.y}}function ie(U){if(A.has(U.pointerId)&&A.set(U.pointerId,U),ut){let it=C(U,He),bt=ut[ut.length-1];it&&Math.hypot(it[0]-bt[0],it[1]-bt[1])>.04&&(ut.push(it),Ot());return}if(j&&A.size===2){let[it,bt]=[...A.values()],Ft=Math.hypot(it.clientX-bt.clientX,it.clientY-bt.clientY),Ht=Math.atan2(bt.clientY-it.clientY,bt.clientX-it.clientX);Lt(j.p,j.s*Ft/j.d,j.r-(Ht-j.a));return}if(Mt){let it=C(U,Mt.z);if(!it)return;let bt=it[0]+Mt.dx,Ft=it[1]+Mt.dy;if(!Nt&&Math.hypot(bt-Mt.x,Ft-Mt.y)<.06)return;Nt=!0;let Ht=5;bt=Math.max(-Ht,Math.min(Ht,bt)),Ft=Math.max(-Ht,Math.min(Ht,Ft));let te=Math.abs(bt)<.09;te&&!Mt.snap&&l("tick"),Mt.snap=te,te&&(bt=0);let ue=Mt.p;ue.wy.v+=(bt-ue.d.x)*5,ue.wx.v-=(Ft-ue.d.y)*5,ue.wy.v=Math.max(-5,Math.min(5,ue.wy.v)),ue.wx.v=Math.max(-5,Math.min(5,ue.wx.v)),ue.d.x=bt,ue.d.y=Ft,m.wake();return}xt&&(!Nt&&Math.hypot(U.clientX-xt.x,U.clientY-xt.y)>5&&(Nt=!0),gt.x=Math.max(-1.3,Math.min(1.3,xt.a-(U.clientX-xt.x)*.006)),gt.y=Math.max(0,Math.min(1.15,xt.b-(U.clientY-xt.y)*.005)),m.wake())}function G(U){if(A.delete(U.pointerId),b.classList.remove("grab"),ut){let it=ut;ut=null,Ot(),o(it);return}if(j){j=null,Yt(),_t();return}if(Mt){let it=Mt;Mt=null,Nt&&(ne(),_t()),m.wake();return}xt&&!Nt&&U.type==="pointerup"&&(ot=null,i(null),H(),m.wake()),xt=null}let _t=()=>{et.forEach(U=>{for(let it of["x","y","r","s"])U.d[it]&&(U.d[it]=Math.round(U.d[it]*1e3)/1e3)}),s($)};function Lt(U,it,bt){it=Math.max(.25,Math.min(3.4,it));let Ft=Math.round(bt/(Math.PI/12))*(Math.PI/12);Math.abs(bt-Ft)<.05&&(bt=Ft);let Ht=it/(U.cut||=U.d.s);U.g.scale.set(Ht,Ht,1);let te=it/U.d.s;U.box=U.box.map(ue=>ue*te),U.d.s=it,U.d.r=bt,m.wake()}function Yt(){et.forEach(U=>{U.cut&&(U.cut=0,U.g.scale.set(1,1,1),At(U))}),yt=!0,ne(),m.wake()}b.addEventListener("pointerdown",Vt),b.addEventListener("pointermove",ie),b.addEventListener("pointerup",G),b.addEventListener("pointercancel",G);let $t=U=>{U.pointerType==="mouse"&&!A.size&&(b.style.cursor=Y?"crosshair":mt(U)?"move":"grab")},Kt=0;b.addEventListener("pointermove",U=>{Kt||(Kt=setTimeout(()=>{Kt=0,$t(U)},120))}),qt.addEventListener("pointerdown",U=>{let it=Et(ot);if(!it)return;U.preventDefault(),qt.setPointerCapture(U.pointerId);let bt=C(U,it.at+it.h),Ft=bt[0]-it.d.x,Ht=bt[1]-it.d.y;Ut={p:it,d:Math.hypot(Ft,Ht)||.1,a:Math.atan2(Ht,Ft),s:it.d.s,r:it.d.r||0}}),qt.addEventListener("pointermove",U=>{if(!Ut)return;let it=Ut.p,bt=C(U,it.at+it.h),Ft=bt[0]-it.d.x,Ht=bt[1]-it.d.y;Lt(it,Ut.s*Math.hypot(Ft,Ht)/Ut.d,Ut.r+Math.atan2(Ht,Ft)-Ut.a)});let de=()=>{Ut&&(Ut=null,Yt(),_t(),l("click"))};qt.addEventListener("pointerup",de),qt.addEventListener("pointercancel",de),pe.addEventListener("click",()=>{let U=ot;U&&($.pieces=$.pieces.filter(it=>it.id!==U),ot=null,l("pop"),ht($),s($),i(null))});function Ot(){let U=n.clientWidth,it=n.clientHeight,bt=Math.min(2,devicePixelRatio||1);me.width!==U*bt&&(me.width=U*bt,me.height=it*bt);let Ft=me.getContext("2d");if(Ft.setTransform(bt,0,0,bt,0,0),Ft.clearRect(0,0,U,it),!ut)return;let Ht=vt(0,0,He),te=vt(1,0,He);if(Ft.lineWidth=Math.max(2,(te[0]-Ht[0])*Y.w),Ft.lineCap=Ft.lineJoin="round",Ft.strokeStyle=Y.color,Ft.beginPath(),ut.forEach((ue,ge)=>{let Ie=vt(ue[0],ue[1],He);ge?Ft.lineTo(...Ie):Ft.moveTo(Ie[0],Ie[1]+.01)}),ut.length===1){let ue=vt(ut[0][0],ut[0][1],He);Ft.lineTo(ue[0]+.1,ue[1])}Ft.stroke()}let we=new ResizeObserver(()=>requestAnimationFrame(H));we.observe(n);let oe={load:ht,select:ft,get picked(){return ot},recut:()=>{Yt()},pen:U=>{Y=U,b.style.cursor=U?"crosshair":"",U&&(gt.x=0,gt.y=.02,ft(null))},nudge(U,it){let bt=Et(ot);bt&&(bt.d.x+=U,bt.d.y+=it,ne(),_t(),m.wake())},spin(U,it){let bt=Et(ot);bt&&Lt(bt,it??bt.d.s,U??bt.d.r??0)},settle(){Yt(),_t()},view:U=>{[gt.x,gt.y]={top:[0,.02],front:[0,.36],tilt:[-.62,.98]}[U],f&&(Object.assign(lt,gt),g()),m.wake()},zoom:U=>{Wt=Math.max(.8,Math.min(2.2,Wt*U)),g(),m.wake()},snapshot(U,it,bt=16){let Ft=[lt.x,lt.y,Wt];lt.x=-.12,lt.y=.36,Wt=1,et.forEach(te=>{te.lift.x=0,te.at=te.z,te.g.position.set(te.d.x,te.d.y,te.z+.002),te.g.rotation.set(0,0,te.d.r||0)}),Jt();let Ht=m.photo(U,it,bt);return[lt.x,lt.y,Wt]=Ft,m.size(),Ht},dispose(){we.disconnect(),clearTimeout(Kt),Object.values(R).forEach(U=>U.dispose()),m.dispose(),Tt.remove()}};return m.size(),oe.ready=m.begin(),h?.(oe),oe}function Dy(n,t){let e=new sn.default.ClipperOffset(2,6),i=new sn.default.Paths;n.forEach(g=>e.AddPath(Pi(g.length>1?g:[g[0],[g[0][0]+.01,g[0][1]]]),sn.default.JoinType.jtRound,sn.default.EndType.etOpenRound)),e.Execute(i,t/2*he);let s=qi("ctUnion",i,[]),[o,l,h,u]=fi(s),f=(o+l)/2,p=(h+u)/2;return{x:f,y:p,paths:s.map(g=>g.flatMap(m=>[Math.round((m.X-f*he)/10),Math.round((m.Y-p*he)/10)]))}}function Ny(n,t,e){let i=t.blanks[n.blank],s=(n.mm||i.mm)/Yi,o=x=>t.finish(x),l=[],h=[];for(let x of n.pieces){let y=Kl(x,t);if(!y.length)continue;let b=x.edge&&x.edge!=="none"?Uh(y):null;b&&h.push([pr(b,x),o(x.edge)]),h.push([pr(y,x),o(x.fill)]),l.push(pr(b||y,x))}e||h.unshift([jl(n,t,l).l,o(n.fill)]);let[u,f,p,g]=fi(h.flatMap(x=>x[0])),m=x=>+x.toFixed(2);return{w:m((f-u)*s),h:m((g-p)*s),list:h.map(([x,y])=>({f:y,d:x.map(b=>"M"+b.map(v=>`${m((v.X/he-u)*s)} ${m((g-v.Y/he)*s)}`).join("L")+"Z").join("")}))}}var rn=Do(vo());var dn=Do(vo());var vd=[300,284],zh=[426,312],gd=4,Oy=.6,Ji=n=>+n.toFixed(2),Md=n=>["metal","glitter","acrylic"].includes(n.k),$i=n=>{let t=1e12,e=-1e12,i=1e12,s=-1e12;for(let o of n)for(let l of o)t=Math.min(t,l.X),e=Math.max(e,l.X),i=Math.min(i,l.Y),s=Math.max(s,l.Y);return[t/he,e/he,i/he,s/he]},mr=(n,t,e)=>{let i=new dn.default.Clipper,s=new dn.default.Paths;return i.AddPaths(t,dn.default.PolyType.ptSubject,!0),i.AddPaths(e,dn.default.PolyType.ptClip,!0),i.Execute(dn.default.ClipType[n],s,dn.default.PolyFillType.pftNonZero,dn.default.PolyFillType.pftNonZero),s},kh=n=>Math.abs(n.reduce((t,e)=>t+dn.default.Clipper.Area(e),0)),di=n=>n.map(t=>t.map(e=>({X:-e.Y,Y:e.X}))),Io=14,Bh=4,Ci=6.5;function Fy(n,t,e){let i=Io-Ci,s=Math.asin(Bh/Ci),o=[[n-Bh*.9,t]];for(let l=0;l<=26;l++){let h=-Math.PI/2-s-(Math.PI*2-s*2)*l/26;o.push([n+Ci*Math.cos(h),t+i+Ci*Math.sin(h)])}return o.push([n+Bh*.9,t]),o.map(([l,h])=>({X:Math.round(n*e+(l-n)*e),Y:Math.round(t*e+(h-t)*e)}))}var Zi=Math.round,Hh=(n,t,e,i,s)=>[[n,e],[t,e],[t,i],[n,i]].map(([o,l])=>({X:Zi(o*s),Y:Zi(l*s)})),ec=(n,t)=>$i(n).map(e=>e*he/t),Sd=(n,t,e)=>{let[i,s]=ec(n,e);return mr("ctIntersection",n,[Hh(i-1,s+1,t-2/e,t+2/e,e)]).map(o=>o.map(l=>l.X/e)).map(o=>[Math.min(...o),Math.max(...o)]).sort((o,l)=>o[0]-l[0])};function Gh(n,t,e,i){let s=[];for(let[o,l]of Sd(n,t,e)){let h=l-o;if(h<Ci*2+8)continue;let u=Math.max(1,Zi(h/90));for(let f=0;f<u;f++)for(let p of[0,12,-12,24,-24,36,-36]){let g=o+h*(f+.5)/u+p,m=[Hh(g-Ci-3.5,g+Ci+3.5,t-3,t+Io+3.5,e)];if(!(i.some(x=>Math.abs(x-g)<Ci+6)||s.some(x=>Math.abs(x-g)<Ci*2+8)||kh(mr("ctDifference",m,n))>.002*kh(m))){s.push(g);break}}}return s.sort((o,l)=>o-l)}function _d(n,t,e,i){let[s,o,l,h]=ec(n,e),u=Zi(t*e),f=Zi((s-50)*e),p=Zi((o+50)*e),g=[{X:f,Y:u},...i.flatMap(m=>Fy(m,t,e).map((x,y,b)=>y===0||y===b.length-1?{X:x.X,Y:u}:x)),{X:p,Y:u}];return[l-50,h+50].map(m=>{let x=[...g,{X:p,Y:Zi(m*e)},{X:f,Y:Zi(m*e)}];return mr("ctIntersection",n,[dn.default.Clipper.Orientation(x)?x:x.reverse()])})}var Uy=(n,t)=>n<=t+.01?1:1+Math.ceil((n-t)/(t-Io)-.001);function xd(n,t,e){let[,,i,s]=ec(n,e),o=Uy(s-i,t),l=[],h=i;for(let u=1;u<o;u++){let f=h+t-Io,p=Math.max(h+20,s-t-(o-1-u)*(t-Io)),g=Math.max(p,Math.min(f,i+(s-i)*u/o));if(!Gh(n,g,e,[]).length){let m=1e9;for(let x=0;x<=30;x++){let y=p+(f-p)*x/30,b=Sd(n,y,e).reduce((v,[M,w])=>v+w-M,0)+Math.abs(y-g)*.02;b<m&&(m=b,g=y)}}l.push(g),h=g}return l}function Ql(n,t,e,i){let s=xd(n,e,i),[o,l,h,u]=ec(n,i),f=[h-1,...s,u+1],p=f.slice(1).map((x,y)=>xd(di(mr("ctIntersection",n,[Hh(o-1,l+1,f[y],x,i)])),t,i)),g=n,m=[];return s.forEach((x,y)=>{let[b,v]=_d(g,x,i,Gh(g,x,i,[...p[y],...p[y+1]]));m.push(b),g=v}),m.push(g),m.flatMap((x,y)=>{let b=di(x),v=[];for(let M of p[y]){let[w,R]=_d(b,M,i,Gh(b,M,i,[]));v.push(w),b=R}return[...v,b].map(Vh)})}var Vh=n=>di(di(di(n)));function bd(n,t,e){let i=he/t,[s,o,l,h]=$i(n).map(m=>m*t);if(o-s<=e[0]+.01&&h-l<=e[1]+.01)return null;if(o-s<=e[1]+.01&&h-l<=e[0]+.01)return{turn:1,list:[di(n)]};let u=di(n),[f,p]=e;return[[0,Ql(n,f,p,i)],[0,Ql(u,p,f,i).map(Vh)],[1,Ql(u,f,p,i)],[1,Ql(di(u),p,f,i).map(Vh)]].map(([m,x])=>({turn:m,list:x.filter(y=>kh(y)>4*i*i)})).reduce((m,x)=>x.list.length<m.list.length?x:m)}function By(n,t,e){let i=new dn.default.PolyTree,s=new dn.default.Clipper,o=[];s.AddPaths(n,dn.default.PolyType.ptSubject,!0),s.Execute(dn.default.ClipType.ctUnion,i,dn.default.PolyFillType.pftNonZero,dn.default.PolyFillType.pftNonZero);let l=w=>{for(let R of w.Childs())o.push([R.Contour(),...R.Childs().map(I=>I.Contour())]),R.Childs().forEach(l)};if(l(i),o.length<2)return[n];let[h,u,f,p]=$i(n),g=u-h>=p-f,m=w=>{let R=$i(w);return g?R[0]:-R[3]},x=w=>{let R=$i(w),I=(R[1]-R[0])*t,N=(R[3]-R[2])*t;return I<=e[0]&&N<=e[1]||I<=e[1]&&N<=e[0]};o.sort((w,R)=>m(w)-m(R));let y=o.map(w=>$i(w)),b=w=>w?g?y[w][0]-Math.max(...y.slice(0,w).map(R=>R[1])):Math.min(...y.slice(0,w).map(R=>R[2]))-y[w][3]:0,v=[[0,0,-1]];for(let w=1;w<=o.length;w++){v[w]=[1e9,0,w-1];for(let R=w-1;R>=0&&!(R<w-1&&!x(o.slice(R,w).flat()));R--){let I=v[R][0]+1,N=v[R][1]+b(R)*t;(I<v[w][0]||I===v[w][0]&&N>v[w][1])&&(v[w]=[I,N,R])}}let M=[];for(let w=o.length;w>0;w=v[w][2])M.unshift(o.slice(v[w][2],w).flat());return M}var zy=(n,t,e)=>{let i=e||Md(n.f)||n.f.k==="wood"&&!n.f.dark&&!n.g?.length&&!n.art?zh:vd;if(!bd(n.l,t,i))return[n];let s=By(n.l,t,i);return s.flatMap((o,l)=>ky({...n,l:o,n:s.length>1?`${n.n} (part ${l+1} of ${s.length})`:n.n},t,i))},ky=(n,t,e)=>{let i=bd(n.l,t,e);if(!i)return[n];let s=n.g?.length?i.turn?di(n.g):n.g:[],o=n.art?.map(l=>({...l,l:i.turn?di(l.l):l.l}));return i.list.map((l,h)=>({...n,l,g:s.length?mr("ctIntersection",s,l):[],turned:i.turn,...o?{art:o.map(u=>({...u,l:mr("ctIntersection",u.l,l)})).filter(u=>u.l.length)}:{},n:i.list.length>1?`${n.n} (puzzle piece ${h+1} of ${i.list.length})`:n.n,puzzle:i.list.length>1}))};function yd(n,t,e){let i=new Map,s=e?zh:vd;for(let l of n){let h=$i(l.l),u={...l,o:h,w:(h[1]-h[0])*t,h:(h[3]-h[2])*t},f=Md(l.f)?l.f.n:"";i.has(f)||i.set(f,[]),i.get(f).push(u)}let o=[];for(let[l,h]of i){let u=l?zh:s,f=Math.max(u[0],...h.map(v=>v.w)),p=Math.max(u[1],...h.map(v=>v.h)),g=null,m=0,x=0,y=0,b=()=>{g={mat:l,parts:[],w:0,h:0},o.push(g),m=x=y=0};b();for(let v of h)m&&m+v.w>f+.01&&(m=0,x+=y+gd,y=0),x&&x+v.h>p+.01&&b(),g.parts.push({...v,x:m,y:x}),g.w=Math.max(g.w,m+v.w),g.h=Math.max(g.h,x+v.h),m+=v.w+gd,y=Math.max(y,v.h)}return o}var tc=(n,t,e)=>n.map(i=>"M"+i.map(s=>`${Ji((s.X/he-t.o[0])*e+t.x)} ${Ji((t.o[3]-s.Y/he)*e+t.y)}`).join("L")+"Z").join(""),Gy=(n,t,e)=>`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${Ji(n.w)}mm" height="${Ji(n.h)}mm" viewBox="0 0 ${Ji(n.w)} ${Ji(n.h)}">
${n.parts.map(i=>{let s=i.n.replace(/[&<>"]/g,"");return`<g id="${s.replace(/[^\w]+/g,"-")}"><title>${s}</title>${e&&i.g?.length?`<path fill="none" stroke="#0000FF" stroke-width="0.1" d="${tc(i.g,i,t)}"/>`:""}<path fill="none" stroke="#FF0000" stroke-width="0.1" d="${tc(i.l,i,t)}"/></g>
`}).join("")}</svg>
`;function Vy(n,t){let e=Math.min(11.811023622047244,9e3/Math.max(n.w,n.h),Math.sqrt(4e7/(n.w*n.h))),i=document.createElement("canvas");i.width=Math.round(n.w*e),i.height=Math.round(n.h*e);let s=i.getContext("2d"),o=!1;s.scale(i.width/n.w,i.height/n.h),s.lineJoin="round";for(let l of n.parts.flatMap(h=>[h,...(h.art||[]).map(u=>({...h,f:u.f,l:u.l,g:null,thin:1}))])){let h=l,u=h.f;if(!(u.k==="wood"&&!u.dark)){o=!0;let p=u.c,g=u.k==="pattern"?gs(u.p).color:u.k==="wood"?_s("walnut"):null;if(g){let[x,y]=h.tile||(u.k==="wood"?[6,3]:[9.7,3.1]);p=s.createPattern(g,"repeat");let b=new DOMMatrix([1,0,0,1,h.x-h.o[0]*t,h.y+h.o[3]*t]);h.turned&&b.rotateSelf(-90),p.setTransform(b.translateSelf(-x*t/2,-y*t/2).scaleSelf(x*t/g.width,y*t/g.height))}let m=new Path2D(tc(h.l,h,t));s.fillStyle=s.strokeStyle=p,s.lineWidth=Oy*2,s.fill(m,"evenodd"),h.thin||s.stroke(m)}h.g?.length&&(o=!0,s.strokeStyle="#8A7A6C",s.lineWidth=.25,s.stroke(new Path2D(tc(h.g,h,t))))}return o?{canvas:i,dpi:i.width/n.w*25.4}:null}var Hy=(n,t,e)=>{let i=n.flatMap(h=>zy(h,t,e)),s=h=>{let u=$i(h.l);return u[3]-u[2]},o=yd(i,t,e),l=yd([...i].sort((h,u)=>s(u)-s(h)),t,e);return l.length<o.length?l:o},Xh=(n,t,e)=>Hy(n,t,e).map(i=>({w:Ji(i.w),h:Ji(i.h),mat:i.mat,puzzle:i.parts.some(s=>s.puzzle),svg:Gy(i,t,e),print:()=>i.mat||e?null:Vy(i,t)})),Xy=(n,t)=>{let{parts:e,k:i}=md(n,t);return Xh(e,i,n.kit)},Td=n=>Xh(n,1),Wy=(n,t,e,i)=>{let{parts:s,k:o}=ud(n,t,e,i);return Xh(s,o)};var Ki=(n,t,e)=>{let i=new rn.default.Clipper,s=new rn.default.Paths;return i.AddPaths(t,rn.default.PolyType.ptSubject,!0),e.length&&i.AddPaths(e,rn.default.PolyType.ptClip,!0),i.Execute(rn.default.ClipType[n],s,rn.default.PolyFillType.pftNonZero,rn.default.PolyFillType.pftNonZero),s},_r=n=>{let t=1e12,e=-1e12,i=1e12,s=-1e12;for(let o of n)for(let l of o)t=Math.min(t,l.X),e=Math.max(e,l.X),i=Math.min(i,l.Y),s=Math.max(s,l.Y);return[t/he,e/he,i/he,s/he]},gr=n=>n.filter(t=>rn.default.Clipper.Orientation(t)),nc=(n,t,e,i=48)=>Array.from({length:i},(s,o)=>({X:Math.round((n+e*Math.cos(o/i*Math.PI*2))*he),Y:Math.round((t+e*Math.sin(o/i*Math.PI*2))*he)})),Ad=n=>n.map(([t,e])=>({X:Math.round(t*he),Y:Math.round(e*he)})),ic=n=>gr(n).length,Yy=n=>rn.default.Clipper.CleanPolygons(n,40).filter(t=>t.length>2),Ii=(n,t)=>{let e=new rn.default.ClipperOffset(2,30),i=new rn.default.Paths;return e.AddPaths(n,rn.default.JoinType.jtRound,rn.default.EndType.etClosedPolygon),e.Execute(i,t*he),Yy(i)};function qy(n,t){let e=n.lines.filter(o=>o.text.trim()).map(o=>{let l=t[o.font]||t.brush,h=[],u=0;if(n.space)for(let p of o.text){let g=vs(l,p),m=l[p]?.a||0;g.forEach(x=>h.push(x.map(([y,b])=>[y+u,b]))),u+=m+n.space*1e3}else h.push(...vs(l,o.text));let f=o.s||1;return h.length?Ms(h.map(p=>p.map(([g,m])=>({X:Math.round(g*f*10),Y:Math.round(m*f*10)})))):null}).filter(Boolean),i=0,s=[];for(let o of e){let[l,h,u,f]=_r(o),p=f-u,g=-(l+h)/2*he,m=s.length?(i-f-(n.leading??.12)*p)*he:-f*he;s.push(...o.map(x=>x.map(y=>({X:Math.round(y.X+g),Y:Math.round(y.Y+m)})))),i=u+m/he}return s.length?Ki("ctUnion",s,[]):s}function wd(n,t,e){let i=Math.min(2.5,t*.8),s=v=>ic(v)<2&&ic(Ii(v,-i))<2,o=gr(Ii(n,t));if(s(o))return o;let l=v=>gr(Ii(gr(Ii(n,t+v)),-v)),h=e*.45,u=1,f=l(u),p=0;for(;!s(f)&&u<h;)p=u,u=Math.min(h,u*2),f=l(u);if(s(f)){for(let v=0;v<3;v++){let M=(p+u)/2,w=l(M);s(w)?(u=M,f=w):p=M}return f}let g=gr(o),m=[],x=v=>{let[M,w,R,I]=_r([v]);return[(M+w)/2,(R+I)/2]},y=Math.max(2.5,t*.8),b=[g.shift()];for(;g.length;){let v=null;for(let P of g)for(let B of b){let[O,X]=x(P),[Z,z]=x(B),q=Math.hypot(O-Z,X-z);(!v||q<v.D)&&(v={D:q,p:P,a:[O,X],b:[Z,z]})}let[M,w]=v.a,[R,I]=v.b,N=v.D||1,E=-(I-w)/N*y,S=(R-M)/N*y;m.push(Ad([[M+E,w+S],[R+E,I+S],[R-E,I-S],[M-E,w-S]])),b.push(v.p),g=g.filter(P=>P!==v.p)}return o=Ki("ctUnion",[...o,...m.map(v=>rn.default.Clipper.Orientation(v)?v:v.reverse())],[]),gr(Ii(Ii(o,1),-1))}function Ed(n,t){let e=qy(n,t.fonts);if(!e.length)return null;let[i,s]=_r(e),o=n.b1,l=n.edge2&&n.edge2!=="none"?n.b2:0,h=Math.max(5,n.mm-2*(o+l))/(s-i),u=rn.default.Clipper.CleanPolygons(Ki("ctUnion",e.map(S=>S.map(P=>({X:Math.round(P.X*h),Y:Math.round(P.Y*h)}))),[]),40).filter(S=>S.length>2),[,,f,p]=_r(u),g=p-f,m=wd(u,o,g),x=l?wd(m,l,g):null,y=x||m,[b,v,M,w]=_r(y),R=S=>({...t.finish(S),dark:S==="walnut"}),I=(S,P)=>{let B=P?M:w,O=P?.2:-.2;for(let X=0;X<4e3&&!y.some(Z=>rn.default.Clipper.PointInPolygon({X:S*he,Y:Math.round(B*he)},Z));X++)B+=O;return B};if(n.extra==="ring"){let S=b+Math.max(3.4,Math.min(8,(v-b)*.06)),P=I(S)+1.2;y=Ki("ctDifference",Ki("ctUnion",y,[nc(S,P,5)]),[nc(S,P,2.2)])}if(n.extra==="hang"){let S=[b+(v-b)*.28,b+(v-b)*.72].map(P=>[P,I(P)+.8]);y=Ki("ctDifference",Ki("ctUnion",y,S.map(([P,B])=>nc(P,B,6))),S.map(([P,B])=>nc(P,B,2.4)))}if(n.extra==="cake"){let S=[b+(v-b)*.3,b+(v-b)*.7].map(P=>{let B=I(P,!0)+4;return Ad([[P-3,B],[P-3,M-62],[P,M-74],[P+3,M-62],[P+3,B]])}).map(P=>rn.default.Clipper.Orientation(P)?P:P.reverse());y=Ki("ctUnion",y,S)}let N={n:"Letters, "+R(n.ink).n,f:R(n.ink),l:u},E=[];return n.flat?E.push({n:"Name, all one piece",f:R(x?n.edge2:n.edge),l:y,art:[...x?[{l:m,f:R(n.edge)}]:[],{l:u,f:N.f}]}):x?E.push({n:"Outside border, "+R(n.edge2).n,f:R(n.edge2),l:y,g:Ii(m,-.5)},{n:"Border, "+R(n.edge).n,f:R(n.edge),l:m,g:Ii(u,-.4)},N):E.push({n:"Border, "+R(n.edge).n,f:R(n.edge),l:y,g:Ii(u,-.4)},N),{k:1,parts:E,layers:[[y,R(x?n.edge2:n.edge)],...x?[[m,R(n.edge)]]:[],[u,N.f]],apart:ic(u)>1,pieces:ic(y)}}function Zy(n,t){let e=Ed(n,t);if(!e)return null;let[i,s,o,l]=_r(e.layers[0][0]),h=u=>+u.toFixed(2);return{w:h(s-i),h:h(l-o),pieces:e.pieces,layers:e.layers.map(([u,f])=>({f,d:u.map(p=>"M"+p.map(g=>`${h(g.X/he-i)} ${h(l-g.Y/he)}`).join("L")+"Z").join("")}))}}var Jy=(n,t)=>{let e=Ed(n,t);return e?Td(e.parts):[]};function $y(n,{mode:t="lines",level:e=.14,bold:i=.03}={}){let s=Math.min(1,720/Math.max(n.width,n.height)),o=Math.max(8,Math.round(n.width*s)),l=Math.max(8,Math.round(n.height*s)),h=document.createElement("canvas");h.width=o,h.height=l;let u=h.getContext("2d",{willReadFrequently:!0});u.fillStyle="#fff",u.fillRect(0,0,o,l),u.drawImage(n,0,0,o,l);let f=u.getImageData(0,0,o,l).data,p=o*l,g=new Float32Array(p),m=new Uint32Array(256);for(let nt=0;nt<p;nt++)g[nt]=Math.min(f[nt*4],f[nt*4+1],f[nt*4+2]),m[g[nt]|0]++;let x=255;for(let nt=0;x>0&&nt<p*.12;x--)nt+=m[x];let y=new Float64Array((o+1)*(l+1));for(let nt=0;nt<l;nt++){let Y=0;for(let yt=0;yt<o;yt++)Y+=g[nt*o+yt],y[(nt+1)*(o+1)+yt+1]=y[nt*(o+1)+yt+1]+Y}let b=Math.round(Math.max(o,l)/9),v=new Uint8Array(p);for(let nt=0;nt<l;nt++)for(let Y=0;Y<o;Y++){let yt=Math.max(0,Y-b),Et=Math.min(o,Y+b+1),Xt=Math.max(0,nt-b),At=Math.min(l,nt+b+1),kt=(y[At*(o+1)+Et]-y[Xt*(o+1)+Et]-y[At*(o+1)+yt]+y[Xt*(o+1)+yt])/((Et-yt)*(At-Xt));(g[nt*o+Y]<kt*(1-e)||g[nt*o+Y]<x*(.62-e))&&(v[nt*o+Y]=1)}let M=new Int32Array(p),w=[];for(let nt=0;nt<p;nt++)if(v[nt]&&!M[nt]){let Y=w.length+1,yt=[nt],Et=0,Xt=0;for(M[nt]=Y;yt.length;){let At=yt.pop(),kt=At%o,ne=At/o|0;Et++,(!kt||!ne||kt===o-1||ne===l-1)&&Xt++;for(let Bt=-1;Bt<2;Bt++)for(let Zt=-1;Zt<2;Zt++){let Jt=kt+Bt,ht=ne+Zt;if(Jt<0||ht<0||Jt>=o||ht>=l)continue;let lt=ht*o+Jt;v[lt]&&!M[lt]&&(M[lt]=Y,yt.push(lt))}}w.push({n:Et,rim:Xt})}let R=nt=>nt.rim>2&&nt.rim*nt.rim>nt.n*1.5,I=Math.max(0,...w.filter(nt=>!R(nt)).map(nt=>nt.n)),N=w.map(nt=>nt.n>Math.max(22,I*.012)&&(!R(nt)||!I)),E=(nt,Y)=>nt>=0&&Y>=0&&nt<o&&Y<l&&M[Y*o+nt]>0&&N[M[Y*o+nt]-1],S=new Map,P=(nt,Y)=>Y*(o+1)+nt,B=(nt,Y)=>{let yt=S.get(nt);yt?yt.push(Y):S.set(nt,[Y])};for(let nt=0;nt<l;nt++)for(let Y=0;Y<o;Y++)E(Y,nt)&&(E(Y,nt-1)||B(P(Y,nt),P(Y+1,nt)),E(Y+1,nt)||B(P(Y+1,nt),P(Y+1,nt+1)),E(Y,nt+1)||B(P(Y+1,nt+1),P(Y,nt+1)),E(Y-1,nt)||B(P(Y,nt+1),P(Y,nt)));let O=[];for(let[nt,Y]of S)for(;Y.length;){let yt=[],Et=nt;do{yt.push([Et%(o+1),Et/(o+1)|0]);let Xt=S.get(Et);if(!Xt?.length)break;Et=Xt.pop()}while(Et!==nt);yt.length>7&&O.push(yt)}let X=nt=>{let Y=nt.length,yt=Math.min(4,Y/6|0);return nt.map((Et,Xt)=>{let At=0,kt=0,ne=0;for(let Bt=-yt;Bt<=yt;Bt++){let Zt=nt[(Xt+Bt+Y)%Y],Jt=yt+1-Math.abs(Bt);At+=Zt[0]*Jt,kt+=Zt[1]*Jt,ne+=Jt}return[At/ne,kt/ne]})},Z=(nt,Y)=>{let yt=new Uint8Array(nt.length),Et=[[0,nt.length-1]];for(yt[0]=yt[nt.length-1]=1;Et.length;){let[Xt,At]=Et.pop(),kt=0,ne=0,[Bt,Zt]=nt[Xt],Jt=nt[At][0]-Bt,ht=nt[At][1]-Zt,lt=Math.hypot(Jt,ht)||1e-6;for(let gt=Xt+1;gt<At;gt++){let Wt=lt<.01?Math.hypot(nt[gt][0]-Bt,nt[gt][1]-Zt):Math.abs(ht*(nt[gt][0]-Bt)-Jt*(nt[gt][1]-Zt))/lt;Wt>kt&&(kt=Wt,ne=gt)}kt>Y&&(yt[ne]=1,Et.push([Xt,ne],[ne,At]))}return nt.filter((Xt,At)=>yt[At])},z=nt=>nt.reduce((Y,yt,Et)=>{let Xt=nt[(Et+1)%nt.length];return Y+yt[0]*Xt[1]-Xt[0]*yt[1]},0)/2,q=O.map(nt=>Z(X(nt),.5)).filter(nt=>nt.length>3);if(t==="solid"&&(q=q.filter(nt=>z(nt)>0)),!q.length)return null;let $=q.flat().map(nt=>nt[0]),et=q.flat().map(nt=>nt[1]),tt=Math.min(...$),dt=Math.max(...$),st=Math.min(...et),ot=Math.max(...et),Mt=3.6/Math.max(dt-tt,ot-st),Rt=Ms(q.map(nt=>nt.map(Y=>({X:Math.round((Y[0]-(tt+dt)/2)*Mt*he),Y:Math.round(((st+ot)/2-Y[1])*Mt*he)})).reverse()));return i&&(Rt=zn(Rt,i*Math.max(.3,Math.min(1,1.6*Math.min(dt-tt,ot-st)/Math.max(dt-tt,ot-st))))),Rt.map(nt=>nt.flatMap(Y=>[Math.round(Y.X/10),Math.round(Y.Y/10)]))}export{Xy as boardSheets,Ry as boardSize,Wy as clipSheets,Ly as createBoard,Sy as createStudio,Ey as createWaxBar,Ny as flatParts,gs as front,Jy as nameSheets,Zy as nameView,Dy as strokePiece,$y as trace,_s as woodTile,Iy as wordWidth};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
