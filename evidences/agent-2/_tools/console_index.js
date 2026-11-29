var Login = function () {
    return {
        init: function () {
            $(".scrollable-container" ).each(function() {
                new PerfectScrollbar(this);
            });
            let theme = $.cookie("theme");
            if (theme == null) {
                $.cookie("theme", "light");
            }

            $("#username").prop("readonly", false);
            let user =  $("meta[name='username']").attr("content");
            if (user != null && user != undefined && user != "") {
                $("#username").val(user);
                $("#username").prop("readonly", true);
            }

            $("#loginForm").submit(function (event) {
                try {
                    Validations.loginId($("#username"));
                    Validations.notEmpty($("#password"));
                } catch (e) {
                    PlatformUtils.showError(e.source, e.message);
                    event.preventDefault();
                    return false;
                }

                return true;
            });
            setTimeout(function() {
                $('.alert').fadeOut('fast');
            }, 3000);
        },
    }
}();

jQuery(document).ready(function () {
    Login.init()
});
