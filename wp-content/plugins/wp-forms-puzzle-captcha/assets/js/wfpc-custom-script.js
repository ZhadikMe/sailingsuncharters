var _____WB$wombat$assign$function_____=function(name){return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name))||self[name];};if(!self.__WB_pmw){self.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opens = _____WB$wombat$assign$function_____("opens");
var captcha_width;jQuery(document).ready(function(){captcha_width=jQuery(".wpfc-captcha").width();jQuery(".wpfc-slidercaptcha").closest('form').find('input[type="submit"]').attr("disabled",true);jQuery('.wpfc-captcha').sliderCaptcha({width:captcha_width,barText:jQuery(".wpfc-captcha").data('slider'),failedText:jQuery(".wpfc-captcha").data('tryagain'),onSuccess:function(){jQuery.ajax({url:wfpc_ajax.url,data:{action:'wfpc_ajax_verify',form:jQuery('.wpfc-captcha').data("form")},type:'POST',success:function(result){jQuery(".wpfc-slidercaptcha").closest('form').find('input[type="submit"]').removeAttr("disabled");jQuery(".wpfc-slidercaptcha").closest('form').find('button[type="submit"]').removeAttr("disabled");return true;}});}});});
}

/*
     FILE ARCHIVED ON 11:14:19 Jul 06, 2022 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 19:32:52 Apr 23, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  capture_cache.get: 0.435
  load_resource: 53.973
  PetaboxLoader3.resolve: 44.27
  PetaboxLoader3.datanode: 9.03
*/