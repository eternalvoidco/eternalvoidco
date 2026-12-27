import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://eternalvoid.co';
const LANGS = ['en', 'fr', 'it', 'de'];

const chart = [
    { size: 'XS', chest: 56, length: 69, shoulder: 53, sleeve: 22 },
    { size: 'S', chest: 58, length: 71, shoulder: 55, sleeve: 23 },
    { size: 'M', chest: 60, length: 73, shoulder: 57, sleeve: 24 },
    { size: 'L', chest: 62, length: 75, shoulder: 59, sleeve: 25 },
    { size: 'XL', chest: 64, length: 77, shoulder: 61, sleeve: 26 }
];

const products = [
    {
        slug: 'endzustand-tee',
        name: 'Endzustand Tee',
        sku: 'EV-S1-END',
        chapter: 'fallen',
        price: 240,
        fit: 'slightly-oversized',
        colour: { en: 'Black', fr: 'Noir', it: 'Nero', de: 'Schwarz' },
        sizes: ['S', 'M', 'L', 'XL'],
        chart: true,
        released: true,
        front: '/assets/endzustand-black-front.png',
        back: '/assets/endzustand-black-back.png',
        pair: '/assets/endzustand-black.png',
        frontSize: [767, 673],
        backSize: [767, 674]
    },
    {
        slug: 'levitate-tee',
        name: 'Levitate Tee',
        sku: 'EV-S1-LVT',
        chapter: 'sigil',
        price: 240,
        fit: 'slightly-oversized',
        colour: { en: 'White', fr: 'Blanc', it: 'Bianco', de: 'Weiß' },
        sizes: ['S', 'M', 'L', 'XL'],
        chart: true,
        released: true,
        front: '/assets/levitate-white-front.png',
        back: '/assets/levitate-white-back.png',
        pair: '/assets/levitate-white.png',
        frontSize: [747, 608],
        backSize: [733, 607]
    },
    {
        slug: 'insigne-ivoire',
        name: 'Insigne Ivoire',
        sku: 'EV-S1-OGW',
        chapter: 'eternal',
        price: 270,
        fit: 'regular',
        colour: { en: 'Ivoire', fr: 'Ivoire', it: 'Avorio', de: 'Elfenbein' },
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        chart: false,
        released: false,
        front: '/assets/ivory-gold-monogram-front.png',
        back: '/assets/ivory-gold-monogram-back.png',
        pair: '/assets/ivory-gold-monogram.png',
        frontSize: [679, 665],
        backSize: [671, 665]
    },
    {
        slug: 'insigne-noir',
        name: 'Insigne Noir',
        sku: 'EV-S1-OGB',
        chapter: 'eternal',
        price: 270,
        fit: 'regular',
        colour: { en: 'Noir', fr: 'Noir', it: 'Nero', de: 'Noir' },
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        chart: false,
        released: false,
        front: '/assets/ivory-black-gold-monogram-front.png',
        back: '/assets/ivory-black-gold-monogram-back.png',
        pair: '/assets/ivory-black-gold-monogram.png',
        frontSize: [699, 668],
        backSize: [716, 669]
    },
    {
        slug: 'insigne-azure',
        name: 'Insigne Azure',
        sku: 'EV-S1-OBW',
        chapter: 'eternal',
        price: 270,
        fit: 'regular',
        colour: { en: 'Azure', fr: 'Azur', it: 'Azzurro', de: 'Azur' },
        sizes: ['XS', 'S', 'M', 'L', 'XL'],
        chart: false,
        released: false,
        front: '/assets/ivory-blue-monogram-front.png',
        back: '/assets/ivory-blue-monogram-back.png',
        pair: '/assets/ivory-blue-monogram.png',
        frontSize: [733, 684],
        backSize: [714, 678]
    }
];

