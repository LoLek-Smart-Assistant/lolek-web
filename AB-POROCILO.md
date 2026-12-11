# Primerjava uporabniških vmesnikov LoLek A/B

## Manual · pregled prvakov in dodajanje predmetov

Izvorni urejevalnik Manual ponuja šest ikon za predmete v vsaki vrstici. V Manual je ob polju za prvaka viden gumb za izbiro ali menjavo prvaka. Live uporablja svoj izvorni prikaz.

**A · neposredna izbira mesta.** Igralci so prikazani v karticah z oštevilčenimi mesti za predmete. Na širšem zaslonu sta v vsaki vrstici dve kartici. Uporabnik sam izbere poljubno prosto mesto. Predpostavka je, da bo ob jasnih oznakah lažje našel pravega prvaka in ciljno mesto.

**B · dodajanje na prvo prosto mesto.** Ob vsakem prvaku je gumb »Add item«, ki pokaže številko naslednjega prostega mesta in odpre iskanje predmeta. Ko so vsa mesta zasedena, vrstica to sporoči. Predpostavka je, da eno jasno dejanje olajša dodajanje opreme. A dopušča tudi dodajanje na določeno poznejše mesto.

**Naloga.** Poišči določenega prvaka v modri ekipi in mu dodaj dogovorjeni predmet na prvo prosto mesto. Izmeri čas ter zabeleži izbire napačnega igralca ali mesta.

## History · iskanje rezultata in pregled opreme

Izvorni prikaz zaporedno pokaže vse tekme z razprtimi podrobnostmi.

**A · seznam in ločen pregled tekme.** Seznam je mogoče filtrirati po izidu. Izbira tekme prikaže statistiko in opremo v ločenem pregledu, ki je na širših zaslonih ob seznamu. Predpostavka je, da uporabnik lahko hitro preklaplja med tekmami in obdrži pregled nad zadetki.

**B · razpiranje podrobnosti.** Vsaka tekma ima strnjen povzetek z izidom, prvakom, KDA, načinom igre, trajanjem in datumom. Podrobnosti, vključno z opremo ekip, so razprte samo pri izbrani tekmi. Predpostavka je, da tako uporabnik lažje preleti kronološki seznam tudi takrat, ko izida iskane tekme še ne pozna.

**Naloga.** Poišči najnovejšo izgubljeno tekmo, povej KDA prikazanega prvaka in pokaži opremo nasprotne ekipe. Izmeri čas in zabeleži, ali je uporabnik pokazal pravo tekmo in ekipo.

## Dostop in izvedba preizkusa

| Podstran | Izvorna | A | B |
| --- | --- | --- | --- |
| Manual | `/?mode=manual` | `/?mode=manual&variant=a` | `/?mode=manual&variant=b` |
| History | `/?view=history` | `/?view=history&variant=a` | `/?view=history&variant=b` |

Povezave uporabljajo isto domeno in obstoječo prijavo. Izbrana različica se ohrani pri preklopu med zavihkoma. Raziskovalec udeležencem razdeli povezave po vnaprej določenih skupinah A in B. Obe skupini dobita enaka navodila, podatke in primerljivo velikost zaslona. Opisane prednosti so hipoteze za preizkus.
