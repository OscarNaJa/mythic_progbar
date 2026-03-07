$('document').ready(function() {
    const resourceName = (typeof GetParentResourceName === 'function')
        ? GetParentResourceName()
        : 'mythic_progbar';

    let cancelTimer = null;
    let progressActive = false;

    function postNui(path, payload) {
        $.post(`https://${resourceName}/${path}`, JSON.stringify(payload || {}));
    }

    function resetUI() {
        if (cancelTimer) {
            clearTimeout(cancelTimer);
            cancelTimer = null;
        }

        progressActive = false;
        $("#progress-bar").stop(true, true).css({
            "width": 0,
            "background": "linear-gradient(175deg,rgb(252, 145, 165),rgb(99, 19, 72))"
        });
        $("body").stop(true, true).hide();
    }

    MythicProgBar = {};

    MythicProgBar.Progress = function(data) {
        resetUI();

        progressActive = true;
        $("body").css({"display":"flex"});
        $("#progress-label").text(data.label || '');

        $("#progress-bar").animate({
            width: '100%'
        }, {
            duration: parseInt(data.duration, 10) || 1,
            complete: function() {
                if (!progressActive) return;

                progressActive = false;
                $("body").fadeOut(150, function() {
                    $("#progress-bar").css("width", 0);
                });
                postNui('actionFinish');
            }
        });
    };

    MythicProgBar.ProgressCancel = function() {
        progressActive = false;
        $("body").css({"display":"flex"});
        $("#progress-label").text("ยกเลิกการทำงาน");
        $("#progress-bar").stop(true, true).css({"width": "100%", "background": "#e7553e"});

        cancelTimer = setTimeout(function () {
            resetUI();
            postNui('actionCancel');
        }, 1000);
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
