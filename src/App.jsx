

// import { useState } from "react";
// import {
//   ArrowUpRight,
//   ArrowDown,
//   Menu,
//   X,
//   Leaf,
//   Heart,
//   Sprout,
// } from "lucide-react";
// import "./App.css";

// function App() {
//   const [menuOpen, setMenuOpen] = useState(false);

//   const closeMenu = () => setMenuOpen(false);

//   const services = [
//     {
//       number: "01",
//       title: "Individual Counselling",
//       description:
//         "A supportive space to explore your thoughts, emotions and personal challenges.",
//       icon: Heart,
//     },
//     {
//       number: "02",
//       title: "Relationship Counselling",
//       description:
//         "Build understanding, improve communication and navigate relationship challenges.",
//       icon: Leaf,
//     },
//     {
//       number: "03",
//       title: "Personal Growth",
//       description:
//         "Discover your strengths, build confidence and move towards meaningful change.",
//       icon: Sprout,
//     },
//   ];

//   return (
//     <main>
//       {/* NAVBAR */}
//       <header className="navbar">
//         <a href="#home" className="brand" onClick={closeMenu}>
//           <img src="/logo.jpeg" alt="KORU Counselling logo" />
//           <span>
//             KORU
//             <small>COUNSELLING</small>
//           </span>
//         </a>

//         <button
//           className="menu-toggle"
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label="Toggle navigation"
//           aria-expanded={menuOpen}
//         >
//           {menuOpen ? <X /> : <Menu />}
//         </button>

//         <nav className={menuOpen ? "nav-links active" : "nav-links"}>
//           <a href="#philosophy" onClick={closeMenu}>Our philosophy</a>
//           <a href="#services" onClick={closeMenu}>Services</a>
//           <a href="#approach" onClick={closeMenu}>Our approach</a>
//           <a href="#contact" onClick={closeMenu}>Contact</a>

//           <a href="#contact" className="nav-cta" onClick={closeMenu}>
//             Let's talk <ArrowUpRight size={16} />
//           </a>
//         </nav>
//       </header>

//       {/* CENTERED VIDEO HERO */}
//       <section className="hero" id="home">
//         <div className="hero-video">
//           <video
//             autoPlay
//             muted
//             loop
//             playsInline
//             preload="metadata"
//             poster="/hero-poster.jpg"
//           >
//             <source src="/videos/koru.mp4" type="video/mp4" />
//             Your browser does not support the video tag.
//           </video>

//           <div className="video-caption">
//             <span>Sometimes, the first step is simply talking.</span>

//             <span className="video-caption-icon">
//               <ArrowDown size={17} />
//             </span>
//           </div>
//         </div>
//       </section>

//       {/* PHILOSOPHY */}
//       <section className="philosophy section-padding" id="philosophy">
//         <div className="section-label">
//           <span>01</span>
//           <span>OUR PHILOSOPHY</span>
//         </div>

//         <div className="philosophy-grid">
//           <h2>
//             You don't have to
//             <em> figure it all out</em>
//             on your own.
//           </h2>

//           <div className="philosophy-text">
//             <p>
//               Life brings moments of change, uncertainty and challenge.
//               Sometimes, having someone who listens without judgement can
//               make all the difference.
//             </p>

//             <p>
//               At KORU Counselling, we believe that growth begins when you
//               have the space to understand yourself, feel supported and
//               move forward at your own pace.
//             </p>

//             <a href="#approach" className="text-link">
//               Discover our philosophy
//               <ArrowUpRight size={17} />
//             </a>
//           </div>
//         </div>

//         <div className="philosophy-bottom">
//           <span>SPACE TO REFLECT</span>
//           <span>SUPPORT TO GROW</span>
//           <span>FREEDOM TO BEGIN AGAIN</span>
//         </div>
//       </section>

//       {/* SERVICES */}
//       <section className="services section-padding" id="services">
//         <div className="section-label">
//           <span>02</span>
//           <span>HOW WE CAN SUPPORT YOU</span>
//         </div>

