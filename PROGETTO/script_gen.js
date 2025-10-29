
// funzione che prende i dati da Marvel API
function getFromMarvel(url, query = "") {

    var MD5 = function (d) { var r = M(V(Y(X(d), 8 * d.length))); return r.toLowerCase() }; function M(d) { for (var _, m = "0123456789ABCDEF", f = "", r = 0; r < d.length; r++)_ = d.charCodeAt(r), f += m.charAt(_ >>> 4 & 15) + m.charAt(15 & _); return f } function X(d) { for (var _ = Array(d.length >> 2), m = 0; m < _.length; m++)_[m] = 0; for (m = 0; m < 8 * d.length; m += 8)_[m >> 5] |= (255 & d.charCodeAt(m / 8)) << m % 32; return _ } function V(d) { for (var _ = "", m = 0; m < 32 * d.length; m += 8)_ += String.fromCharCode(d[m >> 5] >>> m % 32 & 255); return _ } function Y(d, _) { d[_ >> 5] |= 128 << _ % 32, d[14 + (_ + 64 >>> 9 << 4)] = _; for (var m = 1732584193, f = -271733879, r = -1732584194, i = 271733878, n = 0; n < d.length; n += 16) { var h = m, t = f, g = r, e = i; f = md5_ii(f = md5_ii(f = md5_ii(f = md5_ii(f = md5_hh(f = md5_hh(f = md5_hh(f = md5_hh(f = md5_gg(f = md5_gg(f = md5_gg(f = md5_gg(f = md5_ff(f = md5_ff(f = md5_ff(f = md5_ff(f, r = md5_ff(r, i = md5_ff(i, m = md5_ff(m, f, r, i, d[n + 0], 7, -680876936), f, r, d[n + 1], 12, -389564586), m, f, d[n + 2], 17, 606105819), i, m, d[n + 3], 22, -1044525330), r = md5_ff(r, i = md5_ff(i, m = md5_ff(m, f, r, i, d[n + 4], 7, -176418897), f, r, d[n + 5], 12, 1200080426), m, f, d[n + 6], 17, -1473231341), i, m, d[n + 7], 22, -45705983), r = md5_ff(r, i = md5_ff(i, m = md5_ff(m, f, r, i, d[n + 8], 7, 1770035416), f, r, d[n + 9], 12, -1958414417), m, f, d[n + 10], 17, -42063), i, m, d[n + 11], 22, -1990404162), r = md5_ff(r, i = md5_ff(i, m = md5_ff(m, f, r, i, d[n + 12], 7, 1804603682), f, r, d[n + 13], 12, -40341101), m, f, d[n + 14], 17, -1502002290), i, m, d[n + 15], 22, 1236535329), r = md5_gg(r, i = md5_gg(i, m = md5_gg(m, f, r, i, d[n + 1], 5, -165796510), f, r, d[n + 6], 9, -1069501632), m, f, d[n + 11], 14, 643717713), i, m, d[n + 0], 20, -373897302), r = md5_gg(r, i = md5_gg(i, m = md5_gg(m, f, r, i, d[n + 5], 5, -701558691), f, r, d[n + 10], 9, 38016083), m, f, d[n + 15], 14, -660478335), i, m, d[n + 4], 20, -405537848), r = md5_gg(r, i = md5_gg(i, m = md5_gg(m, f, r, i, d[n + 9], 5, 568446438), f, r, d[n + 14], 9, -1019803690), m, f, d[n + 3], 14, -187363961), i, m, d[n + 8], 20, 1163531501), r = md5_gg(r, i = md5_gg(i, m = md5_gg(m, f, r, i, d[n + 13], 5, -1444681467), f, r, d[n + 2], 9, -51403784), m, f, d[n + 7], 14, 1735328473), i, m, d[n + 12], 20, -1926607734), r = md5_hh(r, i = md5_hh(i, m = md5_hh(m, f, r, i, d[n + 5], 4, -378558), f, r, d[n + 8], 11, -2022574463), m, f, d[n + 11], 16, 1839030562), i, m, d[n + 14], 23, -35309556), r = md5_hh(r, i = md5_hh(i, m = md5_hh(m, f, r, i, d[n + 1], 4, -1530992060), f, r, d[n + 4], 11, 1272893353), m, f, d[n + 7], 16, -155497632), i, m, d[n + 10], 23, -1094730640), r = md5_hh(r, i = md5_hh(i, m = md5_hh(m, f, r, i, d[n + 13], 4, 681279174), f, r, d[n + 0], 11, -358537222), m, f, d[n + 3], 16, -722521979), i, m, d[n + 6], 23, 76029189), r = md5_hh(r, i = md5_hh(i, m = md5_hh(m, f, r, i, d[n + 9], 4, -640364487), f, r, d[n + 12], 11, -421815835), m, f, d[n + 15], 16, 530742520), i, m, d[n + 2], 23, -995338651), r = md5_ii(r, i = md5_ii(i, m = md5_ii(m, f, r, i, d[n + 0], 6, -198630844), f, r, d[n + 7], 10, 1126891415), m, f, d[n + 14], 15, -1416354905), i, m, d[n + 5], 21, -57434055), r = md5_ii(r, i = md5_ii(i, m = md5_ii(m, f, r, i, d[n + 12], 6, 1700485571), f, r, d[n + 3], 10, -1894986606), m, f, d[n + 10], 15, -1051523), i, m, d[n + 1], 21, -2054922799), r = md5_ii(r, i = md5_ii(i, m = md5_ii(m, f, r, i, d[n + 8], 6, 1873313359), f, r, d[n + 15], 10, -30611744), m, f, d[n + 6], 15, -1560198380), i, m, d[n + 13], 21, 1309151649), r = md5_ii(r, i = md5_ii(i, m = md5_ii(m, f, r, i, d[n + 4], 6, -145523070), f, r, d[n + 11], 10, -1120210379), m, f, d[n + 2], 15, 718787259), i, m, d[n + 9], 21, -343485551), m = safe_add(m, h), f = safe_add(f, t), r = safe_add(r, g), i = safe_add(i, e) } return Array(m, f, r, i) } function md5_cmn(d, _, m, f, r, i) { return safe_add(bit_rol(safe_add(safe_add(_, d), safe_add(f, i)), r), m) } function md5_ff(d, _, m, f, r, i, n) { return md5_cmn(_ & m | ~_ & f, d, _, r, i, n) } function md5_gg(d, _, m, f, r, i, n) { return md5_cmn(_ & f | m & ~f, d, _, r, i, n) } function md5_hh(d, _, m, f, r, i, n) { return md5_cmn(_ ^ m ^ f, d, _, r, i, n) } function md5_ii(d, _, m, f, r, i, n) { return md5_cmn(m ^ (_ | ~f), d, _, r, i, n) } function safe_add(d, _) { var m = (65535 & d) + (65535 & _); return (d >> 16) + (_ >> 16) + (m >> 16) << 16 | 65535 & m } function bit_rol(d, _) { return d << _ | d >>> 32 - _ }
   
    var timestamp = Date.now();
    var publicApiKey = "8e184b93bcb3a7a3a539d493f91df95c"
    var privateApiKey = "7cc421e86b58d1ad364999bd646cfa5864b4019a"

    var parameters = `ts=${timestamp}&apikey=${publicApiKey}&hash=${MD5(timestamp + privateApiKey + publicApiKey)}&`

    return fetch(`http://gateway.marvel.com/v1/${url}?${parameters}${query}`)
        .then(response => response.json())
        .catch(error => console.log('error', error));
}


