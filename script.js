const heart = document.getElementById("heart");

// CORAZÓN
let total = 110;

for (let i = 0; i < total; i++) {
    let t = Math.PI * 2 * (i / total);

    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = -(13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t));

    let span = document.createElement("span");
    span.innerText = "te amo";
    span.className = "letter";

    span.style.left = (x * 7 + 150) + "px";
    span.style.top = (y * 7 + 150) + "px";

    span.style.animationDelay = i * 0.02 + "s";

    heart.appendChild(span);
}

// CAMBIO DE PANTALLA
setTimeout(() => {
    document.getElementById("loading-screen").style.display = "none";
    const reasons = document.getElementById("reasons-screen");

    reasons.classList.remove("hidden");
    document.body.style.overflow = "auto";

    // estado inicial (oculto)
    const items = document.querySelectorAll(".item");
    items.forEach(item => {
        item.classList.remove("show");
    });

    const title = document.getElementById("title");
    title.classList.remove("show");

    //  PEQUEÑO DELAY (para que el navegador detecte el cambio)
    setTimeout(() => {

        
        title.classList.add("show");

        items.forEach((item, i) => {
            setTimeout(() => {
                item.classList.add("show");
            }, i * 30); // efecto cascada 🔥
        });

    }, 100);

}, 3500);