//         <div className="services-heading">
//           <div>
//             <h2>
//               Support for every
//               <em> step of your journey.</em>
//             </h2>

//             <p>
//               A compassionate space to explore, understand and grow.
//             </p>
//           </div>

//           <span className="services-decoration">
//             <Leaf size={48} />
//           </span>
//         </div>

//         <div className="services-grid">
//           {services.map((service) => {
//             const Icon = service.icon;

//             return (
//               <article className="service-card" key={service.number}>
//                 <div className="service-top">
//                   <span>{service.number}</span>
//                   <Icon size={23} strokeWidth={1.3} />
//                 </div>

//                 <h3>{service.title}</h3>
//                 <p>{service.description}</p>

//                 <a
//                   href="#contact"
//                   aria-label={`Enquire about ${service.title}`}
//                 >
//                   <ArrowUpRight size={20} />
//                 </a>
//               </article>
//             );
//           })}
//         </div>
//       </section>

//       {/* APPROACH */}
//       <section className="approach section-padding" id="approach">
//         <div className="approach-visual">
//           <div className="approach-circle">
//             <div className="circle-inner">
//               <Leaf size={46} strokeWidth={1} />
//               <span>GROW AT YOUR OWN PACE</span>
//             </div>
//           </div>

//           <span className="approach-visual-caption">
//             A LITTLE SPACE CAN CREATE A LOT OF CHANGE.
//           </span>
//         </div>

//         <div className="approach-content">
//           <div className="section-label">
//             <span>03</span>
//             <span>OUR APPROACH</span>
//           </div>

//           <h2>
//             Your journey.
//             <em> Your pace.</em>
//             Your space.
//           </h2>

//           <p>
//             We understand that every person's experience is different.
//             Our approach is centred on listening, understanding and
//             providing a supportive environment where you can feel
//             comfortable being yourself.
//           </p>

//           <p>
//             There is no need to have all the answers before you begin.
//             We are here to help you take the next step.
//           </p>

//           <a href="#contact" className="text-link">
//             Take the first step
//             <ArrowUpRight size={17} />
//           </a>
//         </div>
//       </section>

//       {/* CONTACT */}
//       <section className="contact section-padding" id="contact">
//         <span className="contact-eyebrow">
//           A NEW BEGINNING CAN START HERE
//         </span>

//         <h2>
//           Sometimes, all it takes
//           <em> is a conversation.</em>
//         </h2>

//         <p>
//           You deserve a space where you feel heard, understood and supported.
//         </p>

//         <a
//           href="mailto:hello@korucounselling.com"
//           className="contact-button"
//         >
//           Let's start a conversation
//           <ArrowUpRight size={18} />
//         </a>

//         <div className="contact-decoration">
//           <Leaf size={35} strokeWidth={1} />
//         </div>
//       </section>

//       {/* FOOTER */}
//       <footer className="footer">
//         <a href="#home" className="footer-brand">
//           <img src="/logo.jpeg" alt="KORU Counselling logo" />
//           <span>
//             KORU
//             <small>COUNSELLING</small>
//           </span>
//         </a>

//         <p>Supporting you through every new beginning.</p>

//         <div className="footer-links">
//           <a href="#philosophy">Philosophy</a>
//           <a href="#services">Services</a>
//           <a href="#approach">Our approach</a>
//           <a href="#contact">Contact</a>
//         </div>

//         <div className="footer-bottom">
//           <span>
//             © {new Date().getFullYear()} KORU Counselling. All rights reserved.
//           </span>

//           <a href="#home">Back to top ↑</a>
//         </div>
//       </footer>
//     </main>
//   );
// }

// export default App;

// import { useEffect, useRef, useState } from "react";
// import {
//   ArrowUpRight,
//   ArrowDown,
//   Menu,
//   X,
//   Leaf,
//   Heart,
//   Sprout,
//   Play,
//   Pause,
//   Volume2,
//   VolumeX,
// } from "lucide-react";
// import "./App.css";

