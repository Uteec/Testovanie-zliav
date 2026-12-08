javascript:(function () {

    /* ============================================================
       1) POMOCNÁ FUNKCIA – prevod reťazca na číslo
       ------------------------------------------------------------
       - odstráni medzery
       - nahradí desatinnú čiarku bodkou
       - odstráni všetky znaky okrem číslic, bodky a mínusu
       - výsledok prevedie na číslo (float)
       ============================================================ */
    function parseNumber(s) {
        if (!s) return NaN;
        return parseFloat(
            String(s)
                .replace(/\s/g, '')       // medzery preč
                .replace(',', '.')        // čiarka → bodka
                .replace(/[^\d.\-]/g, '') // nechať len čísla, bodku a mínus
        );
    }

    /* ============================================================
       2) NAČÍTANIE VSTUPOV OD POUŽÍVATEĽA
       ============================================================ */
    var selectedText = window.getSelection().toString().trim();

    var discountedPrice = parseNumber(
        prompt('Zľavnená cena:', selectedText)
    );

    var originalPrice = parseNumber(
        prompt('Pôvodná cena:', '')
    );

    var discountInput = prompt('Uvedená zľava (napr. 7%):', '');
    var discountValue = parseNumber(discountInput);

    /* ============================================================
       3) VALIDÁCIA VSTUPOV
       ============================================================ */
    if (
        isNaN(discountedPrice) ||
        isNaN(originalPrice)   ||
        originalPrice <= 0     ||
        isNaN(discountValue)
    ) {
        alert('❌ Chyba: neplatné ceny.');
        return;
    }

    /* ============================================================
       4) ZISTENIE TYPU ZĽAVY (percentá vs. eurá)
       ------------------------------------------------------------
       - ak vstupe je znak "%", ide o percentá
       - alebo ak je hodnota <= 100 a vstupe nie je "€"/"eur"
       ============================================================ */
    var isPercent =
        /%/.test(discountInput) ||
        (discountValue <= 100 && !/€|eur/i.test(discountInput));

    /* ============================================================
       5) VÝPOČET REÁLNEJ ZĽAVY
       ============================================================ */
    var realPercent = (originalPrice - discountedPrice) / originalPrice * 100;
    var realAmount  = originalPrice - discountedPrice;

    /* ============================================================
       6) POROVNANIE – vypočítanie rozdielu
       ============================================================ */
    var diff = isPercent
        ? Math.abs(discountValue - realPercent)
        : Math.abs(discountValue - realAmount);

    var isMatch = diff <= 0.5; // tolerancia 0,5 (%)

    /* ============================================================
       7) ZOSTAVENIE VÝSLEDNEJ SPRÁVY
       ============================================================ */
    var message = (isMatch ? '✅ ZĽAVA SEDÍ' : '❌ ZĽAVA NESEDÍ') + '\n\n';

    message += 'Pôvodná:  ' + originalPrice.toFixed(2)   + ' €\n';
    message += 'Zľavnená: ' + discountedPrice.toFixed(2) + ' €\n';
    message += 'Reálna:   ' + realPercent.toFixed(1)     + ' %\n';
    message += 'Uvedená:  ' + discountValue + (isPercent ? ' %' : ' €') + '\n';
    message += 'Rozdiel:  ' + diff.toFixed(1) + (isPercent ? ' %' : ' €') + '\n\n';

    if (!isMatch) {
        message += '⚠️ Nesúlad! Stránka uvádza inú zľavu, ako je reálna.';
    }

    /* ============================================================
       8) ZOBRAZENIE VÝSLEDKU
       ============================================================ */
    alert(message);

})();