let razones = [
"Contigo eh podido ser feliz",
"Sin ti no se que hacer ya que eres mi luz, mi guia y mi camino",
"Contigo pude ser yo mismo sin miedo a ser criticado",
"Desde que llegaste me mostraste que alguien si me puede amar",
"Siempre me trataste de ayudar",
"Siempre estuviste conmigo incluso en mis peores momentos",
"Me hiciste sentir amado siempre",
"Calmaste mi mente cuando no sabia que hacer...",
"Supiste entender a mi corazon...",
"No te rendiste conmigo a pesar de lo dificil que soy",

"Me hiciste reir incluso cuando queria llorar",
"Nunca me juzgaste ni te burlaste de mi debilidad...",
"Contigo pude expresarme y abrir mi corazon nuevamente...",
"Siempre te preocupas por mi",
"Eres lo que siempre soñe tener, la mujer de mis sueños que tanto idealice",
"Haces que despierte mi interes por ti siempre...",
"Me das fuerza para vivir cada dia sin importar que tan cansado este",
"Contigo la idea de seguir viviendo no suena mal... ^^",
"Me elegiste a pesar de que hay mejores opciones",
"Viste en mi cosas que ni yo vi nunca",

"Mi niño interior se siente seguro a tu lado",
"Siempre tratas de ayudarme con mis inseguridades...",
"Me aceptas incluso siendo alguien tan inseguro, debil, inestable, etc... gracias...",
"Me amas a pesar de que es algo dificil...",
"Contigo puedo olvidar todos mis problemas",
"Haces que vea lo lindo de la vida",
"Alegras todos mis dias con un simple mensaje",
"Cambias mi humor y me haces sentirme bien facilmente",
"Eres mi ultimo y primer pensamiento durante mis dias, me hace tan feliz",
"Amo cuando me dices ´te amo´, te ves tan hermosa cuando lo haces...",

"Lograste lo que nadie en mi vida pudo hacer antes (hacerme feliz, sentirme amado y que no estoy solo)",
"Me hiciste mas feliz en menos de un año que lo que he sido por 18 años <3",
"Tu eres la razon por la que volvi a creer en el amor",
"Eres la razon por la que quiero intentarlo mil veces hasta lograr todo contigo",
"Hiciste que mis ojos volvieran a brillar",
"Por ti es que decidi intentarlo una vez mas a pesar de que no buscaba una relacion, ni la queria, pero, contigo lo quiero todo",
"A pesar de verme vulnerable al llorar, me consolaste y me diste el cariño que nunca tuve, me abrazaste con tu amor y tus palabras...",
"Sin importar que pase, sin importar como la cague, sigues conmigo y me perdonas </3",
"Siempre buscas como animarme y mostrarme que no soy tan malo...",
"Sin ti soy un desastre, contigo no le temo al futuro porque teniendote no hay nada que no pueda superar",


"Juntos somos invencibles",
"Somos la mejor parejaaaa, osea cariño, no hay  ninguna pareja que tenga la quimica que tenemos y lo bien que nos complementamos el uno al otro",
"Somos 2 bautistas destinados a ser felices con las tonterias que hagamos juntos",
"Nos hacemos la compañia que siempre quisimos y  buscamos",
"Cuando estamos solos somos muy vulnerables... pero juntos no hay nada que nos gane",
"No hay problema o circunstancia que nos supere porque nos amamos",
"Juntos te preguntaran si no habia algo mejor y a mi me preguntaran que chistes te conte jejej... simplemente la pareja perfecta",
"Nuestros hijos tendran una familia llena y construida con Amor del mas puro que existe",
"Nuestros apellidos suenan bien juntos, (Ramos Velazquez) no se, piensalo jijijiji",
"Construiremos una hermosa vida juntos, viviremos y aprenderemos de todo<3",
"Seremos felices",
"Somos la pareja de la que todos hablaran y veran como perfecta",
"Te apuesto que nuestros hijos saldran hermosos",
"Una peruana y un mexichango, mejor combinacion no hay my love",
"Juntos tenemos lo mejor de cada cultura y nuestros hijos probaran las mejores gastronomias del mundo",
"Nuestros hijos saldra bautistas por mi e inteligentes por ti jijijiji",
"Seremos una pareja que siempre se ¨complacera¨ jeje",
"No hay alguien en el mundo que nos entienda mejor que nosotros mismos",
"Juntos somos los dos raritos y loquitos de centro contra el mundo lleno de criticas (los raros son ellos oziozi)",
"Tu y yo, Nadie mas, para que neceistar algo mas si nos tenemos el uno al otro? <3",

"Siempre estoy y estare para ti",
"Nunca te juzgare",
"Siempre tratare de hacerte feliz",
"Siempre buscare una solucion a todos los problemas",
"Te sere fiel incluso muerto",
"Nunca  dudare de ti",
"Nunca dudare de tu amor",
"Te amare por siempre",
"Te demostrare que no eres dificil de amar",
"Te demostrare que eres una gran persona",
"Siempre te escuchare",
"Siempre te hare caso",
"Siempre te consolare",
"Siempre te voy a cuidar",
"Siempre te perdonare",
"Conmigo siempre tendras amor y comprension",
"Hare todo lo posible por nuestro futuro juntos",
"Sere el hombre de tus sueños",
"Dare todo de mi, incluso lo que no tenga igual lo dare todo por ti",
"Para mi solo existes tu, tu seras siempre mi unica mujer",

"Te concentire siempre",
"Sabes que siempre terminare haciendo lo que quieras",
"Hare realidad todos tus sueños y deseos",
"Cumplire todos tus pensamientos, je",
"Desde el dia que te conoci soy tuyo y lo sere siempre",
"Tratare de entenderte y comprenderte siempre sin inportar que tan dificil sea",
"No importa como te veas, siempre seras hermosa para mi",
"No importa si lloras o si me muestras algo que no quisieras, estare para ti",
"Nunca te dejare sola",
"Nunca dejare de amarte sin inportar que, nunca me olvidare de ti y te fallare, lo juro",
"Siempre estas en mi mente, no hay espacio para ninguna otra persona <3",
"Mejorare por ti",
"Para ti tengo y tendre siempre toda la paciencia del mundo",
"Contigo si me nace ser yo mismo y darte todo mi amor",
"Yo no te hare daño, amor es lo unico que tengo para ti y te lo dare sin esperar algo a cambio, es incondicional mi amor por ti",
"No importa que pase, siempre te buscare y volvere a ti",
"Te hago feliz",
"Soy lo que siempre quisiste(palabras tuyas)",
"Nadie nunca te dara lo que yo te dare",
"Nadie nunca te amara como yo te amo",

];
// CREAR BLOQUES
const content = document.getElementById("content");

