let superhero = ""; //To store it as a public variable

//fetch
const load_with_fetch = () => {
    fetch('https://128.compsci.cc/json/superheroes.json').
    then(response => response.json()).
    then((json) => {
        superhero = json; //make it public
    });
}
load_with_fetch();

//Display All Heroes
        document.querySelector("#all").addEventListener("click", displayAll = () => {

//Table heads
            document.querySelector("#display").innerHTML = `
            <table id = "mytable" class = "table table-striped-columns">
                <tr class = "text-center">
                    <th>Superhero</th>
                    <th>Publisher</th>
                    <th>Alter Ego</th>
                    <th>First Appearance</th>
                    <th>Character</th>
                </tr>
            </table>
            `;
//For loop to print each hero row
            for (let i = 0; i < superhero.length; i++){
                document.querySelector("#mytable").innerHTML += `
                <tr class = "text-center">    
                    <td>${superhero[i].superhero}</td>
                    <td>${superhero[i].publisher}</td>
                    <td>${superhero[i].alter_ego}</td>
                    <td>${superhero[i].first_appearance}</td>
                    <td>${superhero[i].characters}</td>
                </tr>
                `;
            }
        });

// Display DC
        document.querySelector("#DC").addEventListener("click", displayDC = () => {
                document.querySelector("#display").innerHTML = `
                <table id = "mytable" class = "table table-striped-columns">
                    <tr class = "text-center">
                        <th>Superhero</th>
                        <th>Publisher</th>
                        <th>Alter Ego</th>
                        <th>First Appearance</th>
                        <th>Character</th>
                    </tr>
                </table>
                `;
//Filter out DC
                let showDC = (dc) =>{
                    if(dc.publisher == "DC Comics"){ //If the publisher != DC Comics
                        return true;   
                    }
                    else{
                        return false;
                    }
                }
                let dcHeores = superhero.filter(showDC);

                for (let i = 0; i < dcHeores.length; i++){
                document.querySelector("#mytable").innerHTML += `
                <tr class = "text-center">    
                    <td>${dcHeores[i].superhero}</td>
                    <td>${dcHeores[i].publisher}</td>
                    <td>${dcHeores[i].alter_ego}</td>
                    <td>${dcHeores[i].first_appearance}</td>
                    <td>${dcHeores[i].characters}</td>
                </tr>
                `;
            }

        });

// Display Marvel
        document.querySelector("#marvel").addEventListener("click", displayMarvel = () => {
                document.querySelector("#display").innerHTML = `
                <table id = "mytable" class = "table table-striped-columns">
                    <tr class = "text-center">
                        <th>Superhero</th>
                        <th>Publisher</th>
                        <th>Alter Ego</th>
                        <th>First Appearance</th>
                        <th>Character</th>
                    </tr>
                </table>
                `;
//Filter Marvel
                let showDC = (marvel) =>{
                    if(marvel.publisher == "Marvel Comics"){
                        return true;  
                    }
                    else{
                        return false;
                    }
                }
                let mHeores = superhero.filter(showDC);

                for (let i = 0; i < mHeores.length; i++){
                document.querySelector("#mytable").innerHTML += `
                <tr class = "text-center">    
                    <td>${mHeores[i].superhero}</td>
                    <td>${mHeores[i].publisher}</td>
                    <td>${mHeores[i].alter_ego}</td>
                    <td>${mHeores[i].first_appearance}</td>
                    <td>${mHeores[i].characters}</td>
                </tr>
                `;
            }

        });

