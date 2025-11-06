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

module.exports = Kurs;