// function App() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isPlaying, setIsPlaying] = useState(true);
//   const [isMuted, setIsMuted] = useState(true);
//   const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

//   const videoRef = useRef(null);

//   // Detect reduced-motion preference
//   useEffect(() => {
//     const mediaQuery = window.matchMedia(
//       "(prefers-reduced-motion: reduce)"
//     );

//     const updatePreference = () => {
//       setPrefersReducedMotion(mediaQuery.matches);
//     };

//     updatePreference();
//     mediaQuery.addEventListener?.("change", updatePreference);

//     return () => {
//       mediaQuery.removeEventListener?.("change", updatePreference);
//     };
//   }, []);

//   // Header scroll effect
//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 20);
//     };

//     window.addEventListener("scroll", handleScroll);
//     handleScroll();

//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   // Video playback and mute control
//   useEffect(() => {
//     const video = videoRef.current;

//     if (!video) return;

//     video.muted = isMuted;

//     if (isPlaying && !prefersReducedMotion) {
//       video.play().catch(() => {
//         setIsPlaying(false);
//       });
//     } else {
//       video.pause();
//     }
//   }, [isPlaying, isMuted, prefersReducedMotion]);

//   const closeMenu = () => {
//     setMenuOpen(false);
//   };

//   const togglePlayback = () => {
//     setIsPlaying((playing) => !playing);
//   };

//   const services = [
//     {
//       number: "01",
//       title: "Individual Counselling",
//       description:
//         "A supportive space to explore your thoughts, emotions and personal challenges.",
//       icon: Heart,
//     },
//     {
//       number: "02",
//       title: "Relationship Counselling",
//       description:
//         "Build understanding, improve communication and navigate relationship challenges.",
//       icon: Leaf,
//     },
//     {
//       number: "03",
//       title: "Personal Growth",
//       description:
//         "Discover your strengths, build confidence and move towards meaningful change.",
//       icon: Sprout,
//     },
//   ];

//   return (
//     <main>
//       {/* HEADER */}

//       <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
//         <a href="#home" className="brand" onClick={closeMenu}>
//           <img src="/logo.png" alt="KORU Counselling" />

//           <span className="brand-wordmark">
//             KORU
//             <small>COUNSELLING</small>
//           </span>
//         </a>

//         <button
//           className="menu-toggle"
//           onClick={() => setMenuOpen((open) => !open)}
//           aria-label={menuOpen ? "Close navigation" : "Open navigation"}
//           aria-expanded={menuOpen}
//           aria-controls="primary-navigation"
//           type="button"
//         >
//           {menuOpen ? <X size={22} /> : <Menu size={22} />}
//         </button>

//         <nav
//           id="primary-navigation"
//           className={menuOpen ? "nav-links active" : "nav-links"}
//           aria-label="Main navigation"
//         >
//           <a href="#philosophy" onClick={closeMenu}>
//             Our philosophy
//           </a>

//           <a href="#services" onClick={closeMenu}>
//             Services
//           </a>

//           <a href="#approach" onClick={closeMenu}>
//             Our approach
//           </a>

//           <a href="#contact" className="nav-cta" onClick={closeMenu}>
//             Let's talk <ArrowUpRight size={16} />
//           </a>
//         </nav>
//       </header>

//       {/* HERO */}

//       <section className="hero" id="home">
//         <div className="hero-intro">
//           <h1>
//             You deserve a space to be heard, understood and supported.
//           </h1>

//           <p className="hero-subline">
//             Your journey. Your growth. Your new beginning.
//           </p>

//           <div className="hero-actions">
//             <a href="#contact" className="button button-primary">
//               Book a free consultation
//               <ArrowUpRight size={17} />
//             </a>

//             <a href="#approach" className="button button-outline">
//               How it works
//             </a>
//           </div>

//           <p className="hero-trust">
//             Confidential <span>·</span> Online &amp; in person{" "}
//             <span>·</span> Free first consultation
//           </p>
//         </div>

//         {/* HERO VIDEO */}

