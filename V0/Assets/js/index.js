
function loescheSections() {

    let array = document.querySelectorAll("main section");

    for (let element of array) {
        element.remove();
    }

}

loescheSections();



const gruppiereNach = (array, eigenschaft) =>
    array.reduce((ergebnis, element) => {
        if (!ergebnis[element[eigenschaft]]) {
            ergebnis[element[eigenschaft]] = [];
        }
        ergebnis[element[eigenschaft]].push(element);
        return ergebnis;
    }, {});



function seiteBefuellen(array) {

    let main = document.querySelector("main");


    for (let element in array) {


        let section = document.createElement("section")
        let h2 = document.createElement("h2");
        let ul = document.createElement("ul");

        h2.append(element);
        section.append(h2)


        for (let element2 of array[element]) {


            let li = document.createElement("li");
            let a = document.createElement("a");
            let p = document.createElement("p");
            a.href = "plan.html";

            let template = ` (${element2.getAnzahlKurse()} Kurse, ${element2.getAnzahlStunden()} Stunden)`;

            a.append(element2.name);

            p.append(a);
            p.append(template);

            li.append(p);
            ul.append(li);
        }

        section.append(ul);

        main.append(section);

    }
}

let gruppierteStudiengang = gruppiereNach(plaene, "studiengang");
let gruppierteSemester = gruppiereNach(plaene, "semester");



seiteBefuellen(gruppierteSemester);



let select = document.getElementById("planauswahl");

select.addEventListener("click", function () {

    loescheSections();
    if (select.value === "semester")
        seiteBefuellen(gruppierteSemester);
    else
        seiteBefuellen(gruppierteStudiengang);



})