// secondo metodo per prendere i dati da Marvel API che serve per gli scambi di carte tra i due utenti 
function getFromMarvel2(url, query = "") {

    var MD5 = function (d) { var r = M(V(Y(X(d), 8 * d.length))); return r.toLowerCase() }; function M(d) { for (var _, m = "0123456789ABCDEF", f = "", r = 0; r < d.length; r++)_ = d.charCodeAt(r), f += m.charAt(_ >>> 4 & 15) + m.charAt(15 & _); return f } function X(d) { for (var _ = Array(d.length >> 2), m = 0; m < _.length; m++)_[m] = 0; for (m = 0; m < 8 * d.length; m += 8)_[m >> 5] |= (255 & d.charCodeAt(m / 8)) << m % 32; return _ } function V(d) { for (var _ = "", m = 0; m < 32 * d.length; m += 8)_ += String.fromCharCode(d[m >> 5] >>> m % 32 & 255); return _ } function Y(d, _) { d[_ >> 5] |= 128 << _ % 32, d[14 + (_ + 64 >>> 9 << 4)] = _; for (var m = 1732584193, f = -271733879, r = -1732584194, i = 271733878, n = 0; n < d.length; n += 16) { var h = m, t = f, g = r, e = i; f = md5_ii(f = md5_ii(f = md5_ii(f = md5_ii(f = md5_hh(f = md5_hh(f = md5_hh(f = md5_hh(f = md5_gg(f = md5_gg(f = md5_gg(f = md5_gg(f = md5_ff(f = md5_ff(f = md5_ff(f = md5_ff(f, r = md5_ff(r, i = md5_ff(i, m = md5_ff(m, f, r, i, d[n + 0], 7, -680876936), f, r, d[n + 1], 12, -389564586), m, f, d[n + 2], 17, 606105819), i, m, d[n + 3], 22, -1044525330), r = md5_ff(r, i = md5_ff(i, m = md5_ff(m, f, r, i, d[n + 4], 7, -176418897), f, r, d[n + 5], 12, 1200080426), m, f, d[n + 6], 17, -1473231341), i, m, d[n + 7], 22, -45705983), r = md5_ff(r, i = md5_ff(i, m = md5_ff(m, f, r, i, d[n + 8], 7, 1770035416), f, r, d[n + 9], 12, -1958414417), m, f, d[n + 10], 17, -42063), i, m, d[n + 11], 22, -1990404162), r = md5_ff(r, i = md5_ff(i, m = md5_ff(m, f, r, i, d[n + 12], 7, 1804603682), f, r, d[n + 13], 12, -40341101), m, f, d[n + 14], 17, -1502002290), i, m, d[n + 15], 22, 1236535329), r = md5_gg(r, i = md5_gg(i, m = md5_gg(m, f, r, i, d[n + 1], 5, -165796510), f, r, d[n + 6], 9, -1069501632), m, f, d[n + 11], 14, 643717713), i, m, d[n + 0], 20, -373897302), r = md5_gg(r, i = md5_gg(i, m = md5_gg(m, f, r, i, d[n + 5], 5, -701558691), f, r, d[n + 10], 9, 38016083), m, f, d[n + 15], 14, -660478335), i, m, d[n + 4], 20, -405537848), r = md5_gg(r, i = md5_gg(i, m = md5_gg(m, f, r, i, d[n + 9], 5, 568446438), f, r, d[n + 14], 9, -1019803690), m, f, d[n + 3], 14, -187363961), i, m, d[n + 8], 20, 1163531501), r = md5_gg(r, i = md5_gg(i, m = md5_gg(m, f, r, i, d[n + 13], 5, -1444681467), f, r, d[n + 2], 9, -51403784), m, f, d[n + 7], 14, 1735328473), i, m, d[n + 12], 20, -1926607734), r = md5_hh(r, i = md5_hh(i, m = md5_hh(m, f, r, i, d[n + 5], 4, -378558), f, r, d[n + 8], 11, -2022574463), m, f, d[n + 11], 16, 1839030562), i, m, d[n + 14], 23, -35309556), r = md5_hh(r, i = md5_hh(i, m = md5_hh(m, f, r, i, d[n + 1], 4, -1530992060), f, r, d[n + 4], 11, 1272893353), m, f, d[n + 7], 16, -155497632), i, m, d[n + 10], 23, -1094730640), r = md5_hh(r, i = md5_hh(i, m = md5_hh(m, f, r, i, d[n + 13], 4, 681279174), f, r, d[n + 0], 11, -358537222), m, f, d[n + 3], 16, -722521979), i, m, d[n + 6], 23, 76029189), r = md5_hh(r, i = md5_hh(i, m = md5_hh(m, f, r, i, d[n + 9], 4, -640364487), f, r, d[n + 12], 11, -421815835), m, f, d[n + 15], 16, 530742520), i, m, d[n + 2], 23, -995338651), r = md5_ii(r, i = md5_ii(i, m = md5_ii(m, f, r, i, d[n + 0], 6, -198630844), f, r, d[n + 7], 10, 1126891415), m, f, d[n + 14], 15, -1416354905), i, m, d[n + 5], 21, -57434055), r = md5_ii(r, i = md5_ii(i, m = md5_ii(m, f, r, i, d[n + 12], 6, 1700485571), f, r, d[n + 3], 10, -1894986606), m, f, d[n + 10], 15, -1051523), i, m, d[n + 1], 21, -2054922799), r = md5_ii(r, i = md5_ii(i, m = md5_ii(m, f, r, i, d[n + 8], 6, 1873313359), f, r, d[n + 15], 10, -30611744), m, f, d[n + 6], 15, -1560198380), i, m, d[n + 13], 21, 1309151649), r = md5_ii(r, i = md5_ii(i, m = md5_ii(m, f, r, i, d[n + 4], 6, -145523070), f, r, d[n + 11], 10, -1120210379), m, f, d[n + 2], 15, 718787259), i, m, d[n + 9], 21, -343485551), m = safe_add(m, h), f = safe_add(f, t), r = safe_add(r, g), i = safe_add(i, e) } return Array(m, f, r, i) } function md5_cmn(d, _, m, f, r, i) { return safe_add(bit_rol(safe_add(safe_add(_, d), safe_add(f, i)), r), m) } function md5_ff(d, _, m, f, r, i, n) { return md5_cmn(_ & m | ~_ & f, d, _, r, i, n) } function md5_gg(d, _, m, f, r, i, n) { return md5_cmn(_ & f | m & ~f, d, _, r, i, n) } function md5_hh(d, _, m, f, r, i, n) { return md5_cmn(_ ^ m ^ f, d, _, r, i, n) } function md5_ii(d, _, m, f, r, i, n) { return md5_cmn(m ^ (_ | ~f), d, _, r, i, n) } function safe_add(d, _) { var m = (65535 & d) + (65535 & _); return (d >> 16) + (_ >> 16) + (m >> 16) << 16 | 65535 & m } function bit_rol(d, _) { return d << _ | d >>> 32 - _ }
   
    var timestamp = Date.now();

    var publicApiKey = "eb57451d3e3394a6b9045cf900ca4673"
    var privateApiKey = "cf5c9d582f41097d173785a0728422ff8a96250e"

    var parameters = `ts=${timestamp}&apikey=${publicApiKey}&hash=${MD5(timestamp + privateApiKey + publicApiKey)}&`

    return fetch(`http://gateway.marvel.com/v1/${url}?${parameters}${query}`)
        .then(response => response.json())
        .catch(error => console.log('error', error));
}


// funzione che mi da un numero random tra min e max
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


//funzione prende il valore key che rappresenta la chiave del local storage e ritorna l'oggetto corrispondente

function read_object_from_local_storage(key) {
    var item = window.localStorage.getItem(key) // prende l'oggetto dal local storage 
    return JSON.parse(item) // ritorna l'oggetto in formato JSON 
}

//funzione che prende due parametri : l'oggetto che si desidera salvare nel local storage e la chiave che rappresenta la chiave associata del local storage

function write_object_to_local_storage(obj, key) {
    var item = JSON.stringify(obj)  // prende l'oggetto e lo trasforma in formato JSON 
    window.localStorage.setItem(key, item); // imposto nel local storage l'oggetto con la chiave associata 
}


// controlla se l'immagine è disponibile
function controllo_img_super(img_Path) {
    if (img_Path == "http://i.annihil.us/u/prod/marvel/i/mg/b/40/image_not_available" || img_Path == "http://i.annihil.us/u/prod/marvel/i/mg/f/60/4c002e0305708") return false;
    return true
}

