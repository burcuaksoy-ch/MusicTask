
const artistName = document.querySelector('.artist_name');
const search = document.querySelector('.button');
const songName = document.querySelector('.songName');
const page = document.querySelector('.page');
const list = document.querySelector('#song-list');
const cardInfo = document.querySelector('#cardInfo');

async function getUser() {
    list.innerHTML ='';
    const search = artistName.value
    const limit = 5;
    const offset = (page.value - 1) * limit;
    const apiUrl = `https://musicbrainz.org/ws/2/recording?limit=${limit}&offset=${offset}&fmt=json&query=${search}`
    const response = await fetch(apiUrl);

    /*const data = await response.json();
     data.recordings.map((recording) => {
        const row = document.createElement('li');
        row.innerHTML= recording.title;
        list.appendChild(row);
        const rowALbum = document.createElement('li');
        rowALbum.innerHTML= recording.releases[0].title;
        list.appendChild(rowALbum);
        
    });*/


        const data = await response.json();
        cardInfo.innerHTML = data.recordings.map(recording => `
        <div class="card"> 
        <h3>${recording.releases[0].title}</h2>
        <h4>${recording.title}</h4>
    </div>
`).join("");


   
    
}




