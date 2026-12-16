/*
 * Mobiler Spalten-Slider fuer Neos.NodeTypes.ColumnLayouts:MultiColumn.
 * Greift nur bei [data-mobile-slider] (Property mobileLayout = slider|peek).
 */
(function ($) {
    'use strict';

    var query = window.matchMedia('(max-width: 40rem)');

    var PRESETS = {
        slider: {},
        peek: {
            centerMode: true,
            centerPadding: '12%',
            infinite: true,
            autoplay: true,
            autoplaySpeed: 4000,
            speed: 2000
        }
    };

    function options(mode) {
        return $.extend({
            slidesToShow: 1,
            slidesToScroll: 1,
            infinite: false,
            arrows: false,
            dots: true,
            rows: 0
        }, PRESETS[mode] || {});
    }

    function update() {
        if (document.body.classList.contains('neos-backend')) return;

        $('[data-mobile-slider]').each(function () {
            var $el = $(this);
            var active = $el.hasClass('slick-initialized');

            if (query.matches && !active) {
                $el.slick(options($el.attr('data-mobile-slider')));
            } else if (!query.matches && active) {
                $el.slick('unslick');
            }
        });
    }

    $(update);

    if (query.addEventListener) {
        query.addEventListener('change', update);
    } else {
        query.addListener(update);
    }
}(jQuery));