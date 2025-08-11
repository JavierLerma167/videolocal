let peliculas = [];

    function subirPelicula() {
      const titulo = document.getElementById("titulo").value;
      const poster = document.getElementById("poster").files[0];
      const video = document.getElementById("video").files[0];

      if (!titulo || !poster || !video) {
        alert("Completa todos los campos.");
        return;
      }

      const readerPoster = new FileReader();
      const readerVideo = new FileReader();

      readerPoster.onload = function (e) {
        const posterURL = e.target.result;

        readerVideo.onload = function (ev) {
          const videoURL = ev.target.result;

          const nuevaPelicula = {
            titulo,
            poster: posterURL,
            video: videoURL
          };

          peliculas.push(nuevaPelicula);
          renderPeliculas();
          mostrarNotificacion();
        };

        readerVideo.readAsDataURL(video);
      };

      readerPoster.readAsDataURL(poster);
    }

    function renderPeliculas() {
      const galeria = document.getElementById("galeria");
      galeria.innerHTML = "";

      peliculas.forEach((peli, index) => {
        const img = document.createElement("img");
        img.src = peli.poster;
        img.alt = peli.titulo;
        img.title = peli.titulo;
        img.onclick = () => reproducir(index);
        galeria.appendChild(img);
      });
    }

    function reproducir(index) {
      const peli = peliculas[index];
      const player = document.getElementById("videoPlayer");
      player.src = peli.video;
      player.scrollIntoView({ behavior: "smooth" });
    }

    function mostrarNotificacion() {
      const noti = document.getElementById("notificacion");
      noti.classList.remove("oculto");
      setTimeout(() => noti.classList.add("oculto"), 3000);
    }