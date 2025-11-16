import Image from "next/image";

export default function Home() {

 


  return (
    <div
  className="flex min-h-screen items-center justiåfy-center font-sans"
  style={{
    background: "linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%)",
  }}
>
  
      <main 
      
      className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 dark:bg-black/80 sm:items-start rounded-xl shadow-xl">
        
        <Image
          className="dark:invert animate-heartbeat transform"
          src="/logotie02.png"
          alt="logotie.js logo"
          width={100}
          height={20}
          priority
        />
        {/* <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
        
          <div className="max-w-md text-lg leading-8 text-zinc-700 dark:text-zinc-300 space-y-2">
            <p>+645 mil inscritos no YouTube</p>
            <p>+120 mil seguidores no Instagram</p>
            <p>1.3 milhões de ouvintes mensais no Spotify</p>
            <p>+220 milhões de views no clipe oficial de “A Noite”</p>
            <p>+140 milhões de plays no Spotify em “A Noite”</p>
            <p>+100 shows realizados nos últimos 24 meses</p>
          </div>
        </div> */}

        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row mt-10">
          {/* Instagram */}
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-pink-600 text-white px-5 transition-colors hover:bg-pink-700 md:w-[158px]"
            href="https://www.instagram.com/tiemusica/?hl=es"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src="/insta.svg" alt="Instagram" width={20} height={20} />
            @tiemusica
          </a>

          {/* Spotify */}
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-green-600 text-white px-5 transition-colors hover:bg-green-700 md:w-[158px]"
            href="https://open.spotify.com/intl-pt/artist/5rTjH3aABAmPM5B6DZebZ7"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src="/spotify.svg" alt="Spotify" width={20} height={20} />
            Playlist Tiê
          </a>

          {/* YouTube */}
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-red-600 text-white px-5 transition-colors hover:bg-red-700 md:w-[158px]"
            href="https://www.youtube.com/watch?v=1Ngn3fZIK2E"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image src="/youtube.svg" alt="YouTube" width={20} height={20} />
            YouTube Tiê
          </a>
        </div>
         <div className="w-full overflow-hidden mt-16">
  <div className="flex animate-scroll gap-8 justify-center items-center">
    <Image src="/AXE.png" alt="Axe" width={40} height={40} />
    <Image src="/Bancodobrasil.png" alt="BDC" width={40} height={40} />
    <Image src="/coral.png" alt="Coral" width={40} height={40} />
    <Image src="/natura.png" alt="Natura" width={40} height={40} />
    <Image src="/needs.png" alt="Needs" width={40} height={40} />
    <Image src="/pampers.png" alt="Pampers" width={40} height={40} />
    <Image src="/semparar.png" alt="semparar" width={40} height={40} />
  </div>
</div>
      </main>
    </div>
  );
}
