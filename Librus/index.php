<html>
<?php
include("passwd.php"); // $login=""; $passwd="";
$cookie_file_path = "cookie.txt"; // path do przechowywania ciasteczek 
$ch = curl_init();
curl_setopt($ch, CURLOPT_COOKIEFILE, $cookie_file_path); // "The name of the file containing the cookie data ..."
curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1); // "Set CURLOPT_RETURNTRANSFER to TRUE to return the transfer as a string of the return value of curl_exec()"
curl_setopt($ch, CURLOPT_FOLLOWLOCATION, 1); // "true to follow any "Location: " header that the server sends as part of the HTTP header."

get("https://synergia.librus.pl/loguj/portalRodzina?v=1706690085");
$res = post(array(
    "action" => "login",
    "login" => $login,
    "pass" => $passwd
), "https://api.librus.pl/OAuth/Authorization?client_id=46");
$res = json_decode($res);
// print_r($res);
$goTo = "https://api.librus.pl" . $res->{'goTo'};

post(array(
    "command" => "open_synergia_window",
    "commandPayload" => array(
        "url" => "https:\/\/synergia.librus.pl\/uczen\/index"
    )
), $goTo);

// Odczytanie przekazanego numerka
$luckyNumber = $_POST['luckyNumber'];

// Tutaj możesz wykonać dowolne działania na przekazanym numerku
// np. zapisanie go do bazy danych, wysłanie maila, itp.

// Przykładowa odpowiedź
echo "Przekazano numer: " . $luckyNumber;


// ob_clean(); // Wyczyść bufor wyjściowy
// // Tutaj umieść kod generujący plik PDF

// // Includowanie biblioteki TCPDF
// require_once('/Applications/XAMPP/xamppfiles/htdocs/Bartlomiej_Mroz/Librus1/tcpdf/tcpdf.php');

// // Tworzenie nowej klasy PDF
// $pdf = new TCPDF();

// // Ustawianie nagłówka i stopki
// $pdf->SetHeaderData('', 0, 'Generowane: '.date('Y-m-d H:i:s'), '');

// // Ustawienie orientacji dokumentu (pionowa lub pozioma)
// $orientation = 'P'; // P - pionowa, L - pozioma
// $pdf->setPageOrientation($orientation);

// // Dodawanie nowej strony
// $pdf->AddPage();

// // Dodawanie zawartości
// $pdf->SetFont('helvetica', '', 10);

// // Tutaj dodaj kod wypełniający treść PDF'a, np. tabele z ocenami i średnimi

// // Tworzenie tablicy z danymi ocen i średnimi
// $grades = array(
//     array('Przedmiot 1', '3 (3)', '4 (4)', '5 (5)'),
//     array('Przedmiot 2', '3 (2)', '4 (3)', '5 (3)'),
//     // Dodaj więcej wierszy z ocenami
// );

// // Definiowanie nagłówków tabeli
// $header = array('Przedmiot', 'Ocena 1', 'Ocena 2', 'Ocena 3');

// // Tworzenie tabeli z danymi
// $pdf->SetFont('helvetica', 'B', 12);
// $pdf->Cell(0, 10, 'Tabela ocen', 0, 1, 'C');
// $pdf->SetFont('helvetica', '', 10);
// $pdf->SetFillColor(255, 255, 255);
// $pdf->SetTextColor(0);

// $pdf->SetFont('helvetica', 'B', 10);
// foreach ($header as $col) {
//     $pdf->Cell(40, 10, $col, 1, 0, 'C', 1);
// }
// $pdf->Ln();

// $pdf->SetFont('helvetica', '', 10);
// foreach ($grades as $row) {
//     foreach ($row as $col) {
//         $pdf->Cell(40, 10, $col, 1, 0, 'C', 0);
//     }
//     $pdf->Ln();
// }

// Wyświetlanie lub zapisanie pliku PDF
// $pdf->Output('example.pdf', 'I'); // I - otwarcie w przeglądarce, D - pobranie
// require '/Applications/XAMPP/xamppfiles/htdocs/Bartlomiej_Mroz/Librus1/PHPMailer-master/src/PHPMailer.php';
// require '/Applications/XAMPP/xamppfiles/htdocs/Bartlomiej_Mroz/Librus1/PHPMailer-master/src/SMTP.php';
// require '/Applications/XAMPP/xamppfiles/htdocs/Bartlomiej_Mroz/Librus1/PHPMailer-master/src/Exception.php';

// use PHPMailer\PHPMailer\PHPMailer;
// use PHPMailer\PHPMailer\SMTP;
// use PHPMailer\PHPMailer\Exception;


// function pobierzSzczesliwyNumer() {

//     $url = 'https://synergia.librus.pl/przegladaj_oceny/uczen';


//     $html = file_get_contents($url);


