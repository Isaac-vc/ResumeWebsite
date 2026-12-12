
$(document).ready(function() {

    // Display a welcome message
    alert("Welcome to My Portfolio!");

    // Highlight navigation link on hover
    $("nav a").hover(

        function() {
            $(this).css("color", "yellow");
        },

        function() {
            $(this).css("color", "white");
        }

    );

    // Display message when button is clicked
    $("button").click(function() {
        console.log("Print button clicked!");
    });

});