const copy = {
    en: {
        collection: 'Collection', guides: 'Guides', contact: 'Contact', home: 'Home',
        shopTitle: 'Collection — Season One | ETERNAL VOID',
        shopDesc: 'Season One T-shirts from Eternal Void: Endzustand, Levitate, and the Insigne trilogy, with fit, colour, and listed price.',
        shopH1: 'Season One',
        shopLede: 'Five T-shirts, held in three chapters. Sales are closed. The pieces remain visible, with the fit and the mark each one carries.',
        view: 'View the piece', compare: 'Compare the cuts', measurements: 'View measurements',
        chapter: 'Chapter', fallen: 'The Fallen', sigil: 'The Sigil', eternal: 'The Eternal',
        soon: 'Coming soon', closed: 'Sales are closed. This is not an order.',
        listed: 'Listed price', listedSep: ': ', fitOver: 'Slightly oversized fit', fitReg: 'Regular fit',
        close: 'Close', pairAlt: 'front and back',
        measure: 'Measure', difference: 'Difference',
        cotton: '100% cotton', crew: 'Crew neckline',
        chestMark: 'Embroidered VOID lettering at the chest',
        sigMark: 'Embroidered signature lettering',
        evMark: 'Tonal EV motif',
        backArt: 'Artwork on the back',
        noChart: 'A separate measurement chart for this regular-fit cut is not published. The oversized tee chart is not applied here.',
        chartTitle: 'Garment measurements',
        chartNote: 'Chest width is measured flat across the garment, from edge to edge. It is not a body circumference. Tolerance ±1 cm.',
        size: 'Size', chest: 'Chest width', length: 'Body length', shoulder: 'Shoulder width', sleeve: 'Sleeve length',
        sizeTitle: 'Size & Fit | ETERNAL VOID',
        sizeDesc: 'Eternal Void tee measurements in centimetres and inches, with the flat-garment method used by the size chart.',
        sizeH1: 'Size and fit',
        sizeLede: 'The chart below is the published Fit-001 tee chart. Figures are garment measurements, laid flat.',
        measureH: 'How to measure a tee',
        measureP: 'Lay the shirt flat. Chest width runs from one side edge to the other, under the arms. Body length runs from the highest point of the shoulder to the hem. Shoulder width runs seam to seam. Sleeve length runs from the shoulder seam to the cuff edge.',
        conflict: 'Endzustand and Levitate are described as slightly oversized. The Insigne pieces are described as regular fit. The published chart is the oversized baseline used by the size guide. It is shown here for the slightly oversized pieces only.',
        compareTitle: 'Compare the cuts | ETERNAL VOID',
        compareDesc: 'Compare two Eternal Void T-shirts by size, using published garment measurements where both pieces share the chart.',
        compareH1: 'Compare the cuts',
        compareLede: 'Choose two pieces and one size. A difference is shown only when both pieces have a published figure for that size.',
        pieceA: 'First piece', pieceB: 'Second piece', chooseSize: 'Size',
        missing: 'No published measurement for this selection.',
        detailsTitle: 'Garment details | ETERNAL VOID',
        detailsDesc: 'Front and back views of the Season One T-shirts, with the detail each view shows.',
        detailsH1: 'Front and back',
        detailsLede: 'Each view is the garment itself. Open a piece for the fit, the mark, and the listed price.',
        front: 'Front', back: 'Back',
        codesTitle: 'The Codes — EV emblem | ETERNAL VOID',
        codesDesc: 'The EV emblem and the VOID lettering, and how the Season One T-shirts use each mark.',
        codesH1: 'The Codes',
        codesLede: 'Two marks sit on the cloth. The EV emblem is the interlocking monogram. VOID is the lettered signature. They are not the same mark.',
        codesP: 'Endzustand and Levitate carry the embroidered VOID lettering at the chest, with artwork on the back. The Insigne pieces carry embroidered signature lettering and a tonal EV motif.',
        atelierTitle: 'The Atelier | ETERNAL VOID',
        atelierDesc: 'Eternal Void is a designer label operated from Hungary. Limited production, heavyweight fabrics, and signature embroidery.',
        atelierH1: 'The Atelier',
        atelierLede: 'Eternal Void is operated by PLAST-TECH-TEAM Kft., registered in Kistarcsa, Hungary. The work is the cloth, the cut, and the mark.',
        atelierP: 'The label is defined by limited production, heavyweight fabrics, and signature embroidery. Drops are small. The collection is not restocked as a standing line.',
        legal: 'Legal notice',
        chapterRead: 'Explore the chapter',
        inches: 'in', cm: 'cm'
    },
    fr: {
        collection: 'Collection', guides: 'Guides', contact: 'Contact', home: 'Accueil',
        shopTitle: 'Collection — Saison Une | ETERNAL VOID',
        shopDesc: 'T-shirts de la Saison Une Eternal Void : Endzustand, Levitate et la trilogie Insigne, avec coupe, couleur et prix indiqué.',
        shopH1: 'Saison Une',
        shopLede: 'Cinq t-shirts, en trois chapitres. Les ventes sont fermées. Les pièces restent visibles, avec leur coupe et leur marque.',
        view: 'Voir la pièce', compare: 'Comparer les coupes', measurements: 'Voir les mesures',
        chapter: 'Chapitre', fallen: 'The Fallen', sigil: 'The Sigil', eternal: 'The Eternal',
        soon: 'Bientôt', closed: 'Les ventes sont fermées. Ceci n’est pas une commande.',
        listed: 'Prix indiqué', listedSep: ' : ', fitOver: 'Coupe légèrement oversize', fitReg: 'Coupe regular',
        close: 'Fermer', pairAlt: 'face et dos',
        measure: 'Mesure', difference: 'Écart',
        cotton: '100 % coton', crew: 'Col rond',
        chestMark: 'Lettrage VOID brodé sur la poitrine',
        sigMark: 'Lettrage signature brodé',
        evMark: 'Motif EV ton sur ton',
        backArt: 'Graphisme au dos',
        noChart: 'Aucun tableau de mesures distinct n’est publié pour cette coupe regular. Le tableau oversize n’est pas appliqué ici.',
        chartTitle: 'Mesures du vêtement',
        chartNote: 'La largeur de poitrine se mesure à plat, d’un bord à l’autre. Ce n’est pas un tour de corps. Tolérance ±1 cm.',
        size: 'Taille', chest: 'Largeur poitrine', length: 'Longueur', shoulder: 'Largeur épaules', sleeve: 'Longueur manche',
        sizeTitle: 'Tailles et coupe | ETERNAL VOID',
        sizeDesc: 'Mesures des t-shirts Eternal Void en centimètres et en pouces, selon la méthode à plat du tableau.',
        sizeH1: 'Tailles et coupe',
        sizeLede: 'Le tableau ci-dessous est le tableau Fit-001 publié. Les chiffres sont des mesures du vêtement, à plat.',
        measureH: 'Mesurer un t-shirt',
        measureP: 'Posez le t-shirt à plat. La largeur de poitrine va d’un bord à l’autre, sous les bras. La longueur va du point le plus haut de l’épaule jusqu’à l’ourlet. La largeur d’épaules va d’une couture à l’autre. La manche va de la couture d’épaule au bord du poignet.',
        conflict: 'Endzustand et Levitate sont décrits en coupe légèrement oversize. Les pièces Insigne sont décrites en coupe regular. Le tableau publié est la base oversize du guide des tailles. Il est montré ici uniquement pour les pièces légèrement oversize.',
        compareTitle: 'Comparer les coupes | ETERNAL VOID',
        compareDesc: 'Comparez deux t-shirts Eternal Void selon la taille, avec les mesures publiées lorsque les deux pièces partagent le tableau.',
        compareH1: 'Comparer les coupes',
        compareLede: 'Choisissez deux pièces et une taille. Un écart n’apparaît que si les deux pièces ont une mesure publiée pour cette taille.',
        pieceA: 'Première pièce', pieceB: 'Seconde pièce', chooseSize: 'Taille',
        missing: 'Aucune mesure publiée pour cette sélection.',
        detailsTitle: 'Détails des vêtements | ETERNAL VOID',
        detailsDesc: 'Vues de face et de dos des t-shirts de la Saison Une, avec le détail visible sur chaque vue.',
        detailsH1: 'Face et dos',
        detailsLede: 'Chaque vue montre le vêtement lui-même. Ouvrez une pièce pour la coupe, la marque et le prix indiqué.',
        front: 'Face', back: 'Dos',
        codesTitle: 'Les Codes — emblème EV | ETERNAL VOID',
        codesDesc: 'L’emblème EV et le lettrage VOID, et la façon dont les t-shirts de la Saison Une emploient chaque marque.',
        codesH1: 'Les Codes',
        codesLede: 'Deux marques sont sur le tissu. L’emblème EV est le monogramme entrelacé. VOID est la signature lettrée. Ce ne sont pas la même marque.',
        codesP: 'Endzustand et Levitate portent le lettrage VOID brodé sur la poitrine, avec un graphisme au dos. Les pièces Insigne portent un lettrage signature brodé et un motif EV ton sur ton.',
        atelierTitle: 'L’Atelier | ETERNAL VOID',
        atelierDesc: 'Eternal Void est un label de création dirigé depuis la Hongrie. Production limitée, tissus lourds et broderie signature.',
        atelierH1: 'L’Atelier',
        atelierLede: 'Eternal Void est exploitée par PLAST-TECH-TEAM Kft., immatriculée à Kistarcsa, en Hongrie. Le travail porte sur le tissu, la coupe et la marque.',
        atelierP: 'Le label se définit par une production limitée, des tissus lourds et une broderie signature. Les sorties sont petites. La collection n’est pas reconduite comme une ligne permanente.',
        legal: 'Mentions légales',
        chapterRead: 'Voir le chapitre',
        inches: 'po', cm: 'cm'
    },
    it: {
        collection: 'Collezione', guides: 'Guide', contact: 'Contatto', home: 'Home',
        shopTitle: 'Collezione — Stagione Uno | ETERNAL VOID',
        shopDesc: 'T-shirt della Stagione Uno Eternal Void: Endzustand, Levitate e la trilogia Insigne, con vestibilità, colore e prezzo indicato.',
        shopH1: 'Stagione Uno',
        shopLede: 'Cinque T-shirt, in tre capitoli. Le vendite sono chiuse. I capi restano visibili, con la vestibilità e il segno di ciascuno.',
        view: 'Vedi il capo', compare: 'Confronta i tagli', measurements: 'Vedi le misure',
        chapter: 'Capitolo', fallen: 'The Fallen', sigil: 'The Sigil', eternal: 'The Eternal',
        soon: 'Prossimamente', closed: 'Le vendite sono chiuse. Questo non è un ordine.',
        listed: 'Prezzo indicato', listedSep: ': ', fitOver: 'Vestibilità leggermente oversize', fitReg: 'Vestibilità regular',
        close: 'Chiudi', pairAlt: 'fronte e retro',
        measure: 'Misura', difference: 'Differenza',
        cotton: '100% cotone', crew: 'Girocollo',
        chestMark: 'Lettering VOID ricamato sul petto',
        sigMark: 'Lettering firma ricamato',
        evMark: 'Motivo EV in tono',
        backArt: 'Grafica sul retro',
        noChart: 'Per questo taglio regular non è pubblicata una tabella di misure distinta. La tabella oversize non viene applicata qui.',
        chartTitle: 'Misure del capo',
        chartNote: 'La larghezza petto si misura in piano, da bordo a bordo. Non è una circonferenza corporea. Tolleranza ±1 cm.',
        size: 'Taglia', chest: 'Larghezza petto', length: 'Lunghezza', shoulder: 'Larghezza spalle', sleeve: 'Lunghezza manica',
        sizeTitle: 'Taglie e vestibilità | ETERNAL VOID',
        sizeDesc: 'Misure delle T-shirt Eternal Void in centimetri e pollici, con il metodo in piano della tabella.',
        sizeH1: 'Taglie e vestibilità',
        sizeLede: 'La tabella seguente è la tabella Fit-001 pubblicata. I valori sono misure del capo, in piano.',
        measureH: 'Come misurare una T-shirt',
        measureP: 'Disponi la maglietta in piano. La larghezza petto va da un bordo all’altro, sotto le ascelle. La lunghezza va dal punto più alto della spalla all’orlo. La larghezza spalle va da cucitura a cucitura. La manica va dalla cucitura della spalla al bordo del polsino.',
        conflict: 'Endzustand e Levitate sono descritti con vestibilità leggermente oversize. I capi Insigne sono descritti con vestibilità regular. La tabella pubblicata è la base oversize della guida taglie. Qui è mostrata solo per i capi leggermente oversize.',
        compareTitle: 'Confronta i tagli | ETERNAL VOID',
        compareDesc: 'Confronta due T-shirt Eternal Void per taglia, con le misure pubblicate quando entrambi i capi condividono la tabella.',
        compareH1: 'Confronta i tagli',
        compareLede: 'Scegli due capi e una taglia. Una differenza compare solo se entrambi i capi hanno una misura pubblicata per quella taglia.',
        pieceA: 'Primo capo', pieceB: 'Secondo capo', chooseSize: 'Taglia',
        missing: 'Nessuna misura pubblicata per questa selezione.',
        detailsTitle: 'Dettagli dei capi | ETERNAL VOID',
        detailsDesc: 'Viste fronte e retro delle T-shirt della Stagione Uno, con il dettaglio visibile in ciascuna vista.',
        detailsH1: 'Fronte e retro',
        detailsLede: 'Ogni vista mostra il capo stesso. Apri un capo per la vestibilità, il segno e il prezzo indicato.',
        front: 'Fronte', back: 'Retro',
        codesTitle: 'I Codici — emblema EV | ETERNAL VOID',
        codesDesc: 'L’emblema EV e il lettering VOID, e come le T-shirt della Stagione Uno usano ciascun segno.',
        codesH1: 'I Codici',
        codesLede: 'Due segni stanno sul tessuto. L’emblema EV è il monogramma intrecciato. VOID è la firma lettering. Non sono lo stesso segno.',
        codesP: 'Endzustand e Levitate portano il lettering VOID ricamato sul petto, con una grafica sul retro. I capi Insigne portano un lettering firma ricamato e un motivo EV in tono.',
        atelierTitle: 'L’Atelier | ETERNAL VOID',
        atelierDesc: 'Eternal Void è un marchio di design gestito dall’Ungheria. Produzione limitata, tessuti pesanti e ricamo firma.',
        atelierH1: 'L’Atelier',
        atelierLede: 'Eternal Void è gestita da PLAST-TECH-TEAM Kft., registrata a Kistarcsa, in Ungheria. Il lavoro è il tessuto, il taglio e il segno.',
        atelierP: 'Il marchio si definisce per produzione limitata, tessuti pesanti e ricamo firma. Le uscite sono piccole. La collezione non viene riproposta come linea permanente.',
        legal: 'Note legali',
        chapterRead: 'Apri il capitolo',
        inches: 'in', cm: 'cm'
    },
    de: {
        collection: 'Kollektion', guides: 'Guides', contact: 'Kontakt', home: 'Start',
        shopTitle: 'Kollektion — Season One | ETERNAL VOID',
        shopDesc: 'T-Shirts der Season One von Eternal Void: Endzustand, Levitate und die Insigne-Trilogie, mit Schnitt, Farbe und angegebenem Preis.',
        shopH1: 'Season One',
        shopLede: 'Fünf T-Shirts, in drei Kapiteln. Der Verkauf ist geschlossen. Die Stücke bleiben sichtbar, mit Schnitt und Zeichen.',
        view: 'Stück ansehen', compare: 'Schnitte vergleichen', measurements: 'Maße ansehen',
        chapter: 'Kapitel', fallen: 'The Fallen', sigil: 'The Sigil', eternal: 'The Eternal',
        soon: 'Demnächst', closed: 'Der Verkauf ist geschlossen. Dies ist keine Bestellung.',
        listed: 'Angegebener Preis', listedSep: ': ', fitOver: 'Leicht oversized geschnitten', fitReg: 'Regular Fit',
        close: 'Schließen', pairAlt: 'Vorder- und Rückseite',
        measure: 'Maß', difference: 'Differenz',
        cotton: '100 % Baumwolle', crew: 'Rundhals',
        chestMark: 'Gestickter VOID-Schriftzug auf der Brust',
        sigMark: 'Gestickter Signatur-Schriftzug',
        evMark: 'Tonales EV-Motiv',
        backArt: 'Motiv auf dem Rücken',
        noChart: 'Für diesen Regular-Schnitt ist keine eigene Maßtabelle veröffentlicht. Die Oversized-Tabelle wird hier nicht angewendet.',
        chartTitle: 'Maße des Kleidungsstücks',
        chartNote: 'Die Brustweite wird flach von Kante zu Kante gemessen. Sie ist kein Körperumfang. Toleranz ±1 cm.',
        size: 'Größe', chest: 'Brustweite', length: 'Länge', shoulder: 'Schulterbreite', sleeve: 'Ärmellänge',
        sizeTitle: 'Größe und Passform | ETERNAL VOID',
        sizeDesc: 'Maße der Eternal Void T-Shirts in Zentimetern und Zoll, nach der flachen Messmethode der Tabelle.',
        sizeH1: 'Größe und Passform',
        sizeLede: 'Die Tabelle unten ist die veröffentlichte Fit-001-Tabelle. Die Werte sind flach gemessene Kleidungsmaße.',
        measureH: 'Ein T-Shirt messen',
        measureP: 'Legen Sie das Shirt flach hin. Die Brustweite läuft von einer Seitenkante zur anderen, unter den Armen. Die Länge läuft vom höchsten Punkt der Schulter bis zum Saum. Die Schulterbreite läuft von Naht zu Naht. Die Ärmellänge läuft von der Schulternaht bis zur Bündchenkante.',
        conflict: 'Endzustand und Levitate sind als leicht oversized beschrieben. Die Insigne-Stücke sind als Regular Fit beschrieben. Die veröffentlichte Tabelle ist die Oversized-Basis des Größenleitfadens. Sie wird hier nur für die leicht oversized Stücke gezeigt.',
        compareTitle: 'Schnitte vergleichen | ETERNAL VOID',
        compareDesc: 'Vergleichen Sie zwei Eternal Void T-Shirts nach Größe, mit veröffentlichten Maßen, wenn beide Stücke die Tabelle teilen.',
        compareH1: 'Schnitte vergleichen',
        compareLede: 'Wählen Sie zwei Stücke und eine Größe. Eine Differenz erscheint nur, wenn beide Stücke für diese Größe ein veröffentlichtes Maß haben.',
        pieceA: 'Erstes Stück', pieceB: 'Zweites Stück', chooseSize: 'Größe',
        missing: 'Für diese Auswahl ist kein Maß veröffentlicht.',
        detailsTitle: 'Details der Stücke | ETERNAL VOID',
        detailsDesc: 'Vorder- und Rückansichten der Season One T-Shirts, mit dem sichtbaren Detail jeder Ansicht.',
        detailsH1: 'Vorder- und Rückseite',
        detailsLede: 'Jede Ansicht zeigt das Stück selbst. Öffnen Sie ein Stück für Schnitt, Zeichen und angegebenen Preis.',
        front: 'Vorderseite', back: 'Rückseite',
        codesTitle: 'Die Codes — EV-Emblem | ETERNAL VOID',
        codesDesc: 'Das EV-Emblem und der VOID-Schriftzug, und wie die Season One T-Shirts jedes Zeichen verwenden.',
        codesH1: 'Die Codes',
        codesLede: 'Zwei Zeichen sitzen auf dem Stoff. Das EV-Emblem ist das verschlungene Monogramm. VOID ist die gesetzte Signatur. Es sind nicht dieselben Zeichen.',
        codesP: 'Endzustand und Levitate tragen den gestickten VOID-Schriftzug auf der Brust, mit einem Motiv auf dem Rücken. Die Insigne-Stücke tragen einen gestickten Signatur-Schriftzug und ein tonales EV-Motiv.',
        atelierTitle: 'Das Atelier | ETERNAL VOID',
        atelierDesc: 'Eternal Void ist ein Designlabel mit Sitz in Ungarn. Limitierte Produktion, schwere Stoffe und Signature-Stickerei.',
        atelierH1: 'Das Atelier',
        atelierLede: 'Eternal Void wird von der PLAST-TECH-TEAM Kft. betrieben, eingetragen in Kistarcsa, Ungarn. Die Arbeit ist der Stoff, der Schnitt und das Zeichen.',
        atelierP: 'Das Label ist durch limitierte Produktion, schwere Stoffe und Signature-Stickerei bestimmt. Die Drops sind klein. Die Kollektion wird nicht als feste Linie nachgelegt.',
        legal: 'Impressum',
        chapterRead: 'Kapitel öffnen',
        inches: 'in', cm: 'cm'
    }
};

