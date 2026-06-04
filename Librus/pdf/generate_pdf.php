<?php

ob_clean(); // Wyczyść bufor wyjściowy
// Tutaj umieść kod generujący plik PDF

// Includowanie biblioteki TCPDF
require_once('/Applications/XAMPP/xamppfiles/htdocs/Bartlomiej_Mroz/Librus1/tcpdf/tcpdf.php');

// Tworzenie nowej klasy PDF
$pdf = new TCPDF();

// Ustawianie nagłówka i stopki
$pdf->SetHeaderData('', 0, 'Generowane: '.date('Y-m-d H:i:s'), '');

// Ustawienie orientacji dokumentu (pionowa lub pozioma)
$orientation = 'P'; // P - pionowa, L - pozioma
$pdf->setPageOrientation($orientation);

// Dodawanie nowej strony
$pdf->AddPage();

// Dodawanie zawartości
$pdf->SetFont('helvetica', '', 10);

// Tutaj dodaj kod wypełniający treść PDF'a, np. tabele z ocenami i średnimi

// Tworzenie tablicy z danymi ocen i średnimi
$grades = array(
    array('Przedmiot 1', '3 (3)', '4 (4)', '5 (5)'),
    array('Przedmiot 2', '3 (2)', '4 (3)', '5 (3)'),
    // Dodaj więcej wierszy z ocenami
);

// Definiowanie nagłówków tabeli
$header = array('Przedmiot', 'Ocena 1', 'Ocena 2', 'Ocena 3');

// Tworzenie tabeli z danymi
$pdf->SetFont('helvetica', 'B', 12);
$pdf->Cell(0, 10, 'Tabela ocen', 0, 1, 'C');
$pdf->SetFont('helvetica', '', 10);
$pdf->SetFillColor(255, 255, 255);
$pdf->SetTextColor(0);

$pdf->SetFont('helvetica', 'B', 10);
foreach ($header as $col) {
    $pdf->Cell(40, 10, $col, 1, 0, 'C', 1);
}
$pdf->Ln();

$pdf->SetFont('helvetica', '', 10);
foreach ($grades as $row) {
    foreach ($row as $col) {
        $pdf->Cell(40, 10, $col, 1, 0, 'C', 0);
    }
    $pdf->Ln();
}

// Wyświetlanie lub zapisanie pliku PDF
$pdf->Output('example.pdf', 'I'); // I - otwarcie w przeglądarce, D - pobranie
?>