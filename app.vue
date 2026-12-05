<script setup lang="ts">
const initScript =
  '<script>(function(){try{' +
  'var d=document.documentElement;' +
  'var p=window.location.pathname||"/";' +
  'var q=window.location.search||"";' +
  'var l=(p==="/ar"||p.indexOf("/ar/")===0||q.indexOf("lang=ar")!==-1)?"ar":"en";' +
  'd.lang=l;d.dir=l==="ar"?"rtl":"ltr";' +
  'localStorage.setItem("rx-lang",l);' +
  'document.cookie="rx-lang="+l+";path=/;max-age=31536000;SameSite=Lax";' +
  'var t=localStorage.getItem("rx-theme");' +
  'if(t!=="light"&&t!=="dark"){' +
  'var tc=document.cookie.match(/(?:^|;\\s*)rx-theme=([^;]+)/);' +
  'if(tc){t=decodeURIComponent(tc[1]);}' +
  '}' +
  'if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}' +
  'd.dataset.theme=t;' +
  'localStorage.setItem("rx-theme",t);' +
  'document.cookie="rx-theme="+t+";path=/;max-age=31536000;SameSite=Lax";' +
  'if(!window.__RX_LANG_OBSERVER__){' +
  'var obs=new MutationObserver(function(){' +
  'var cp=window.location.pathname||"/";' +
  'var cq=window.location.search||"";' +
  'var cur=(cp==="/ar"||cp.indexOf("/ar/")===0||cq.indexOf("lang=ar")!==-1)?"ar":"en";' +
  'var expDir=cur==="ar"?"rtl":"ltr";' +
  'if(d.lang!==cur)d.lang=cur;' +
  'if(d.dir!==expDir)d.dir=expDir;' +
  'var curT=localStorage.getItem("rx-theme")||"dark";' +
  'if(d.dataset.theme!==curT)d.dataset.theme=curT;' +
  '});' +
  'obs.observe(d,{attributes:true,attributeFilter:["lang","dir","data-theme"]});' +
  'window.__RX_LANG_OBSERVER__=obs;' +
  '}' +
  '}catch(e){}})()<\/script>'
</script>

<template>
  <div style="display:none" v-html="initScript" />
  <ResuxPage />
</template>