//     preg_match('/<span class="luckyNumber"><b>(\d+)<\/b><\/span>/', $html, $matches);


//     if (!empty($matches[1])) {
//         return $matches[1];
//     } else {
//         return false;
//     }
    
// }


// function wyslijMailZeSzczesliwymNumerem($numer) {
//     $mail = new PHPMailer();
//     $mail->isSMTP();
//     $mail->Host = 'smtp.example.com'; 
//     $mail->SMTPAuth = true;
//     $mail->Username = 'your_email@example.com';
//     $mail->Password = 'your_email_password'; 
//     $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
//     $mail->Port = 587;


//     $mail->setFrom('your_email@example.com', 'Your Name');
//     $mail->addAddress('recipient@example.com', 'Recipient Name');


//     $mail->Subject = 'Szczęśliwy numer dnia';
//     $mail->Body = 'Twój szczęśliwy numer na dzisiaj to: ' . $numer;


//     if (!$mail->send()) {
//         echo 'Wystąpił błąd podczas wysyłania wiadomości: ' . $mail->ErrorInfo;
//     } else {
//         echo 'Wiadomość została wysłana pomyślnie.';
//     }
// }


// $numer = pobierzSzczesliwyNumer();

// if ($numer !== false) {
//     wyslijMailZeSzczesliwymNumerem($numer);
// } else {
//     echo 'Nie udało się pobrać szczęśliwego numeru.';
// }



