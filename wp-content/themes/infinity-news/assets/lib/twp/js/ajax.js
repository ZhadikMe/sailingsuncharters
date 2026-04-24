var _____WB$wombat$assign$function_____=function(name){return (self._wb_wombat && self._wb_wombat.local_init && self._wb_wombat.local_init(name))||self[name];};if(!self.__WB_pmw){self.__WB_pmw=function(obj){this.__WB_source=obj;return this;}}{
let window = _____WB$wombat$assign$function_____("window");
let self = _____WB$wombat$assign$function_____("self");
let document = _____WB$wombat$assign$function_____("document");
let location = _____WB$wombat$assign$function_____("location");
let top = _____WB$wombat$assign$function_____("top");
let parent = _____WB$wombat$assign$function_____("parent");
let frames = _____WB$wombat$assign$function_____("frames");
let opens = _____WB$wombat$assign$function_____("opens");
jQuery(document).ready(function($){"use strict";var ajaxurl=infinity_news_ajax.ajax_url;var loading=infinity_news_ajax.loading;var loadmore=infinity_news_ajax.loadmore;var nomore=infinity_news_ajax.nomore;var page=2;$('body').on('click','.loadmore',function(){$(this).addClass('loading');$(this).html('<span class="ajax-loader"></span><span>'+loading+'</span>');var data={'action':'infinity_news_recommended_posts','page':page,};$.post(ajaxurl,data,function(response){if(response){$('.recommended-post-wraper').append(response);}
if($('body').hasClass('booster-extension')){likedislike('after-load-'+page);}
page++;if(!$.trim(response)){$('.loadmore').addClass('no-more-post');$('.loadmore').html(nomore);}else{$('.loadmore').html(loadmore);}
$('.loadmore').removeClass('loading');if(response){var pageSection=$(".data-bg");pageSection.each(function(){if($(this).attr("data-background")){$(this).css("background-image","url("+$(this).data("background")+")");$('.recommended-article .post-panel').matchHeight();}});}});});});
}

/*
     FILE ARCHIVED ON 11:14:19 Jul 06, 2022 AND RETRIEVED FROM THE
     INTERNET ARCHIVE ON 19:33:22 Apr 23, 2026.
     JAVASCRIPT APPENDED BY WAYBACK MACHINE, COPYRIGHT INTERNET ARCHIVE.

     ALL OTHER CONTENT MAY ALSO BE PROTECTED BY COPYRIGHT (17 U.S.C.
     SECTION 108(a)(3)).
*/
/*
playback timings (ms):
  capture_cache.get: 5.703
  load_resource: 117.322
  PetaboxLoader3.resolve: 53.022
  PetaboxLoader3.datanode: 62.685
*/