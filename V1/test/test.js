const http = require("http");
const persistence = require("../models/persistence");
persistence.initialisiereLehrangebot();



let server = http.createServer(function (req, res) {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(template());

});


server.listen(8123, function () {

    console.log("Ich lausche auf http://localhost:8123");

})

function template() {

    let vorlage = `<h1> Study Planner Tester </h1>`;

    let array = persistence.holeAlleStudiengaenge();

    for (let studiengang of array) {
        vorlage += `<h2>${studiengang.name} ${studiengang.id} <br>
       ${studiengang.getAnzahlKurse()} Kurse enthalten <br> <ul> `;


        for (let element2 of studiengang.courses) {

            vorlage += `<li> ${element2.gibKursID()} ${element2.name} (${element2.semester} [${element2.studiengang}] (${element2.lehrperson.id}, ${element2.lehrperson.nachname})</li> `
        }

        vorlage += `</ul>`
    }


    return vorlage;

}



/*

Was sind die Sachen, die Error gelöst haben

-1- Vorallem ich habe vergessen die andere Js Datein wie Lehrer, Termin, Studiengang zum import freischalten
-2- Ich habe die funktionen bei Presistence.js falsch importiert, in dem ich die funktionen so geschrieben habe function : function() und das hat einen Error ausgelöst.
-3- Paar Tipp Fehlern. Wie z.B. name der variable falsch schreiben beim aufrufen oder return auch falsch schreiben. 

*Ansosten Gott sei Dank nicht so viele Sachen* 

*/