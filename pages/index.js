import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [entered, setEntered] = useState(false);
  const introRef = useRef();
  const mainRef = useRef();
  const projectsRef = useRef([]);
  projectsRef.current = [];

  useEffect(() => {
    // Cursor trail
    const trail = document.createElement('div');
    trail.style.position = 'absolute';
    trail.style.width = '10px';
    trail.style.height = '10px';
    trail.style.borderRadius = '50%';
    trail.style.background = '#39ff14';
    trail.style.pointerEvents = 'none';
    trail.style.mixBlendMode = 'screen';
    trail.style.zIndex = '9999';
    document.body.appendChild(trail);
    const move = (e) => {
      trail.style.left = e.pageX + 'px';
      trail.style.top = e.pageY + 'px';
    };
    window.addEventListener('mousemove', move);
    return () => {
      window.removeEventListener('mousemove', move);
      trail.remove();
    };
  }, []);

  useEffect(() => {
    if (!entered) return;
    // GSAP scroll reveal for project cards and headings
    gsap.utils.toArray('.reveal').forEach((el) => {
      gsap.fromTo(el, { y: 30, autoAlpha: 0 }, {
        duration: 0.9,
        y: 0,
        autoAlpha: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    });
  }, [entered]);

  const onEnterClick = () => {
    // Retro TV flicker effect timeline then show main content
    const tl = gsap.timeline({
      onComplete: () => setEntered(true)
    });

    // flicker overlay
    tl.to(introRef.current, { duration: 0.05, autoAlpha: 0.9 })
      .to(introRef.current, { duration: 0.04, autoAlpha: 0.2 })
      .to(introRef.current, { duration: 0.06, autoAlpha: 1 })
      .to(introRef.current, { duration: 0.08, autoAlpha: 0 }, "+=0.02")
      .set(introRef.current, { clearProps: 'all' });

    // small camera pulse
    tl.fromTo(mainRef.current, { scale: 1.02 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1,0.6)' }, '-=0.2');
  };

  const addProjectRef = (el) => {
    if (el && !projectsRef.current.includes(el)) projectsRef.current.push(el);
  };

  return (
    <div className='min-h-screen bg-black text-pink-300 font-mono relative overflow-hidden dark vhs-scan'>
      {!entered && (
        <div className='min-h-screen flex items-center justify-center z-50 relative'>
          <div className='p-8 border-4 border-pink-500 rounded-xl retro-btn animate-pulse'>
            <h1 className='text-4xl md:text-6xl mb-6 text-center text-[#39ff14]'>WELCOME TO MY WORLD</h1>
            <p className='text-sm mb-4 text-pastel-purple text-center'>Press ENTER to flicker into the archive</p>
            <div className='flex justify-center'>
              <button
                onClick={onEnterClick}
                className='px-6 py-3 bg-pink-500 text-black font-bold uppercase tracking-widest border-2 border-[#39ff14] rounded-lg shadow-[0_0_15px_#39ff14] hover:scale-110 transition-transform duration-300'
              >
                ENTER
              </button>
            </div>
          </div>
          {/* flicker overlay element */}
          <div ref={introRef} className='crt-flicker pointer-events-none'></div>
        </div>
      )}

      <main ref={mainRef} className='relative z-20 p-6 md:p-12'>
        <header className='mb-8 reveal'>
          <h2 className='text-3xl sm:text-4xl md:text-5xl' data-parallax='-0.05'>thecytrowaveartist</h2>
          <p className='text-pastel-pink max-w-xl' data-parallax='-0.1'>Y2K glitchcore experimental filmmaker. Blending motion, music, and memory.</p>
        </header>

        <section className='grid gap-6 md:grid-cols-2'>
          <article ref={addProjectRef} className='bg-gradient-to-br from-pastel-purple to-neon-blue p-4 rounded-2xl shadow-lg transform hover:scale-105 transition-transform reveal'>
            <img src='https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop' alt='project' className='w-full h-44 object-cover rounded-md mb-3' />
            <h3 className='text-xl font-bold'>Mother's Rot</h3>
            <p className='text-sm'>Spoken word and visual poem — raw montage and VHS textures.</p>
          </article>

          <article ref={addProjectRef} className='bg-black/40 border border-pastel-purple p-4 rounded-2xl reveal'>
            <img src='https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?q=80&w=800&auto=format&fit=crop' alt='project2' className='w-full h-44 object-cover rounded-md mb-3' />
            <h3 className='text-xl font-bold'>CTRL+GLITCH</h3>
            <p className='text-sm'>AE motion loop series exploring data decay and nostalgia.</p>
          </article>
        </section>

        <section className='mt-10 reveal'>
          <h4 className='text-xl mb-3'>Connect</h4>
          <div className='flex gap-4'>
            <a href='https://instagram.com/thecytrowaveartist' target='_blank' rel='noreferrer' className='underline'>Instagram</a>
            <a href='https://youtube.com/@thecytrowaveartist' target='_blank' rel='noreferrer' className='underline'>YouTube</a>
            <a href='https://discord.gg/yourserverlink' target='_blank' rel='noreferrer' className='underline'>Discord</a>
          </div>
        </section>

        <footer className='mt-16 text-xs text-center text-pastel-pink opacity-60 reveal'>
          <p>© 2025 thecytrowaveartist. Built with vibes + VHS ghosts.</p>
        </footer>
      </main>
    </div>
  );
}