for (let b = 0; b < 5; b++) {

    let block = document.createElement("div");
    block.className = "block";

    let row = document.createElement("div");
    row.className = "row";

    let col1 = document.createElement("div");
    col1.className = "col";

    let col2 = document.createElement("div");
    col2.className = "col";

    for (let i = 0; i < 10; i++) {
        let item = document.createElement("div");
        item.className = "item";

        let num = b * 20 + i + 1;
        item.textContent = `${num}. ${razones[b*20 + i] || ""}`;

        col1.appendChild(item);
    }

    for (let i = 10; i < 20; i++) {
        let item = document.createElement("div");
        item.className = "item";

        let num = b * 20 + i + 1;
        item.textContent = `${num}. ${razones[b*20 + i] || ""}`;

        col2.appendChild(item);
    }

    row.appendChild(col1);
    row.appendChild(col2);

let imagenes = [

    "momonga.png",
    "rezedenji-removebg-preview.png",
    "ranpoe-removebg-preview.png",
    "ship2.png",
    "jotaro.png"
];

// PRIMERO LAS RAZONES
block.appendChild(row);

// SI ES RANPOE -> DOS IMÁGENES
if(imagenes[b] === "ranpoe-removebg-preview.png") {

    let duoContainer = document.createElement("div");
    duoContainer.classList.add("duoImages");

    let img1 = document.createElement("img");
    img1.src = "ranpoe-removebg-preview.png";

    let img2 = document.createElement("img");
    img2.src = "soukoku-removebg-preview.png";

    duoContainer.appendChild(img1);
    duoContainer.appendChild(img2);

    block.appendChild(duoContainer);

} else {

    let img = document.createElement("img");
    img.src = imagenes[b];

    block.appendChild(img);
}

// AGREGAR BLOQUE COMPLETO
content.appendChild(block);
}
setTimeout(() => {
    revealOnScroll(); // 👈 ahora sí detecta todo
    document.getElementById("title").classList.add("show");
}, 200);

// ESTRELLAS
const starsContainer = document.querySelector(".stars");

for (let i = 0; i < 120; i++) {
    let star = document.createElement("div");
    star.classList.add("star");

    let size = Math.random() * 6 + 2;
    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";

    let type = Math.random();

    if (type < 0.6) {
        star.style.borderRadius = "50%";
        star.style.background = ["#fff", "#ffe9a3"][Math.floor(Math.random()*2)];
    } 
    else if (type < 0.85) {
        star.innerHTML = "✦";
        star.style.fontSize = (size * 3) + "px";
        star.style.color = "#fff5cc";
    } 
    else {
        star.innerHTML = "❤";
        star.style.fontSize = (size * 3) + "px";
        star.style.color = "#ff69b4";
    }

    star.style.animationDuration = (Math.random() * 2 + 1) + "s";

    starsContainer.appendChild(star);
}

// FINAL
const heartPath = document.getElementById("heartPath");
const finalHeart = document.getElementById("finalHeart");
const initials = document.getElementById("initials");

let finalShown = false;
let finalStarted = false;

// DETECTAR LLEGADA AL FINAL
window.addEventListener("scroll", () => {

    if (finalShown) return;

    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 50) {

        finalShown = true;

        document.getElementById("finalSection").style.display = "flex";

        startFinalAnimation();
    }
});

function startFinalAnimation() {

    if (finalStarted) return;
    finalStarted = true;

    // RESET
    heartPath.style.strokeDashoffset = "1500";

    setTimeout(() => {
        heartPath.style.transition = "stroke-dashoffset 2s ease";
        heartPath.style.strokeDashoffset = "0";
    }, 100);

    //  LETRAS + LATIDO
    setTimeout(() => {
        initials.classList.add("show");
        initials.classList.add("pulse");
        finalHeart.classList.add("pulse");
    }, 2000);

    
    setTimeout(() => {
        document.getElementById("finalText").classList.add("show");
    }, 4000); // 👈 AHORA SÍ tarda más
    setTimeout(() => {
        setTimeout(() => {
    document.getElementById("songsTitle").classList.add("show");
}, 500); // 👈 aparece antes que las canciones
    document.getElementById("songsSection").classList.add("show");
}, 5500); // aparece después del texto
}

// ANIMACIÓN DE LAS RAZONES (BAJAR Y SUBIR)


function revealOnScroll() {

    const items = document.querySelectorAll(".item, .block img"); // 👈 IMPORTANTE AQUÍ
    const trigger = window.innerHeight * 0.85;

    items.forEach(item => {
        const top = item.getBoundingClientRect().top;

        if (top < trigger) {
            item.classList.add("show");
        } else {
            item.classList.remove("show");
        }
    });
} 




