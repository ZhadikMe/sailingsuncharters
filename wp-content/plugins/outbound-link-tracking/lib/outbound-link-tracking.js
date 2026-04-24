var _____WB$wombat$assign$function_____=function(name){return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name))||self[name];};if(!self.__WB_pmw){self.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opens = _____WB$wombat$assign$function_____("opens");
var OutboundLinkTracking=(function(window,document,$,undefined){'use strict';var app={$links:{}};app.init=function(){app.parseAnchors();window._gaq=window._gaq||[];$(document).ajaxComplete(function(){setTimeout(app.parseAnchors,3000);});if(('object'===typeof Ext)&&('object'===typeof Ext.Ajax)){Ext.Ajax.on('requestcomplete',function(conn,response,options){if(!Ext.Ajax.isLoading()){setTimeout(app.parseAnchors,3000);}});}
$(document).on('click','.external-link',function(evt){window._gaq.push(['_trackEvent','Outbound Link',this.href]);});};app.parseAnchors=function(){app.$links=$('a').not('.no-track, .internal').filter(function(){return this.hostname&&this.hostname!==location.hostname;}).attr('target','_blank').addClass('external-link');};$(document).ready(app.init);return app;})(window,document,jQuery);
}

/*
     FILE ARCHIVED ON 11:14:18 Jul 06, 2022 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 19:10:42 Apr 23, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  capture_cache.get: 0.542
  load_resource: 152.649
  PetaboxLoader3.resolve: 59.531
  PetaboxLoader3.datanode: 17.627
*/