$res = get("https://synergia.librus.pl/przegladaj_oceny/uczen");
$res = str_replace('/assets/img/synergia/header/benners/default.png', 'https://synergia.librus.pl/assets/img/synergia/header/benners/default.png', $res);
$res = str_replace('/images/tree_colapsed.png', 'https://synergia.librus.pl/images/tree_colapsed.png', $res);
$res = str_replace('/images/p_pozalekcyjny.gif', 'https://synergia.librus.pl/images/p_pozalekcyjny.gif', $res);
$res = str_replace('/images/pomoc_ciemna.png', 'https://synergia.librus.pl/images/pomoc_ciemna.png', $res);
$res = str_replace('/images/naglowek_uczen.png', 'https://synergia.librus.pl/images/naglowek_uczen.png', $res);
$res = str_replace('/js/LibrusJQueryTheme.js', "https://synergia.librus.pl/js/LibrusJQueryTheme.js", $res);
$res = str_replace('/js/rowCollection.js', "view-source:https://synergia.librus.pl/js/rowCollection.js", $res);
$res = str_replace('/js/jquery/jquery-ui-1.9.2.custom/js/jquery-ui-1.9.2.custom.min.1361447290.js', "view-source:https://synergia.librus.pl/js/jquery/jquery-ui-1.9.2.custom/js/jquery-ui-1.9.2.custom.min.1361447290.js", $res);
$res = str_replace('/js/newLayout/jquery.mask.min.js', "view-source:https://synergia.librus.pl/js/newLayout/jquery.mask.min.js", $res);
$res = str_replace('/js/fileValidator.1535145151.js', "view-source:https://synergia.librus.pl/js/fileValidator.1535145151.js", $res);
$res = str_replace('/js/quickSearchTool.js', "view-source:https://synergia.librus.pl/js/quickSearchTool.js", $res);
$res = str_replace('/js/CsrfProtection.js', "view-source:https://synergia.librus.pl/js/CsrfProtection.js", $res);
$res = str_replace('/js/CloudStorageBrowseTool.1507325373.js', "view-source:https://synergia.librus.pl/js/CloudStorageBrowseTool.1507325373.js", $res);
$res = str_replace('/js/indywidualni.1666094592.js', "view-source:https://synergia.librus.pl/js/indywidualni.1666094592.js", $res);
$res = str_replace('/js/jquery/fancybox/jquery.fancybox-1.3.4.1332493810.js', "view-source:https://synergia.librus.pl/js/jquery/fancybox/jquery.fancybox-1.3.4.1332493810.js", $res);
$res = str_replace('/js/connectRMNToLesson.1507325373.js', "view-source:https://synergia.librus.pl/js/connectRMNToLesson.1507325373.js", $res);
$res = str_replace('/js/libs/redom/redom.min.1575670839.js', "view-source:https://synergia.librus.pl/js/libs/redom/redom.min.1575670839.js", $res);
$res = str_replace('/js/libs/lodash/lodash.min.1575670839.js', "view-source:https://synergia.librus.pl/js/libs/lodash/lodash.min.1575670839.js", $res);
$res = str_replace('/js/libs/moment/moment.min.1596795859.js', "view-source:https://synergia.librus.pl/js/libs/moment/moment.min.1596795859.js", $res);
$res = str_replace('/js/libs/navigo/navigo.min.1581718575.js', "view-source:https://synergia.librus.pl/js/libs/navigo/navigo.min.1581718575.js", $res);
$res = str_replace('/js/util/util.1581718575.js', "view-source:https://synergia.librus.pl/js/util/util.1581718575.js", $res);
$res = str_replace('/js/librus-component/data-table/librus-data-table.1596795859.js', "view-source:https://synergia.librus.pl/js/librus-component/data-table/librus-data-table.1596795859.js", $res);
$res = str_replace('/js/librus-component/panel/librus-panel.1581718575.js', "view-source:https://synergia.librus.pl/js/librus-component/panel/librus-panel.1581718575.js", $res);
$res = str_replace('/js/librus-component/notification/librus-notification.1596795859.js', "view-source:https://synergia.librus.pl/js/librus-component/notification/librus-notification.1596795859.js", $res);
$res = str_replace('/js/librus-component/dialog/librus-dialog.1585948224.js', "view-source:https://synergia.librus.pl/js/librus-component/dialog/librus-dialog.1585948224.js", $res);
$res = str_replace('/js/jquery/jquery-ui-timepicker-addon.js', "view-source:https://synergia.librus.pl/js/jquery/jquery-ui-timepicker-addon.js", $res);
$res = str_replace('/assets/js/fancybox/jquery.fancybox-1.3.4.pack.js', "view-source:https://synergia.librus.pl/assets/js/fancybox/jquery.fancybox-1.3.4.pack.js", $res);
$res = str_replace('/js/2fa.js', "view-source:https://synergia.librus.pl/js/2fa.js", $res);
$res = str_replace('/assets/js/synergia/main.1438948866.js', "view-source:https://synergia.librus.pl/assets/js/synergia/main.1438948866.js", $res);
$res = str_replace('/js/cookie.js', "view-source:https://synergia.librus.pl/js/cookie.js", $res);
$res = str_replace('/js/uklad_strony2.1697232820.js', "view-source:https://synergia.librus.pl/js/uklad_strony2.1697232820.js", $res);
$res = str_replace('/js/ZeroClipboard.min.js', "view-source:https://synergia.librus.pl/js/ZeroClipboard.min.js", $res);
$res = str_replace('/js/newLayout/SparkBoxSelect/jquery.sparkbox-select.js', "view-source:https://synergia.librus.pl/js/newLayout/SparkBoxSelect/jquery.sparkbox-select.js", $res);
$res = str_replace('/assets/js/polyfilles/object-assign.min.js', "view-source:https://synergia.librus.pl/assets/js/polyfilles/object-assign.min.js", $res);
$res = str_replace('/assets/js/polyfilles/promise-polyfill.min.js', "view-source:https://synergia.librus.pl/assets/js/polyfilles/promise-polyfill.min.js", $res);
$res = str_replace('/assets/js/polyfilles/find.js', "view-source:https://synergia.librus.pl/assets/js/polyfilles/find.js", $res);
$res = str_replace('/assets/js/popper/popper.min.js', "view-source:https://synergia.librus.pl/assets/js/popper/popper.min.js", $res);
$res = str_replace('/assets/js/tippy/tippy.umd.min.js', "view-source:https://synergia.librus.pl/assets/js/tippy/tippy.umd.min.js", $res);
$res = str_replace('/js/newLayout/amCharts.js', "view-source:https://synergia.librus.pl/js/newLayout/amCharts.js", $res);
$res = str_replace('/js/validators.js', "view-source:https://synergia.librus.pl/js/validators.js", $res);
$res = str_replace('/js/ErrorProvider.js', "view-source:https://synergia.librus.pl/js/ErrorProvider.js", $res);
$res = str_replace('/js/newLayout/rgbcolor.js', "view-source:https://synergia.librus.pl/js/newLayout/rgbcolor.js", $res);
$res = str_replace('/modules/Sekretariat/js/SKFOldInterface/Utils.1628259749.js', "view-source:https://synergia.librus.pl/modules/Sekretariat/js/SKFOldInterface/Utils.1628259749.js", $res);
$res = str_replace('/js/newLayout/newLayoutJS.1615587149.js', "view-source:https://synergia.librus.pl/js/newLayout/newLayoutJS.1615587149.js", $res);
$res = str_replace('/js/newLayout/newLayoutJSExecutes.1507325373.js', "view-source:https://synergia.librus.pl/js/newLayout/newLayoutJSExecutes.1507325373.js", $res);
$res = str_replace('/js/jquery/jquery.multiselect.1422664051.js', "view-source:https://synergia.librus.pl/js/jquery/jquery.multiselect.1422664051.js", $res);
$res = str_replace('/assets/js/synergia/MultiselectLibrus.1565269166.js', "view-source:https://synergia.librus.pl/assets/js/synergia/MultiselectLibrus.1565269166.js", $res);
$res = str_replace('/js/pobierz_date_wywiadowki2.1495831305.js', "view-source:https://synergia.librus.pl/js/pobierz_date_wywiadowki2.1495831305.js", $res);
$res = str_replace('/js/pobierz_email4.1535749794.js', "view-source:https://synergia.librus.pl/js/pobierz_email4.1535749794.js", $res);
$res = str_replace('/js/fancybox/jquery.fancybox-1.3.4.pack.js', "view-source:https://synergia.librus.pl/js/fancybox/jquery.fancybox-1.3.4.pack.js", $res);
$res = str_replace('/ajax.js', "view-source:https://synergia.librus.pl/ajax.js", $res);
$res = str_replace('/js/ImageSwaper.js', "view-source:https://synergia.librus.pl/js/ImageSwaper.js", $res);
$res = str_replace('/funkcje/xajax/xajax_js/xajax_core.js', "view-source:https://synergia.librus.pl/funkcje/xajax/xajax_js/xajax_core.js", $res);
$res = str_replace('/wz_dragdrop.js', "view-source:https://synergia.librus.pl/wz_dragdrop.js", $res);
$res = str_replace('/js/Blinker.js', "view-source:https://synergia.librus.pl/js/Blinker.js", $res);
$res = str_replace('/js/showHideRows.js', "view-source:https://synergia.librus.pl/js/showHideRows.js", $res);
$res = str_replace('/js/cookieBox.js', "view-source:https://synergia.librus.pl/js/cookieBox.js", $res);
$res = str_replace('/images/tree_expanded.png', "https://synergia.librus.pl/images/tree_expanded.png", $res);
$res = str_replace('', "", $res);
$res = str_replace('', "", $res);
$res = str_replace('', "", $res);
$res = str_replace('', "", $res);
$res = str_replace('', "", $res);
$res = str_replace('/js/jquery/jquery.form.1615587149.js', "view-source:https://synergia.librus.pl/js/jquery/jquery.form.1615587149.js", $res);
$res = str_replace('/js/jquery/jquery-ui-1.9.2.custom/js/jquery-1.8.3.1360569100.js', "view-source:https://synergia.librus.pl/js/jquery/jquery-ui-1.9.2.custom/js/jquery-1.8.3.1360569100.js", $res);
$res = str_replace('view-source:', "", $res);
// $res = str_replace('', "", $res);