//CARTE.HTML

// funzione che mi da il numero di pagina dalla url

function get_Page_From_Url(url_Search_String) {

    const urlParams = new URLSearchParams(url_Search_String); // qui creo un oggetto URLSearchParams che mi permette di prendere i parametri dalla url 
    var params = urlParams.get('page'); // qui prendo il parametro page dalla url 
    if (params == null) params = 1; // se il parametro page è null allora la pagina è 1
    return params;
    
}


// funzione che mi mostra le carte dei supereroi
function mostra_card() {

    var page = get_Page_From_Url(window.location.search)
    if (page == 1) page = 0;

    getFromMarvel('public/characters', 'offset=' + page * 30).then(result => {

        var cont = document.getElementById("cards_Cont");
        cont.classList.add("main");
        cont.innerHTML = ""

        var cod = "<ul class='cards row'>"; 
        var count = 0;

        for (i = 0; i < result.data.results.length; i++) { 

            if ((controllo_img_super(result.data.results[i].thumbnail.path))) {
                count++;
                
                cod += `<li class='cards_item col-3'>`;

                if (result.data.results[i].description != "") {
                    cod += `
                    <div class='card'>
                        <div class='card_image'>
                            <img src='${result.data.results[i].thumbnail.path}.${result.data.results[i].thumbnail.extension}' class='img_Cards'>
                        </div>
                        <div class='card_content d-flex flex-column'>
                            <h2 class='card_title'>${result.data.results[i].name}</h2>
                            <p class='card_text description'>${result.data.results[i].description}</p>   
                        </div>
                        <div class='d-grid gap-2 align-items-end'>
                            <a type='button' class='btn btn-primary' data-bs-toggle='modal' data-bs-target='#exampleModal' onclick='view_Info("${result.data.results[i].id}", "${result.data.results[i].name}")'>Scopri di più <i class="fas fa-info-circle ms-2"></i></a>
                        </div>
                    </div>
                    </li>`;
                } else {
                    cod += `
                    <div class='card'>
                        <div class='card_image'>
                            <img src='${result.data.results[i].thumbnail.path}.${result.data.results[i].thumbnail.extension}' class='img_Cards'>
                        </div>
                        <div class='card_content d-flex flex-column'>
                            <h2 class='card_title'>${result.data.results[i].name}</h2>
                            <p class='card_text'>${result.data.results[i].name} in questo momento non ha la descrizione, ci stiamo lavorando </p>  
                        </div>
                        <div class='d-grid gap-2 align-items-end''>
                            <a type='button' class='btn btn-primary' data-bs-toggle='modal' data-bs-target='#exampleModal' onclick='view_Info("${result.data.results[i].id}", "${result.data.results[i].name}")'>Scopri di più <i class="fas fa-info-circle ms-2"></i></a>
                        </div>
                    </div>
                    </li>`;
                }

                if (count == 20) break; 
            }

        }

        cod += "</ul>"

        cont.innerHTML += cod;
    });
}

// funzione che mi mostra le serie, gli eventi e i comics di un supereroe in una modale
// sia in carte.html che in album.html

function view_Info(id,name) {
    
    document.getElementById("exampleModalLabel").innerHTML = "";
    document.getElementById("exampleModalLabel").innerHTML += name;

    var series = document.getElementById("series");
    series.innerHTML = "";
    getFromMarvel('public/characters', 'id=' + id).then(result => {
        if (result.data.results[0].series.items.length == 0) {
            series.innerHTML += name + " non è presente in nessuna serie <br>";
        }
        for (i = 0; i < result.data.results[0].series.items.length; i++) {
            series.innerHTML += result.data.results[0].series.items[i].name + "<br>";
        }
    });
    
    var events = document.getElementById("events");
    events.innerHTML = "";
    getFromMarvel('public/characters','id='+id).then(result => {
        if (result.data.results[0].events.items.length == 0) {
            events.innerHTML += name + " non è presente in nessun evento<br>";
        }
        for (i = 0; i < result.data.results[0].events.items.length; i ++) {
            events.innerHTML += result.data.results[0].events.items[i].name + "<br>";
        }
    });

    var comics = document.getElementById("comics");
    comics.innerHTML = "";
    getFromMarvel('public/characters', 'id=' + id).then(result => {
        if (result.data.results[0].comics.items.length == 0) {
            comics.innerHTML += name + " non è presente in nessun comics<br>";
        }
        for (i = 0; i < result.data.results[0].comics.items.length; i++) {
            comics.innerHTML += result.data.results[0].comics.items[i].name + "<br>";
        }
    });
}




// funzione che ti fa andare alla pagina succesiva  (0-77)
function next_Page() {
    var page = get_Page_From_Url(window.location.search);
    if (page == 77) {
        return;
    }
    page++;
    window.location.href = "carte.html?page=" + page;
}

// funzione che ti fa andare alla pagina indietro 
function previous_Page() {
    var page = get_Page_From_Url(window.location.search);
    if (page != 1) {
        page--;
        window.location.href = "carte.html?page=" + page;
    }
}

// funzione che mi fa cercare un supereroe per nome tramite la barra di ricerca e mostra la carta del supereroe cercato
function cerca_SuperHero() {

    var SH = document.getElementById("searched_SuperHero").value;
    if (SH == "") {
        return;
    }

    getFromMarvel('public/characters', 'nameStartsWith=' + SH).then(result => {

        if (result.data.count != 0) {
            var cont = document.getElementById("cards_Cont");
            cont.classList.add("main");
            cont.innerHTML = "";
            var cod = "<ul class='cards row'>"; 

            for (i = 0; i < result.data.results.length; i++) {

                if (controllo_img_super(result.data.results[i].thumbnail.path)) {
                    if (result.data.results[i].description != "") {
                    
                    
                        cod += `
                        <li class='cards_item col-3'>  
                            <div class='card'>
                                <div class='card_image'>
                                    <img src='${result.data.results[i].thumbnail.path}.${result.data.results[i].thumbnail.extension}' class='img_Cards'>
                                </div>
                                <div class='card_content d-flex flex-column'>
                                    <h2 class='card_title'>${result.data.results[i].name}</h2>
                                    <p class='card_text description'>${result.data.results[i].description}</p>   </div>
                                    <div class='d-grid gap-2 align-items-end'>
                                        <a type='button' class='btn btn-primary' data-bs-toggle='modal' data-bs-target='#exampleModal' onclick='view_Info("${result.data.results[i].id}", "${result.data.results[i].name}")'>Scopri di più <i class="fas fa-info-circle ms-2"></i></a>
                                    </div>
                               </div>
                        </li>`;
                    
                    
                    
                    } else {
                     
                        cod += `
                        <li class='cards_item col-3'>  
                            <div class='card'>
                                <div class='card_image'>
                                    <img src='${result.data.results[i].thumbnail.path}.${result.data.results[i].thumbnail.extension}' class='img_Cards'>
                                </div>
                                <div class='card_content d-flex flex-column'>
                                    <h2 class='card_title'>${result.data.results[i].name}</h2>
                                    <p class='card_text'>${result.data.results[i].name} in questo momento non ha la descrizione, ci stiamo lavorando </p>  </div>
                                    <div class='d-grid gap-2 align-items-end''>
                                        <a type='button' class='btn btn-primary' data-bs-toggle='modal' data-bs-target='#exampleModal' onclick='view_Info("${result.data.results[i].id}", "${result.data.results[i].name}")'>  Scopri di più <i class="fas fa-info-circle ms-2"></i></a>
                                    </div>
                               </div>
                        </li>`;
                       
    
                    }
                 
               

               
               
                }
            }

            cod += "</ul>";
            cont.innerHTML += cod;

        } else {
            var cont = document.getElementById("cards_Cont");
            cont.classList.add("container");
            cont.style.marginTop = "1%";
            cont.innerHTML = "";
            var cod = "<div class='alert alert-danger text-center' role='alert'><b>il nome che hai scritto non corrisponde a nessun SuperEroe esistente </b></div>";
            cont.innerHTML += cod;
        }
        document.getElementById("switch").innerHTML = "<div class='text-center'><a href='carte.html'><button class='btn btn-dark'>ritorna alla pagina generale</button></a></div><br>";

    });
}

