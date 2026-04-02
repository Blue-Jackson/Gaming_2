function get_cpage() {
    var old_page = getCookie('cpage');

    if (old_page > 1) {
        jQuery(function($) {
            var mpage = $('#news_list').data("mpage"),
                ppage = $('#news_list').data("ppage");
            button = $('.loadmore');
            query = {
                'action': 'ret_loadmore',
                'posts_per_page': ppage * old_page,
                'page': 1,
                'max_page': mpage
            };
            $.ajax({
                url: news_loadmore_params.ajaxurl,
                data: query,
                type: 'POST',
                beforeSend: function(xhr) {
                    button.find('.btn_txt').text('Loading...');
                },
                success: function(data) {
                    if (data) {
                        $('#news_list').append(data);
                        button.find('.btn_txt').text('Load more');
                        count_posts = button.find('.count').text();
                        posts_per_page = query.posts_per_page;

                        button.find('.count').text(count_posts - posts_per_page);
                        $('#news_list').data("cpage", getCookie('cpage'));
                        if (getCookie('cpage') == mpage)
                            button.remove();
                    } else {
                        button.remove();
                    }
                }
            });
        });
    }
}
jQuery(function($) {
    var cpage, mpage, ppage;
    $('body').on("click", '.loadmore', function() {
        mpage = $('#news_list').data("mpage"),
            ppage = $('#news_list').data("ppage");
        if (getCookie('cpage')) {
            cpage = getCookie('cpage');
        } else {
            cpage = $('#news_list').data("cpage");
        }
        document.cookie = "cpage=" + cpage + "; path=/;";
        document.cookie = "mpage=" + mpage + "; path=/;";
        document.cookie = "ppage=" + ppage + "; path=/;";

        var button = $(this),
            query = {
                'action': 'loadmore',
                'posts_per_page': ppage,
                'page': cpage,
                'max_page': mpage
            };
        console.log(query);
        add_more_news(query, button);
    });

    function add_more_news(query, button) {
        $.ajax({
            url: news_loadmore_params.ajaxurl,
            data: query,
            type: 'POST',
            beforeSend: function(xhr) {
                button.find('.btn_txt').text('Loading...');
            },
            success: function(data) {
                if (data) {
                    console.log(query);
                    $('#news_list').append(data);
                    button.find('.btn_txt').text('Load more');
                    count_posts = button.find('.count').text();
                    posts_per_page = query.posts_per_page;

                    button.find('.count').text(count_posts - posts_per_page);
                    cpage++
                    document.cookie = "cpage=" + cpage + "; path=/;";
                    $('#news_list').data("cpage", cpage);

                    if (cpage == mpage)
                        button.remove();
                } else {
                    button.remove();
                }
            }
        });
    }
});