echo $res;




$arr = array(
"https://synergia.librus.pl/js/librus-component/data-table/librus-data-table.css?v2",
"https://synergia.librus.pl/js/librus-component/panel/librus-panel.css?v1",
"https://synergia.librus.pl/LibrusStyleSheet2.1674858050.css",
"https://synergia.librus.pl/LibrusStyleSheet2.1674858050.css",
"https://synergia.librus.pl/js/librus-component/highlighters.css",
"https://synergia.librus.pl/js/fancybox/jquery.fancybox-1.3.4.css",
"https://synergia.librus.pl/js/librus-component/notification/librus-notification.css?v4",
"https://synergia.librus.pl/js/librus-component/dialog/librus-dialog.css?v1",
"https://synergia.librus.pl/js/jquery/themes/base/jquery.ui.all.1285316921.css",
"https://synergia.librus.pl/js/jquery/jquery-ui-1.9.2.custom/css/librus/jquery-ui-1.9.2.custom.min.1422664051.css",
"https://synergia.librus.pl/js/jquery/jquery-ui-1.9.2.custom/css/librus/librus-aditional.1507325373.css",
"https://synergia.librus.pl/assets/css/fancybox/jquery.fancybox-1.3.4.css",
"https://synergia.librus.pl/LibrusStyleSheet2.1674858050.css",
"https://synergia.librus.pl/LibrusStyleSheet2NonIE.1361960241.css",
"https://synergia.librus.pl/LibrusStyleSheet2Light.1637964526.css",
"https://synergia.librus.pl/assets/css/synergia.1615587149.css",
"https://synergia.librus.pl/assets/css/style.1679696063.css",
"https://synergia.librus.pl/js/newLayout/SparkBoxSelect/sparkbox-select.css",
"https://synergia.librus.pl/jquery.treeview.css",
"https://synergia.librus.pl/assets/css/tippy/tippy.css",
"https://synergia.librus.pl/assets/css/tippy-theme.css",
"https://synergia.librus.pl/js/jquery/jquery.multiselect.1628259749.css",
"https://synergia.librus.pl/js/fancybox/jquery.fancybox-1.3.4.css",
"http://localhost/Bartlomiej_Mroz/Librus1/styles/highlighters.css",
);

