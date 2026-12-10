const rows = [
  ["Main navigation", "Nawigacja główna", "Navegación principal", "Hauptnavigation"],
  ["Metrics", "Metryki", "Métricas", "Kennzahlen"],
  ["Catalog", "Katalog", "Catálogo", "Katalog"],
  ["Dark mode", "Tryb ciemny", "Modo oscuro", "Dunkler Modus"],
  ["Toggle dark mode", "Przełącz tryb ciemny", "Cambiar modo oscuro", "Dunkelmodus umschalten"],
  ["Increase text size", "Powiększ tekst", "Aumentar texto", "Text vergrößern"],
  ["Use normal text size", "Użyj normalnego rozmiaru tekstu", "Usar tamaño de texto normal", "Normale Textgröße verwenden"],
  ["Language", "Język", "Idioma", "Sprache"],
  ["Reset TDEE", "Resetuj TDEE", "Restablecer TDEE", "TDEE zurücksetzen"],
  ["Reset saved TDEE estimate", "Usuń zapisany szacunek TDEE", "Borrar la estimación TDEE guardada", "Gespeicherte TDEE-Schätzung löschen"],
  ["Information Bulletin", "Biuletyn informacyjny", "Boletín informativo", "Informationsblatt"],
  ["Close bulletin", "Zamknij biuletyn", "Cerrar boletín", "Informationsblatt schließen"],
  ["Close", "Zamknij", "Cerrar", "Schließen"],
  ["Loading bulletin...", "Wczytywanie biuletynu...", "Cargando el boletín...", "Informationsblatt wird geladen..."],
  ["Information unavailable", "Informacje niedostępne", "Información no disponible", "Informationen nicht verfügbar"],
  ["This information is temporarily unavailable. Please try again later.", "Te informacje są tymczasowo niedostępne. Spróbuj ponownie później.", "Esta información no está disponible temporalmente. Inténtalo de nuevo más tarde.", "Diese Informationen sind vorübergehend nicht verfügbar. Bitte versuche es später erneut."],
  ["CalStat - A health awareness project made by Olivier Lesiuk.", "CalStat - projekt edukacji zdrowotnej Oliviera Lesiuka.", "CalStat - un proyecto de educación para la salud de Olivier Lesiuk.", "CalStat - ein Gesundheitsbildungsprojekt von Olivier Lesiuk."],
  ["Explore everyday foods and drinks to see calories, sugar, and caffeine.", "Sprawdź kalorie, cukier i kofeinę w popularnych produktach spożywczych i napojach.", "Explora alimentos y bebidas habituales para ver sus calorías, azúcar y cafeína.", "Entdecke Kalorien, Zucker und Koffein in alltäglichen Speisen und Getränken."],
  ["Choose a metric and compare familiar serving sizes.", "Wybierz wskaźnik i porównaj znane porcje.", "Elige una métrica y compara porciones habituales.", "Wähle einen Messwert und vergleiche vertraute Portionsgrößen."],
  ["Start Exploring", "Rozpocznij", "Comenzar", "Jetzt entdecken"],
  ["Choose a metric to explore", "Wybierz wskaźnik", "Elige una métrica", "Wähle einen Messwert"],
  ["Nutrition metrics", "Wskaźniki odżywcze", "Métricas nutricionales", "Nährwerte"],
  ["Calories", "Kalorie", "Calorías", "Kalorien"],
  ["Sugar", "Cukier", "Azúcar", "Zucker"],
  ["Caffeine", "Kofeina", "Cafeína", "Koffein"],
  ["Caffeine / Theine", "Kofeina / teina", "Cafeína / teína", "Koffein / Tein"],
  ["Energy intake and daily balance", "Energia i dzienny bilans", "Energía y balance diario", "Energieaufnahme und Tagesbilanz"],
  ["Added versus natural sugars", "Cukry dodane i naturalne", "Azúcares añadidos y naturales", "Zugesetzter und natürlicher Zucker"],
  ["Dose effects and daily limits", "Działanie dawki i limity dzienne", "Efectos de la dosis y límites diarios", "Wirkung der Dosis und Tagesgrenzen"],
  ["More info", "Więcej informacji", "Más información", "Mehr erfahren"],
  ["Food and Drink Catalog", "Katalog jedzenia i napojów", "Catálogo de alimentos y bebidas", "Speisen- und Getränkekatalog"],
  ["Catalog controls", "Ustawienia katalogu", "Controles del catálogo", "Katalogsteuerung"],
  ["Nutrition metric", "Wskaźnik odżywczy", "Métrica nutricional", "Nährwert"],
  ["Search food or drink", "Szukaj jedzenia lub napoju", "Buscar alimento o bebida", "Speise oder Getränk suchen"],
  ["Search food or drink...", "Szukaj jedzenia lub napoju...", "Buscar alimento o bebida...", "Speise oder Getränk suchen..."],
  ["Search", "Szukaj", "Buscar", "Suchen"],
  ["Browse All", "Pokaż wszystko", "Ver todo", "Alle anzeigen"],
  ["Filter by category", "Filtruj według kategorii", "Filtrar por categoría", "Nach Kategorie filtern"],
  ["All", "Wszystkie", "Todo", "Alle"],
  ["Personal calorie estimate", "Osobisty szacunek kalorii", "Estimación personal de calorías", "Persönlicher Kalorienschätzer"],
  ["Create an adult TDEE estimate to compare calories with your own daily target.", "Oblicz TDEE dla osoby dorosłej, aby porównać kalorie z własnym celem dziennym.", "Calcula tu TDEE como adulto para comparar las calorías con tu objetivo diario.", "Berechne deinen TDEE als erwachsene Person, um Kalorien mit deinem Tagesziel zu vergleichen."],
  ["Estimate your needs", "Oszacuj swoje potrzeby", "Estima tus necesidades", "Bedarf schätzen"],
  ["Selected product", "Wybrany produkt", "Producto seleccionado", "Ausgewähltes Produkt"],
  ["Select a product to see its nutrition details.", "Wybierz produkt, aby zobaczyć jego wartości odżywcze.", "Selecciona un producto para ver sus datos nutricionales.", "Wähle ein Produkt für die Nährwertangaben."],
  ["Product visualizer", "Wizualizacja produktu", "Visualizador del producto", "Produktvisualisierung"],
  ["Mug / Glass / Plate / Bowl", "Kubek / Szklanka / Talerz / Miska", "Taza / Vaso / Plato / Cuenco", "Becher / Glas / Teller / Schüssel"],
  ["Replay", "Odtwórz ponownie", "Repetir", "Erneut abspielen"],
  ["Serving size", "Wielkość porcji", "Tamaño de la porción", "Portionsgröße"],
  ["Amount", "Ilość", "Cantidad", "Menge"],
  ["Serving unit", "Jednostka porcji", "Unidad de porción", "Portionseinheit"],
  ["Adjust serving amount", "Dostosuj wielkość porcji", "Ajustar la cantidad de la porción", "Portionsmenge anpassen"],
  ["Impact", "Wpływ", "Impacto", "Auswirkung"],
  ["About theine", "O teinie", "Sobre la teína", "Über Tein"],
  ["Caffeine and theine are the same molecule. Tea also contains L-theanine and polyphenols; these are separate compounds and do not change the caffeine amount shown here.", "Kofeina i teina to ta sama cząsteczka. Herbata zawiera też L-teaninę i polifenole; są to odrębne związki i nie zmieniają podanej tu ilości kofeiny.", "La cafeína y la teína son la misma molécula. El té también contiene L-teanina y polifenoles; son compuestos distintos y no cambian la cantidad de cafeína indicada aquí.", "Koffein und Tein sind dasselbe Molekül. Tee enthält außerdem L-Theanin und Polyphenole; diese sind eigenständige Stoffe und verändern die hier angegebene Koffeinmenge nicht."],
  ["Healthier swaps", "Zdrowsze zamienniki", "Alternativas más saludables", "Gesündere Alternativen"],
  ["Choose a product to see alternatives.", "Wybierz produkt, aby zobaczyć alternatywy.", "Selecciona un producto para ver alternativas.", "Wähle ein Produkt für Alternativen."],
  ["Sorry, we don't have that in our database.", "Przepraszamy, nie mamy tego w bazie.", "Lo sentimos, no tenemos ese producto en nuestra base de datos.", "Diesen Eintrag gibt es leider nicht in unserer Datenbank."],
  ["Show more results ({count})", "Pokaż więcej wyników ({count})", "Mostrar más resultados ({count})", "Weitere Ergebnisse anzeigen ({count})"],
  ["{count} additional matching products.", "Dodatkowe pasujące produkty: {count}.", "Productos coincidentes adicionales: {count}.", "Weitere passende Produkte: {count}."],
  ["More matching products", "Więcej pasujących produktów", "Más productos coincidentes", "Weitere passende Produkte"],
  ["Additional matching products", "Dodatkowe pasujące produkty", "Productos coincidentes adicionales", "Weitere passende Produkte"],
  ["Good choice! A balanced pattern matters more than any single item.", "Dobry wybór! Cały sposób odżywiania jest ważniejszy niż pojedynczy produkt.", "¡Buena elección! El patrón general importa más que un solo alimento.", "Gute Wahl! Das gesamte Essverhalten zählt mehr als ein einzelnes Produkt."],
  ["Try a different option:", "Wypróbuj inną opcję:", "Prueba otra opción:", "Probiere eine andere Option:"],
  ["No alternatives listed.", "Brak podanych alternatyw.", "No hay alternativas disponibles.", "Keine Alternativen angegeben."],
  ["Uh, oh! This information is missing.", "Ups! Brakuje tych informacji.", "¡Vaya! Falta esta información.", "Oh! Diese Angabe fehlt."],
  ["Daily Energy Estimate", "Szacunkowe dzienne zapotrzebowanie energetyczne", "Estimación de energía diaria", "Täglicher Energiebedarf"],
  ["This adult-only estimator is educational and not medical advice. Your needs vary with health, activity, and many other factors.", "Ten kalkulator jest przeznaczony wyłącznie dla dorosłych, ma charakter edukacyjny i nie zastępuje porady medycznej. Potrzeby zależą od zdrowia, aktywności i wielu innych czynników.", "Esta calculadora educativa es solo para adultos y no ofrece consejo médico. Tus necesidades varían según la salud, la actividad y otros factores.", "Dieser Rechner ist nur für Erwachsene gedacht, dient der Information und ersetzt keine medizinische Beratung. Der Bedarf hängt von Gesundheit, Aktivität und vielen weiteren Faktoren ab."],
  ["Your inputs", "Twoje dane", "Tus datos", "Deine Angaben"],
  ["Age", "Wiek", "Edad", "Alter"],
  ["Weight kg", "Masa ciała kg", "Peso kg", "Gewicht kg"],
  ["Height cm", "Wzrost cm", "Altura cm", "Größe cm"],
  ["Sex", "Płeć do wzoru", "Sexo para la fórmula", "Geschlecht für die Formel"],
  ["Male formula", "Wzór dla mężczyzn", "Fórmula para hombres", "Formel für Männer"],
  ["Female formula", "Wzór dla kobiet", "Fórmula para mujeres", "Formel für Frauen"],
  ["Use averaged estimate", "Użyj średniej", "Usar el promedio", "Durchschnitt verwenden"],
  ["Weekly activity", "Aktywność tygodniowa", "Actividad semanal", "Wöchentliche Aktivität"],
  ["Little or no exercise", "Mało lub brak ćwiczeń", "Poco o ningún ejercicio", "Wenig oder kein Sport"],
  ["Light: 1-3 days/week", "Lekka: 1-3 dni w tygodniu", "Ligera: 1-3 días/semana", "Leicht: 1-3 Tage/Woche"],
  ["Moderate: 3-5 days/week", "Umiarkowana: 3-5 dni w tygodniu", "Moderada: 3-5 días/semana", "Mäßig: 3-5 Tage/Woche"],
  ["Very active: 6-7 days/week", "Bardzo aktywna: 6-7 dni w tygodniu", "Muy activa: 6-7 días/semana", "Sehr aktiv: 6-7 Tage/Woche"],
  ["Extra active / physical work", "Bardzo aktywna / praca fizyczna", "Actividad extra / trabajo físico", "Besonders aktiv / körperliche Arbeit"],
  ["Body fat (optional)", "Tkanka tłuszczowa (opcjonalnie)", "Grasa corporal (opcional)", "Körperfett (optional)"],
  ["No estimate", "Bez szacunku", "Sin estimación", "Keine Schätzung"],
  ["About {value}%", "Około {value}%", "Aproximadamente {value}%", "Etwa {value}%"],
  ["Appearance varies with sex, age, genetics, and fat distribution. This is an estimate, not a diagnosis.", "Wygląd zależy od płci, wieku, genów i rozmieszczenia tkanki tłuszczowej. To szacunek, nie diagnoza.", "La apariencia varía según el sexo, la edad, la genética y la distribución de grasa. Es una estimación, no un diagnóstico.", "Das Aussehen variiert je nach Geschlecht, Alter, Genetik und Fettverteilung. Dies ist eine Schätzung, keine Diagnose."],
  ["Katch-McArdle requires a body-fat estimate and is unavailable without one.", "Wzór Katcha-McArdle'a wymaga szacunku tkanki tłuszczowej i bez niego jest niedostępny.", "Katch-McArdle requiere una estimación de grasa corporal y no está disponible sin ella.", "Katch-McArdle benötigt eine Körperfettschätzung und ist ohne sie nicht verfügbar."],
  ["Calculate estimate", "Oblicz szacunek", "Calcular estimación", "Schätzung berechnen"],
  ["Estimate", "Szacunek", "Estimación", "Schätzung"],
  ["Your TDEE is: — kcal/day", "Twoje TDEE: — kcal/dzień", "Tu TDEE es: — kcal/día", "Dein TDEE: — kcal/Tag"],
  ["Your TDEE is: {value} kcal/day", "Twoje TDEE: {value} kcal/dzień", "Tu TDEE es: {value} kcal/día", "Dein TDEE: {value} kcal/Tag"],
  ["Chosen formula: Average of available formulas", "Wybrany wzór: średnia dostępnych wzorów", "Fórmula elegida: promedio de fórmulas disponibles", "Gewählte Formel: Durchschnitt der verfügbaren Formeln"],
  ["Chosen formula: {name}", "Wybrany wzór: {name}", "Fórmula elegida: {name}", "Gewählte Formel: {name}"],
  ["Advanced", "Zaawansowane", "Avanzado", "Erweitert"],
  ["Equation used for your selected TDEE", "Wzór użyty do wybranego TDEE", "Ecuación usada para el TDEE elegido", "Formel für den gewählten TDEE"],
  ["Average of available formulas", "Średnia dostępnych wzorów", "Promedio de fórmulas disponibles", "Durchschnitt der verfügbaren Formeln"],
  ["Mifflin-St Jeor", "Mifflin-St Jeor", "Mifflin-St Jeor", "Mifflin-St Jeor"],
  ["Revised Harris-Benedict", "Zrewidowany Harris-Benedict", "Harris-Benedict revisada", "Revidierte Harris-Benedict-Formel"],
  ["Katch-McArdle", "Katch-McArdle", "Katch-McArdle", "Katch-McArdle"],
  ["Goal adjustment", "Korekta celu", "Ajuste del objetivo", "Zielanpassung"],
  ["You need to calculate your TDEE first!", "Najpierw oblicz TDEE.", "Primero debes calcular tu TDEE.", "Berechne zuerst deinen TDEE."],
  ["Daily calorie adjustment", "Dzienna korekta kalorii", "Ajuste calórico diario", "Tägliche Kalorienanpassung"],
  ["Maintenance (0 kcal/day)", "Utrzymanie (0 kcal/dzień)", "Mantenimiento (0 kcal/día)", "Erhaltung (0 kcal/Tag)"],
  ["Maintenance ({adjustment} kcal/day)", "Utrzymanie ({adjustment} kcal/dzień)", "Mantenimiento ({adjustment} kcal/día)", "Erhaltung ({adjustment} kcal/Tag)"],
  ["Loss target ({adjustment} kcal/day)", "Cel redukcji ({adjustment} kcal/dzień)", "Objetivo de pérdida ({adjustment} kcal/día)", "Abnehmziel ({adjustment} kcal/Tag)"],
  ["Bulking target ({adjustment} kcal/day)", "Cel zwiększenia masy ({adjustment} kcal/dzień)", "Objetivo de volumen ({adjustment} kcal/día)", "Aufbauziel ({adjustment} kcal/Tag)"],
  ["Macro split", "Podział makroskładników", "Distribución de macronutrientes", "Makronährstoffverteilung"],
  ["Balanced 25 / 45 / 30", "Zrównoważony 25 / 45 / 30", "Equilibrado 25 / 45 / 30", "Ausgewogen 25 / 45 / 30"],
  ["Protein 30 / 40 / 30", "Więcej białka 30 / 40 / 30", "Más proteína 30 / 40 / 30", "Proteinreich 30 / 40 / 30"],
  ["Higher carb 20 / 55 / 25", "Więcej węglowodanów 20 / 55 / 25", "Más carbohidratos 20 / 55 / 25", "Kohlenhydratreich 20 / 55 / 25"],
  ["TDEE information", "Informacje o TDEE", "Información sobre TDEE", "TDEE-Informationen"],
  ["TDEE bulletin", "Biuletyn o TDEE", "Boletín sobre TDEE", "TDEE-Informationsblatt"],
  ["Body-fat estimate bulletin", "Biuletyn o szacowaniu tkanki tłuszczowej", "Boletín sobre la estimación de grasa corporal", "Informationsblatt zur Körperfettschätzung"],
  ["Open catalog", "Otwórz katalog", "Abrir catálogo", "Katalog öffnen"],
  ["No estimate saved yet.", "Nie zapisano jeszcze szacunku.", "Aún no hay una estimación guardada.", "Noch keine Schätzung gespeichert."],
  ["Saved estimate: {value} kcal/day", "Zapisany szacunek: {value} kcal/dzień", "Estimación guardada: {value} kcal/día", "Gespeicherte Schätzung: {value} kcal/Tag"],
  ["The estimate could not be saved in this browser.", "Nie udało się zapisać szacunku w tej przeglądarce.", "No se pudo guardar la estimación en este navegador.", "Die Schätzung konnte in diesem Browser nicht gespeichert werden."],
  ["You must be 18 or older to calculate a TDEE estimate.", "Aby obliczyć TDEE, musisz mieć co najmniej 18 lat.", "Debes tener 18 años o más para calcular el TDEE.", "Du musst mindestens 18 Jahre alt sein, um einen TDEE zu berechnen."],
  ["Enter a weight from 25 to 300 kg.", "Wpisz masę ciała od 25 do 300 kg.", "Introduce un peso de 25 a 300 kg.", "Gib ein Gewicht von 25 bis 300 kg ein."],
  ["Enter a height from 120 to 230 cm.", "Wpisz wzrost od 120 do 230 cm.", "Introduce una altura de 120 a 230 cm.", "Gib eine Größe von 120 bis 230 cm ein."],
  ["Choose a body-fat estimate in 5-percentage-point increments.", "Wybierz szacunek tkanki tłuszczowej co 5 punktów procentowych.", "Elige una estimación de grasa corporal en incrementos de 5 puntos porcentuales.", "Wähle eine Körperfettschätzung in Schritten von 5 Prozentpunkten."],
  ["Page not found", "Nie znaleziono strony", "Página no encontrada", "Seite nicht gefunden"],
  ["Sorry, we couldn't find the page you're looking for.", "Nie możemy znaleźć szukanej strony.", "No encontramos la página que buscas.", "Die gesuchte Seite wurde leider nicht gefunden."],
  ["Return Home", "Wróć na stronę główną", "Volver al inicio", "Zur Startseite"],
  ["Product results", "Wyniki produktów", "Resultados de productos", "Produktergebnisse"],
  ["Unsupported vessel type.", "Nieobsługiwany typ naczynia.", "Tipo de recipiente no compatible.", "Nicht unterstützter Gefäßtyp."],
  ["No stimulant effect at this amount.", "Ta ilość nie ma działania pobudzającego.", "Esta cantidad no tiene efecto estimulante.", "Diese Menge hat keine anregende Wirkung."],
  ["May provide mild alertness and focus.", "Może nieznacznie poprawić czujność i koncentrację.", "Puede mejorar ligeramente el estado de alerta y la concentración.", "Kann Wachheit und Konzentration leicht fördern."],
  ["May noticeably increase energy and reaction speed.", "Może wyraźnie zwiększyć energię i szybkość reakcji.", "Puede aumentar notablemente la energía y la velocidad de reacción.", "Kann Energie und Reaktionsgeschwindigkeit merklich steigern."],
  ["Approaching the common adult daily reference limit.", "Zbliża się do typowego dziennego poziomu referencyjnego dla dorosłych.", "Se acerca al límite diario de referencia habitual para adultos.", "Nähert sich dem üblichen täglichen Referenzwert für Erwachsene."],
  ["Exceeds the common adult daily reference; jitters or sleep disruption may occur.", "Przekracza typowy dzienny poziom referencyjny dla dorosłych; może powodować niepokój lub problemy ze snem.", "Supera la referencia diaria habitual para adultos; puede causar nerviosismo o alterar el sueño.", "Überschreitet den üblichen Tagesreferenzwert für Erwachsene; Unruhe oder Schlafprobleme sind möglich."],
  ["Create a TDEE estimate to compare it with your daily target", "Oblicz TDEE, aby porównać produkt z dziennym celem", "Calcula el TDEE para comparar con tu objetivo diario", "Berechne deinen TDEE zum Vergleich mit dem Tagesziel"],
  ["Protein", "Białko", "Proteína", "Protein"],
  ["Carbs", "Węglowodany", "Carbohidratos", "Kohlenhydrate"],
  ["Fat", "Tłuszcz", "Grasa", "Fett"],
  ["Maintenance", "Utrzymanie", "Mantenimiento", "Erhaltung"],
  ["Loss target", "Cel redukcji", "Objetivo de pérdida", "Abnehmziel"],
  ["Bulking target", "Cel zwiększenia masy", "Objetivo de volumen", "Aufbauziel"],
  ["per serving", "na porcję", "por porción", "pro Portion"],
  ["sugar cubes", "kostek cukru", "terrones de azúcar", "Zuckerwürfel"],
  ["1 mug (250 ml)", "1 kubek (250 ml)", "1 taza (250 ml)", "1 Becher (250 ml)"],
  ["1 can (330 ml)", "1 puszka (330 ml)", "1 lata (330 ml)", "1 Dose (330 ml)"],
  ["1 bottle (500 ml)", "1 butelka (500 ml)", "1 botella (500 ml)", "1 Flasche (500 ml)"],
  ["1 glass (250 ml)", "1 szklanka (250 ml)", "1 vaso (250 ml)", "1 Glas (250 ml)"],
  ["1 bowl (300 g)", "1 miska (300 g)", "1 cuenco (300 g)", "1 Schüssel (300 g)"],
  ["1 portion (100 g)", "1 porcja (100 g)", "1 porción (100 g)", "1 Portion (100 g)"],
  ["1 medium apple (180 g)", "1 średnie jabłko (180 g)", "1 manzana mediana (180 g)", "1 mittelgroßer Apfel (180 g)"],
  ["1 medium orange (130 g)", "1 średnia pomarańcza (130 g)", "1 naranja mediana (130 g)", "1 mittelgroße Orange (130 g)"],
  ["Coffees", "Kawy", "Cafés", "Kaffees"],
  ["Teas", "Herbaty", "Tés", "Tees"],
  ["Energy Drinks", "Napoje energetyczne", "Bebidas energéticas", "Energy-Drinks"],
  ["Soft Drinks", "Napoje gazowane", "Refrescos", "Erfrischungsgetränke"],
  ["Juices", "Soki", "Zumos", "Säfte"],
  ["Popular Drink Brands", "Popularne marki napojów", "Marcas de bebidas populares", "Beliebte Getränkemarken"],
  ["Dishes", "Dania", "Platos", "Gerichte"],
  ["Fruits", "Owoce", "Frutas", "Obst"],
  ["Vegetables", "Warzywa", "Verduras", "Gemüse"],
  ["Meats", "Mięso", "Carnes", "Fleisch"],
  ["Pastries", "Wypieki", "Bollería", "Backwaren"],
  ["Oils & Condiments", "Oleje i przyprawy", "Aceites y condimentos", "Öle und Würzmittel"],
  ["Snacks", "Przekąski", "Aperitivos", "Snacks"],
  ["Candy", "Słodycze", "Dulces", "Süßigkeiten"],
  ["Fast Food", "Fast food", "Comida rápida", "Fast Food"],
  ["Black Filter Coffee", "Czarna kawa filtrowana", "Café filtrado solo", "Schwarzer Filterkaffee"],
  ["Unsweetened Green Tea", "Niesłodzona zielona herbata", "Té verde sin azúcar", "Ungesüßter Grüntee"],
  ["Apple with Skin", "Jabłko ze skórką", "Manzana con piel", "Apfel mit Schale"],
  ["Chicken Noodle Soup", "Rosół z makaronem", "Sopa de pollo con fideos", "Hühnernudelsuppe"],
  ["Caramel Macchiato", "Karmelowe macchiato", "Macchiato de caramelo", "Karamell-Macchiato"],
  ["Canned Iced Latte", "Latte mrożone w puszce", "Latte frío en lata", "Eiskaffee-Latte aus der Dose"],
  ["Earl Grey Tea", "Herbata Earl Grey", "Té Earl Grey", "Earl-Grey-Tee"],
  ["Matcha Latte", "Matcha latte", "Latte de matcha", "Matcha-Latte"],
  ["Sweetened Bottled Peach Tea", "Słodzona brzoskwiniowa herbata butelkowana", "Té de melocotón embotellado y azucarado", "Gesüßter Pfirsichtee aus der Flasche"],
  ["Orange Juice 100%", "Sok pomarańczowy 100%", "Zumo de naranja 100%", "Orangensaft 100 %"],
  ["Apple Juice 100%", "Sok jabłkowy 100%", "Zumo de manzana 100%", "Apfelsaft 100 %"],
  ["Sweetened Lemonade", "Słodzona lemoniada", "Limonada azucarada", "Gesüßte Limonade"],
  ["Lemon Flavored Sparkling Mineral Water", "Gazowana woda mineralna o smaku cytrynowym", "Agua mineral con gas sabor limón", "Mineralwasser mit Zitronengeschmack"],
  ["Chicken Noodle Soup", "Rosół z makaronem", "Sopa de pollo con fideos", "Hühnernudelsuppe"],
  ["Polish Żurek Soup", "Polski żurek", "Sopa polaca żurek", "Polnische Żurek-Suppe"],
  ["Oatmeal with Berries", "Owsianka z owocami jagodowymi", "Avena con frutos rojos", "Haferbrei mit Beeren"],
  ["Banana", "Banan", "Plátano", "Banane"],
  ["Steamed Broccoli", "Brokuły gotowane na parze", "Brócoli al vapor", "Gedämpfter Brokkoli"],
  ["Grilled Chicken Breast", "Grillowana pierś z kurczaka", "Pechuga de pollo a la parrilla", "Gegrillte Hähnchenbrust"],
  ["Butter Croissant", "Maślany rogalik", "Cruasán de mantequilla", "Buttercroissant"],
  ["Glazed Donut", "Pączek z lukrem", "Dónut glaseado", "Glasierter Donut"],
  ["Olive Oil", "Oliwa z oliwek", "Aceite de oliva", "Olivenöl"],
  ["Butter", "Masło", "Mantequilla", "Butter"],
  ["Potato Chips", "Chipsy ziemniaczane", "Patatas fritas", "Kartoffelchips"],
  ["Unsalted Almonds", "Migdały niesolone", "Almendras sin sal", "Ungesalzene Mandeln"],
  ["Milk Chocolate", "Czekolada mleczna", "Chocolate con leche", "Milchschokolade"],
  ["Cheeseburger", "Cheeseburger", "Hamburguesa con queso", "Cheeseburger"],
  ["French Fries", "Frytki", "Papas fritas", "Pommes frites"],
  ["Greek Yogurt and Berry Bowl", "Miska z jogurtem greckim i owocami jagodowymi", "Cuenco de yogur griego con frutos rojos", "Schüssel mit griechischem Joghurt und Beeren"],
  ["Unsweetened Iced Green Tea", "Niesłodzona mrożona zielona herbata", "Té verde helado sin azúcar", "Ungesüßter Eistee aus Grüntee"],
  ["Cappuccino", "Cappuccino", "Capuchino", "Cappuccino"],
  ["Sugar-Free Energy Drink", "Napój energetyczny bez cukru", "Bebida energética sin azúcar", "Zuckerfreies Energy-Getränk"],
  ["Ginger Ale", "Ginger ale", "Ginger ale", "Ginger Ale"],
  ["Tomato Juice", "Sok pomidorowy", "Zumo de tomate", "Tomatensaft"],
  ["Chicken Ramen Soup", "Zupa ramen z kurczakiem", "Sopa ramen de pollo", "Hühner-Ramen-Suppe"],
  ["Blueberries", "Borówki", "Arándanos", "Blaubeeren"],
  ["Raw Spinach", "Surowy szpinak", "Espinacas crudas", "Roher Spinat"],
  ["Grilled Salmon", "Grillowany łosoś", "Salmón a la parrilla", "Gegrillter Lachs"],
  ["Blueberry Muffin", "Muffin z borówkami", "Magdalena de arándanos", "Blaubeermuffin"],
  ["Honey", "Miód", "Miel", "Honig"],
  ["Air-Popped Popcorn", "Popcorn bez tłuszczu", "Palomitas al aire", "Luftgepopptes Popcorn"],
  ["Dark Chocolate", "Czekolada gorzka", "Chocolate negro", "Zartbitterschokolade"],
  ["Grilled Chicken Wrap", "Wrap z grillowanym kurczakiem", "Wrap de pollo a la parrilla", "Wrap mit gegrilltem Hähnchen"],
  ["Flat White", "Flat white", "Flat white", "Flat White"],
  ["Café Mocha", "Kawa mocha", "Café moca", "Mokka"],
  ["Jasmine Green Tea", "Zielona herbata jaśminowa", "Té verde con jazmín", "Jasmin-Grüntee"],
  ["English Breakfast Tea", "Herbata English Breakfast", "Té English Breakfast", "English-Breakfast-Tee"],
  ["Root Beer", "Root beer", "Cerveza de raíz", "Root Beer"],
  ["Pineapple Juice", "Sok ananasowy", "Zumo de piña", "Ananassaft"],
  ["Cranberry Juice Cocktail", "Napój żurawinowy", "Cóctel de arándano rojo", "Preiselbeer-Cocktail"],
  ["Carrot Juice", "Sok marchwiowy", "Zumo de zanahoria", "Karottensaft"],
  ["Lentil Soup", "Zupa z soczewicy", "Sopa de lentejas", "Linsensuppe"],
  ["Tomato Soup", "Zupa pomidorowa", "Sopa de tomate", "Tomatensuppe"],
  ["Vegetable Curry with Rice", "Curry warzywne z ryżem", "Curry de verduras con arroz", "Gemüsecurry mit Reis"],
  ["Chicken and Rice Bowl", "Miska z kurczakiem i ryżem", "Cuenco de pollo con arroz", "Schüssel mit Hähnchen und Reis"],
  ["Macaroni and Cheese", "Makaron z serem", "Macarrones con queso", "Makkaroni mit Käse"],
  ["Strawberries", "Truskawki", "Fresas", "Erdbeeren"],
  ["Orange", "Pomarańcza", "Naranja", "Orange"],
  ["Red Grapes", "Czerwone winogrona", "Uvas rojas", "Rote Weintrauben"],
  ["Watermelon", "Arbuz", "Sandía", "Wassermelone"],
  ["Raw Carrot", "Surowa marchew", "Zanahoria cruda", "Rohe Karotte"],
  ["Avocado", "Awokado", "Aguacate", "Avocado"],
  ["Baked Sweet Potato", "Pieczony batat", "Boniato asado", "Gebackene Süßkartoffel"],
  ["Cucumber with Peel", "Ogórek ze skórką", "Pepino con piel", "Gurke mit Schale"],
  ["Roasted Turkey Breast", "Pieczona pierś z indyka", "Pechuga de pavo asada", "Gebratene Putenbrust"],
  ["Lean Ground Beef, Cooked", "Gotowana chuda wołowina mielona", "Carne picada magra cocida", "Gegartes mageres Rinderhack"],
  ["Roasted Pork Tenderloin", "Pieczony schab wieprzowy", "Solomillo de cerdo asado", "Gebratenes Schweinefilet"],
  ["Plain Bagel", "Zwykły bajgiel", "Bagel natural", "Natur-Bagel"],
  ["Cinnamon Roll with Icing", "Drożdżówka cynamonowa z lukrem", "Rollo de canela glaseado", "Zimtschnecke mit Zuckerguss"],
  ["Blueberry Scone", "Scone z borówkami", "Scone de arándanos", "Blaubeer-Scone"],
  ["Mayonnaise", "Majonez", "Mayonesa", "Mayonnaise"],
  ["Tomato Ketchup", "Ketchup", "Kétchup", "Tomatenketchup"],
  ["Peanut Butter", "Masło orzechowe", "Mantequilla de cacahuete", "Erdnussbutter"],
  ["Hummus", "Hummus", "Hummus", "Hummus"],
  ["Plain Rice Cake", "Wafelek ryżowy naturalny", "Torta de arroz natural", "Natur-Reiswaffel"],
  ["Tortilla Chips", "Chipsy tortilla", "Totopos", "Tortilla-Chips"],
  ["Gummy Bears", "Żelki misie", "Ositos de goma", "Gummibärchen"],
  ["Jelly Beans", "Żelki fasolki", "Gominolas de colores", "Jelly Beans"],
  ["Caramel Toffee", "Karmelowe toffi", "Toffee de caramelo", "Karamell-Toffee"],
  ["Chicken McNuggets, 6 pieces", "Chicken McNuggets, 6 sztuk", "Chicken McNuggets, 6 piezas", "Chicken McNuggets, 6 Stück"],
  ["Pepperoni Pizza", "Pizza pepperoni", "Pizza de pepperoni", "Peperoni-Pizza"],
  ["Making nutrition information easier to picture", "Jak łatwiej wyobrazić sobie wartości odżywcze", "Cómo visualizar mejor la información nutricional", "Nährwertangaben anschaulich machen"],
  ["Use serving sizes and visual comparisons as educational estimates. Individual needs vary.", "Wielkości porcji i porównania wizualne to materiały edukacyjne. Indywidualne potrzeby są różne.", "Las porciones y comparaciones visuales son estimaciones educativas. Las necesidades individuales varían.", "Portionsgrößen und visuelle Vergleiche sind informative Schätzungen. Der individuelle Bedarf ist unterschiedlich."],
  ["Nutrition numbers describe amounts, but they can be hard to imagine on their own. Comparing a serving with familiar portions, such as a mug or a bowl, can make the numbers more concrete. These visuals are educational estimates, not a measure of a person's health or a substitute for individualized advice.", "Liczby na etykietach opisują ilości, ale trudno je sobie wyobrazić. Porównanie porcji ze znanym przedmiotem, takim jak kubek lub miska, pomaga lepiej zrozumieć te wartości. Wizualizacje są szacunkami edukacyjnymi, a nie oceną zdrowia ani zamiennikiem indywidualnej porady.", "Los números nutricionales describen cantidades, pero pueden ser difíciles de imaginar. Comparar una porción con medidas conocidas, como una taza o un cuenco, ayuda a entenderlas. Estas visualizaciones son estimaciones educativas, no una medida de salud ni un sustituto de asesoramiento individual.", "Nährwertzahlen beschreiben Mengen, lassen sich aber oft schwer vorstellen. Der Vergleich mit vertrauten Portionen, etwa einer Tasse oder Schüssel, macht sie greifbarer. Diese Visualisierungen sind informative Schätzungen, keine Gesundheitsbewertung und kein Ersatz für individuelle Beratung."],
  ["Calories and energy", "Kalorie i energia", "Calorías y energía", "Kalorien und Energie"],
  ["Calories measure energy in food and drink. Energy needs vary from person to person.", "Kalorie mierzą energię w jedzeniu i napojach. Zapotrzebowanie energetyczne zależy od osoby.", "Las calorías miden la energía de los alimentos y bebidas. Las necesidades energéticas varían según la persona.", "Kalorien messen die Energie in Speisen und Getränken. Der Energiebedarf ist individuell."],
  ["Calories are a measure of energy in food and drink. The body uses energy for basic functions and activity, and energy needs differ from person to person. Over time, taking in more energy than the body uses can contribute to weight gain, while taking in less can contribute to weight loss; body weight and long-term health are also affected by many other factors.", "Kalorie mierzą energię dostarczaną przez jedzenie i napoje. Organizm wykorzystuje ją do podstawowych funkcji i aktywności, a zapotrzebowanie różni się między osobami. Długotrwałe dostarczanie większej ilości energii niż organizm zużywa może sprzyjać przyrostowi masy ciała, a mniejszej — jej spadkowi. Na masę ciała i zdrowie wpływa jednak wiele innych czynników.", "Las calorías miden la energía de los alimentos y bebidas. El cuerpo la utiliza para sus funciones básicas y la actividad, y las necesidades varían entre personas. A largo plazo, consumir más energía de la que se usa puede contribuir al aumento de peso, y consumir menos puede contribuir a perderlo; también influyen muchos otros factores en el peso y la salud.", "Kalorien messen die Energie in Speisen und Getränken. Der Körper benötigt sie für Grundfunktionen und Aktivität; der Bedarf unterscheidet sich von Person zu Person. Wer langfristig mehr Energie aufnimmt als verbraucht, kann zunehmen, bei weniger Energie kann das Gewicht sinken. Körpergewicht und langfristige Gesundheit werden jedoch von vielen weiteren Faktoren beeinflusst."],
  ["Understanding sugar", "Zrozumieć cukier", "Entender el azúcar", "Zucker verstehen"],
  ["Consider added sugar in the context of an overall eating pattern; naturally occurring sugars are not the same as added sugars.", "Oceniaj cukry dodane w kontekście całej diety; cukry naturalnie występujące różnią się od dodanych.", "Valora los azúcares añadidos dentro del patrón alimentario general; los azúcares naturales no son iguales a los añadidos.", "Betrachte zugesetzten Zucker im Gesamtbild der Ernährung; natürlich vorkommender Zucker ist nicht dasselbe wie zugesetzter Zucker."],
  ["Sugar occurs naturally in foods such as fruit and milk, and it is also added to many drinks and packaged foods. Frequently consuming a lot of added sugar can make a balanced eating pattern harder to maintain and is associated with concerns such as tooth decay and excess energy intake. This does not mean natural sugars or an occasional sweet treat need to be avoided; the overall pattern matters.", "Cukier naturalnie występuje między innymi w owocach i mleku, a także jest dodawany do wielu napojów i produktów. Częste spożywanie dużych ilości cukrów dodanych może utrudniać zbilansowaną dietę i wiąże się między innymi z próchnicą oraz nadmiarem energii. Nie oznacza to, że trzeba unikać cukrów naturalnych lub okazjonalnych słodyczy — liczy się całość diety.", "El azúcar aparece de forma natural en alimentos como la fruta y la leche, y también se añade a muchas bebidas y alimentos envasados. Consumir con frecuencia mucho azúcar añadido puede dificultar una alimentación equilibrada y se relaciona con problemas como las caries y un exceso de energía. Esto no significa que debas evitar los azúcares naturales o un dulce ocasional; importa el patrón general.", "Zucker kommt natürlicherweise etwa in Obst und Milch vor und wird vielen Getränken und verpackten Lebensmitteln zugesetzt. Häufig viel zugesetzten Zucker zu essen, kann eine ausgewogene Ernährung erschweren und steht unter anderem mit Karies und einer übermäßigen Energiezufuhr in Verbindung. Das bedeutet nicht, dass natürlicher Zucker oder ein gelegentlicher süßer Snack vermieden werden muss; entscheidend ist das Gesamtbild."],
  ["Caffeine and alertness", "Kofeina i czujność", "Cafeína y estado de alerta", "Koffein und Wachheit"],
  ["Caffeine can affect alertness and sleep. Sensitivity and appropriate limits vary between people.", "Kofeina może wpływać na czujność i sen. Wrażliwość i odpowiednie limity są indywidualne.", "La cafeína puede afectar al estado de alerta y al sueño. La sensibilidad y los límites adecuados varían.", "Koffein kann Wachheit und Schlaf beeinflussen. Empfindlichkeit und geeignete Grenzwerte unterscheiden sich."],
  ["In moderate amounts, caffeine can temporarily increase alertness and support attention or exercise performance for some people. Too much may cause jitters, anxiety, a faster heartbeat, or disrupted sleep, and sensitivity varies. Around 400 mg per day is commonly used as an upper reference for most healthy adults, not a target; lower limits may apply during pregnancy or for some health conditions, so follow advice from a qualified health professional.", "Umiarkowana ilość kofeiny może czasowo zwiększyć czujność oraz wspierać koncentrację lub wysiłek fizyczny u niektórych osób. Nadmiar może powodować niepokój, lęk, szybsze bicie serca lub problemy ze snem, a wrażliwość jest indywidualna. Około 400 mg dziennie to często stosowana górna wartość referencyjna dla większości zdrowych dorosłych, a nie cel. W ciąży lub przy niektórych schorzeniach limity mogą być niższe — stosuj się do zaleceń personelu medycznego.", "En cantidades moderadas, la cafeína puede aumentar temporalmente el estado de alerta y favorecer la atención o el rendimiento físico en algunas personas. Un exceso puede causar nerviosismo, ansiedad, aceleración del pulso o alterar el sueño; la sensibilidad varía. Unos 400 mg al día se usan como referencia máxima para la mayoría de adultos sanos, no como objetivo. Durante el embarazo o con ciertas enfermedades pueden aplicarse límites menores; sigue el consejo de un profesional sanitario.", "In moderaten Mengen kann Koffein die Wachheit vorübergehend steigern und bei manchen Menschen Aufmerksamkeit oder Trainingsleistung unterstützen. Zu viel kann Unruhe, Angst, Herzklopfen oder Schlafstörungen auslösen; die Empfindlichkeit ist unterschiedlich. Rund 400 mg pro Tag gelten häufig als obere Orientierung für die meisten gesunden Erwachsenen, nicht als Ziel. In der Schwangerschaft oder bei bestimmten Erkrankungen können niedrigere Grenzen gelten; beachte den Rat medizinischer Fachkräfte."],
  ["Estimated daily energy expenditure (TDEE) combines a resting-energy formula with an activity multiplier. The result is an estimate, not a fixed requirement or medical advice.", "Szacunkowy całkowity wydatek energetyczny (TDEE) łączy wzór energii spoczynkowej z mnożnikiem aktywności. Wynik jest szacunkiem, a nie stałym zapotrzebowaniem ani poradą medyczną.", "El gasto energético diario estimado (TDEE) combina una fórmula de energía en reposo con un multiplicador de actividad. Es una estimación, no una necesidad fija ni consejo médico.", "Der geschätzte tägliche Energieverbrauch (TDEE) kombiniert eine Ruheenergieformel mit einem Aktivitätsfaktor. Das Ergebnis ist eine Schätzung, kein fester Bedarf und keine medizinische Beratung."],
  ["Body-fat estimates vary with age, sex, genetics, and fat distribution. They are educational estimates, not diagnoses.", "Szacunki tkanki tłuszczowej zależą od wieku, płci, genów i rozmieszczenia tłuszczu. To szacunki edukacyjne, nie diagnozy.", "Las estimaciones de grasa corporal varían según la edad, el sexo, la genética y su distribución. Son estimaciones educativas, no diagnósticos.", "Körperfettschätzungen hängen von Alter, Geschlecht, Genetik und Fettverteilung ab. Sie dienen der Information und sind keine Diagnosen."],
  ["Understanding estimated TDEE", "Zrozumieć szacunkowe TDEE", "Entender el TDEE estimado", "Den geschätzten TDEE verstehen"],
  ["About body-fat estimates", "O szacowaniu tkanki tłuszczowej", "Sobre las estimaciones de grasa corporal", "Über Körperfettschätzungen"],
  ["Mifflin-St Jeor estimates resting energy from weight, height, age, and a sex-specific constant. Revised Harris-Benedict uses a different established resting-energy formula. An activity multiplier is applied to estimate total daily energy: 1.2 for little exercise, 1.375 for light activity, 1.55 for moderate activity, 1.725 for high activity, and 1.9 for extra activity. Katch-McArdle estimates resting energy from lean body mass when body fat is supplied. These estimates cannot describe every person's metabolism and are not a prescription.", "Mifflin-St Jeor szacuje energię spoczynkową na podstawie masy ciała, wzrostu, wieku i stałej zależnej od płci. Zrewidowany wzór Harrisa-Benedicta stosuje inną metodę. Mnożnik aktywności szacuje całkowite dzienne zapotrzebowanie: 1,2 przy małej aktywności, 1,375 przy lekkiej, 1,55 przy umiarkowanej, 1,725 przy wysokiej i 1,9 przy bardzo wysokiej. Katch-McArdle szacuje energię spoczynkową z beztłuszczowej masy ciała, gdy podano tkankę tłuszczową. Żaden wzór nie opisuje metabolizmu każdej osoby ani nie stanowi zalecenia.", "Mifflin-St Jeor estima la energía en reposo a partir del peso, la altura, la edad y una constante según el sexo. Harris-Benedict revisada utiliza otra fórmula establecida. Se aplica un multiplicador de actividad para estimar la energía diaria total: 1,2 con poca actividad, 1,375 ligera, 1,55 moderada, 1,725 alta y 1,9 muy alta. Katch-McArdle estima la energía en reposo a partir de la masa magra cuando se indica la grasa corporal. Estas estimaciones no describen el metabolismo de todas las personas ni son una prescripción.", "Mifflin-St Jeor schätzt den Ruheenergiebedarf anhand von Gewicht, Größe, Alter und einer geschlechtsspezifischen Konstante. Die revidierte Harris-Benedict-Formel verwendet eine andere etablierte Gleichung. Ein Aktivitätsfaktor schätzt den Gesamtenergiebedarf: 1,2 bei wenig Bewegung, 1,375 bei leichter, 1,55 bei mäßiger, 1,725 bei hoher und 1,9 bei sehr hoher Aktivität. Katch-McArdle schätzt den Ruheenergiebedarf anhand der fettfreien Masse, wenn Körperfett angegeben wird. Diese Schätzungen bilden nicht jeden Stoffwechsel ab und sind keine Verordnung."],
  ["Body-fat percentages are broad educational estimates. Appearance varies with sex, age, genetics, hormones, muscle, and fat distribution. A visual option is not a diagnosis or a precise measurement. Katch-McArdle uses estimated lean mass, but a bathroom scale, tape measure, or visual estimate cannot be as precise as clinical testing.", "Procentowa zawartość tkanki tłuszczowej to ogólny szacunek edukacyjny. Wygląd zależy od płci, wieku, genów, hormonów, mięśni i rozmieszczenia tłuszczu. Wybór wizualny nie jest diagnozą ani dokładnym pomiarem. Katch-McArdle używa szacowanej masy beztłuszczowej, ale waga, miarka ani ocena wzrokowa nie są tak precyzyjne jak badanie kliniczne.", "El porcentaje de grasa corporal es una estimación educativa general. La apariencia varía según el sexo, la edad, la genética, las hormonas, la musculatura y la distribución de grasa. Una opción visual no es un diagnóstico ni una medición precisa. Katch-McArdle usa la masa magra estimada, pero una báscula, una cinta o una estimación visual no tienen la precisión de una prueba clínica.", "Körperfettanteile sind grobe informative Schätzungen. Das Aussehen hängt von Geschlecht, Alter, Genetik, Hormonen, Muskulatur und Fettverteilung ab. Eine visuelle Auswahl ist weder Diagnose noch genaue Messung. Katch-McArdle nutzt geschätzte fettfreie Masse, doch Waage, Maßband oder Sichtprüfung sind nicht so genau wie klinische Tests."],
  ["About {value}% is a broad visual estimate for some adults. Appearance varies with sex, age, genetics, muscle, and fat distribution; it is not a diagnosis.", "Około {value}% to ogólny szacunek wizualny dla niektórych dorosłych. Wygląd zależy od płci, wieku, genów, mięśni i rozmieszczenia tłuszczu; to nie diagnoza.", "Aproximadamente {value}% es una estimación visual general para algunos adultos. La apariencia varía según el sexo, la edad, la genética, la musculatura y la distribución de grasa; no es un diagnóstico.", "Etwa {value}% ist eine grobe visuelle Schätzung für manche Erwachsene. Das Aussehen hängt von Geschlecht, Alter, Genetik, Muskulatur und Fettverteilung ab; es ist keine Diagnose."],
  ["Chosen formula: Average of available formulas", "Wybrany wzór: średnia dostępnych wzorów", "Fórmula elegida: promedio de las fórmulas disponibles", "Gewählte Formel: Durchschnitt der verfügbaren Formeln"],
  ["Your TDEE is: — kcal/day", "Twoje TDEE: — kcal/dzień", "Tu TDEE es: — kcal/día", "Dein TDEE: — kcal/Tag"],
  ["Information Bulletin", "Biuletyn informacyjny", "Boletín informativo", "Informationsblatt"],
  ["General", "Ogólne", "General", "Allgemein"]
  , ["{value} sugar cubes ({grams} g)", "{value} kostek cukru ({grams} g)", "{value} terrones de azúcar ({grams} g)", "{value} Zuckerwürfel ({grams} g)"]
  , ["{value} kcal ({percentage}% of your {target} kcal/day target)", "{value} kcal ({percentage}% Twojego celu {target} kcal/dzień)", "{value} kcal ({percentage}% de tu objetivo de {target} kcal/día)", "{value} kcal ({percentage}% deines Tagesziels von {target} kcal)"]
  , ["{label}: {amount} mg ({percentage}% of a 400 mg daily reference). {note}", "{label}: {amount} mg ({percentage}% dziennej wartości referencyjnej 400 mg). {note}", "{label}: {amount} mg ({percentage}% de la referencia diaria de 400 mg). {note}", "{label}: {amount} mg ({percentage}% des Tagesreferenzwerts von 400 mg). {note}"]
  , ["Protein {protein} g · Carbs {carbs} g · Fat {fat} g per serving.", "Białko {protein} g · Węglowodany {carbs} g · Tłuszcz {fat} g na porcję.", "Proteína {protein} g · Carbohidratos {carbs} g · Grasa {fat} g por porción.", "Protein {protein} g · Kohlenhydrate {carbs} g · Fett {fat} g pro Portion."]
  , ["Saved target: {target} kcal/day ({equation}).", "Zapisany cel: {target} kcal/dzień ({equation}).", "Objetivo guardado: {target} kcal/día ({equation}).", "Gespeichertes Ziel: {target} kcal/Tag ({equation})."]
  , ["Serving size: {label}", "Wielkość porcji: {label}", "Tamaño de la porción: {label}", "Portionsgröße: {label}"]
  , ["This product has an unsupported vessel type.", "Ten produkt ma nieobsługiwany typ naczynia.", "Este producto tiene un tipo de recipiente no compatible.", "Für dieses Produkt wird der Gefäßtyp nicht unterstützt."]
  , ["mug", "kubek", "taza", "Becher"]
  , ["glass", "szklanka", "vaso", "Glas"]
  , ["plate", "talerz", "plato", "Teller"]
  , ["bowl", "miska", "cuenco", "Schüssel"]
  , ["Theine", "Teina", "Teína", "Tein"]
  , ["{product}, served in a {vessel}", "{product}, podano w naczyniu: {vessel}", "{product}, servido en un recipiente: {vessel}", "{product}, serviert in einem {vessel}"]
  , ["Switch to light mode", "Przełącz na jasny tryb", "Cambiar al modo claro", "Zum hellen Modus wechseln"]
  , ["Switch to dark mode", "Przełącz na ciemny tryb", "Cambiar al modo oscuro", "Zum dunklen Modus wechseln"]
  , ["Clear only your saved CalStat TDEE estimate", "Usuń tylko zapisany szacunek TDEE w CalStat", "Borrar solo tu estimación TDEE guardada en CalStat", "Nur deine gespeicherte CalStat-TDEE-Schätzung löschen"]
  , ["cups", "szklanki", "tazas", "Tassen"]
  , ["cup", "filiżanka", "taza", "Tasse"]
  , ["can", "puszka", "lata", "Dose"]
  , ["teaspoon", "łyżeczka", "cucharadita", "Teelöffel"]
  , ["tablespoon", "łyżka", "cucharada", "Esslöffel"]
  , ["small", "mała", "pequeña", "kleine"]
  , ["medium", "średnia", "mediana", "mittelgroße"]
  , ["large", "duża", "grande", "große"]
  , ["serving", "porcja", "porción", "Portion"]
  , ["portion", "porcja", "porción", "Portion"]
  , ["burger", "burger", "hamburguesa", "Burger"]
  , ["wrap", "wrap", "wrap", "Wrap"]
  , ["muffin", "muffin", "magdalena", "Muffin"]
  , ["bagel", "bajgiel", "bagel", "Bagel"]
  , ["roll", "bułeczka", "rollo", "Schnecke"]
  , ["cake", "ciastko", "pastel", "Kuchen"]
  , ["piece", "sztuka", "pieza", "Stück"]
  , ["pieces", "sztuki", "piezas", "Stücke"]
  , ["handful", "garść", "puñado", "Handvoll"]
  , ["tall", "duża", "alta", "große"]
  , ["ounce", "uncja", "onza", "Unze"]
  , ["sliced", "w plastrach", "en rodajas", "in Scheiben"]
  , ["diced", "w kostkę", "en dados", "gewürfelt"]
  , ["popped", "uprażone", "hechas", "gepoppt"]
  , ["fl. oz.", "fl oz", "fl oz", "fl oz"]
  , ["oz", "oz", "oz", "oz"]
  , ["{protein}% protein / {carbohydrate}% carbohydrate / {fat}% fat", "{protein}% białka / {carbohydrate}% węglowodanów / {fat}% tłuszczu", "{protein}% proteína / {carbohydrate}% carbohidratos / {fat}% grasa", "{protein}% Protein / {carbohydrate}% Kohlenhydrate / {fat}% Fett"]
  , ["Maintenance: P {protein} g · C {carbs} g · F {fat} g", "Utrzymanie: B {protein} g · W {carbs} g · T {fat} g", "Mantenimiento: P {protein} g · C {carbs} g · G {fat} g", "Erhaltung: P {protein} g · K {carbs} g · F {fat} g"]
  , ["Selected goal ({goal} kcal): P {protein} g · C {carbs} g · F {fat} g", "Wybrany cel ({goal} kcal): B {protein} g · W {carbs} g · T {fat} g", "Objetivo elegido ({goal} kcal): P {protein} g · C {carbs} g · G {fat} g", "Gewähltes Ziel ({goal} kcal): P {protein} g · K {carbs} g · F {fat} g"]
  , ["{protein}% protein / {carbohydrate}% carbohydrate / {fat}% fat", "{protein}% białka / {carbohydrate}% węglowodanów / {fat}% tłuszczu", "{protein}% proteína / {carbohydrate}% carbohidratos / {fat}% grasa", "{protein}% Protein / {carbohydrate}% Kohlenhydrate / {fat}% Fett"]
  , ["The selected estimate is adjusted by a weekly activity multiplier. TDEE is an estimate, not a fixed requirement.", "Wybrany szacunek uwzględnia mnożnik aktywności tygodniowej. TDEE jest szacunkiem, a nie stałym zapotrzebowaniem.", "La estimación elegida se ajusta con un multiplicador de actividad semanal. El TDEE es una estimación, no una necesidad fija.", "Die gewählte Schätzung wird mit einem wöchentlichen Aktivitätsfaktor angepasst. TDEE ist eine Schätzung, kein fester Bedarf."]
  , ["Understanding nutrition information", "Zrozumieć informacje o wartościach odżywczych", "Entender la información nutricional", "Nährwertangaben verstehen"]
  , ["Use serving sizes and visual comparisons as educational estimates. Individual needs vary.", "Wielkości porcji i porównania wizualne to materiały edukacyjne. Indywidualne potrzeby są różne.", "Las porciones y comparaciones visuales son estimaciones educativas. Las necesidades individuales varían.", "Portionsgrößen und visuelle Vergleiche sind informative Schätzungen. Der individuelle Bedarf ist unterschiedlich."]
  , ["TDEE estimates combine a resting-energy formula with an activity multiplier. Estimates vary and are not medical prescriptions.", "Szacunki TDEE łączą wzór energii spoczynkowej z mnożnikiem aktywności. Wyniki są różne i nie stanowią zaleceń medycznych.", "Las estimaciones de TDEE combinan una fórmula de energía en reposo con un multiplicador de actividad. Varían y no son prescripciones médicas.", "TDEE-Schätzungen kombinieren eine Ruheenergieformel mit einem Aktivitätsfaktor. Die Werte variieren und sind keine medizinischen Vorgaben." ]
  , ["Body-fat estimates vary with age, sex, genetics, and fat distribution. They are educational estimates, not diagnoses.", "Szacunki tkanki tłuszczowej zależą od wieku, płci, genów i rozmieszczenia tłuszczu. To szacunki edukacyjne, nie diagnozy.", "Las estimaciones de grasa corporal varían según la edad, el sexo, la genética y su distribución. Son estimaciones educativas, no diagnósticos.", "Körperfettschätzungen hängen von Alter, Geschlecht, Genetik und Fettverteilung ab. Sie dienen der Information und sind keine Diagnosen."]
];