//ACCOUNT.HTML / MODIFICHE.HTML

//funzione imposta il nuovo supereroe preferito dell'utente e lo salva nel local storage
function aggiungi_nuovo_eroe_prefe(new_Fav_Hero) {
    
    var new_Fav_Hero = nome_Fav // prende il nome del supereroe preferito 
    document.getElementById('new_Fav').remove(); // rimuove il bottone per cambiare l'eroe preferito 

    var pre_Cont_Local = read_object_from_local_storage("users");

    var cont_Local = pre_Cont_Local.filter(function (us) { 
        return us.nome !== nomeUtente; 
    });

    var fav_User = pre_Cont_Local.filter(function (us) {
        return us.nome === nomeUtente;
    });

    fav_User[0].favorite_Hero = new_Fav_Hero; // cambia l'eroe preferito dell'utente
    cont_Local.push(fav_User[0]); // aggiunge l'utente con l'eroe preferito cambiato nell'array

    write_object_to_local_storage([], "users"); // pulisce il local storage e lo riempie con l'array vuoto 
    write_object_to_local_storage(cont_Local, "users") // salva le modifiche nel local storage con la chiave "users" 
    alert("Eroe preferito cambiato con successo!"); 
    location.reload(); // ricarica la pagina e mostra le modifiche fatte 
}


//funzione che serve per cercare un supereroe preferito per nome tramite la barra di ricerca e mostra la foto del supereroe cercato
function ricerca_nuovo_eroe_prefe() {

    var SH = document.getElementById("searched_SuperHero").value;
    if (SH == "") {
        return;
    }

    getFromMarvel('public/characters', 'nameStartsWith=' + SH).then(result => {

        if (result.data.count != 0 && (controllo_img_super(result.data.results[0].thumbnail.path))) {
            document.getElementById("fav_Hero_Cont").innerHTML = "<img src='" + result.data.results[0].thumbnail.path + "." + result.data.results[0].thumbnail.extension + "' id='fav_Hero_Img' class='img_Cards' style='height: 300px; margin-top: 10px; border-radius: 10px; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);'>";
            nome_Fav = result.data.results[0].name
            document.getElementById("new_Button").innerHTML = '<button class="btn btn-dark" onclick="aggiungi_nuovo_eroe_prefe()" id="new_Fav">Cambia ereo preferito</button>';
        } else {
            document.getElementById("fav_Hero_Cont").innerHTML = "<div class='alert alert-danger text-center' role='alert' style='margin-top:2%;'><b>Carta inesistente o senza foto!!</b></div>"
            document.getElementById("new_Button").innerHTML = "";
        }

    });
}


//funzione che ti mostra la password
function altera_Password() {
    var x = document.getElementById("password");
    if (x.type === "password") {
        x.type = "text";
    } else {
        x.type = "password";
    }
}

//funzione che controlla i cambiamenti fatti dall'utente e li salva nel local storage
function controllo_modifiche() {
    var result = true;

    var errore = document.getElementById("warningErrore");
    errore.innerHTML = "";

    var pre_Cont_Local = read_object_from_local_storage("users"); // prende l'oggetto dal local storage che ha la chiave "users" ossia tutti gli utenti dentro il local storage
    var fav_Hero_Name = nome_Fav;


    var cont_Local = pre_Cont_Local.filter(function (us) { // cont_Local è tutti gli utenti nel local storage 
        return us.nome !== nomeUtente; // prendo l'utente che ha il nome ugale a quello dell'utente loggato 
    });

    var user_Det = pre_Cont_Local.filter(function (uss) { // user_Det è tutti gli utenti nel local storage 
        return uss.nome === nomeUtente; // prendo l'utente che ha il nome ugale a quello dell'utente loggato 
    });

    //controllo del nome 
    var nome = document.getElementById("name").value;

    var regexNome = /^[a-z0-9\s]+$/i; // espressione regolare che permette solo lettere e numeri 

    if (nome.length < 5 || nome.length > 15) {
        errore.innerHTML += "errore, devi inserire un nome che contiene da 5 a 15 caratteri<br>"
        result = false;
    }

    if (!nome.match(regexNome)) {
        errore.innerHTML += "errore, Il nome che hai inserito ha caretteri speciali , non puoi metterli<br>"
        result = false;
    }

    var countNum = nome.replace(/\D/g, '').length; // conta i numeri presenti nel nome 

    if (countNum != 2) {
        errore.innerHTML += "Il nome utente deve contenere esattamente due numeri<br>"
        result = false;
    }

    //check email

    var email = document.getElementById("email").value;
    var regexEmail = /^\S+@\S+\.\S+/;
    if (!email.match(regexEmail)) {
        errore.innerHTML += "Email non valida<br>"
        result = false;
    }

    //check password
    var password = document.getElementById("password").value;
    var regexPassword = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9])(?!.*\s).{8,15}$/
    if (!password.match(regexPassword)) {
        errore.innerHTML += "Attenzione, La password deve contenere da 8 a 15 caratteri, avere minimo una lettera maiuscola, un numero e un carattere speciale<br>"
        result = false;
    }

    //check del doppio name nel local storage 
    if (cont_Local != null) { // se il nostro local storage non è vuoto 

        for (i = 0; i < cont_Local.length; i++) {
            if (cont_Local[i].nome == nome) { // se il nome è uguale a quello dell'utente loggato 
                errore.innerHTML += "Questo Nome Utente già in uso<br>"
                result = false;
                break;
            }
        }
    }

    //check della doppia emails in local
    if (cont_Local != null) { // se il nostro local storage non è vuoto 

        for (i = 0; i < cont_Local.length; i++) {
            if (cont_Local[i].email == email) { // se l'email è uguale a quella dell'utente loggato 
                errore.innerHTML += "Attenzione la Email inserita è gia in uso<br>"
                result = false;
                break;
            }
        } 
    }

    // se tutto è andato bene, salva le modifiche nel local storage
    if (result == true) {
        const utente = {
            "nome": nome,
            "email": email,
            "password": password,
            "credit": user_Det[0].credit,
            "favorite_Hero": fav_Hero_Name,
            "deck": user_Det[0].deck
        };

        cont_Local.push(utente) // aggiunge l'utente con le modifiche fatte nell'array 


        sessionStorage.setItem("loggedUser", nome); // salva il nuovo nome utente nella sessione 

        write_object_to_local_storage([], "users"); // pulisce il local storage e lo riempie con l'array vuoto

        write_object_to_local_storage(cont_Local, "users") // salva le modifiche nel local storage con la chiave "users"

        alert("la modifica delle credenziale è avvenuta corretamente !"); // mostra un alert che le modifiche sono state fatte correttamente
    }

    return result;
}


// questa funzione cancella l'account dal local storage se l'utente accetta e lo riporta alla pagina di login 
function cancella_utente() {
    // Mostra una finestra di conferma personalizzata
    var conferma = confirm("Sei sicuro di voler cancellare il tuo account?");
    // Se l'utente conferma
    if (conferma) {
        
        var pre_Cont_Local = read_object_from_local_storage("users"); // prende l'oggetto dal local storage 

      
        var cont_Local = pre_Cont_Local.filter(function (us) {  // cont_Local è tutti gli utenti 
            return us.nome !== nomeUtente; // prendo l'utente che ha il nome ugale a quello dell'utente loggato 
        }); 
        

        // per eliminare dall'accout dal local storage bisogna eliminare anche gli scambi fatti dall'utente 

        var exchanges_List = read_object_from_local_storage("exchanges") // prende l'oggetto dal local storage che si chiama "exchanges" ossia il nostro array gli scambi fatti

        if (exchanges_List != null){ // se il nostro local storage non è vuoto

            var exchange_New = exchanges_List.filter(function (us) { 
                return us.user_Name !== nomeUtente; // prendo l'utente che ha il nome ugale a quello dell'utente loggato 
            });

            write_object_to_local_storage(exchange_New, "exchanges") // salva le modifiche nel local storage con la chiave "exchanges" 
        }



        write_object_to_local_storage([], "users"); // pulisce il local storage e lo riempie con l'array vuoto 

        write_object_to_local_storage(cont_Local, "users") // salva le modifiche nel local storage con la chiave "users"

        sessionStorage.clear('loggedUser') // cancella il nome utente dalla sessione 

        sessionStorage.clear('creditUser') // cancella il credito dalla sessione

        window.location.href = "accesso.html"; // reindirizza l'utente alla pagina di login

    } else {
        // Se l'utente ha annullato, non fare nulla
        alert("Operazione annullata.");
    }
}