$arr_js = array("  var csrfTokenName = 'requestkey';
var csrfTokenValue = 'MC45NTk5MDMwMCAxNzEyOTIyNjk1X2YxYTllYzk2YTk3ZWE5NjFkMzY4M2JiM2U1MzIyZDYy';",
"      var APP_SETTINGS = new Object();
Object.defineProperties(APP_SETTINGS, {
    idw_content_domain: {
        value: 'https://synergia.indywidualni.pl',
        enumerable: true
    }
});",
"CSRF_PROTECTION.startAddingCsrfTokenTo($, csrfTokenName, csrfTokenValue);",
"// HOTFIX: We can't upgrade to jQuery UI 1.8.6 (yet)
// This hotfix makes older versions of jQuery UI drag-and-drop work in IE9
(function($){var a=$.ui.mouse.prototype._mouseMove;$.ui.mouse.prototype._mouseMove=function(b){if($.browser.msie&&document.documentMode>=9){b.button=1};a.apply(this,[b]);}}(jQuery));",
"var appName1 = 'LIBRUS Synergia';
var appName2 = 'LIBRUS Synergia';
var appName3 = 'LIBRUS Synergia';
var appName4 = 'LIBRUS Synergia';
var appName5 = 'LIBRUS Synergia';
var appName6 = 'LIBRUS Synergia';
var appName7 = 'LIBRUS Synergia';",
"ZeroClipboard.setDefaults( { moviePath: '/swf/ZeroClipboard.swf' } );",
"<!--
var ajax = new sack();
var ajax1 = new sack();
var ajax2 = new sack();
var ajax3 = new sack();
var ajax4 = new sack();
var ajaxLesBar = new sack();
var ajaxKomMenu = new sack();
var edit_success = false; // wykorzystywane w onload przy hospitacjach
var isInterfaceMinimalize = 0;
var isInterfaceHide = 0;

/*
   Function: getLessonsList

   Function gets lessons list.

   Author:
        Dariusz Kozka <dariusz.kozka[at]librus.pl>

   Parameters:

        int 	sel - idetifier of class.
        int 	pick - identifier of selected lesson.

*/
function getLessonsList(sel, pick)
{
    var klasa = sel;
    if(klasa > 0)
    {
        if(pick)
        {
            var selected = '&selected=' + pick;
        }
        else
        {
            var selected = '';
        }
        document.getElementById('lekcja').options.length = 0;
        if(klasa.length>0)
        {
            ajax2.requestFile = 'https:\/\/synergia.librus.pl' + '/ajax/combos_lekcje.php?klasa=' + klasa + selected;
            ajax2.onCompletion = createLessons;
            ajax2.onLoading = showLessonWaitMessage;
            ajax2.runAJAX();
        }
    }
}

/*
   Function: createLessons

   Function create lessons.

   Author:
        Dariusz Kozka <dariusz.kozka[at]librus.pl>

*/
function createLessons()
{
    document.getElementById('lekcja').options.length = 0;
    var obj = document.getElementById('lekcja');
    eval(ajax2.response);
}

/*
   Function: showLessonWaitMessage

   Function shows lesson wait message.

   Author:
        Dariusz Kozka <dariusz.kozka[at]librus.pl>

*/
function showLessonWaitMessage()
{
    document.getElementById('lekcja').options[document.getElementById('lekcja').options.length] = new Option('Trwa generowanie listy...', '');
}

/*
   Function: hideSubmenuLayer

   Function hide submenu layer.

   Author:
        Dariusz Kozka <dariusz.kozka[at]librus.pl>

*/
function hideSubmenuLayer()
{
    var tool = document.getElementById('tooltip');
    if(tool)
    {
        document.body.removeChild(tool);
    }
    var ajax_loader = '<div style='text-align: center;'>Ładowanie ustawień ...</div>';
    ajax.requestFile = 'https:\/\/synergia.librus.pl' + '/ajax/pozycje_obiektow.php?action=hide&objectType=interfejsSubmenu&isInterfaceMin='+isInterfaceMinimalize;
    ajax.onCompletion = loadCoords;
    ajax.onLoading = showWaitMessage;
    ajax.runAJAX();
    dd.elements.interfejsSubmenu.hide(true);
    function showWaitMessage()
    {
        document.getElementById('interfejsSubmenu').innerHTML = ajax_loader;
    }

    function loadCoords()
    {
        document.getElementById('interfejsSubmenu').innerHTML = ajax.response;
    }
}

/*
   Function: minimalizeInterface

   Function minimalize interface.

   Author:
        Dariusz Kozka <dariusz.kozka[at]librus.pl>

*/
function minimalizeInterface()
{
    var menu = document.getElementById('interfejsmenu');
    var minImg = document.getElementById('minimalizeInterfaceIMG');
    var maxImg = document.getElementById('maximalizeInterfaceIMG');
    if(menu && maxImg && minImg){
        menu.style.display = 'none';
        minImg.style.display = 'none';
        maxImg.style.display = '';
        isInterfaceMinimalize = 1;
        ajax4.requestFile = 'https:\/\/synergia.librus.pl' + '/ajax/stan_minimalizacji_interfejsu.php?isInterfaceMin='+isInterfaceMinimalize;
        ajax4.runAJAX();

    }
}

/*
   Function: maximalizeInterface

   Function maximalize interface.

   Author:
        Dariusz Kozka <dariusz.kozka[at]librus.pl>

*/
function maximalizeInterface()
{
    var minImg = document.getElementById('minimalizeInterfaceIMG');
    var maxImg = document.getElementById('maximalizeInterfaceIMG');
    var menu = document.getElementById('interfejsmenu');
    if(menu && maxImg && minImg){
        menu.style.display = '';
        minImg.style.display = '';
        maxImg.style.display = 'none';
        isInterfaceMinimalize = 0;
        ajax4.requestFile = 'https:\/\/synergia.librus.pl' + '/ajax/stan_minimalizacji_interfejsu.php?isInterfaceMin='+isInterfaceMinimalize;
        ajax4.runAJAX();
    }
}

/*
  Class: lessonBarStatus

  Description:
  LessonBar object with refresh functionality

  Author:
  Krzysztof Żerucha <krzysztof.zerucha[at]librus.pl>
*/

var lessonBarStatus = function(lessonStart, lessonEnd, now, lessonNumber)
{
    if (!Number.isInteger(lessonStart) || lessonStart < 0) {
        throw new Error('Wrong type of input variable 'lessonStart'. Expected non-negative integer.');
    }

    if (!Number.isInteger(lessonEnd) || lessonEnd < 0) {
        throw new Error('Wrong type of input variable 'lessonEnd'. Expected non-negative integer.');
    }

    if (lessonStart >= lessonEnd) {
        throw new Error('Wrong value of 'lessonStart' or 'lessonEnd'. 'lessonStar' is later than 'lessonEnd'.');
    }

    if (!Number.isInteger(now) || now < 0) {
        throw new Error('Wrong type of input variable 'now'. Expected non-negative integer.');
    }

    if ((!Number.isInteger(lessonNumber) || lessonNumber < 0) && lessonNumber !== null) {
        throw new Error('Wrong type of input variable 'lessonNumber'. Expected non-negative integer or null.');
    }

    if (document.getElementById('progressBarLekcja') === null) {
        throw new Error('progressBarLekcja not found');
    }

    if (document.getElementById('progressBarText') === null) {
        throw new Error('progressBarText not found');
    }

    var lessonStart = lessonStart;
    var lessonEnd = lessonEnd;
    var actualTimeForLessonBar = now;
    var lessonNumber = lessonNumber;
    var divBar = document.getElementById('progressBarLekcja');
    var divTxtNr = document.getElementById('progressBarText');
    var lessonBarInterval;
    this.refresh = function() {
        var actualTime = actualTimeForLessonBar;
        actualTimeForLessonBar += 60;
        var percent = 0;
        var remainingMinutes = 0;
        if (lessonNumber !== null) {
            percent = 100;
            if (actualTime <= lessonEnd) {
                var percent = (actualTime - lessonStart) / (lessonEnd - lessonStart) * 100;
                var remainingMinutes = parseInt((lessonEnd - actualTime) / 60);
            }

            divBar.style.width = percent + '%';
            divTxtNr.innerHTML = 'Do końca lek. nr ' + lessonNumber + ': <span class='progressBarTextMinutes'>' + remainingMinutes + ' min</span>';
        } else {
            divTxtNr.innerHTML = 'Do końca lekcji';
            this.stopInterval();
        }

        if (percent >= 100) {
            this.stopInterval();
        }
    }
};



lessonBarStatus.prototype.startInterval = function() {
    var self = this;
    lessonBarInterval = window.setInterval(function() {self.refresh();}, 60000);
    self.refresh();
};

lessonBarStatus.prototype.stopInterval = function() {
    clearInterval(lessonBarInterval);
};

function ustaw_komunikat_menu(stan)
{
    ajaxKomMenu.requestFile = 'https:\/\/synergia.librus.pl' + '/ajax/ustaw_komunikat_menu.php?stan='+stan;
    ajaxKomMenu.execute = true;
    ajaxKomMenu.runAJAX();

}

function ustaw_komunikat_archiwum(stan)
{
    ajaxKomMenu.requestFile = 'https:\/\/synergia.librus.pl' + '/ajax/ustaw_komunikat_archiwum.php?stan='+stan;
    ajaxKomMenu.execute = true;
    ajaxKomMenu.runAJAX();

}

function zmien_typ_menu(stan)
{
        $.ajax({
            dataType: 'json',
            type: 'post',
            url: '/ajax/zmien_typ_menu_adv.php',
            data: 'stan='+stan,
            success: function(data){
                if( data['SUCCESS'] ) {
                    var html = $.parseHTML( data['CONTENT'], document, true );
                    var scripts = [];
                    var found = null;
                    $.each( html, function( i, el ) {
                        if(el.nodeName == 'SCRIPT') {
                            scripts[i] = el;
                        } else if(el.nodeName != '#text') {
                            if($(el).attr('id') == 'header') {
                                found = $(el);
                            }
                        }
                    });
                    if (found.length > 0) {
                        $('#header').replaceWith(found);
                        setTimeout(function(){
                            $.each( scripts, function( i, el ) {
                                $('#header').append(el);
                            });
                        }, 500);
                    }
                }
            }
        });
}

var interfejs_fold_object = function()
{
    var res = new Object();
    $('#interfejs-lekcyjny div[id^='g_']').each(function() {
        res[$(this).attr('id')] = !$(this).is(':visible');
    });

    return res;
};

//------------

//-->",
"/* <![CDATA[ */
try { if (undefined == xajax.config) xajax.config = {}; } catch (e) { xajax = {}; xajax.config = {}; };
xajax.config.requestURI = 'https://synergia.librus.pl/przegladaj_oceny/uczen?f=3';
xajax.config.statusMessages = false;
xajax.config.waitCursor = true;
xajax.config.version = 'xajax 0.5 rc2';
xajax.config.legacy = false;
xajax.config.defaultMode = 'asynchronous';
xajax.config.defaultMethod = 'POST';
/* ]]> */",
"/* <![CDATA[ */
window.setTimeout(
 function() {
  var scriptExists = false;
  try { if (xajax.isLoaded) scriptExists = true; }
  catch (e) {}
  if (!scriptExists) {
   alert('Error: the xajax Javascript component could not be included. Perhaps the URL is incorrect?\nURL: /funkcje/xajax/xajax_js/xajax_core.js');
  }
 }, 2000);
/* ]]> */",
"/* <![CDATA[ */
xajax_pobierzArtykulPomocy = function() { return xajax.request( { xjxfun: 'pobierzArtykulPomocy' }, { parameters: arguments } ); };
xajax_pobierzDzialPomocy = function() { return xajax.request( { xjxfun: 'pobierzDzialPomocy' }, { parameters: arguments } ); };
xajax_ustaw_komunikat_menu = function() { return xajax.request( { xjxfun: 'ustaw_komunikat_menu' }, { parameters: arguments } ); };
xajax_ustaw_komunikat_archiwum = function() { return xajax.request( { xjxfun: 'ustaw_komunikat_archiwum' }, { parameters: arguments } ); };
xajax_zmien_typ_menu = function() { return xajax.request( { xjxfun: 'zmien_typ_menu' }, { parameters: arguments } ); };
/* ]]> */",
"  if (xajax) {
    xajax.config.postHeaders['requestkey'] = 'MC4zNjY0NjIwMCAxNzEzMzM5MzM5XzAzY2QwYTcyYTdlNmYwODFmY2IwYTU2NDU1ODA3NGFi';
}",
"var toload = 0;  
var imageShowed = false;
  