const chapters = {
    fallen: {
        slug: 'the-fallen',
        index: 'I',
        name: 'The Fallen',
        product: 'endzustand-tee',
        theme: {
            en: 'Ruin. Reckoning. Transformation.',
            fr: 'Ruine. Jugement. Transformation.',
            it: 'Rovina. Resa dei conti. Trasformazione.',
            de: 'Untergang. Abrechnung. Verwandlung.'
        },
        text: {
            en: 'The old self falls apart. The Endzustand Tee marks the point of no return — an ending confronted, a new identity rising from the wreckage.',
            fr: 'L’ancien soi se désagrège. Le t-shirt Endzustand marque le point de non-retour — une fin affrontée, une nouvelle identité qui s’élève des décombres.',
            it: 'Il vecchio io va in pezzi. La T-shirt Endzustand segna il punto di non ritorno — una fine affrontata, una nuova identità che risorge dalle macerie.',
            de: 'Das alte Ich zerfällt. Das Endzustand Tee markiert den Punkt ohne Wiederkehr – ein Ende, dem man sich stellt, eine neue Identität, die aus den Trümmern aufsteigt.'
        }
    },
    sigil: {
        slug: 'the-sigil',
        index: 'II',
        name: 'The Sigil',
        product: 'levitate-tee',
        theme: {
            en: 'Mystery. Elevation. Awakening.',
            fr: 'Mystère. Élévation. Éveil.',
            it: 'Mistero. Elevazione. Risveglio.',
            de: 'Mysterium. Erhebung. Erwachen.'
        },
        text: {
            en: 'The weight falls away. The Levitate Tee captures the moment between release and becoming. Through the uncertainty, a symbol reveals a direction.',
            fr: 'Le poids se dissipe. Le t-shirt Levitate saisit l’instant entre l’abandon et le devenir. À travers l’incertitude, un symbole révèle une direction.',
            it: 'Il peso svanisce. La T-shirt Levitate cattura l’istante tra il rilascio e il divenire. Attraverso l’incertezza, un simbolo rivela una direzione.',
            de: 'Die Last fällt ab. Das Levitate Tee fängt den Moment zwischen Loslassen und Werden ein. Durch die Ungewissheit weist ein Symbol eine Richtung.'
        }
    },
    eternal: {
        slug: 'the-eternal',
        index: 'III',
        name: 'The Eternal',
        product: 'insigne-ivoire',
        theme: {
            en: 'Identity. Permanence. Legacy.',
            fr: 'Identité. Permanence. Héritage.',
            it: 'Identità. Permanenza. Eredità.',
            de: 'Identität. Beständigkeit. Vermächtnis.'
        },
        text: {
            en: 'An identity becomes a signature. Across the Insigne trilogy, the EV emblem gives it form — a mark to claim, carry, and leave beyond your lifetime.',
            fr: 'Une identité devient une signature. À travers la trilogie Insigne, l’emblème EV lui donne forme — une marque à revendiquer, à porter et à laisser au-delà de votre vie.',
            it: 'Un’identità diventa una firma. Attraverso la trilogia Insigne, l’emblema EV le dà forma — un segno da rivendicare, portare e lasciare oltre la tua vita.',
            de: 'Eine Identität wird zur Signatur. In der Insigne-Trilogie gibt ihr das EV-Emblem Gestalt – ein Zeichen, das du beanspruchst, trägst und über dein Leben hinaus hinterlässt.'
        }
    }
};