//SHOP.HTML

//funzione che mi fa scegliere il credito all'utente 

function form_crediti() {

    document.getElementById("warning_Err").innerHTML = "";

    var credit_To_Add = document.getElementById("selected_Credit").value; // prendo dall'hmtl il valore del credito scelto dall'utente 
    
   

    if (credit_To_Add == 0 ) {
        document.getElementById("warning_Err").innerHTML += " aggiungi una somma di denaro > 0 <br>" // se l'utente non ha scelto nessun credito, allora mostra un errore
    } else {
    
            var logged_User = sessionStorage.getItem("loggedUser"); // prende il nome utente dalla sessione 

            var pre_Cont_Local = read_object_from_local_storage("users");   // prende l'oggetto dal local storage

           
            var cont_Local = pre_Cont_Local.filter(function (us) { // cont_Local è tutti gli utenti 
                return us.nome != logged_User; // per capire il nome dell'utente che si vuole aggiungere il credito 
            });



            var user_Cont = pre_Cont_Local.filter(function (uss) { // user_Cont è l'utente che si vuole aggiungere il credito 
                return uss.nome === logged_User; // per capire il nome dell'utente che si vuole aggiungere il credito
            });

            user_Cont[0].credit += parseInt(credit_To_Add); // aggiunge il credito scelto dall'utente al suo credito attuale 

            cont_Local.push(user_Cont[0]); // aggiunge l'utente con il credito aggiornato nell'array 

            write_object_to_local_storage(cont_Local, "users") // salva le modifiche nel local storage con la chiave "users" 

            location.reload(); // ricarica la pagina e mostra le modiche fatte
        }
    

}

// funzione che imposta il credito dell'utente

function imposta_crediti() {

    var logged_User = sessionStorage.getItem("loggedUser") // prende il nome utente dalla sessione 

    var cont_Local = read_object_from_local_storage("users"); // prende l'oggetto dal local storage che si chiama "users" ossia il nostro array di utenti 

    var user_Cont = cont_Local.filter(function (us) { // user_Cont è l'utente che si vuole aggiungere il credito
        return us.nome === logged_User; // prendo solo l'utente che si chiama come il nome utente loggato 
    });

    return user_Cont[0].credit; // ritorna il credito dell'utente loggato 
}  



// appertura pacchetto e salvataggio carte 

// funzione che mi fa aprire un pacchetto di 5 carte e le salva nel local storage
function apri_pachetto() {

    if(credit == 0) {
        alert("Non hai abbastanza crediti");
        return
    }

    document.getElementById("subnav").remove(); // rimuove la barra di navigazione 

    document.getElementById("cont_Pack").remove(); // rimuovo i pacchetti 

    document.getElementById("card_Load").innerHTML += ' <div class="container text-center">  <div class="center-container">  <div class="loader"></div> <div></div> <div></div> </div> </div> </div> </div>';
    
   
    
    var arr = [];

    for(i = 0; i < 15; i ++) {
        var random = getRandomInt(0,1563);

        getFromMarvel('public/characters', 'offset=' + random).then(result => {

            if (controllo_img_super(result.data.results[0].thumbnail.path)) {

                if (arr.length < 5) {
                    arr.push(result.data.results[0]); // aggiunge la carta trovata nell'array 
                   
                    if(arr.length == 5) {
                        
                        var logged_User = sessionStorage.getItem("loggedUser"); // prende il nome utente dalla sessione 

                        salva_deck_nel_local_storege(arr,1,logged_User); // salva le carte trovate nel pacchetto nel local storage tramite la funzione salva_deck_nel_local_storege

                        mostra_card_pachetto(arr); // mostra le carte trovate nel pacchetto tramite la funzione mostra_card_pachetto
                    }
                }
            }
        });
    }
}


//salvataggio in locale delle carte trovate nel pacchetto 
function salva_deck_nel_local_storege(arr,n,user) {

    var pre_Cont_Local = read_object_from_local_storage("users"); // prende l'oggetto dal local storage ossia il nostro array di utenti

    var cont_Local = pre_Cont_Local.filter(function (us) { // cont_Local è tutti gli utenti
        return us.nome != user; // prendo solo l'utente che si chiama come il nome utente loggato 
    });


    var user_Cont = pre_Cont_Local.filter(function (uss) { // user_Cont è l'utente a cui poi sottriamo il credito dopo l'acquisto del pacchetto
        return uss.nome === user; // prendo solo l'utente che si chiama come il nome utente loggato
    });

    for(i = 0; i < arr.length; i ++) {
      
        var obj = { // oggetto che rappresenta la carta trovata nel pacchetto ossia il personaggio marvel 
            "id": arr[i].id,
            "name": arr[i].name,
            "description": arr[i].description,
            "thumbnail": { 
                "path": arr[i].thumbnail.path, 
                "extension": arr[i].thumbnail.extension
            }

        };

        user_Cont[0].deck.push(obj); // aggiunge la carta trovata nell'array deck dell'utente loggato 
    }

    if (user_Cont[0].credit > 0) {
        user_Cont[0].credit -= n; // sottrae il credito dell'utente loggato di 1 ossia il costo del pacchetto 
    }

    cont_Local.push(user_Cont[0]); // aggiunge l'utente con il credito aggiornato nell'array 

    write_object_to_local_storage(cont_Local, "users") // salva le modifiche nel local storage con la chiave "users"
}

// funzione che mi mostra le carte trovate nel pacchetto 


function mostra_card_pachetto(arr) {

    document.getElementById("card_Load").innerHTML = '<div></div>';
    var cont = '';

    cont += '<div class="container" style="display: flex; justify-content: space-around;">';

    for(i = 0; i < 5; i ++) {
        cont += "<div class='card' style='flex: 1; margin: 10px; box-sizing: border-box;'> <div class='card_image'> <img src='" + arr[i].thumbnail.path + '.' + arr[i].thumbnail.extension + "' class='img_Cards' style='width: 100%; height: auto;'> </div> <div class='card_content'> <h2 class='card_title'>" + arr[i].name + "</h2> </div> </div>";
    }

    cont += '</div><br>';

    cont += '<div class="row text-center">';
    cont += '<div class="col-6">';
    cont += '<button type="button" style="height: 40px; width: 160px; border-radius: 8px; background: linear-gradient(to bottom, #3498db, #2980b9); border: 2px solid #2980b9; box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);" onclick="location.reload()">';
    cont += '<span style="color: white; font-size: 18px; font-weight: 500; line-height: 40px;">shop</span>';
    cont += '</button>';
    cont += '</div>';
        
    cont += '<div class="col-6">';
    cont += '<a href="album.html">';
    cont += '<button type="button" style="height: 40px; width: 160px; border-radius: 8px; background: linear-gradient(to bottom, #2ecc71, #27ae60); border: 2px solid #27ae60; box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);">';
    cont += '<span style="color: white; font-size: 18px; font-weight: 500; line-height: 40px;">Vai al tuo deck</span>';
    cont += '</button>';
    cont += '</a>';
    cont += '</div>';
    cont += '</div>';
    
    
    document.getElementById("cont_Card").innerHTML = cont;
}

