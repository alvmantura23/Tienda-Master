$(document).ready(function() {
    $('#admin-container').on('click', function() {
        window.parent.closeIframeAndRedirect('CUS-6.html');
    });

    $('#user-container').on('click', function() {
        window.parent.closeIframeAndRedirect('CUS-3.html');
    });
});