function prefix(lang) { return lang === 'en' ? '' : '/' + lang; }
function url(lang, path) { return path === '/' ? ORIGIN + '/' : ORIGIN + prefix(lang) + path; }
function href(lang, path) { return path === '/' ? '/' : prefix(lang) + path; }
function esc(value) {
    return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}
function inches(cm) { return (Math.round((cm / 2.54) * 10) / 10).toFixed(1); }

function alternates(path) {
    return LANGS.map((lang) => `<link rel="alternate" hreflang="${lang}" href="${url(lang, path)}">`).join('\n    ')
        + `\n    <link rel="alternate" hreflang="x-default" href="${url('en', path)}">`;
}

function page({ lang, path, title, description, body, jsonld, extraHead = '', extraScript = '' }) {
    const t = copy[lang];
    const canonical = url(lang, path);
    return `<!DOCTYPE html>
<html lang="${lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <link rel="canonical" href="${canonical}">
    ${alternates(path)}
    <meta name="robots" content="index, follow">
    <meta name="theme-color" content="#080808">
    <meta property="og:type" content="website">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${canonical}">
    <meta property="og:image" content="${ORIGIN}/assets/icons/social-mark.png">
    <link rel="icon" type="image/svg+xml" href="/assets/icons/favicon.svg?v=20261214-ink">
    <link rel="icon" type="image/png" sizes="96x96" href="/assets/icons/favicon-96x96.png?v=20261214-ink">
    <link rel="shortcut icon" href="/favicon.ico?v=20261214-ink">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Jost:wght@300;400;500;600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/assets/void-guide.css">
    <link rel="stylesheet" href="/assets/void-seo.css">
    <link rel="stylesheet" href="/assets/void-scrollbar.css?v=20261120-scrollbar">
    ${extraHead}
    <script type="application/ld+json">${JSON.stringify(jsonld)}</script>
</head>
<body>
    <header class="void-page-head">
        <a class="void-page-logo" href="${href(lang, '/')}">VOID<sup class="brand-copyright">©</sup></a>
        <nav class="void-page-nav" aria-label="Primary">
            <a href="${href(lang, '/shop')}">${esc(t.collection)}</a>
            <a href="${href(lang, '/size-guide')}">${esc(t.measurements)}</a>
            <a href="/seo-hub.html">${esc(t.guides)}</a>
            <a href="/newsletter">${esc(t.contact)}</a>
        </nav>
        <nav class="void-lang" aria-label="Language">
            ${LANGS.map((code) => `<a href="${href(code, path)}" hreflang="${code}"${code === lang ? ' aria-current="true"' : ''}>${code.toUpperCase()}</a>`).join('')}
        </nav>
    </header>
    <main class="wrap">
        ${body}
    </main>
    <footer class="void-page-foot">
        <p>© 2026 VOID<sup class="brand-copyright">©</sup>. All rights reserved.</p>
        <div class="void-page-foot-links">
            <a href="${href(lang, '/')}">${esc(t.home)}</a>
            <a href="${href(lang, '/shop')}">${esc(t.collection)}</a>
            <a href="/legal-notice.html">${esc(t.legal)}</a>
        </div>
    </footer>
    ${extraScript}
</body>
</html>
`;
}

