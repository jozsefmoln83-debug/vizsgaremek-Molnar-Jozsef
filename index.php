<?php
$eredmeny = "";
$keresett_nev = "";
$keres_tipus = isset($_GET["search_type"]) ? $_GET["search_type"] : "orszag";
   <link rel="stylesheet" href="style.css">
if (isset($_GET["query"])) {
    $keresett_nev = trim($_GET["query"]);

    if ($keresett_nev !== "") {
        try {
            $pdo = new PDO(
                "mysql:host=192.168.1.11;dbname=foldrajz;charset=utf8mb4",
                "root",
                "",
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
            );

            $oszlop = $keres_tipus === "fovaros" ? "fovaros" : "orszag";
            $sql = "SELECT orszag, fovaros FROM orszagok WHERE $oszlop LIKE ?";
            $lekerdezes = $pdo->prepare($sql);
            $lekerdezes->execute(["%" . $keresett_nev . "%"]);
            $talalatok = $lekerdezes->fetchAll(PDO::FETCH_ASSOC);

            if (count($talalatok) > 0) {
                foreach ($talalatok as $sor) {
                    $eredmeny .= htmlspecialchars($sor["orszag"], ENT_QUOTES, "UTF-8")
                        . " fővárosa: "
                        . htmlspecialchars($sor["fovaros"], ENT_QUOTES, "UTF-8")
                        . "<br>";
                }
            } else {
                $eredmeny = "A keresett ország vagy főváros nem található!";
            }
        } catch (PDOException $e) {
            $eredmeny = "Adatbázis-kapcsolati hiba!";
        }
    }
}
?>

<!DOCTYPE html>
<html lang="hu">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Országok és fővárosok</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <div class="container">
        <h1>Országok és fővárosok</h1>

        <form method="get">
            <div class="form-group">
                <label for="query">Ország vagy főváros</label>
                <input type="text" id="query" name="query" value="<?= htmlspecialchars($keresett_nev, ENT_QUOTES, "UTF-8") ?>" placeholder="Írj be egy nevet..." required autocomplete="off">
            </div>
            <div class="form-group">
                <label>Keresés módja</label>
                <label>
                    <input type="radio" name="search_type" value="orszag" <?= $keres_tipus !== "fovaros" ? "checked" : "" ?>> Ország alapján
                </label>
                <label>
                    <input type="radio" name="search_type" value="fovaros" <?= $keres_tipus === "fovaros" ? "checked" : "" ?>> Főváros alapján
                </label>
            </div>
            <button type="submit">Keresés</button>
        </form>

        <?php if (!empty($eredmeny)): ?>
            <div class="eredmeny">
                <?= $eredmeny ?>
            </div>
        <?php endif; ?>
    </div>

</body>
</html>