/*
     Function: startLoading

     Function show preloader.

     Author:
          Sylwester Wydmuch <sylwester.wydmuch[at]librus.pl>

  */
function startLoading()
{
  toload = toload + 1; 
  window.setTimeout('showLoadingImage()', 700);
  
}
  
/*
     Function: showLoadingImage

     Function show preloader image.

     Author:
          Sylwester Wydmuch <sylwester.wydmuch[at]librus.pl>

  */
function showLoadingImage()
{
 if(!imageShowed && toload>0) 
 {
  if (document.getElementById('loading')) {
      document.getElementById('loading').style.display = 'block';
      imageShowed=true;
  }	
 }
}
  
/*
     Function: stopLoading

     Function hide preloader.

     Author:
          Sylwester Wydmuch <sylwester.wydmuch[at]librus.pl>

  */
function stopLoading() 
{
  toload = toload -1;
  if(toload==0) 
    {
        document.getElementById('preloader-box').style.display='none';
        imageShowed = false;
      $( 'input[type=submit],input[type=button], button' ).not('.ui-button').not('.advanced-button').css({'z-index': $(this).parent().zIndex() }).button();
      

      $( '.button-set .advanced-button' ).not('.ui-button').button({
          text: true,
          icons: {
              secondary: 'ui-icon-triangle-1-s'
          }
      }).click(function() {
          $('.button-set ul').not( $( this ).parent().next() ).hide();
          var menu = $( this ).parent().next().stop().animate({
              height: 'toggle'
          }, 100);
          $( document ).one( 'click', function() {
              menu.hide();
          });
          return false;
      }).parent().next().hide().css({'z-index': $(this).parent().zIndex()+1}).menu().buttonset();
  }
  
}
xajax.callback.global.onRequest = function() {startLoading();}
xajax.callback.global.onComplete = function() {stopLoading();}",
"$('#yellowCard_1').offset({ top: screen.height/2-150, left: screen.width/2-150});",
"function zapiszPaddingStrony( padding ) {
    $.ajax({
        type: 'POST',
        url: '/ajax/setPagePadding.php',
        data: 'enlarge='+padding,
        success: function() {
        },
        error: function() {
        }
      });
}
    $(document).ready(function() {
    if( window.width <= 1024 ) {
        zapiszPaddingStrony(1);
        $('#body').css('padding-left','0');
        $('#body').css('padding-right','0');
    }
});",
"$(document).ready(function() {
    setTimeout(function() {
if($('#ocenaTest').html() != '1') {
show_message(
'error medium',
'Uwaga!',
'System wykrył w przeglądarce Twojego komputera niewłaściwe <b>rozszerzenie, które błędnie wyświetla oceny Twojego Dziecka</b>.<br/>Informujemy, że <b>oceny które wprowadzili Nauczyciele do systemu w rzeczywistości nie zostały zmienione</b>.<br/><br/>Usuń rozszerzenie z ustawień przeglądarki, a następnie ponownie zaloguj się do rozwiązania LIBRUS Synergia.<br/><br/>Więcej informacji na temat rozszerzenia znajdziesz <a target='_blank' href='https://chrome.google.com/webstore/detail/librusowy-asystent-ucznia/ilnfpopncflimblljcnjekjlkcpnkpdg?hl=pl'>tutaj</a>.',
[],
true
);
}
}, 2000);

});",
"/*
Variable: blinker
[object] blinker object.
 */
