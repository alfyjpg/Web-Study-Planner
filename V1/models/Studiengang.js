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

module.exports = Studiengang;