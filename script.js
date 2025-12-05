$(document).ready(function () {                // Počkej, až se celý dokument načte a poté spusť funkci

    // Zobrazení skrytého obsahu
    $("#showMoreBtn").click(function () {      // Po kliknutí na tlačítko s ID showMoreBtn
        $("#moreInfo").slideToggle();          // Zobraz nebo skryj obsah s animací slide
    });

    // Animace sekcí při scrollování
    function reveal() {                        // Funkce, která odhaluje prvky při scrollování
        $(".fade-in").each(function () {       // Pro každý prvek s třídou fade-in
            let elementTop = $(this).offset().top;     // Pozice prvku od vrchu dokumentu
            let scrollPos = $(window).scrollTop();     // Aktuální pozice scrollu
            let windowHeight = $(window).height();     // Výška okna prohlížeče

            if (scrollPos > elementTop - windowHeight + 100) { // Když se prvek dostane do viditelné oblasti
                $(this).addClass("show");       // Přidej třídu show (aktivuje animaci)
            }
        });
    }
    $(window).on("scroll", reveal);            // Spusť funkci reveal při každém scrollu
    reveal();                                  // Spusť ji také hned při načtení stránky

    // Tlačítko nahoru
    $(window).scroll(function () {             // Sleduj scrollování okna
        if ($(this).scrollTop() > 200) {       // Když je stránka odscrollovaná o více než 200px
            $("#toTop").fadeIn();              // Zobraz tlačítko nahoru (fade animace)
        } else {
            $("#toTop").fadeOut();             // Jinak ho skryj
        }
    });

    $("#toTop").click(function () {            // Po kliknutí na tlačítko nahoru
        $("html, body").animate({ scrollTop: 0 }, 600); // Posuň stránku nahoru během 600 ms
    });

    // Filtrování portfolia
    $("#filterInput").keyup(function () {      // Při psaní do inputu pro filtr
        let value = $(this).val().toLowerCase(); // Vezmi text a převeď na malá písmena
        $(".portfolio-item").each(function () { // U každé položky portfolia
            $(this).toggle($(this).text().toLowerCase().includes(value)); 
            // Zobraz položku, pokud obsahuje hledaný text
        });
    });

    // Tmavý / světlý režim
    $("#themeToggle").click(function () {      // Po kliknutí na přepínač režimu
        $("body").toggleClass("dark");         // Přepni třídou dark na body
    });

    // Validace formuláře
    $("#contactForm").submit(function (e) {    // Když se odešle formulář contactForm
        e.preventDefault();                    // Zabraň klasickému odeslání stránky

        if ($("#name").val().trim() === "" ||  // Pokud je jméno prázdné
            $("#email").val().trim() === "" || // Nebo email
            $("#message").val().trim() === "") { // Nebo zpráva
                                                   
            $("#formMessage").text("Vyplňte všechna pole!").css("color", "red");
            // Zobraz chybu v červené barvě
            return;                            // Ukonči odesílání
        }

        $("#formMessage").text("Zpráva byla úspěšně odeslána!").css("color", "green");
        // Zobraz úspěšnou hlášku v zelené barvě

        this.reset();                          // Vymaž celý formulář
    });

    // Lightbox
    $(".zoom-img").click(function () {         // Po kliknutí na obrázek s třídou zoom-img
        $("#lightbox-img").attr("src", $(this).attr("src")); 
        // Nastav lightbox obrázku stejný zdroj jako kliknutý obrázek
        $("#lightbox").css("display", "flex"); // Zobraz lightbox
    });

    $("#lightbox").click(function () {         // Po kliknutí na samotný lightbox
        $(this).css("display", "none");        // Lightbox skryj
    });
});