var blinker = new Blinker();
/*
Variable: blinkerOldOnLoad
[object] blinker onload object.
 */
var blinkerOldOnLoad = window.onload;
window.onload = function() {
    blinker.Start();
    if(blinkerOldOnLoad) {
        blinkerOldOnLoad();
    }
};",
" /*
Variable: allUids
[array] table of subject identifiers
*/
var allUids = Array('zachowanie', 86596, 86597, 86599, 86600, 86601, 86608, 86609, 86610, 117294, 86613, 86615, 86616, 86620, 86636, 86638, 86655, 86656, 86658);
var showHide = new ShowHideRows('przedmioty_', 'przedmioty_73823', allUids, null);

var old_on_load = window.onload;
window.onload = function()
{
 showHide.Restore();

 if(old_on_load) {
     old_on_load();
 }
};",
"/*
Variable: allUidsOP
[array] table of subject identifiers
*/
var allUidsOP = Array('zachowanie', 86596, 86597, 86599, 86600, 86601, 86608, 86609, 86610, 117294, 86613, 86615, 86616, 86620, 86636, 86638, 86655, 86656, 86658);

var showHideOP = new ShowHideRows('przedmioty_OP_', 'przedmioty_OP_73823', allUidsOP, null);

var old_on_loadOP = window.onload;
window.onload = function()
{
 showHideOP.Restore();

 if(old_on_loadOP) {
     old_on_loadOP();
 }
};",
" $(document).ready(function(){
    if( $('#body.have-interface').find('.container.static').length > 0 ) {
        $('#body').css('padding-left', $('#body').css('padding-right') );
    }
    $('#body.have-interface').removeClass('have-interface');
  });",



);



