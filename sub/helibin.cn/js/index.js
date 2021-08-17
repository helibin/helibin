$d = $(document);
//页面加载完毕后立即执行
$(function() {
	//	console.log('page loaded!');
	cityInit();
	menuToggle();
	gotoDemo();
	clickInit();
});

function clickInit() {
	console.log($('.city').val())
	$(".logo-title").click(function() {
		window.location.href = window.location.href;
	})

	$('.toUp').click(function() {
		$('.wraper').css({
			"top": "5rem",
			"transition": "top 1s",
			"-moz-transition": "top 1s",
			/* Firefox 4 */
			"-webkit-transition": "top 1s",
			/* Safari and Chrome */
			"-o-transition": "top 1s" /* Opera */
		});
		$('.toDown').addClass('show');
	})

	$('.toDown').click(function() {
		$('.wraper').css({
			"top": "20rem",
			"transition": "top 1s",
			"-moz-transition": "top 1s",
			/* Firefox 4 */
			"-webkit-transition": "top 1s",
			/* Safari and Chrome */
			"-o-transition": "top 1s" /* Opera */
		});
		$('.toUp').addClass('show');
	})
}

function menuToggle() {
	$('.menu-a').click(function() {
		var $this = $(this),
			$menuUl = $this.next('ul'),
			wraper = $('.wraper');
		$menuUl.slideToggle();
		$menuUl.prevAll('ul').css('display', 'none');
		$menuUl.nextAll('ul').css('display', 'none');
	})
}

function gotoDemo() {
	$('.menu-ul li').click(function() {
		var $this = $(this),
			$menuUl = $this.next('ul'),
			wraper = $('.wraper');
		wraper.css({
			"top": "5rem",
			"transition": "top 1s",
			"-moz-transition": "top 1s",
			/* Firefox 4 */
			"-webkit-transition": "top 1s",
			/* Safari and Chrome */
			"-o-transition": "top 1s" /* Opera */
		});
		if (wraper.css("top").replace('px', '') > 100) {
			setTimeout(function() {
				$("#frameMain").attr("src", "demo/" + $this.attr('data-key') + "/index.html");
				$('.toDown').addClass('show');
			}, 1000)
		} else {
			$("#frameMain").attr("src", "demo/" + $this.attr('data-key') + "/index.html");
		}
	})
}

function cityInit() {
	$("#city").citySelect({
		url: "./demo/citySelect/js/city.min.js",
		prov: "江西", //省份
		city: "上饶", //城市
		dist: "婺源县", //区县
		nodata: "none" //当子集无数据时，隐藏select
	});
}