function write(rel, html) {
    const file = join(root, rel);
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
}

function crumbs(lang, items) {
    return {
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: url(lang, item.path)
        }))
    };
}

function productCopy(product, lang) {
    const t = copy[lang];
    if (product.slug === 'endzustand-tee') {
        if (lang === 'fr') return 'Une petite signature VOID est brodée sur la poitrine. Au dos, un graphisme contrasté complète le t-shirt Endzustand. La coupe est légèrement oversize, en coton noir.';
        if (lang === 'it') return 'Una piccola firma VOID è ricamata sul petto. Sul retro, una grafica a contrasto completa la T-shirt Endzustand. Il taglio è leggermente oversize, in cotone nero.';
        if (lang === 'de') return 'Ein kleines VOID-Zeichen sitzt auf der Brust. Auf dem Rücken schließt ein kontrastierendes Motiv das Endzustand Tee ab. Der Schnitt ist leicht oversized, aus schwarzer Baumwolle.';
        return 'A small VOID signature sits at the chest. Turn the Endzustand Tee around and contrasting artwork completes the back. The cut is slightly oversized, in black 100% cotton.';
    }
    if (product.slug === 'levitate-tee') {
        if (lang === 'fr') return 'Le t-shirt Levitate est blanc, légèrement oversize, avec une signature VOID brodée sur la poitrine. Le dos porte une figure sombre face à l’avant clair.';
        if (lang === 'it') return 'La T-shirt Levitate è bianca, leggermente oversize, con una firma VOID ricamata sul petto. Il retro porta una figura scura contro il fronte chiaro.';
        if (lang === 'de') return 'Das Levitate Tee ist weiß, leicht oversized, mit einem gestickten VOID-Zeichen auf der Brust. Die Rückseite trägt eine dunkle Figur vor der hellen Vorderseite.';
        return 'The Levitate Tee is white, slightly oversized, with an embroidered VOID signature at the chest. The reverse carries a dark figure against the clean front.';
    }
    if (lang === 'fr') return `${product.name} est un t-shirt regular en coton. Un lettrage signature oblique est brodé sur le tissu, avec un motif EV ton sur ton à côté.`;
    if (lang === 'it') return `${product.name} è una T-shirt regular in cotone. Un lettering firma obliquo è ricamato sul tessuto, con un motivo EV in tono accanto.`;
    if (lang === 'de') return `${product.name} ist ein Regular-Fit-T-Shirt aus Baumwolle. Ein schräger Signatur-Schriftzug ist auf den Stoff gestickt, daneben sitzt ein tonales EV-Motiv.`;
    return `${product.name} is a regular-fit 100% cotton tee. Oblique signature lettering is embroidered on the cloth, with a tonal EV motif beside it.`;
}