echo "<style>";
foreach ($arr as $a) echo get($a);
echo "</style>";
echo "<script>";
foreach ($arr_js as $b) echo get($b);
echo "</script>";

function get($url)
{
    global $ch;
    curl_setopt($ch, CURLOPT_URL, $url); // "The URL to fetch."
    $res = curl_exec($ch);
    return $res;
}

function post($fields, $url)
{
    global $ch;
    $POSTFIELDS = http_build_query($fields);
    curl_setopt($ch, CURLOPT_POST, 1); // "true to do a regular HTTP POST."
    curl_setopt($ch, CURLOPT_POSTFIELDS, $POSTFIELDS); // "The full data to post in a HTTP "POST" operation."
    curl_setopt($ch, CURLOPT_URL, $url);
    $res = curl_exec($ch);
    return $res;
}
$dom = new DOMDocument();
@$dom->loadHTML($res); // @ used to suppress warnings

// Znalezienie elementu o id "top-banner"
$topBanner = $dom->getElementById("top-banner");

// Jeśli element został znaleziony, zmień jego src
if ($topBanner) {
    $topBannerSrc = $topBanner->getAttribute('src');
    // Zmiana src na nową wartość
    if ($topBannerSrc === "/assets/img/synergia/header/benners/default.png") {
        $topBanner->setAttribute('src', 'https://synergia.librus.pl/assets/img/synergia/header/benners/default.png');
    }
}

// Pobranie zmodyfikowanego HTML
$modifiedHTML = $dom->saveHTML();

// Wyświetlenie zmodyfikowanego HTML
echo $modifiedHTML;

