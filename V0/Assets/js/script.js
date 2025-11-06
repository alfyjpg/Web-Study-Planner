{
    // const getViewportWidth = () => window.innerWidth ||
    // document.documentElement.clientWidth;

    // console.log(`Die Viewport-Breite beträgt: ${getViewportWidth()} Pixel.`);
}


function Lehrperson(id, nachname) {

    this.id = id;
    this.nachname = nachname;

}


function Termin(beginn, dauer, wochentag, raum) {

    this.beginn = beginn;
    this.dauer = dauer;
    this.wochentag = wochentag;
    this.raum = raum;
}

class Kurs {


    #id;
    constructor(modulid, name, typ, studiengang, semester, gruppenbuchstabe, lehrperson, termin) {


        this.modulid = modulid;
        this.name = name;
        this.studiengang = studiengang;
        this.semester = semester;
        this.gruppenbuchstabe = gruppenbuchstabe;
        this.termin = termin;
        this.lehrperson = lehrperson;

        this.#id = `${this.modulid}  ${this.termin.wochentag}  ${this.termin.beginn} ${this.termin.dauer}`;

        if (this.isValiderTyp(typ)) {
            this.typ = typ;

        }
        else
            throw new Error("This Typ ist keiner Validertyp")

    }


    isValiderTyp(typ) {


        let Kurstyp = ["V", "Ü", "P", "ÜPP", "SV", "T", "S", "Org"];

        for (let element of Kurstyp) {
            if (typ === element) {
                return true;

            }

        }
        return false;
    };


    gibKursID() {

        return this.#id;
    }

    anzahlderStuden() {

        return this.termin.dauer;
    }

}


function Studiengang(id, name, kurs) {
    this.name = name;
    this.id = id;

    this.courses = kurs;

    this.addCourses = function (kurs) {

        this.courses.push(kurs);
    }

    this.getKursByID = function (id) {


        for (let element of this.courses) {

            if (element.gibKursID() === id)
                return element;
        }
        return undefined;
    }

    this.getAnzahlKurse = function () {

        return this.courses.length;
    }

    this.getAnzahlStunden = function () {

        let dauer = 0;
        for (let element of this.courses) {

            dauer += element.anzahlderStuden();
        }

    }



}
class Semesterplan {

    static #hd = 0;
    #semesterplanID;
    constructor(name, semester, studiengang, kurs) {

        this.#semesterplanID = Semesterplan.#hd;
        this.name = name;
        this.semester = semester;
        this.studiengang = studiengang;

        this.courses = [];

    }

    addCourses(kurs) {

        this.courses.push(...kurs);



    }

    getAnzahlKurse() {

        return this.courses.length;
    }

    getAnzahlStunden() {

        let dauer = 0;
        for (let element of this.courses) {

            dauer += element.anzahlderStuden();
        }

        return dauer;
    }

}



let kurs1 = new Kurs(
    "46990",
    "BWL-Anwendungen",
    "P",
    "WFPB",
    "SS 22",
    "A-H",
    new Lehrperson("KG", "Kunau"),
    new Termin(3, 2, "Mon", "B.2.21")
);
let kurs2 = new Kurs(
    "46812",
    "Datenbanken 2",
    "V",
    "INPBPI",
    "SS 22",
    "A-P",
    new Lehrperson("SZ", "Saatz"),
    new Termin(3, 2, "Tue", "Online")
);
let kurs3 = new Kurs(
    "46834",
    "Künstliche Intelligenz",
    "V",
    "INPBPI",
    "SS 22",
    "A-P",
    new Lehrperson("BA", "Bab"),
    new Termin(5, 2, "Tue", "Online")
);

let kurse = [kurs1, kurs2, kurs3];

kurse.sort((kurs1, kurs2) => kurs1.modulId - kurs2.modulId);

let studiengang = new Studiengang("WIPB", "Wirtschaftsinf. BPO 2018", kurse);


let semesterplan1 = new Semesterplan("Mein Plan 1", "SS 22", "WIPB");
semesterplan1.addCourses(kurse);

let semesterplan2 = new Semesterplan("Mein Plan 2", "SS 22", "INPBPI");
semesterplan2.addCourses([kurs1, kurs2]);

let semesterplan3 = new Semesterplan("Mein Plan 3", "WS 21/22", "INPBPI");
semesterplan3.addCourses([kurs3]);

let plaene = [semesterplan1, semesterplan2, semesterplan3];




let output = `${studiengang.name} (${studiengang.id}):\n`

for (let element of studiengang.courses) {


    output += `${element.gibKursID()} ${element.name} \n`
}

console.log(output);





output = `${semesterplan1.name} (${semesterplan1.semester}):\n`;

for (let element of semesterplan1.courses) {
    output += `${element.gibKursID()} ${element.name} \n`
}

console.log(output);


output = `${semesterplan2.name} (${semesterplan2.semester}):\n`;

for (let element of semesterplan2.courses) {
    output += `${element.gibKursID()} ${element.name} \n`
}

console.log(output);


output = `${semesterplan3.name} (${semesterplan3.semester}):\n`;

for (let element of semesterplan3.courses) {
    output += `${element.gibKursID()} ${element.name} \n`
}

console.log(output);