window.addEventListener("scroll", revealOnScroll);
const buttons = document.querySelectorAll(".meaningBtn");

const popup = document.getElementById("meaningPopup");
const popupContent = document.getElementById("popupContent");
const closePopup = document.getElementById("closePopup");

/* TEXTOS */
const meanings = [

`  A pesar del significado "original" que le da el cantante y la gente, a mi siempre me parecio una cancion hermosa que habla de amor y sinceramente para mi signifa eso, amor, no otra cosa, para mi esta cancion expresa bastantes cosas que siento por ti, ye la dedico porque pienso en ti cuando la escucho, para mi esta cancion expresa un poco de lo mucho que te amo lo que haria por ti, lo que representas en mi, porque si, tu eres mi fuerza, felicidad, motivo de seguir o como dice la cancion "gasolina a mi motor", por ti yo haria cualquiero cosa, te mereces miles de cosas y aunque talves no pueda darte todo, por ti lo intentaria porque contigo mi tristeza se va, contigo no hay momentos malos o tristes, solo felicidad, me pones nervioso con simples mensajes y estoy seguro que en persona sera incluso mas y eso me gusta je, esta cancion expresa algo que siempre te he dicho "somos uno y somos dos" tu y yo a pesar de que somos dos personas diferentes estamos juntos, somos una pareja y juntos somos uno solo, no estas sola y nunca lo estaras, "no me esparaba esto" si no esperaba una relacion, tampoco la queria y nunca pense tener posibilidades contigo, pero, estoy feliz de haberlo intentado porque aunque no la esperaba, ahora no puedo vivir sin ella, "dime cual es la receta para hacerte, el amor que nunca olvides que volver a vernos sera algo tentador" aunque puede sonar algo lujurioso y realmente si un poco al menos el significado que le doy, sabes que soy muy sentimental y para mi eso significa y expresa lo tanto que quiero saber como quedar marcado en tu vida, que cada que nos veamos sea inolvidable, memorable y algo que siempre se sienta especial, que cada que nos veamos sintamos tanta pasion, chispa, quimica y amor que sea tan tentador repetir todo lo que ya hemos hecho desde pasar tiempo juntos, hacer tonterias, etc, hasta los besos, las caricias y si, el sexo, "y no me quejo de que me hables a las 3, yo encantado de poderte atender" yo siempre estare para ti, no importa el lugar
la hora, el momento, lo que sea, yo estare para ti y sere feliz ayudandote siempre porque es lo minimo que puedo hacer, es algo que me hace feliz el serte de ayuda me alegra siempre y yo nunca me molestare, siempre que me necesites no dudes en buscarme, "amarrado en tus besos y en tu piel, encantado por todo ese poder" aunque no te haya besado y talvez esa parte no sea literal aunque algun dia lo sera, yo estoy amarrado a ti y eso me encanta, amor ser de ti, amo tener ese privilegio y poder de cuidarte, amarte, que me ames, ser esa persona a la que siempre busques, ya sea por algo bueno, te sientas mal, quieras contarme algo, llorar o simplemente hablar, "hay mi amor ya no estes triste, yo te doy el tiempo que necesites, sean horas cientas miles" siempre te esperare y tendre paciencia contigo, creo que no hay duda de eso pero si, yo por ti esperaria el tiempo que necesites no importa para que, pero si necesitas tiempo, esperare, "y si fueras mia te llenaria todo el dia de sonrisas, hasta en mis sueños tu boca presumiria" nunca pense sentir tanto amor por alguien y ser capaz de todo con tal de estar a tu lado y que seas mia, realmente haria cualquier cosa sin importar que y bueno, creo no es un misgterio la obsesion que tengo contigo y lo mucho que me encantas, amo presumirte sin importar como sea, eres mi mundo, mi tesoro, mi todo y amo que todos lo sepan amo presumirte y siempre tenerte presente, realmente si presumiria de ti hasta en mis sueños y estoy seguro que lo he hecho aunque no recuerde, mi objetivo contigo es hacer literal y real esta parte, quiero hacerte feliz y sonreir todo el tiempo, y bueno ya me quedo algo largo pero jeje, trate de expresar lo mejor que pude el significado que tiene para mi y el porque te la dedico, espero te guste y no le hagas caso a lo que digan los demas, solo a lo que yo te digo okey?
        Te amo mi niña, te amo muchisimo 💗`,

`  Pues es una canción ajam pero que en lo personal me gusta porque no es tan mmm vulgar por así decirlo y siento que es muy linda, quiero hacer el amor contigo con esa canción de fondo... Esto no lo digo con lujuria, quiero que sea algo lindo y especial... Talvez soy muy mmm no sé, sentimental? Bueno pero si, quiero que nuestra primera vez sea tranquila y aunque si, quiero que sea intenso al final, quiero que al inicio sea algo lento, con amor, tierno, quiero entregarme a ti no solo en cuerpo, también en alma, quiero sentir una conexión única contigo, esa canción me hizo imaginar el escenario y se sintió lindo sabes? Realmente quiero que tengamos un momento donde solo seamos tu y yo, olvidando todo, solo tu en mi mente, solo yo en la tuya, nada más que amor puro en el ambiente, besos tiernos pero con lujuria, caricias lentas pero intensas, quiero ser uno contigo, no sé si talvez pienses que soy algo raro, probablemente si, pero, te amo cori, quiero que seas tu por siempre, solo contigo quiero tener esa conexión, quiero ser tuyo por siempre, en ese momento mi cuerpo ya no será mío, mi alma no será mía, todo de mi será de tu propiedad y de igual manera quisiera lo mismo de ti, realmente al imaginar el escenario y talvez en el momento llore, pero quiero que estés para mí... Me siento algo débil al decir que lloraría al entregarme a ti pero si, no lo pienso ocultar, es probable que pase porque se que en ese momento, nunca más pasaré por lo que pase y se que estarás siempre para mí, aunque ya lo se, es un sentimiento diferente me explico? Que llore no significa que quiera parar, al contrario, si lloro quiero que me beses y sigamos, que me consueles con amor, yo haría lo mismo por ti, no sé que pienses, pero bueno, si, te lo adelanto porque no podré expresar esto dos veces, te dedico esa canción con la ilusión y esperanza de algún día hacer el amor y sentirme amado mientras lo hago... No sé bien cómo expresar todo, lo expresaré talvez hasta ese momento con acciones pero al menos lo intente y te di mis motivos más claros...
Te amo cori, Te amo con todo lo que soy 💗
`

];