// ALBUM.HTML

// funzione che mi mostra le carte del deck dell'utente loggato 
function mostra_album() {
    
    var logged_User = sessionStorage.getItem("loggedUser"); // prende il nome utente dalla sessione 

    var cont = document.getElementById("cards_Cont"); 


    var pre_Cont_Local = read_object_from_local_storage("users"); // prende l'oggetto dal local storage 

    var user_Deck = pre_Cont_Local.filter(function (uss) { // user_Deck è l'utente loggato che ha il nome uguale a quello dell'utenete loggato in sessione
        return uss.nome === logged_User;
    });


    

    if(user_Deck[0].deck.length == 0) { // se l'utente loggato non ha nessuna carta nel suo deck allora mostra il pulsante per andare allo shop 
        cont.classList.add("container");
        cont.style.marginTop = "1%"
        cont.innerHTML = "";

        var cod = "<div class='container text-center'><a type='button' class='btn btn-dark' href='shop.html'>compra qualche paccheto nello shop  <i class='fas fa-shopping-cart'></i> </a></div>";
       
        cont.innerHTML += cod;
        return;
    }

    


    cont.classList.add("main");
    cont.innerHTML = "";
    var cod = "<ul class='cards row'>"; 

    // mostra le carte del deck dell'utente loggato 

    for(i = 0; i < user_Deck[0].deck.length; i++) {
        if ((controllo_img_super(user_Deck[0].deck[i].thumbnail.path))) {
            if (user_Deck[0].deck[i].description != "" && user_Deck[0].deck[i].description != " ") {
                
                var str = JSON.stringify(user_Deck[0].deck[i].id);
                var nome = JSON.stringify(user_Deck[0].deck[i].name);

                cod += "<li class='cards_item col-3'> <div class='card'> <div class='card_image'> <img src='" + user_Deck[0].deck[i].thumbnail.path + '.' + user_Deck[0].deck[i].thumbnail.extension + "' class='img_Cards'> </div> <div class='card_content' style='height:100%;'> <h2 class='card_title'>" + user_Deck[0].deck[i].name + "</h2><p class='card_text'>" + user_Deck[0].deck[i].description + "</p> </div> <div class='d-grid gap-2 align-items-end'> <a type='button' class='btn btn-primary' data-bs-toggle='modal' data-bs-target='#exampleModal' onclick='view_Info(" + str + "," + nome +")'>Scopri di più <i class='fas fa-info-circle ms-2'></i> </a>  </div> </div></li>";
            
            } else {
                var str = JSON.stringify(user_Deck[0].deck[i].id);
                var nome = JSON.stringify(user_Deck[0].deck[i].name);
                cod += "<li class='cards_item col-3'> <div class='card'> <div class='card_image'> <img src='" + user_Deck[0].deck[i].thumbnail.path + '.' + user_Deck[0].deck[i].thumbnail.extension + "' class='img_Cards'> </div> <div class='card_content' style='height:100%;'> <h2 class='card_title'>" + user_Deck[0].deck[i].name + "</h2><p class='card_text'>" + user_Deck[0].deck[i].name + "  in questo momento non ha la descrizione, ci stiamo lavorando </p> </div> <div class='d-grid gap-2 align-items-end'> <a type='button' class='btn btn-primary' data-bs-toggle='modal' data-bs-target='#exampleModal' onclick='view_Info(" + str + "," + nome + ")'>Scopri di più <i class='fas fa-info-circle ms-2'></i></a>  </div> </div></li>";
            }
        }

    }

    cod += "</ul>";
    cont.innerHTML += cod;
}

// funzione che mi fa cercare un supereroe per nome tramite la barra di ricerca e mostra la carta del supereroe cercato
function ricerca_super_album(query) {

    console.log("Ricerca in corso con query:", query);

    var searchedSuperHero = document.getElementById("searched_SuperHero_home").value;

    if (searchedSuperHero == "") {
        return;
    }

    var loggedUser = sessionStorage.getItem("loggedUser"); // prende il nome utente dalla sessione 

    var userDeck = read_object_from_local_storage("users").find(user => user.nome === loggedUser); // prende il deck di card dell'utente loggato 

    var filteredCards = userDeck.deck.filter(card => card.name.toLowerCase().includes(searchedSuperHero.toLowerCase())); // qui filtriamo le carte in base alla query del nome del supereroe

    if (filteredCards.length > 0) {
        var cont = document.getElementById("cards_Cont");
        cont.classList.add("main");
        cont.innerHTML = "";
        var cod = "<ul class='cards row'>"; 

        for (var i = 0; i < filteredCards.length; i++) {
            if (controllo_img_super(filteredCards[i].thumbnail.path)) {
                if (filteredCards[i].description != "" && filteredCards[i].description != " ") {
                    var str = JSON.stringify(filteredCards[i].id);
                    var nome = JSON.stringify(filteredCards[i].name);

                    cod += "<li class='cards_item col-3'> <div class='card'> <div class='card_image'> <img src='" + filteredCards[i].thumbnail.path + '.' + filteredCards[i].thumbnail.extension + "' class='img_Cards'> </div> <div class='card_content' style='height:100%;'> <h2 class='card_title'>" + filteredCards[i].name + "</h2><p class='card_text'>" + filteredCards[i].description + "</p> </div> <div class='d-grid gap-2 align-items-end'> <a type='button' class='btn btn-primary' data-bs-toggle='modal' data-bs-target='#exampleModal' onclick='view_Info(" + str + "," + nome +")'>Scopri di più <i class='fas fa-info-circle ms-2'></i></a>  </div> </div></li>";
                } else {
                    var str = JSON.stringify(filteredCards[i].id);
                    var nome = JSON.stringify(filteredCards[i].name);
                    cod += "<li class='cards_item col-3'> <div class='card'> <div class='card_image'> <img src='" + filteredCards[i].thumbnail.path + '.' + filteredCards[i].thumbnail.extension + "' class='img_Cards'> </div> <div class='card_content' style='height:100%;'> <h2 class='card_title'>" + filteredCards[i].name + "</h2><p class='card_text'>" + filteredCards[i].name + "  in questo momento non ha la descrizione, ci stiamo lavorando  </p> </div> <div class='d-grid gap-2 align-items-end'> <a type='button' class='btn btn-primary' data-bs-toggle='modal' data-bs-target='#exampleModal' onclick='view_Info(" + str + "," + nome + ")'>Scopri di più <i class='fas fa-info-circle ms-2'></i></a>  </div> </div></li>";
                }
            }
        }

        cod += "</ul>";
        cont.innerHTML += cod;

    } else {
        var cont = document.getElementById("cards_Cont");
        cont.classList.add("container");
        cont.style.marginTop = "1%"
        cont.innerHTML = "";
        var cod = "<div class='alert alert-danger text-center' role='alert'><b>Carta inesistente!</b></div>"
        cont.innerHTML += cod;
    }

   
    cont.innerHTML += "<div class='text-center'><a href='album.html'><button class='btn btn-dark'>ritorna alla pagina generale</button></a></div><br>";

   
    cont.innerHTML += "<br>";
}


//SCAMBI.HTML