//         <div className="hero-video-wrap">
//           <div className="hero-video">
//            <video
//   ref={videoRef}
//   className="hero-video"
//   autoPlay
//   muted
//   loop
//   playsInline
//   poster="/hero-poster.jpg"
// >
//   <source src="/videos/koru1.mp4" type="video/mp4" />
// </video>
//             <div className="video-controls" aria-label="Video controls">
//               <button
//                 type="button"
//                 onClick={togglePlayback}
//                 aria-label={isPlaying ? "Pause video" : "Play video"}
//                 title={isPlaying ? "Pause video" : "Play video"}
//               >
//                 {isPlaying ? (
//                   <Pause size={17} />
//                 ) : (
//                   <Play size={17} />
//                 )}
//               </button>

//               <button
//                 type="button"
//                 onClick={() => setIsMuted((muted) => !muted)}
//                 aria-label={isMuted ? "Unmute video" : "Mute video"}
//                 title={isMuted ? "Unmute video" : "Mute video"}
//               >
//                 {isMuted ? (
//                   <VolumeX size={17} />
//                 ) : (
//                   <Volume2 size={17} />
//                 )}
//               </button>
//             </div>
//           </div>

//           <div className="video-under-note">
//             <span>
//               Sometimes, the first step is simply talking.
//             </span>

//             <a
//               href="#philosophy"
//               aria-label="Continue to our philosophy"
//             >
//               <ArrowDown size={17} />
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* PHILOSOPHY */}

//       <section
//         className="philosophy section-padding"
//         id="philosophy"
//       >
//         <div className="section-label">
//           <span>01</span>
//           <span>OUR PHILOSOPHY</span>
//         </div>

//         <div className="philosophy-grid">
//           <h2>
//             You don't have to
//             <em> figure it all out</em>
//             on your own.
//           </h2>

//           <div className="philosophy-text">
//             <p>
//               Life brings moments of change, uncertainty and challenge.
//               Sometimes, having someone who listens without judgement
//               can make all the difference.
//             </p>

//             <p>
//               At KORU Counselling, we believe that growth begins when
//               you have the space to understand yourself, feel supported
//               and move forward at your own pace.
//             </p>

//             <a href="#approach" className="text-link">
//               Discover our philosophy
//               <ArrowUpRight size={17} />
//             </a>
//           </div>
//         </div>

//         <div className="philosophy-bottom">
//           <span>SPACE TO REFLECT</span>
//           <span>SUPPORT TO GROW</span>
//           <span>FREEDOM TO BEGIN AGAIN</span>
//         </div>
//       </section>

//       {/* SERVICES */}

//       <section className="services section-padding" id="services">
//         <div className="section-label">
//           <span>02</span>
//           <span>HOW WE CAN SUPPORT YOU</span>
//         </div>

//         <div className="services-heading">
//           <div>
//             <h2>
//               Support for every
//               <em> step of your journey.</em>
//             </h2>

//             <p>
//               A compassionate space to explore, understand and grow.
//             </p>
//           </div>

//           <span className="services-decoration" aria-hidden="true">
//             <Leaf size={48} />
//           </span>
//         </div>

//         <div className="services-grid">
//           {services.map((service) => {
//             const Icon = service.icon;

//             return (
//               <article className="service-card" key={service.number}>
//                 <div className="service-top">
//                   <span>{service.number}</span>
//                   <Icon size={23} strokeWidth={1.3} />
//                 </div>

//                 <h3>{service.title}</h3>

//                 <p>{service.description}</p>

//                 <a
//                   href="#contact"
//                   aria-label={`Enquire about ${service.title}`}
//                 >
//                   <ArrowUpRight size={20} />
//                 </a>
//               </article>
//             );
//           })}
//         </div>
//       </section>

//       {/* APPROACH */}

//       <section className="approach section-padding" id="approach">
//         <div className="approach-visual">
//           <div className="approach-circle">
//             <div className="circle-inner">
//               <Leaf size={46} strokeWidth={1} />
//               <span>GROW AT YOUR OWN PACE</span>
//             </div>
//           </div>

