/*
var wpcf7Elm = document.querySelector('.wpcf7');
wpcf7Elm.addEventListener('wpcf7mailsent', function (event) {
	document.getElementById('msg').classList.add("showing");
	setTimeout(function () {
		document.getElementById('msg').classList.remove("showing");
	}, 3000);
}, false);

document.addEventListener('click', function (event) {
	console.log(event);
	hasClass = event.target.classList.contains('wpcf7-not-valid-tip');
	if (hasClass) {
		event.target.previousSibling.focus();
		event.target.remove();
	}
}, false);
*/

jQuery(function($) {
    $('body').on("click", '.wpcf7-not-valid-tip', function() {
        $(this).prev().focus();
        $(this).prev().removeClass('wpcf7-not-valid');
        $(this).remove();
        let canvas = document.getElementById('canvas');
        let context = canvas.getContext('2d');
        context.clearRect(0, 0, canvas.width, canvas.height);
    });
});

function getCookie(name) {
    let matches = document.cookie.match(new RegExp(
        "(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"
    ));
    return matches ? decodeURIComponent(matches[1]) : undefined;
}

jQuery(function($) {
    $('body').on("click", '#show_projects', function() {
        let countEl = document.querySelectorAll('.count')[0];
        let count = countEl.innerText;
        let hiddenElements = [...document.querySelectorAll('.rm-project-table__item')].filter(el => el.style.display == 'none');
        hiddenElements.forEach(function callback(el, index, array) {
            if (index > 0 && index <= 11) {
                el.style.display = '';
                razn = count - 12;
                countEl.innerText = razn;
                if (razn <= 0) {
                    countEl.innerText = 0;
                    document.getElementById("show_projects").style.display = 'none';
                }
            }
        }, false);
    });

    $('body').on("change", '#cv-file', function() {
        if (this.value) {
            $('#cv-file').parent().css({
                'opacity': 1
            });
            var canvas = document.getElementById('canvas');
            var dataURL = canvas.toDataURL();
            $('#painter').val(dataURL);
        }
    });

    $('body').on('click', '.wpcf7-submit', function() {
        let form = $(this).parents('form');
        form.addClass('go');

        form.on("wpcf7submit", function(event) {
            form.removeClass('go');
        });
    });

});