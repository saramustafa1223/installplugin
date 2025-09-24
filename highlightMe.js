(function($){
    $.fn.highlightMe = function(options) {
        var settings = $.extend({
            // These are the defaults.
            backgroundColor: "yellow",
            color: "black",
            padding: "5px",
            borderRadius: "5px"
        },options);

        return this.each(
            function(){
                $(this).css({
                    "background-color": settings.backgroundColor,
                    "color": settings.color,
                    "padding": settings.padding,
                    "border-radius": settings.borderRadius
                });
            });
    }
})(jQuery);