//           <span className="approach-visual-caption">
//             A LITTLE SPACE CAN CREATE A LOT OF CHANGE.
//           </span>
//         </div>

//         <div className="approach-content">
//           <div className="section-label">
//             <span>03</span>
//             <span>OUR APPROACH</span>
//           </div>

//           <h2>
//             Your journey.
//             <em> Your pace.</em>
//             Your space.
//           </h2>

//           <p>
//             We understand that every person's experience is different.
//             Our approach is centred on listening, understanding and
//             providing a supportive environment where you can feel
//             comfortable being yourself.
//           </p>

//           <p>
//             There is no need to have all the answers before you begin.
//             We are here to help you take the next step.
//           </p>

//           <a href="#contact" className="text-link">
//             Take the first step
//             <ArrowUpRight size={17} />
//           </a>
//         </div>
//       </section>

//       {/* CONTACT */}

//       <section className="contact section-padding" id="contact">
//         <span className="contact-eyebrow">
//           A NEW BEGINNING CAN START HERE
//         </span>

//         <h2>
//           Sometimes, all it takes
//           <em> is a conversation.</em>
//         </h2>

//         <p>
//           You deserve a space where you feel heard, understood and supported.
//         </p>

//         <a
//           href="mailto:hello@korucounselling.com"
//           className="contact-button"
//         >
//           Let's start a conversation
//           <ArrowUpRight size={18} />
//         </a>

//         <div className="contact-decoration" aria-hidden="true">
//           <Leaf size={35} strokeWidth={1} />
//         </div>
//       </section>

//       {/* FOOTER */}

//       <footer className="footer">
//         <a href="#home" className="footer-brand">
//           <img src="/logo.png" alt="" />

//           <span>
//             KORU
//             <small>COUNSELLING</small>
//           </span>
//         </a>

//         <p>Supporting you through every new beginning.</p>

//         <div className="footer-links">
//           <a href="#philosophy">Philosophy</a>
//           <a href="#services">Services</a>
//           <a href="#approach">Our approach</a>
//           <a href="#contact">Contact</a>
//         </div>

//         <div className="footer-bottom">
//           <span>
//             © {new Date().getFullYear()} KORU Counselling. All rights reserved.
//           </span>

//           <a href="#home">Back to top ↑</a>
//         </div>
//       </footer>
//     </main>
//   );
// }