// funzione che carica le carte doppie dell'utente loggato e le mette in un select per la scelta della carta da scambiare
// e restituisce un array con le carte doppie dell'utente loggato 
function carica_card_doppie(){

    var logged_User = sessionStorage.getItem("loggedUser"); // prende il nome utente dalla sessione 

    var pre_Cont_Local = read_object_from_local_storage("users"); // prende l'oggetto dal local storage che si chiama "users" ossia il nostro array di utenti

    var user_Deck = pre_Cont_Local.filter(function (uss) { // user_Deck è l'utente loggato che ha il nome uguale a quello dell'utenete loggato in sessione
        return uss.nome === logged_User;
    });



    // qui conto le carte doppie
    var data = user_Deck[0].deck; // prende il deck di carte dell'utente loggato

    var countList = data.reduce(function (p, c) {  // countList è un oggetto che contiene le carte doppie dell'utente loggato
        p[c.id] = (p[c.id] || 0) + 1; // se la carta è doppia allora la mette nell'oggetto countList 
        return p;
    }, {});

    // qui filtro le carte doppie
    var result = data.filter(function (obj) { // result è un array che contiene le carte doppie dell'utente loggato
        return countList[obj.id] > 1;  // prendo solo le carte che sono doppie ossia che hanno countList > 1 
    });
    
    const unique = result.filter( // unique è un array che contiene le carte doppie dell'utente loggato senza le carte doppie uguali
        (obj, index) =>
            result.findIndex((item) => item.id === obj.id) === index  // qui filtro le carte doppie rimuovendo le carte uguali 
    );


   
    var opt_Dobble = document.getElementById("select_Dobble"); // prende il select con id "select_Dobble" dall'html 
   
    for (i = 0; i < unique.length; i++) {
        opt_Dobble.innerHTML += '<option value="' + i +'">' + unique[i].name + '</option>'; // qui mostro le carte doppie dell'utente loggato nel select 
    }
    return unique;
}



// questa funzione serve per vedere le carte doppie dell'utente loggato e le mette in un select per la scelta della carta da scambiare
function visualizza_carte_doppie() {

    document.getElementById("warning_Err").innerHTML = "";
    var view = document.getElementById("dobble_Card");
    var index = document.getElementById("select_Dobble").value;

    dobble_Card_To_Exchange = cards[index]; // prende la carta doppia dell'utente loggato che ha scelto per scambiare 

    view.innerHTML = "";
    //mostro la carta doppia dell'utente loggato che ha scelto per scambiare 
    view.innerHTML = "<div class='card'> <div class='card_image'> <img src='" + cards[index].thumbnail.path + '.' + cards[index].thumbnail.extension + "' class='img_Cards'> </div> <div class='card_content' style='height:100%;'> <h2 class='card_title'>" + cards[index].name + "</h2><p class='card_text'></div> </div>";
}


//funzione per la ricerca del supereroe da scambiare che vuoi 
function visualizza_carta_ricercata() {

    document.getElementById("warning_Err").innerHTML = "";
    var s = document.getElementById("searched").value;
    if (s == "") {
        return;
    }


    getFromMarvel2('public/characters', 'nameStartsWith=' + s).then(result => {
        var view = document.getElementById("searched_Card");

        if (result.data.results[0] == null || !(controllo_img_super(result.data.results[0].thumbnail.path))) {
            view.innerHTML = "<div class='alert alert-danger text-center' role='alert' style='margin-top:2%;'><b>Carta inesistente o senza foto!</b></div>";
            return;
        }

        var index = document.getElementById("select_Dobble").value;
        
        var card = result.data.results[0]; // prende la carta cercata dall'utente loggato per scambiare 
        new_Card_To_Exchange = card; // salva la carta cercata dall'utente loggato per scambiare 

        view.innerHTML = "<div class='card'> <div class='card_image'> <img src='" + card.thumbnail.path + '.' + card.thumbnail.extension + "' class='img_Cards'> </div> <div class='card_content' style='height:100%;'> <h2 class='card_title'>" + card.name + "</h2><p class='card_text'></div> </div>";
       
        if (card[index].name == result.data.results[0].name) {
            document.getElementById("warning_Err").innerHTML = "Carte uguali, scegli un'altra carta!<br>";
            new_Card_To_Exchange = {}; // se le carte sono uguali allora non permette di scambiare le carte
            return;
        }

    });

}


// funzione che aggiunge lo scambio nel local storage 
function aggiungi_scambio() {

    if (Object.keys(dobble_Card_To_Exchange).length == 0 || Object.keys(new_Card_To_Exchange).length == 0) { // se l'utente non ha scelto le carte da scambiare 
        document.getElementById("warning_Err").innerHTML = "Scegli tutti i campi prima!";
    } else {

        rimuovi_card(dobble_Card_To_Exchange);  // rimuove la carta doppia dell'utente loggato dal suo deck 

        var new_Card = {  // oggetto che rappresenta la carta cercata dall'utente loggato che vuole ottenere dallo scambio 
            "id": new_Card_To_Exchange.id,
            "name": new_Card_To_Exchange.name,
            "description": new_Card_To_Exchange.description,
            "thumbnail": {
                path: new_Card_To_Exchange.thumbnail.path,
                extension: new_Card_To_Exchange.thumbnail.extension
            }
        }


        var new_Exchange = { // oggetto che rappresenta lo scambio 

            "user_Name": sessionStorage.getItem("loggedUser"), // questo è il nome dell'utente loggato 

            "dobble_Card_To_Exchange": dobble_Card_To_Exchange, // questa è la carta doppia dell'utente loggato che vuole scambiare

            "new_Card_To_Exchange": new_Card // questa è la carta che vuole ottenere l'utente loggato dallo scambio 
        }


        if (read_object_from_local_storage("exchanges") == null) { // se il local storage è vuoto 
           
            write_object_to_local_storage([], "exchanges") // pulisce il local storage e lo riempie con l'array vuoto

            var arr = [];

            arr.push(new_Exchange); // aggiunge lo scambio nell'array 

            write_object_to_local_storage(arr, "exchanges") // salva lo scambio nel local storage con la chiave "exchanges"

        } else {
            // se invece il local storage non è vuoto 
            var local_Exchanges = read_object_from_local_storage("exchanges"); // prende l'oggetto dal local storage che si chiama "exchanges" ossia il nostro array di scambi
            
            local_Exchanges.push(new_Exchange); // aggiunge lo scambio nell'array
            
            write_object_to_local_storage(local_Exchanges,"exchanges"); // salva lo scambio nel local storage con la chiave "exchanges" 
        }

        location.reload(); // ricarica la pagina e mostra le modiche fatte
    }

}

// funzione che mostra le carte da scambiare e le carte che hai proposto di scambiare
// e ti permette di scambiare le carte premendo il bottone scambia 

function carica_e_visualizza_scambi() {
   
    var logged_User = sessionStorage.getItem("loggedUser"); // prende il nome utente dalla sessione 

    var view_Exchanges_Cod = document.getElementById("exchanges_List"); 

    var view_Exchanges = ""; 

    var exg_Arr = read_object_from_local_storage("exchanges"); // prende l'oggetto dal local storage che si chiama "exchanges" ossia il nostro array di scambi

    if(exg_Arr == null) { // se il local storage è vuoto
        return;
    }

    
    for(i = 0; i < exg_Arr.length; i ++) {
        if(exg_Arr[i].user_Name == logged_User) {
            continue;
        }
        view_Exchanges += '<div class="row" style="margin-right: 10%;height: 100%;width: 85%;margin-left: 7%;">';
        view_Exchanges += '<div class="col-12">';
        view_Exchanges += '<div class="card-group">';
        view_Exchanges += '<div class="card">';
        view_Exchanges += '<div class="card-body">';
        view_Exchanges += '<h5 class="card-title text-white">Ecco la carta che riceverai</h5>';
        view_Exchanges += '<img src="' + exg_Arr[i].dobble_Card_To_Exchange.thumbnail.path + '.' + exg_Arr[i].dobble_Card_To_Exchange.thumbnail.extension + '" class="card-img-top img_Cards">';
        view_Exchanges += '<p class="card-text text-white">' + exg_Arr[i].dobble_Card_To_Exchange.name + '</p>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div>';
        view_Exchanges += '<div class="card">';
        view_Exchanges += '<div class="card-body">';
        view_Exchanges += '<h5 class="card-title text-white">Carta richiesta dall\'altro giocatore</h5>';
        view_Exchanges += '<img src="' + exg_Arr[i].new_Card_To_Exchange.thumbnail.path + '.' + exg_Arr[i].new_Card_To_Exchange.thumbnail.extension + '" class="card-img-top img_Cards">';
        view_Exchanges += '<p class="card-text text-white">' + exg_Arr[i].new_Card_To_Exchange.name + '</p>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div>';
        view_Exchanges += '<div class="d-flex align-items-center">';
        view_Exchanges += '<button type="button" class="btn btn-success" onclick="exchange(' + "'" + exg_Arr[i].user_Name + "'" + "," + "'" + exg_Arr[i].dobble_Card_To_Exchange.name + "'" + "," + "'" + exg_Arr[i].new_Card_To_Exchange.name + "'" + ')"><b>SCAMBIA</b></button>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div><br>';
        
        
        
        

    }

    

    view_Exchanges += '<div class="container"><hr style="color:white;"></div><h3 style="margin-left:2%;color:white;">Ecco gli scambi che hai proposto</a><h3><br>';

    for (i = 0; i < exg_Arr.length; i++) {
        if (exg_Arr[i].user_Name != logged_User) {
            continue;
        }

        

        view_Exchanges += '<div class="row" style="margin-right: 10%;height: 100%;width: 85%;margin-left: 7%;">';
        view_Exchanges += '<div class="col-12">';
        view_Exchanges += '<div class="card-group">';
        view_Exchanges += '<div class="card">';
        view_Exchanges += '<div class="card-body">';
        view_Exchanges += '<img src="' + exg_Arr[i].dobble_Card_To_Exchange.thumbnail.path + '.' + exg_Arr[i].dobble_Card_To_Exchange.thumbnail.extension + '" class="card-img-top img_Cards">';
        view_Exchanges += '<p class="card-text text-white">' + exg_Arr[i].dobble_Card_To_Exchange.name + '</p>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div>';
        view_Exchanges += '<div class="card">';
        view_Exchanges += '<div class="card-body">';
        view_Exchanges += '<img src="' + exg_Arr[i].new_Card_To_Exchange.thumbnail.path + '.' + exg_Arr[i].new_Card_To_Exchange.thumbnail.extension + '" class="card-img-top img_Cards">';
        view_Exchanges += '<p class="card-text text-white">' + exg_Arr[i].new_Card_To_Exchange.name + '</p>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div>';
        view_Exchanges += '</div><br>';
        
    }


    view_Exchanges_Cod.innerHTML = view_Exchanges;

}

