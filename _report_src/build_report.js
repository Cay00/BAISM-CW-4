const {
  Document, Packer, Paragraph, TextRun, HeadingLevel, PageBreak,
  AlignmentType, convertInchesToTwip,
} = require("docx");

const FONT = "Calibri";

function p(text, opts = {}) {
  return new Paragraph({
    spacing: { after: 100 },
    children: [new TextRun({ text, font: FONT, size: 24, ...opts })],
  });
}

function step(num, desc) {
  return [
    new Paragraph({
      spacing: { before: 240, after: 60 },
      children: [new TextRun({ text: `${num}. `, font: FONT, size: 24, bold: true }), new TextRun({ text: desc, font: FONT, size: 24 })],
    }),
    new Paragraph({
      spacing: { after: 200 },
      children: [new TextRun({ text: "Screen: ", font: FONT, size: 24, italics: true, color: "666666" })],
    }),
  ];
}

function sectionTitle(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 360, after: 160 },
    children: [new TextRun({ text, font: FONT })],
  });
}

const doc = new Document({
  styles: {
    default: {
      document: { run: { font: FONT, size: 24 } },
      heading1: {
        run: { font: FONT, size: 32, bold: true, color: "1F3864" },
        paragraph: { spacing: { before: 360, after: 160 }, keepNext: true },
      },
      title: {
        run: { font: FONT, size: 48, bold: true, color: "1F3864" },
        paragraph: { spacing: { before: 0, after: 240 }, alignment: AlignmentType.CENTER },
      },
    },
  },
  sections: [
    {
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: {
            top: convertInchesToTwip(1),
            bottom: convertInchesToTwip(1),
            left: convertInchesToTwip(1),
            right: convertInchesToTwip(1),
          },
        },
      },
      children: [
        // STRONA TYTULOWA
        new Paragraph({ text: "", spacing: { before: 2000 } }),
        new Paragraph({
          heading: HeadingLevel.TITLE,
          children: [new TextRun({ text: "Sprawozdanie", font: FONT })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 600 },
          children: [new TextRun({ text: "Bezpieczeństwo Aplikacji i Systemów Mobilnych", font: FONT, size: 30, bold: true })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: "[Imię Nazwisko]", font: FONT, size: 26 })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: "Numer indeksu: [NumerIndeksu]", font: FONT, size: 26 })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { after: 120 },
          children: [new TextRun({ text: "Zadanie [NumerCwiczenia]", font: FONT, size: 26 })],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 400 },
          children: [
            new TextRun({ text: "Source code: ", font: FONT, size: 24, bold: true }),
            new TextRun({ text: "[LINK DO REPOZYTORIUM GITHUB: BAISM-CW-<NumerCwiczenia>]", font: FONT, size: 24, color: "1155CC", underline: {} }),
          ],
        }),
        new Paragraph({ children: [new PageBreak()] }),

        // KROKI
        sectionTitle("Przebieg zadania"),

        ...step(1, "Rozpakowano i przejrzano pliki MobileSecLab, zapoznano się z działaniem aplikacji."),
        ...step(2, "Zainstalowano frida-tools (venv + pip) i zweryfikowano wersję poleceniem frida --version."),
        ...step(3, "Sprawdzono architekturę emulatora i wgrano odpowiedni frida-server, uruchomiono go na urządzeniu."),
        ...step(4, "Zainstalowano aplikację MobileSecLab na emulatorze i sprawdzono, że jest widoczna dla Fridy (frida-ps -U)."),
        ...step(5, "Zdekompilowano APK (jadx), odnaleziono metodę isRootDetected oraz metodę budującą URL z sekretem."),
        ...step(6, "Napisano hook podmieniający wynik isRootDetected() z true na false."),
        ...step(7, "Uruchomiono hook i zweryfikowano w konsoli Frida, że oryginalny wynik (true) jest podmieniany na false."),
        ...step(8, "Sprawdzono działanie aplikacji po hooku – ekran blokady związany z detekcją roota został obejście."),
        ...step(9, "Napisano hook podmieniający adres URL (securecopanyserver.pl) na adres atakującego (my.evil.tld) z zachowaniem sekretu."),
        ...step(10, "Uruchomiono hook i zweryfikowano w konsoli Frida, że URL został podmieniony na adres my.evil.tld."),
        ...step(11, "Zweryfikowano (np. logcat/proxy), że żądanie zostało faktycznie wysłane na podmieniony adres."),
        ...step(12, "Wgrano kod obu hooków do publicznego repozytorium GitHub BAISM-CW-<NumerCwiczenia>."),

        sectionTitle("Wnioski"),
        p("[Uzupełnij wnioski.]"),
      ],
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  require("fs").writeFileSync("output.docx", buffer);
  console.log("OK: output.docx");
});
