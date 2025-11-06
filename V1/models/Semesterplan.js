class Semesterplan {

    static #hd = 0;
    #semesterplanID;
    constructor(name, semester, studiengang, kurs) {

        this.#semesterplanID = Semesterplan.#hd;
        this.name = name;
        this.semester = semester;
        this.studiengang = studiengang;

        this.courses = kurs;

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

    gibSemesterplanId() {
        return this.#semesterplanID;
    }

}

module.exports = Semesterplan;