/* ABRIR */
buttons.forEach((button, index) => {

    button.addEventListener("click", () => {

        popup.classList.add("show");

        popupContent.innerText = meanings[index];

    });

});

/* CERRAR */
closePopup.addEventListener("click", () => {

    popup.classList.remove("show");

});
const players = document.querySelectorAll(".musicPlayer");

let currentAudio = null;
let currentButton = null;
let currentEq = null;

players.forEach(player => {

    const button = player.querySelector(".playBtn");
    const audio = player.querySelector(".songAudio");
    const progress = player.querySelector(".progress");
    const eq = player.querySelector(".equalizer");

    eq.classList.add("paused");

    button.addEventListener("click", () => {

        // SI HAY OTRA SONANDO
        if(currentAudio && currentAudio !== audio) {

            currentAudio.pause();

            currentButton.textContent = "▶";

            currentEq.classList.add("paused");
        }

        // PLAY / PAUSE
        if(audio.paused) {

            audio.play();

            button.textContent = "❚❚";

            eq.classList.remove("paused");

            currentAudio = audio;
            currentButton = button;
            currentEq = eq;

        } else {

            audio.pause();

            button.textContent = "▶";

            eq.classList.add("paused");
        }
    });

    // BARRA PROGRESO
    audio.addEventListener("timeupdate", () => {

        const percent =
        (audio.currentTime / audio.duration) * 100;

        progress.style.width = percent + "%";
    });

    // TERMINA
    audio.addEventListener("ended", () => {

        button.textContent = "▶";

        progress.style.width = "0%";

        eq.classList.add("paused");
    });
});
document.querySelectorAll(".songAudio").forEach(audio => {
    audio.volume = 0.45;
});