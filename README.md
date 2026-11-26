# Programació d'Aplicacions a Internet (PAI) · UAB · 2026–2027

<p align="center">
  <img src="./assets/img/PAI-logo.png" alt="Logotip PAI" width="180">
</p>

Materials de classe, exemples i exercicis de **Programació d'Aplicacions a Internet**, assignatura de segon curs del **Grau en Gestió de Ciutats Intel·ligents i Sostenibles** de la **Universitat Autònoma de Barcelona**.

| Dada | Informació |
| --- | --- |
| Curs acadèmic | 2026–2027 |
| Curs i semestre | 2n curs · 1r semestre |
| Codi de l'assignatura | 106937 |
| Caràcter i crèdits | Obligatòria · 6 ECTS |
| Professor de contacte | Marc Esteve García |

Dades acadèmiques segons la [guia docent de PAI 2026–2027](https://apps.uab.cat/guies/public/html/2026/assignatura/106937/ca) i el [pla d'estudis del grau](https://www.uab.cat/web/estudiar/llistat-de-graus/pla-d-estudis/pla-d-estudis-i-horaris/gestio-de-ciutats-intel-ligents-i-sostenibles-1345467811493.html?param1=1345879340825).

## L'assignatura en el context del grau

PAI dona continuïtat als fonaments d'Informàtica i Programació de primer curs i els aplica al desenvolupament web. Hi treballarem tres tecnologies que es complementen:

- **HTML:** estructurar el contingut de les pàgines i els formularis.
- **CSS:** definir-ne la presentació, la distribució i l'adaptació a diferents pantalles.
- **JavaScript:** processar dades, aplicar la lògica del programa i donar resposta a les accions de l'usuari.

En el context del grau, aquestes eines permeten construir interfícies per consultar informació i resoldre problemes de gestió urbana. Els materials d'aquest repositori inclouen exemples de tractament de **temperatures**, càlcul de **tarifes d'aparcament**, control d'**aforament** i representació de **persones i vehicles** amb objectes.

El programa complet també inclou Internet i servidors web, formularis i esdeveniments, biblioteques JavaScript, allotjament web i gestors de continguts. Es pot consultar a la [guia docent del curs](https://apps.uab.cat/guies/public/html/2026/assignatura/106937/ca). La taula següent recull els materials que ja són presents al repositori.

## Materials del repositori

| Carpeta | Contingut | Fitxer per començar |
| --- | --- | --- |
| [01_Introduccio_HTML](./01_Introduccio_HTML/) | Elements HTML, títols, paràgrafs, llistes, enllaços, imatges i estructura del document. | [primer.html](./01_Introduccio_HTML/exemples/primer.html) |
| [02_Introduccio_CSS](./02_Introduccio_CSS/) | Selectors, colors, model de caixa i exercicis de presentació, incloent una pàgina sobre ciutats intel·ligents. | [ciutats-intelligents.html](./02_Introduccio_CSS/exercicis/ciutats-intelligents/ciutats-intelligents.html) |
| [03_JavaScript](./03_JavaScript/) | Connexió entre HTML i JavaScript, consola, `alert`, `prompt`, conversions i operacions bàsiques. | [exemple-console-log.html](./03_JavaScript/exemples/exemple-console-log.html) |
| [04_Estructures_Control_JS](./04_Estructures_Control_JS/) | Condicionals `if` i `switch`, i bucles `for`, `while` i `do...while`. | [primer-condicional.html](./04_Estructures_Control_JS/exemples/primer-condicional.html) |
| [05_Variables_Arrays_JS](./05_Variables_Arrays_JS/) | Variables, taules de dades i recorreguts d'arrays. Càlcul de temperatura màxima, mínima i mitjana. | [exemple1.html](./05_Variables_Arrays_JS/exemples/exemple1.html) |
| [06_Funcions_JS](./06_Funcions_JS/) | Declaració de funcions, paràmetres, arguments, àmbit de les variables i valors de retorn. | [funcions.html](./06_Funcions_JS/exemples/funcions.html) |
| [07_Objectes_JS](./07_Objectes_JS/) | Objectes literals, constructors, propietats, modificació de dades i comparació d'objectes. | [objectes.html](./07_Objectes_JS/exemples/objectes.html) |
| [08_DOM_JS](./08_DOM_JS/) | Selecció d'elements per identificador, etiqueta, classe, nom i selectors CSS; modificació de la pàgina. | [dom.html](./08_DOM_JS/exemples/dom.html) |
| [00_Examens](./00_Examens/) | Materials d'examen i problemes de temperatures, aparcament i aforament. | [examen1.html](./00_Examens/examen1.html) |

Segons el bloc, els materials s'agrupen en:

- `exemples/`: codi per seguir i revisar els conceptes treballats a classe.
- `exercicis/`: activitats proposades per practicar.
- `solucions/`: resolucions de referència dels exercicis que en disposen.
- `proves/`: fitxers de pràctica i proves de codi.

La pàgina [index.html](./index.html) és una benvinguda amb un exemple d'interacció. Les imatges compartides són a [assets/img](./assets/img/).

## Com començar

Cal un **editor de codi**, com Visual Studio Code, i un **navegador** amb les eines de desenvolupador.

Descarrega el repositori des de GitHub amb **Code → Download ZIP** i descomprimeix-lo, o clona'l amb Git:

```bash
git clone https://github.com/MarcEsteve/pai-uab-2026.git
cd pai-uab-2026
```

1. Obre la carpeta del repositori a l'editor.
2. Tria un exemple de la taula i obre el seu fitxer **`.html` directament al navegador**, amb doble clic o amb l'opció d'obrir un fitxer.
3. Revisa els fitxers HTML, CSS i JavaScript que utilitza l'exemple.
4. Desa els canvis a l'editor i recarrega la pàgina al navegador per veure'n el resultat.

Mantén l'estructura de carpetes perquè els enllaços als scripts, els estils i les imatges funcionin amb les rutes relatives.

### Revisar JavaScript a la consola

1. Amb l'HTML obert al navegador, prem **F12** o fes clic dret i tria **Inspeccionar** per obrir les eines de desenvolupador (*Developer Tools*).
2. Selecciona la pestanya **Consola** (*Console*).
3. Recarrega la pàgina per veure els missatges de `console.log()` i els possibles errors.
4. Si l'exemple fa servir `prompt()` o `alert()`, respon els diàlegs que apareixen al navegador.

En alguns exercicis i exàmens hi ha scripts o blocs de codi comentats: comprova quin exercici està actiu abans d'executar-los. Si una activitat només té un fitxer `.js`, enllaça'l des d'un HTML al mateix directori amb `<script src="nom-del-fitxer.js"></script>`.

## Com practicar

- Llegeix el codi i intenta anticipar què mostrarà abans d'executar-lo.
- Contrasta la predicció amb la consola i amb els canvis que es veuen a la pàgina.
- Modifica una dada o una condició i explica com canvia el resultat.
- Resol els exercicis i compara després la teva proposta amb les solucions disponibles.
- Fes servir noms clars, indentació coherent i comentaris que expliquin el propòsit del codi.

## Recursos de consulta i seguiment

El calendari, els lliuraments i els criteris d'avaluació s'han de consultar a la [guia docent de PAI 2026–2027](https://apps.uab.cat/guies/public/html/2026/assignatura/106937/ca) i a l'aula de l'assignatura al Campus Virtual, on també es publiquen les indicacions del professorat.

Per consultar la sintaxi i ampliar els exemples:

- [HTML a MDN](https://developer.mozilla.org/es/docs/Web/HTML).
- [CSS a MDN](https://developer.mozilla.org/es/docs/Web/CSS).
- [Guia de JavaScript a MDN](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide).
- [Model d'objectes del document (DOM) a MDN](https://developer.mozilla.org/es/docs/Web/API/Document_Object_Model).
