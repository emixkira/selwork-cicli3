let scelta;


do {


    scelta = prompt(
        "Scegli una bevanda:\n1 - Acqua\n2 - Coca Cola\n3 - Birra"
    );


    scelta = scelta.toLowerCase();


} while (

    scelta != "1" &&
    scelta != "2" &&
    scelta != "3" &&
    scelta != "acqua" &&
    scelta != "coca cola" &&
    scelta != "birra"

);

switch (scelta) {


    case "1":
    case "acqua":

        console.log("È stata selezionata l'acqua");

        break;



    case "2":
    case "coca cola":

        console.log("È stata selezionata coca cola");

        break;



    case "3":
    case "birra":

        console.log("È stata selezionata birra");

        break;


}