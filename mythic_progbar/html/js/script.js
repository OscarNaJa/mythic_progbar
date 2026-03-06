$('document').ready(function() {
    MythicProgBar = {};

    MythicProgBar.Progress = function(data) {
        $("body").css({"display":"flex"});
        $("#progress-label").text(data.label);
        $("#progress-bar").stop().css({"width": 0, "background": "linear-gradient(175deg,rgb(252, 145, 165),rgb(99, 19, 72))"}).animate({
          width: '100%'
        }, {
          duration: parseInt(data.duration),
          complete: function() {
            $("body").fadeOut();
            $("#progress-bar").css("width", 0);
            $.post('http://mythic_progbar/actionFinish', JSON.stringify({
                })
            );
          }
        });
    };

    MythicProgBar.ProgressCancel = function() {
        $("body").css({"display":"flex"});
        $("#progress-label").text("ยกเลิกการทำงาน");
        $("#progress-bar").stop().css( {"width": "100%", "background": "#e7553e"});

        setTimeout(function () {
            $("body").css({"display":"none"});
            $("#progress-bar").css("width", 0);
            $.post('http://mythic_progbar/actionCancel', JSON.stringify({
                })
            );
        }, 1000);
    };

    MythicProgBar.CloseUI = function() {
        $('.main-container').css({"display":"none"});
        $(".character-box").removeClass('active-char');
        $(".character-box").attr("data-ischar", "false")
        $("#delete").css({"display":"none"});
    };
    
    window.addEventListener('message', function(event) {
        switch(event.data.action) {
            case 'mythic_progress':
                MythicProgBar.Progress(event.data);
                break;
            case 'mythic_progress_cancel':
                MythicProgBar.ProgressCancel();
                break;
        }
    })
});