export const SUPPORTED_LOCALES = ["en", "pl", "es", "de"];

export const TRANSLATIONS = Object.fromEntries(
  ["pl", "es", "de"].map((locale, column) => [
    locale,
    Object.fromEntries(rows.map(([english, ...localized]) => [english, localized[column]]))
  ])
);

export const LOCALE_NAMES = { en: "English", pl: "Polski", es: "Español", de: "Deutsch" };

export const PAGE_METADATA = {
  en: {
    index: ["CalStat — Everyday Nutrition Explorer", "Explore calories, sugar, caffeine, and everyday food and drink portions."],
    mode: ["Explore Metrics | CalStat", "Choose a nutrition metric to explore everyday foods and drinks."],
    catalog: ["Catalog | CalStat", "Search foods and drinks, compare serving sizes, and explore nutrition estimates."],
    tdee: ["TDEE Estimator | CalStat", "Estimate adult daily energy needs and compare food and drink portions."],
    error: ["Page Not Found | CalStat", "The requested CalStat page could not be found."]
  },
  pl: {
    index: ["CalStat — odkrywaj wartości odżywcze", "Odkrywaj kalorie, cukier, kofeinę i porcje codziennych produktów oraz napojów."],
    mode: ["Wybierz wskaźnik | CalStat", "Wybierz wskaźnik odżywczy i poznawaj produkty oraz napoje."],
    catalog: ["Katalog | CalStat", "Szukaj jedzenia i napojów, porównuj porcje i poznawaj wartości odżywcze."],
    tdee: ["Kalkulator TDEE | CalStat", "Oszacuj dzienne zapotrzebowanie energetyczne dorosłych i porównuj porcje."],
    error: ["Nie znaleziono strony | CalStat", "Nie można znaleźć żądanej strony CalStat."]
  },
  es: {
    index: ["CalStat — nutrición cotidiana", "Explora calorías, azúcar, cafeína y porciones de alimentos y bebidas habituales."],
    mode: ["Explorar métricas | CalStat", "Elige una métrica nutricional para explorar alimentos y bebidas."],
    catalog: ["Catálogo | CalStat", "Busca alimentos y bebidas, compara porciones y consulta estimaciones nutricionales."],
    tdee: ["Calculadora TDEE | CalStat", "Estima las necesidades energéticas diarias de adultos y compara porciones."],
    error: ["Página no encontrada | CalStat", "No se pudo encontrar la página de CalStat solicitada."]
  },
  de: {
    index: ["CalStat — Nährwerte im Alltag entdecken", "Entdecke Kalorien, Zucker, Koffein und Portionsgrößen alltäglicher Speisen und Getränke."],
    mode: ["Kennzahlen entdecken | CalStat", "Wähle einen Nährwert, um Speisen und Getränke zu erkunden."],
    catalog: ["Lebensmittel- und Getränkekatalog | CalStat", "Suche Speisen und Getränke, vergleiche Portionen und entdecke Nährwertschätzungen."],
    tdee: ["TDEE-Rechner | CalStat", "Schätze den täglichen Energiebedarf von Erwachsenen und vergleiche Portionen."],
    error: ["Seite nicht gefunden | CalStat", "Die angeforderte CalStat-Seite wurde nicht gefunden."]
  }
};