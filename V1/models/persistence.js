const fetcher = require("../models/scheduleFetcher");
const Studiengang = require("./Studiengang");
const Kurs = require("./Kurs");
const Lehrperson = require("./Lehrperson");
const Termin = require("./Termin");
const Semesterplan = require("./Semesterplan");
const lehrangebot = [];
const semetserplan = [];

/**
 * Initialisiert die Daten der Anwendung, also die verfuegbaren Studiengaenge mit den
 * zugehoerigen Kursen. Die Daten werden zunaechst asynchron über das scheduleFetcher-Modul
 * abgerufen (Nutzung der Promise-API mit "then"). Danach werden die erhaltenen Daten
 * mittels map-Funktion in die Datenstrukturen unserer Anwendung konvertiert. Schliesslich
 * wird jeder erhaltene Datensatz im lehrangebot-Array hinzugefuegt.
 */
const initialisiereLehrangebot = () => {
  fetcher.fetchScheduleData().then((daten) => {
    daten
      .map(
        (stdg) =>
          new Studiengang(
            stdg.sname,
            stdg.name,
            stdg.courses.map(
              (kurs) =>
                new Kurs(
                  kurs.courseId,
                  kurs.name,
                  kurs.courseType,
                  kurs.courseOfStudy,
                  kurs.termId,
                  kurs.studentSet,
                  new Lehrperson(kurs.lecturerId, kurs.lecturerSurname),
                  new Termin(
                    kurs.timeSlotBegin,
                    kurs.timeSlotDuration,
                    kurs.weekday,
                    kurs.roomId
                  )
                )
            )
          )
      )
      .forEach((datensatz) => lehrangebot.push(datensatz));
    console.log("Basisdaten initialisiert.");
  });
};


function ermittleStudiengangZuId(id) {



  for (let studiengang of lehrangebot) {

    if (studiengang.id === id) {
      return studiengang

    }
  }
  return undefined;
}
function ermittleKursZuStudiengangUndId(studiengangId, kursId) {

  let studiengang = ermittleStudiengangZuId(studiengangId);

  for (let kurs of studiengang.courses) {


    if (kurs.gibKursID() === kursId)
      return kurs
  }
  return undefined;
}

function holeAlleStudiengaenge() {

  let array = [];

  for (let studiengan of lehrangebot) {

    array.push(studiengan);
  }

  return array;
}

function erstelleSemesterplan(name, semester, jahr, studiengangId, kurse) {

  let sm = new Semesterplan(name, semester, jahr, studiengangId, kurse);

  semetserplan.push(sm);


}

function ermittleSemesterplanZuId(id) { //Semesterplan

  for (element of semetserplan) {

    if (element.gibSemesterplanId() === id)
      return element
  }

  return undefined;

}

const gruppiereNach = (array, eigenschaft) =>
  array.reduce((ergebnis, element) => {
    if (!ergebnis[element[eigenschaft]]) {
      ergebnis[element[eigenschaft]] = [];
    }
    ergebnis[element[eigenschaft]].push(element);
    return ergebnis;
  }, {});

function holePlaeneGruppiertNachSemester() {

  return gruppiereNach(semetserplan, "semester");

}

function holePlaeneGruppiertNachStudiengang() {

  return gruppiereNach(semetserplan, "studiengang")
}

module.exports = {

  lehrangebot: lehrangebot,
  semetserplan: semetserplan,
  initialisiereLehrangebot: initialisiereLehrangebot,
  ermittleStudiengangZuId: ermittleStudiengangZuId,
  ermittleKursZuStudiengangUndId: ermittleKursZuStudiengangUndId,
  holeAlleStudiengaenge: holeAlleStudiengaenge,
  erstelleSemesterplan: erstelleSemesterplan,
  ermittleSemesterplanZuId: ermittleSemesterplanZuId,
  holePlaeneGruppiertNachSemester: holePlaeneGruppiertNachSemester,
  holePlaeneGruppiertNachStudiengang: holePlaeneGruppiertNachStudiengang


}