//funzione che rimuove la carta dal local storage quella che si vuole scambiare 

function rimuovi_card(c) {

    var logged_User = sessionStorage.getItem("loggedUser"); // prende il nome utente dalla sessione 

    var pre_Cont_Local = read_object_from_local_storage("users"); // prende l'oggetto dal local storage che si chiama "users" ossia il nostro array di utenti

    var user_Deck = pre_Cont_Local.filter(function (uss) { // user_Deck è l'utente loggato che ha il nome uguale a quello dell'utente loggato in sessione
        return uss.nome === logged_User;
    });

    var to_Save = pre_Cont_Local.filter(function (uss) { // to_Save è l'utente loggato che ha il nome uguale a quello dell'utente loggato in sessione
        return uss.nome !== logged_User;
    });

    var arr = [];
    var count_Check = 0;

    for(i = 0; i < user_Deck[0].deck.length; i ++) {

        if (user_Deck[0].deck[i].id == c.id) {
            count_Check ++;
            continue;
        }

        arr.push(user_Deck[0].deck[i]) // aggiunge la carta trovata nell'array 
    }
    count_Check --;
    for(i = 0; i < count_Check; i ++) {
        arr.push(c); // aggiunge la carta trovata nell'array
    }

    user_Deck[0].deck = arr; // aggiorna il deck dell'utente loggato

    to_Save.push(user_Deck[0]) // aggiunge l'utente con il deck aggiornato nell'array 

    write_object_to_local_storage(to_Save,"users") // salva le modifiche nel local storage con la chiave "users" 

}


// funzione che accetta lo scambio 

function exchange(name,card_To,card_New) {

    var logged_User = sessionStorage.getItem("loggedUser"); // prende il nome utente dalla sessione

    var pre_Cont_Local = read_object_from_local_storage("users"); // prende l'oggetto dal local storage che si chiama "users" ossia il nostro array di utenti

    var user_Deck = pre_Cont_Local.filter(function (uss) { // user_Deck è l'utente loggato che ha il nome uguale a quello dell'utente loggato in sessione
        return uss.nome === logged_User;
    });

    var data = user_Deck[0].deck; // prende il deck di carte dell'utente loggato

    var check = data.filter(function (uss) { // check è il deck di card dell'utente loggato che ha il nome della card uguale a card_New ossia la carta che vuole ottenere l'utente loggato dallo scambio
        return uss.name === card_New; 
    });


    if(check.length > 1) { 

        var exchanges_List = read_object_from_local_storage("exchanges") // prende l'oggetto dal local storage che si chiama "exchanges" ossia il nostro array di scambi

        var exchange_To_Remove_Pre = exchanges_List.filter(function (us) { // exchange_To_Remove_Pre è l'array di scambi con tutti gli scambi 
            return us.dobble_Card_To_Exchange.name === card_To; // prendo solo gli scambi che hanno la carta doppia uguale a card_To
        });

        var exchange_To_Remove_Pre2 = exchange_To_Remove_Pre.filter(function (use) { // exchange_To_Remove_Pre2 è l'array di scambi con tutti gli scambi
            return use.new_Card_To_Exchange.name === card_New; // prendo solo gli scambi che hanno la carta uguale a card_New
        });

        var exchange_To_Remove = exchange_To_Remove_Pre2.filter(function (usee) { // exchange_To_Remove è l'array di scambi con tutti gli scambi
            return usee.user_Name === name; // prendo solo gli scambi che hanno il nome del user  uguale a nome dell'utente che manda la richiesta di scambio 
        });

        var exg_Arr = []; // array di scambi 

        for(i = 0; i < exchanges_List.length; i ++) {
            if (JSON.stringify(exchanges_List[i]) != JSON.stringify(exchange_To_Remove[0])) { // è un confronto tra oggetti ossia tra exchange_To_Remove[0] e exchanges_List[i] 
                exg_Arr.push(exchanges_List[i]); // e se sono diversi allora aggiunge l'oggetto nell'array exg_Arr 
            }
        }

        write_object_to_local_storage(exg_Arr,"exchanges") // salva le modifiche nel local storage con la chiave "exchanges" 

        exchange_Do(name, card_To, card_New); // chiama la funzione exchange_Do con i parametri name, card_To, card_New

    } else {
        alert("non hai due carte uguali di  "+card_New+"!")
    }
}

// questa funzione serve per gestire lo scambio delle carte tra due card 
// questa funzione viene chiamata dalla funzione exchange()
// questa fuznione prende i valori name, card_To, card_New e li usa per fare lo scambio delle carte

function exchange_Do(name, card_To, card_New) {

    var logged_User = sessionStorage.getItem("loggedUser"); // prende il nome utente dalla sessione 

    getFromMarvel2('public/characters', 'name=' + card_To).then(result => {
        var arr = [];
        arr.push(result.data.results[0]) // aggiunge la carta trovata nell'array

        salva_deck_nel_local_storege(arr, 0, logged_User); // salva la carta ottenuta dallo scambio nel local storage tramite la funzione salva_deck_nel_local_storege
    });

    getFromMarvel2('public/characters', 'name=' + card_New).then(result => {

        var obj = {  // oggetto che rappresenta una card di un personaggio marvel
            "id": result.data.results[0].id,
            "name": result.data.results[0].name,
            "description": result.data.results[0].description,
            "thumbnail": {
                path: result.data.results[0].thumbnail.path,
                extension: result.data.results[0].thumbnail.extension
            }
        }

        rimuovi_card(obj) // rimuove la card 
        var arr = []; // imposto l'array vuoto 
        
        arr.push(result.data.results[0])  // aggiunge la carta trovata dallo scambio nell'array ossia nel deck dell'utente loggato

        salva_deck_nel_local_storege(arr, 0, name); // salva la carta trovata dallo scambio nel local storage tramite la funzione salva_deck_nel_local_storege

        alert("scambio avvenuto correttamente !");
        location.reload(); // ricarica la pagina 
    });
} 