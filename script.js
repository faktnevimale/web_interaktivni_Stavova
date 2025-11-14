$(document).ready(function () {

    // Zobrazení skrytého obsahu
    $("#showMoreBtn").click(function () {
        $("#moreInfo").slideToggle();
    });

    // Animace sekcí při scrollování
    function reveal() {
        $(".fade-in").each(function () {
            let elementTop = $(this).offset().top;
            let scrollPos = $(window).scrollTop();
            let windowHeight = $(window).height();

            if (scrollPos > elementTop - windowHeight + 100) {
                $(this).addClass("show");
            }
        });
    }
    $(window).on("scroll", reveal);
    reveal();

    // Tlačítko nahoru
    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $("#toTop").fadeIn();
        } else {
            $("#toTop").fadeOut();
        }
    });

    $("#toTop").click(function () {
        $("html, body").animate({ scrollTop: 0 }, 600);
    });

    // Filtrování portfolia
    $("#filterInput").keyup(function () {
        let value = $(this).val().toLowerCase();
        $(".portfolio-item").each(function () {
            $(this).toggle($(this).text().toLowerCase().includes(value));
        });
    });

    // Tmavý / světlý režim
    $("#themeToggle").click(function () {
        $("body").toggleClass("dark");
    });

    // Validace formuláře
    $("#contactForm").submit(function (e) {
        e.preventDefault();

        if ($("#name").val().trim() === "" ||
            $("#email").val().trim() === "" ||
            $("#message").val().trim() === "") {

            $("#formMessage").text("Vyplňte všechna pole!").css("color", "red");
            return;
        }

        $("#formMessage").text("Zpráva byla úspěšně odeslána!").css("color", "green");
        this.reset();
    });

    // Lightbox
    $(".zoom-img").click(function () {
        $("#lightbox-img").attr("src", $(this).attr("src"));
        $("#lightbox").css("display", "flex");
    });

    $("#lightbox").click(function () {
        $(this).css("display", "none");
    });
});
