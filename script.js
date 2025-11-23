let digitalElement = document.querySelector('.digital');
let sElement = document.querySelector('.p_s');
let mElement = document.querySelector('.p_m');
let hElement = document.querySelector('.p_h');

function updateClock() {
    if (!digitalElement || !sElement || !mElement || !hElement) return;

    let now = new Date();
    let hour = now.getHours();
    let minute = now.getMinutes();
    let second = now.getSeconds();

    digitalElement.innerHTML = `${fixZero(hour)}:${fixZero(minute)}:${fixZero(second)}`;

    let sDeg = ((360 / 60) * second) - 90;
    let mDeg = ((360 / 60) * minute) - 90;
    let hDeg = ((360 / 12) * hour) - 90;

    sElement.style.transform = `rotate(${sDeg}deg)`;
    mElement.style.transform = `rotate(${mDeg}deg)`;
    hElement.style.transform = `rotate(${hDeg}deg)`;
}

function fixZero(time) {
    return time < 10 ? `0${time}` : time;
}

if (digitalElement && sElement && mElement && hElement) {
    setInterval(updateClock, 1000);
    updateClock();
}

const formBusca = document.querySelector('.busca');

if (formBusca) {
    formBusca.addEventListener('submit', async (event) => {
        event.preventDefault();

        let input = document.querySelector('#searchInput');

        if (!input) return;

        let cidade = input.value.trim();

        if (cidade === '') {
            showWarning("Digite uma cidade");
            return;
        }

        showWarning('Carregando...');

        const API_KEY = '5878a9fbe9f3c500acb761d5b9cecd7b';
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(cidade)}&appid=${API_KEY}&units=metric&lang=pt_br`;

        try {
            let resposta = await fetch(url);
            let json = await resposta.json();

            if (resposta.ok && Number(json.cod) === 200) {
                showInfo({
                    name: json.name,
                    country: json.sys.country,
                    temp: json.main.temp,
                    tempIcon: json.weather[0].icon,
                    windSpeed: json.wind.speed,
                    windAngle: json.wind.deg
                });
            } else {
                clearInfo();
                showWarning(json.message ? json.message : "Cidade não encontrada");
            }
        } catch (erro) {
            clearInfo();
            showWarning("Erro de conexão");
        }
    });
}

function showInfo(json) {
    let resultado = document.querySelector('.resultado');
    if (!resultado) return;

    resultado.style.display = 'block';

    let tempFormatted = Math.round(json.temp);
    let windKmh = (json.windSpeed * 3.6).toFixed(1);

    document.querySelector('.titulo').innerHTML = `${json.name}, ${json.country}`;
    document.querySelector('.tempInfo').innerHTML = `${tempFormatted} <sup>ºC</sup>`;
    document.querySelector('.ventoInfo').innerHTML = `${windKmh} <span>km/h</span>`;

    document.querySelector('.temp img').setAttribute(
        'src',
        `https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`
    );

    document.querySelector('.ventoPonto').style.transform = `rotate(${json.windAngle}deg)`;

    showWarning('');
}

function showWarning(msg) {
    let aviso = document.querySelector('.aviso');
    if (aviso) {
        aviso.innerHTML = msg;
    }
}

function clearInfo() {
    let resultado = document.querySelector('.resultado');
    if (resultado) {
        resultado.style.display = 'none';
    }
    showWarning('');
}
