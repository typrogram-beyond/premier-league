

function getData() {
    var myHeaders = new Headers();

    myHeaders.append("x-rapidapi-key", "ask-your-tech-lead");
    myHeaders.append("x-rapidapi-host", "v3.football.api-sports.io");

    var requestOptions = {
        method: 'GET',
        headers: myHeaders,
        redirect: 'follow'
    };

    fetch("https://v3.football.api-sports.io/standings?league=39&season=2023", requestOptions)
        .then(response => response.json())
        .then(result => {
          // This is where you populate the html elements and
          // element attributes with values from the result;
        })
        .catch(error => console.log('error', error));
}