// export default App;

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
  Leaf,
  Heart,
  Sprout,
  Play,
  Pause,
  Volume2,
  VolumeX,
} from "lucide-react";
import "./App.css";
import { ShieldCheck, Users, Brain } from "lucide-react";
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const videoRef = useRef(null);

  // Detect reduced-motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    updatePreference();
    mediaQuery.addEventListener?.("change", updatePreference);

    return () => {
      mediaQuery.removeEventListener?.("change", updatePreference);
    };
  }, []);

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Video playback and mute control
  useEffect(() => {
    const video = videoRef.current;

    if (!video) return;

    video.muted = isMuted;

    if (isPlaying && !prefersReducedMotion) {
      video.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      video.pause();
    }
  }, [isPlaying, isMuted, prefersReducedMotion]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const togglePlayback = () => {
    setIsPlaying((playing) => !playing);
  };

  const services = [
    {
      number: "01",
      title: "Individual Counselling",
      description:
        "A supportive space to explore your thoughts, emotions and personal challenges.",
      icon: Heart,
    },
    {
      number: "02",
      title: "Relationship Counselling",
      description:
        "Build understanding, improve communication and navigate relationship challenges.",
      icon: Leaf,
    },
    {
      number: "03",
      title: "Personal Growth",
      description:
        "Discover your strengths, build confidence and move towards meaningful change.",
      icon: Sprout,
    },
  ];

  return (
    <main>
      {/* HEADER */}

      <header className={`navbar ${isScrolled ? "scrolled" : ""}`}>
        <a href="#home" className="brand" onClick={closeMenu}>
          <img src="/logo.jpeg" alt="KORU Counselling" />

          <span className="brand-wordmark">
            KORU
            <small>COUNSELLING</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          type="button"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? "nav-links active" : "nav-links"}
          aria-label="Main navigation"
        >
          <a href="#philosophy" onClick={closeMenu}>
            Our philosophy
          </a>

          <a href="#services" onClick={closeMenu}>
            Services
          </a>

          <a href="#approach" onClick={closeMenu}>
            Our approach
          </a>

          <a href="#contact" className="nav-cta" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      {/* HERO */}

      <section className="hero" id="home">
        <div className="hero-intro">
          <h1>
            You deserve a space to be heard, understood and supported.
          </h1>

          <p className="hero-subline">
            Your journey. Your growth. Your new beginning.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="button button-primary">
              Book a free consultation
              <ArrowUpRight size={17} />
            </a>

            <a href="#approach" className="button button-outline">
              How it works
            </a>
          </div>

          <p className="hero-trust">
            Confidential <span>·</span> Online &amp; in person{" "}
            <span>·</span> Free first consultation
          </p>
        </div>

        {/* HERO VIDEO */}

        <div className="hero-video-wrap">
          <div className="hero-video">
            <video
              ref={videoRef}
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              poster="/hero-poster.jpg"
            >
              <source src="/videos/koru1.mp4" type="video/mp4" />
            </video>

            <div className="video-controls" aria-label="Video controls">
              <button
                type="button"
                onClick={togglePlayback}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                title={isPlaying ? "Pause video" : "Play video"}
              >
                {isPlaying ? (
                  <Pause size={17} />
                ) : (
                  <Play size={17} />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsMuted((muted) => !muted)}
                aria-label={isMuted ? "Unmute video" : "Mute video"}
                title={isMuted ? "Unmute video" : "Mute video"}
              >
                {isMuted ? (
                  <VolumeX size={17} />
                ) : (
                  <Volume2 size={17} />
                )}
              </button>
            </div>
          </div>

          <div className="video-under-note">
            <span>
              Sometimes, the first step is simply talking.
            </span>

            <a
              href="#philosophy"
              aria-label="Continue to our philosophy"
            >
              <ArrowDown size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* HEALING JOURNEYS */}
      <section className="healing-journeys" id="healing-journeys">
  <div className="healing-inner">
    <div className="healing-image-wrap">
      <img
        src="/img1.png"
        alt="Illustration of a woman peacefully meditating"
        className="healing-image"
        loading="lazy"
      />
    </div>

    <div className="healing-content">
      <div className="section-label">
        <span>HEALING JOURNEYS</span>
      </div>

    <h2>
  <span className="healing-heading-bronze">
    A space to heal,
  </span>
  <span className="healing-heading-black">
    grow and begin again.
  </span>
</h2>

      <p>
        KORU Counselling offers a calm, welcoming space where you
        feel heard, understood and supported. Through online and
        in-person sessions, our counsellors combine empathy with
        evidence-based practices to help you navigate life's
        challenges and move towards meaningful growth.
      </p>

      <a href="#contact" className="text-link">
        Begin your journey
        <ArrowUpRight size={17} />
      </a>
    </div>
  </div>
</section>

{/* WHY CHOOSE KORU */}

<section className="why-koru" id="why-koru">
  <div className="why-koru-inner">

    <div className="why-koru-intro">
      <span className="why-koru-label">
        WHY CHOOSE KORU
      </span>

      <h2>
        Care that meets
        <em> you where you are.</em>
      </h2>

      <p>
        Every journey is different. We create a safe and
        welcoming space where you can explore your thoughts,
        feel understood and take meaningful steps towards
        a healthier relationship with yourself.
      </p>

      <a href="#contact" className="why-koru-link">
        Begin your journey
        <ArrowUpRight size={17} />
      </a>
    </div>

    <div className="why-koru-grid">

      <div className="why-koru-card">
        <div className="why-koru-icon">
          <ShieldCheck size={25} strokeWidth={1.4} />
        </div>
        <span className="why-koru-number">01</span>
        <h3>A Safe Space</h3>
        <p>
          A welcoming, non-judgmental environment where
          you can express yourself openly and honestly.
        </p>
      </div>

      <div className="why-koru-card">
        <div className="why-koru-icon">
          <Users size={25} strokeWidth={1.4} />
        </div>
        <span className="why-koru-number">02</span>
        <h3>Personalised Care</h3>
        <p>
          Support that recognises your individual needs,
          experiences and personal journey.
        </p>
      </div>

      <div className="why-koru-card">
        <div className="why-koru-icon">
          <Brain size={25} strokeWidth={1.4} />
        </div>
        <span className="why-koru-number">03</span>
        <h3>Thoughtful Guidance</h3>
        <p>
          An empathetic approach informed by evidence-based
          counselling practices.
        </p>
      </div>

      <div className="why-koru-card">
        <div className="why-koru-icon">
          <Sprout size={25} strokeWidth={1.4} />
        </div>
        <span className="why-koru-number">04</span>
        <h3>Growth at Your Pace</h3>
        <p>
          Take small, meaningful steps towards understanding
          yourself and creating positive change.
        </p>
      </div>

    </div>
  </div>
</section>


      {/* SERVICES */}

        

      <section className="services section-padding" id="services">
        <div className="section-label">
          <span>02</span>
          <span>HOW WE CAN SUPPORT YOU</span>
        </div>

        <div className="services-heading">
          <div>
            <h2>
              Support for every
              <em> step of your journey.</em>
            </h2>

            <p>
              A compassionate space to explore, understand and grow.
            </p>
          </div>

          <span className="services-decoration" aria-hidden="true">
            <Leaf size={48} />
          </span>
        </div>

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span>{service.number}</span>
                  <Icon size={23} strokeWidth={1.3} />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a
                  href="#contact"
                  aria-label={`Enquire about ${service.title}`}
                >
                  <ArrowUpRight size={20} />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      {/* APPROACH */}

      <section className="approach section-padding" id="approach">
        <div className="approach-visual">
          <div className="approach-circle">
            <div className="circle-inner">
              <Leaf size={46} strokeWidth={1} />
              <span>GROW AT YOUR OWN PACE</span>
            </div>
          </div>

          <span className="approach-visual-caption">
            A LITTLE SPACE CAN CREATE A LOT OF CHANGE.
          </span>
        </div>

        <div className="approach-content">
          <div className="section-label">
            <span>03</span>
            <span>OUR APPROACH</span>
          </div>

          <h2>
            Your journey.
            <em> Your pace.</em>
            Your space.
          </h2>

          <p>
            We understand that every person's experience is different.
            Our approach is centred on listening, understanding and
            providing a supportive environment where you can feel
            comfortable being yourself.
          </p>

          <p>
            There is no need to have all the answers before you begin.
            We are here to help you take the next step.
          </p>

          <a href="#contact" className="text-link">
            Take the first step
            <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* CONTACT */}

      <section className="contact section-padding" id="contact">
        <span className="contact-eyebrow">
          A NEW BEGINNING CAN START HERE
        </span>

        <h2>
          Sometimes, all it takes
          <em> is a conversation.</em>
        </h2>

        <p>
          You deserve a space where you feel heard, understood and supported.
        </p>

        <a
          href="mailto:hello@korucounselling.com"
          className="contact-button"
        >
          Let's start a conversation
          <ArrowUpRight size={18} />
        </a>

        <div className="contact-decoration" aria-hidden="true">
          <Leaf size={35} strokeWidth={1} />
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="footer-brand">
          <img src="/logo.png" alt="" />

          <span>
            KORU
            <small>COUNSELLING</small>
          </span>
        </a>

        <p>Supporting you through every new beginning.</p>

        <div className="footer-links">
          <a href="#philosophy">Philosophy</a>
          <a href="#services">Services</a>
          <a href="#approach">Our approach</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} KORU Counselling. All rights reserved.
          </span>

          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default App;
