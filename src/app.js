/*
* File: app.js
* Author: Szász Benedek
* Copyright: 2026, Szász Benedek
* Group: Szoft I N
* Date: 2026-04-29
* Github: https://github.com/BenedekSzasz/
* Licenc: MIT
*/

import * as bootstrap from 'bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css'
import './style.css'

const albumList = [
  { eloado: 'Pink Floyd', cim: 'The Dark Side of the Moon', ev: 1973, mufaj: 'Progressive Rock', hossz: 43 },
  { eloado: 'Michael Jackson', cim: 'Thriller', ev: 1982, mufaj: 'Pop', hossz: 42 },
  { eloado: 'Miles Davis', cim: 'Kind of Blue', ev: 1959, mufaj: 'Jazz', hossz: 45 },
  { eloado: 'The Beatles', cim: 'Abbey Road', ev: 1969, mufaj: 'Rock', hossz: 47 },
  { eloado: 'Queen', cim: 'A Night at the Opera', ev: 1975, mufaj: 'Rock', hossz: 43 },
  { eloado: 'Adele', cim: '21', ev: 2011, mufaj: 'Pop', hossz: 48 },
  { eloado: 'Kendrick Lamar', cim: 'To Pimp a Butterfly', ev: 2015, mufaj: 'Hip Hop', hossz: 79 },
  { eloado: 'Led Zeppelin', cim: 'Led Zeppelin IV', ev: 1971, mufaj: 'Hard Rock', hossz: 42 }
]

const doc = {
    tbody: document.querySelector('#tbody'),
    totalLength: document.querySelector('#totalLength')
}

function render(albumList) {
    var rows = "";
    for (const album of albumList) {
        console.log(album.eloado);
        var text = "";
        if (album.hossz > 50){
            text = "Dupla album";
        }
        var row = `
            <tr>
                <td>${album.eloado} <span class="badge text-bg-danger">${text}</span></td>
                <td>${album.cim}</td>
                <td>${album.ev}</td>
                <td>${album.mufaj}</td>
                <td>${album.hossz}</td>
            </tr>
        `;
        rows += row;
    }
    doc.tbody.innerHTML += rows;
}

function totalLength(albumList){
    let count = 0;
    for (let album of albumList){
        count += album.hossz;
    }
    console.log("count: "+count);
    let msg = "Összes hossz: ";
    doc.totalLength.textContent = msg + count;
}


render(albumList);
render(totalLength(albumList));