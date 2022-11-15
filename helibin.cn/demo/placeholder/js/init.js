/*在线演示公共底部*/
$(function() {
	var buf = [];
//	buf.push('<script async src="http://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"></script>');
//	buf.push('<ins class="adsbygoogle" style="display:inline-block;width:728px;height:90px" data-ad-client="ca-pub-0608155192548477" data-ad-slot="8305246055"></ins>');
	$('.footer-banner').html(buf.join(''));
	/*头部导航*/
	$('body').append('<div class="top-banner clearfix"><span class="fl">Adaptive Placeholder——BS——自适应的占位符效果</span><div class="fl"></div><div class="fr"></div></div>');
});