function chartTable(product, lang) {
    const t = copy[lang];
    if (!product.chart) return `<p>${esc(t.noChart)}</p>`;
    const rows = chart.filter((row) => product.sizes.includes(row.size)).map((row) => `<tr>
        <th scope="row">${row.size}</th>
        <td>${row.chest} ${t.cm} / ${inches(row.chest)} ${t.inches}</td>
        <td>${row.length} ${t.cm} / ${inches(row.length)} ${t.inches}</td>
        <td>${row.shoulder} ${t.cm} / ${inches(row.shoulder)} ${t.inches}</td>
        <td>${row.sleeve} ${t.cm} / ${inches(row.sleeve)} ${t.inches}</td>
    </tr>`).join('');
    return `<h2>${esc(t.chartTitle)}</h2>
    <p>${esc(t.chartNote)}</p>
    <div class="seo-table-wrap"><table class="seo-table">
        <thead><tr><th>${esc(t.size)}</th><th>${esc(t.chest)}</th><th>${esc(t.length)}</th><th>${esc(t.shoulder)}</th><th>${esc(t.sleeve)}</th></tr></thead>
        <tbody>${rows}</tbody>
    </table></div>`;
}

const written = [];

for (const lang of LANGS) {
    const t = copy[lang];
    const dir = lang === 'en' ? '' : lang + '/';

    const cards = products.map((product) => `<article class="seo-card">
        <a href="${href(lang, '/shop/' + product.slug)}">
            <img src="${product.pair}" alt="${esc(product.name)} — ${esc(t.pairAlt)}" width="1672" height="941" loading="lazy" decoding="async">
            <h2>${esc(product.name)}</h2>
        </a>
        <p>${esc(chapters[product.chapter].name)} · ${esc(product.colour[lang])} · €${product.price}</p>
        <p>${product.released ? esc(t.closed) : esc(t.soon)}</p>
        <p><a href="${href(lang, '/shop/' + product.slug)}">${esc(t.view)}</a></p>
    </article>`).join('\n');

    write(`${dir}collection/index.html`, page({
        lang,
        path: '/shop',
        title: t.shopTitle,
        description: t.shopDesc,
        jsonld: {
            '@context': 'https://schema.org',
            '@graph': [
                { '@type': 'CollectionPage', name: t.shopH1, url: url(lang, '/shop'), description: t.shopDesc },
                crumbs(lang, [{ name: t.home, path: '/' }, { name: t.collection, path: '/shop' }])
            ]
        },
        body: `<p class="void-eyebrow">Season One</p>
        <h1>${esc(t.shopH1)}</h1>
        <p class="lede">${esc(t.shopLede)}</p>
        <p><a href="${href(lang, '/compare')}">${esc(t.compare)}</a> · <a href="${href(lang, '/size-guide')}">${esc(t.measurements)}</a> · <a href="${href(lang, '/details')}">${esc(t.detailsH1)}</a></p>
        <div class="seo-grid">${cards}</div>`
    }));
    written.push(prefix(lang) + '/shop');

    for (const product of products) {
        const chapter = chapters[product.chapter];
        const details = [
            t.cotton,
            product.fit === 'regular' ? t.fitReg : t.fitOver,
            product.colour[lang],
            t.crew,
            product.fit === 'regular' ? t.sigMark : t.chestMark,
            product.fit === 'regular' ? t.evMark : t.backArt
        ];
        const title = `${product.name} — ${t.chapter} ${chapter.index} | ETERNAL VOID`;
        const description = `${product.name}. ${product.fit === 'regular' ? t.fitReg : t.fitOver}. ${product.colour[lang]}. ${t.listed}${t.listedSep}€${product.price}.`;
        write(`${dir}collection/${product.slug}/index.html`, page({
            lang,
            path: '/shop/' + product.slug,
            title,
            description,
            jsonld: {
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        '@type': 'Product',
                        name: product.name,
                        sku: product.sku,
                        image: [ORIGIN + product.front, ORIGIN + product.back],
                        description: productCopy(product, lang),
                        brand: { '@type': 'Brand', name: 'Eternal Void' },
                        offers: {
                            '@type': 'Offer',
                            priceCurrency: 'EUR',
                            price: product.price.toFixed(2),
                            availability: 'https://schema.org/OutOfStock',
                            url: url(lang, '/shop/' + product.slug)
                        }
                    },
                    crumbs(lang, [
                        { name: t.home, path: '/' },
                        { name: t.collection, path: '/shop' },
                        { name: product.name, path: '/shop/' + product.slug }
                    ])
                ]
            },
            body: `<p class="void-eyebrow">${esc(t.chapter)} ${chapter.index} · ${esc(chapter.name)}</p>
            <h1>${esc(product.name)}</h1>
            <p class="lede">${esc(productCopy(product, lang))}</p>
            <div class="seo-views">
                <figure><img src="${product.front}" alt="${esc(product.name)} — ${esc(t.front)}" width="${product.frontSize[0]}" height="${product.frontSize[1]}"><figcaption>${esc(t.front)}</figcaption></figure>
                <figure><img src="${product.back}" alt="${esc(product.name)} — ${esc(t.back)}" width="${product.backSize[0]}" height="${product.backSize[1]}"><figcaption>${esc(t.back)}</figcaption></figure>
            </div>
            <p>${esc(t.listed)}${esc(t.listedSep)}€${product.price}. ${product.released ? esc(t.closed) : esc(t.soon)}</p>
            <ul>${details.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
            <p>${esc(t.size)}: ${product.sizes.join(', ')}</p>
            ${chartTable(product, lang)}
            <p><a href="${href(lang, '/chapters/' + chapter.slug)}">${esc(t.chapterRead)}</a> · <a href="${href(lang, '/compare')}">${esc(t.compare)}</a> · <a href="${href(lang, '/size-guide')}">${esc(t.measurements)}</a></p>`
        }));
        written.push(prefix(lang) + '/shop/' + product.slug);
    }

    for (const chapter of Object.values(chapters)) {
        const piece = products.find((product) => product.slug === chapter.product);
        write(`${dir}chapters/${chapter.slug}/index.html`, page({
            lang,
            path: '/chapters/' + chapter.slug,
            title: `${chapter.name} — ${t.chapter} ${chapter.index} | ETERNAL VOID`,
            description: chapter.text[lang],
            jsonld: {
                '@context': 'https://schema.org',
                '@graph': [
                    { '@type': 'Article', headline: chapter.name, description: chapter.text[lang], inLanguage: lang },
                    crumbs(lang, [{ name: t.home, path: '/' }, { name: chapter.name, path: '/chapters/' + chapter.slug }])
                ]
            },
            body: `<p class="void-eyebrow">${esc(t.chapter)} ${chapter.index}</p>
            <h1>${esc(chapter.name)}</h1>
            <p class="lede">${esc(chapter.theme[lang])}</p>
            <p>${esc(chapter.text[lang])}</p>
            <p><a href="${href(lang, '/shop/' + piece.slug)}">${esc(t.view)}: ${esc(piece.name)}</a></p>
            <p><a href="${href(lang, '/shop')}">${esc(t.collection)}</a></p>`
        }));
        written.push(prefix(lang) + '/chapters/' + chapter.slug);
    }

    const chartRows = chart.map((row) => `<tr>
        <th scope="row">${row.size}</th>
        <td>${row.chest} ${t.cm} / ${inches(row.chest)} ${t.inches}</td>
        <td>${row.length} ${t.cm} / ${inches(row.length)} ${t.inches}</td>
        <td>${row.shoulder} ${t.cm} / ${inches(row.shoulder)} ${t.inches}</td>
        <td>${row.sleeve} ${t.cm} / ${inches(row.sleeve)} ${t.inches}</td>
    </tr>`).join('');

    write(`${dir}size-guide/index.html`, page({
        lang,
        path: '/size-guide',
        title: t.sizeTitle,
        description: t.sizeDesc,
        jsonld: {
            '@context': 'https://schema.org',
            '@graph': [
                { '@type': 'WebPage', name: t.sizeH1, url: url(lang, '/size-guide') },
                crumbs(lang, [{ name: t.home, path: '/' }, { name: t.sizeH1, path: '/size-guide' }])
            ]
        },
        body: `<p class="void-eyebrow">Fit-001</p>
        <h1>${esc(t.sizeH1)}</h1>
        <p class="lede">${esc(t.sizeLede)}</p>
        <p>${esc(t.conflict)}</p>
        <div class="seo-table-wrap"><table class="seo-table">
            <thead><tr><th>${esc(t.size)}</th><th>${esc(t.chest)}</th><th>${esc(t.length)}</th><th>${esc(t.shoulder)}</th><th>${esc(t.sleeve)}</th></tr></thead>
            <tbody>${chartRows}</tbody>
        </table></div>
        <p>${esc(t.chartNote)}</p>
        <h2>${esc(t.measureH)}</h2>
        <p>${esc(t.measureP)}</p>
        <p><a href="${href(lang, '/compare')}">${esc(t.compare)}</a> · <a href="${href(lang, '/shop/endzustand-tee')}">Endzustand Tee</a> · <a href="${href(lang, '/shop/levitate-tee')}">Levitate Tee</a></p>`
    }));
    written.push(prefix(lang) + '/size-guide');

    const optionsA = products.map((product) => `<option value="${product.slug}">${esc(product.name)}</option>`).join('');
    const optionsB = products.map((product, index) => `<option value="${product.slug}"${index === 1 ? ' selected' : ''}>${esc(product.name)}</option>`).join('');
    write(`${dir}compare/index.html`, page({
        lang,
        path: '/compare',
        title: t.compareTitle,
        description: t.compareDesc,
        jsonld: { '@context': 'https://schema.org', '@type': 'WebPage', name: t.compareH1, url: url(lang, '/compare') },
        extraScript: `<script src="/assets/void-compare.js" defer></script>`,
        body: `<h1>${esc(t.compareH1)}</h1>
        <p class="lede">${esc(t.compareLede)}</p>
        <form class="seo-compare" id="seoCompare" data-missing="${esc(t.missing)}" data-measure="${esc(t.measure)}" data-difference="${esc(t.difference)}" data-chest="${esc(t.chest)}" data-length="${esc(t.length)}" data-shoulder="${esc(t.shoulder)}" data-sleeve="${esc(t.sleeve)}">
            <label>${esc(t.pieceA)} <select name="a">${optionsA}</select></label>
            <label>${esc(t.pieceB)} <select name="b">${optionsB}</select></label>
            <label>${esc(t.chooseSize)} <select name="size"><option>S</option><option selected>M</option><option>L</option><option>XL</option></select></label>
        </form>
        <div id="seoCompareOut" class="seo-table-wrap" data-missing="${esc(t.missing)}">
            <table class="seo-table">
                <thead><tr><th>${esc(t.size)}</th><th>Endzustand Tee</th><th>Levitate Tee</th></tr></thead>
                <tbody>
                    ${chart.filter((row) => row.size !== 'XS').map((row) => `<tr><th scope="row">${row.size}</th><td>${row.chest} / ${row.length} / ${row.shoulder} ${t.cm}</td><td>${row.chest} / ${row.length} / ${row.shoulder} ${t.cm}</td></tr>`).join('')}
                </tbody>
            </table>
            <p>${esc(t.chartNote)}</p>
        </div>
        <p>${esc(t.measureP)}</p>`
    }));
    written.push(prefix(lang) + '/compare');

    write(`${dir}details/index.html`, page({
        lang,
        path: '/details',
        title: t.detailsTitle,
        description: t.detailsDesc,
        jsonld: { '@context': 'https://schema.org', '@type': 'WebPage', name: t.detailsH1, url: url(lang, '/details') },
        extraScript: `<script src="/assets/void-details.js" defer></script>`,
        body: `<h1>${esc(t.detailsH1)}</h1>
        <p class="lede">${esc(t.detailsLede)}</p>
        <div class="seo-details" id="seoDetails">
            ${products.map((product) => `<figure>
                <button type="button" class="seo-detail-open" data-front="${product.front}" data-back="${product.back}" data-name="${esc(product.name)}" data-href="${href(lang, '/shop/' + product.slug)}" data-front-label="${esc(t.front)}" data-back-label="${esc(t.back)}">
                    <img src="${product.front}" alt="${esc(product.name)} — ${esc(t.front)}" width="${product.frontSize[0]}" height="${product.frontSize[1]}" loading="lazy">
                </button>
                <figcaption>${esc(product.name)} · ${esc(t.front)}. <a href="${href(lang, '/shop/' + product.slug)}">${esc(t.view)}</a></figcaption>
            </figure>
            <figure>
                <button type="button" class="seo-detail-open" data-front="${product.front}" data-back="${product.back}" data-name="${esc(product.name)}" data-href="${href(lang, '/shop/' + product.slug)}" data-front-label="${esc(t.front)}" data-back-label="${esc(t.back)}" data-start="back">
                    <img src="${product.back}" alt="${esc(product.name)} — ${esc(t.back)}" width="${product.backSize[0]}" height="${product.backSize[1]}" loading="lazy">
                </button>
                <figcaption>${esc(product.name)} · ${esc(t.back)}. <a href="${href(lang, '/shop/' + product.slug)}">${esc(t.view)}</a></figcaption>
            </figure>`).join('')}
        </div>
        <div class="seo-viewer" id="seoViewer" hidden>
            <button type="button" class="seo-viewer-close" id="seoViewerClose">${esc(t.close)}</button>
            <img id="seoViewerImage" alt="">
            <p id="seoViewerCaption"></p>
            <p><button type="button" id="seoViewerFlip">${esc(t.back)}</button> <a id="seoViewerLink" href="${href(lang, '/shop')}">${esc(t.view)}</a></p>
        </div>`
    }));
    written.push(prefix(lang) + '/details');

    write(`${dir}the-codes/index.html`, page({
        lang,
        path: '/the-codes',
        title: t.codesTitle,
        description: t.codesDesc,
        jsonld: { '@context': 'https://schema.org', '@type': 'Article', headline: t.codesH1, description: t.codesDesc, inLanguage: lang },
        body: `<h1>${esc(t.codesH1)}</h1>
        <p class="lede">${esc(t.codesLede)}</p>
        <p>${esc(t.codesP)}</p>
        <p><img src="/assets/icons/social-mark.png" alt="EV emblem" width="180" height="180"></p>
        <p><a href="${href(lang, '/shop')}">${esc(t.collection)}</a> · <a href="${href(lang, '/details')}">${esc(t.detailsH1)}</a></p>`
    }));
    written.push(prefix(lang) + '/the-codes');

    write(`${dir}the-atelier/index.html`, page({
        lang,
        path: '/the-atelier',
        title: t.atelierTitle,
        description: t.atelierDesc,
        jsonld: {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Eternal Void',
            url: ORIGIN + '/',
            description: t.atelierDesc
        },
        body: `<h1>${esc(t.atelierH1)}</h1>
        <p class="lede">${esc(t.atelierLede)}</p>
        <p>${esc(t.atelierP)}</p>
        <p><a href="/legal-notice.html">${esc(t.legal)}</a> · <a href="${href(lang, '/shop')}">${esc(t.collection)}</a></p>`
    }));
    written.push(prefix(lang) + '/the-atelier');
}

mkdirSync(join(root, 'seo-review'), { recursive: true });
writeFileSync(join(root, 'seo-review', 'routes.json'), JSON.stringify(written, null, 2));
console.log('wrote', written.length, 'routes');
