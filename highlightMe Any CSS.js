(function($){
    $.fn.highlightMe = function(options) {
        var settings = $.extend({} , $(this).data("highlightMe") , options);

        return this.each(
            function(){
                $(this).css(settings);

                $(this).data("highlightMe", settings);
            });
    }
})(jQuery);