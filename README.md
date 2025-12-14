# QR Platba - Generátor QR kódů pro bankovní platby

Zdarma vytvořte QR kód pro bankovní platbu podle českého standardu SPAYD.

## Funkce

- Generování QR kódů podle SPAYD standardu
- Automatický převod českého čísla účtu na IBAN
- Real-time validace vstupů
- Uložení šablon do localStorage
- Export QR kódu jako PNG
- Kopírování SPAYD řetězce do schránky
- Tisková verze
- Tmavý režim
- Responzivní design

## Technologie

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- React Hook Form
- qrcode.react
- Lucide React

## Instalace

```bash
npm install
```

## Spuštění

```bash
npm run dev
```

## Build pro produkci

```bash
npm run build
```

## Nasazení na Vercel

Projekt je optimalizovaný pro statické generování (SSG) a je kompatibilní s Vercel hostingem.

1. Pushněte kód na GitHub
2. Připojte repository k Vercel
3. Vercel automaticky detekuje Next.js a nasadí aplikaci

## Použití

1. Zadejte číslo účtu ve formátu `předčíslí-číslo/kód banky` (např. `123456-0123456789/0800`)
2. Vyplňte volitelné pole (částka, VS, SS, KS, zpráva, datum splatnosti)
3. Klikněte "Vygenerovat QR kód"

### Kde najít platební symboly:

**Variabilní symbol (VS):**
- Na fakturách a dokladech
- V e-mailové komunikaci od dodavatelů
- V bankovním systému (sekce platby)
- Identifikuje konkrétní platbu
- **Příklady:** číslo faktury (2024001), objednávky (12345), osobní číslo (789)

**Specifický symbol (SS):**
- Na některých fakturách (hlavně státní správa)
- Pro specifické bankovní platby
- Doplňková identifikace
- **Příklady:** číslo smlouvy (2023/001), osobní číslo (456), kód oddělení (12)

**Konstantní symbol (KS):**
- Určuje typ platby
- Nejběžnější kódy:
  - `0308` - Nájemné
  - `0008` - Úrok z úvěru
  - `0058` - Poplatek za vedení účtu
  - `0001` - Pojistné
  - `0005` - Důchod
  - `0061` - Inkaso

### Příklady použití:

**Pro přijímání plateb na váš účet:**
- Číslo účtu: vaše vlastní (např. 123456-0123456789/0800)
- Částka: volitelná (fixní částka nebo prázdná)
- Zpráva: "Platba za služby"

**Pro platbu někomu jinému:**
- Číslo účtu: z faktury nebo pokynu k platbě
- VS: z faktury (např. 2024001)
- KS: typ platby (např. 0308 pro nájem)
- Zpráva: popis platby

**Číslo účtu stačí samo o sobě** - symboly pomáhají s automatickým párováním plateb v bankovním systému příjemce.
4. Použijte export funkce pro stažení nebo kopírování

## SPAYD formát

```
SPD*1.0*ACC:[IBAN]*AM:[částka]*CC:[měna]*MSG:[zpráva]*X-VS:[VS]*X-SS:[SS]*X-KS:[KS]*DT:[datum]
```

## Příklad

Vstup:
- Číslo účtu: `123456-0123456789/0800`
- Částka: `1500.00`
- Měna: `CZK`
- Zpráva: `Platba za služby`
- VS: `123456`

Výstup IBAN: `CZ6508000001234560123456789`

SPAYD: `SPD*1.0*ACC:CZ6508000001234560123456789*AM:1500.00*CC:CZK*MSG:Platba%20za%20služby*X-VS:123456`