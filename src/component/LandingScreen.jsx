// // // import React, { useState, useEffect, useRef } from 'react';
// // // import {
// // //   FileText, Layout, Smartphone, Palette,
// // //   Eye, Flame, ChevronLeft, ChevronRight
// // // } from 'lucide-react';
// // // import "../style/Landing.css";

// // // const ModernLandingPage = () => {
// // //   const [activeTab, setActiveTab] = useState("mission");
// // //   const [activeCard, setActiveCard] = useState('storytelling');
// // //   const [typedText, setTypedText] = useState('');
// // //   const [scrollY, setScrollY] = useState(0);
// // //   const scrollContainerRef = useRef(null);
// // //   const fullText = "India's effective learning platform";

// // //   useEffect(() => {
// // //     const handleScroll = () => {
// // //       setScrollY(window.scrollY);
// // //     };
// // //     window.addEventListener('scroll', handleScroll);
// // //     return () => window.removeEventListener('scroll', handleScroll);
// // //   }, []);

// // //   useEffect(() => {
// // //     let index = 0;
// // //     let typing = true;
// // //     const interval = setInterval(() => {
// // //       if (typing) {
// // //         if (index <= fullText.length) {
// // //           setTypedText(fullText.slice(0, index));
// // //           index++;
// // //         } else {
// // //           typing = false;
// // //           setTimeout(() => {
// // //             typing = true;
// // //             index = 0;
// // //           }, 2000);
// // //         }
// // //       }
// // //     }, 100);
// // //     return () => clearInterval(interval);
// // //   }, []);

// // //   const scrollVideos = (direction) => {
// // //     if (scrollContainerRef.current) {
// // //       const scrollAmount = direction === 'left' ? -400 : 400;
// // //       scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
// // //     }
// // //   };

// // //   return (
// // //     <div className="modern-landing">
// // //       <section className="hero-section">
// // //         <video autoPlay loop muted playsInline className="hero-video">
// // //           <source src="/videoMC.mp4" type="video/mp4" />
// // //         </video>
// // //         <div className="hero-overlay" />
// // //         <div className="hero-content-transparent">
// // //           <h1 className="hero-title">
// // //             {typedText}
// // //             <span className="cursor">|</span>
// // //           </h1>
// // //           <p className="hero-subtitle">
// // //             "Striving to create an ecosystem of limitless possibilities"
// // //           </p>
// // //           <p className="hero-description">
// // //             We are here to cater the talent development need's of the generations to come in
// // //             By complementing the mainstream education and thereby upskill human capital to aid the inclusive growth of any society.
// // //           </p>
// // //         </div>
// // //       </section>

// // import React, { useState, useEffect, useRef } from 'react';
// // import {
// //   FileText, Layout, Smartphone, Palette,
// //   Eye, Flame, ChevronLeft, ChevronRight, ArrowRight
// // } from 'lucide-react';
// // import "../style/Landing.css";

// // const ModernLandingPage = () => {
// //   const [activeTab, setActiveTab] = useState("mission");
// //   const [activeCard, setActiveCard] = useState('storytelling');
// //   const [typedText, setTypedText] = useState('');
// //   const [scrollY, setScrollY] = useState(0);
// //   const scrollContainerRef = useRef(null);
// //   const fullText = "India's effective learning platform";

// //   useEffect(() => {
// //     const handleScroll = () => {
// //       setScrollY(window.scrollY);
// //     };
// //     window.addEventListener('scroll', handleScroll);
// //     return () => window.removeEventListener('scroll', handleScroll);
// //   }, []);

// //   useEffect(() => {
// //     let index = 0;
// //     let typing = true;
// //     const interval = setInterval(() => {
// //       if (typing) {
// //         if (index <= fullText.length) {
// //           setTypedText(fullText.slice(0, index));
// //           index++;
// //         } else {
// //           typing = false;
// //           setTimeout(() => {
// //             typing = true;
// //             index = 0;
// //           }, 2000);
// //         }
// //       }
// //     }, 100);
// //     return () => clearInterval(interval);
// //   }, []);

// //   const scrollVideos = (direction) => {
// //     if (scrollContainerRef.current) {
// //       const scrollAmount = direction === 'left' ? -400 : 400;
// //       scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
// //     }
// //   };

// //   return (
// //     <div className="modern-landing">
// //       <section className="hero-section">
// //         <video autoPlay loop muted playsInline className="hero-video">
// //           <source src="/videoMC.mp4" type="video/mp4" />
// //         </video>
// //         <div className="hero-overlay" />
// //         <div className="hero-content-transparent">
// //           <h1 className="hero-title">
// //             {typedText}
// //             <span className="cursor">|</span>
// //           </h1>
// //           <p className="hero-subtitle hero-journey">
// //             <span>Learn</span>
// //             <ArrowRight size={22} className="arrow-animate" />
// //             <span>Develop</span>
// //             <ArrowRight size={22} className="arrow-animate" />
// //             <span>Grow</span>
// //           </p>
// //           <p className="hero-description">
// //             We are here to cater the talent development need's of the generations to come in
// //             By complementing the mainstream education and thereby upskill human capital to aid the inclusive growth of any society.
// //           </p>
// //         </div>
// //       </section>

// //       <section className="about-overlap-section">
// //         <div className="about-container">
// //           <div className="about-card">
// //             <div className="about-header">
// //               <h2 className="about-title">
// //                 About <span className="text-gradient">MentorCrew</span>
// //               </h2>
// //             </div>
// //             <p className="about-text">
// //               MentorCrew envisions what India envisions for its current and future workforce - Addressing the Employability Gap and building a qualified and sustainable workforce to meet global demands. MentorCrew endeavors to contribute to this collective vision with its refreshing ideas, proven and improved pedagogical practices and championing innovative and practical approaches to skill development. We at MentorCrew strongly believe that scalability and agility in our solutions can receive a positive stimulus effect by building and leveraging IT tools and digital platforms.
// //             </p>
// //           </div>
// //         </div>
// //       </section>

// //       <section className="mission-section-modern">
// //         <div className="section-container">
// //           <div className="mission-grid">
// //             <div className="mission-content-side">
// //               <div
// //                 className={`mission-card ${activeTab === 'mission' ? 'active' : ''}`}
// //                 onClick={() => setActiveTab('mission')}
// //               >
// //                 <div className="card-header">
// //                   <div className="card-icon-wrapper">
// //                     <Flame size={24} />
// //                   </div>
// //                   <h3 className="card-title">Mission</h3>
// //                 </div>
// //                 <p className="card-description">
// //                   A dynamic, vibrant, value-based organization that is committed to deliver learning and counsel of the highest excellence to prepare students and professionals for career readiness and successfully leverage entrepreneurial avenues/opportunities. MentorCrew is astute in spotting lacunae and opportunity in addressing the skill gaps and promoting continuous learning & development for workforce and businesses alike, now and for the future.
// //                 </p>
// //               </div>

// //               <div
// //                 className={`mission-card ${activeTab === 'vision' ? 'active' : ''}`}
// //                 onClick={() => setActiveTab('vision')}
// //               >
// //                 <div className="card-header">
// //                   <div className="card-icon-wrapper">
// //                     <Eye size={24} />
// //                   </div>
// //                   <h3 className="card-title">Vision</h3>
// //                 </div>
// //                 <p className="card-description">
// //                   Educate, Empower and Inspire to build a truly transformational, self-sufficient and valuable Human capital and thereby achieve holistic and equitable socio-economic development.
// //                 </p>
// //               </div>
// //             </div>

// //             <div className="mission-video-side">
// //               <video
// //                 key={activeTab}
// //                 // src={activeTab === 'mission' ? '/mission.mp4' : '/vision.mp4'}
// //                 src="/mission.mp4"
// //                 autoPlay
// //                 loop
// //                 muted
// //                 className="mission-video"
// //               />
// //             </div>
// //           </div>
// //         </div>
// //       </section>

// //       <section className="pace-section">
// //         <div className="section-container">
// //           <h2 className="section-title">
// //             Why Choose <span className="text-gradient">MentorCrew?</span>
// //           </h2>
// //           <p className="section-subtitle">
// //             We promise <strong>PACE</strong> in our trainings - Experience excellence through our comprehensive training methodology
// //           </p>

// //           <div className="pace-grid">
// //             {[
// //               {
// //                 letter: 'P',
// //                 video: '/letter-p.mp4',
// //                 title: 'Personalized Focus',
// //                 desc: 'Tailored learning paths designed specifically for your unique career goals and learning style',
// //                 gradient: 'linear-gradient(135deg, #2196F3, #00BCD4)'
// //               },
// //               {
// //                 letter: 'A',
// //                 video: '/letter-a.mp4',
// //                 title: 'Applied Learning',
// //                 desc: 'Hands-on practical experience with real-world projects and industry-relevant case studies',
// //                 gradient: 'linear-gradient(135deg, #3F51B5, #2196F3)'
// //               },
// //               {
// //                 letter: 'C',
// //                 video: '/letter-c.mp4',
// //                 title: 'Career Assistance',
// //                 desc: 'Comprehensive support including resume building, interview preparation, and job placement',
// //                 gradient: 'linear-gradient(135deg, #9C27B0, #3F51B5)'
// //               },
// //               {
// //                 letter: 'E',
// //                 video: '/letter-e.mp4',
// //                 title: 'Extended Query Assistance',
// //                 desc: 'Continuous mentorship and support even after course completion for long-term success',
// //                 gradient: 'linear-gradient(135deg, #E91E63, #9C27B0)'
// //               }
// //             ].map((item, i) => (
// //               <div key={i} className="pace-card">
// //                 <div className="pace-icon" style={{ background: item.gradient }}>
// //                   <video
// //                     src={item.video}
// //                     autoPlay
// //                     loop
// //                     muted
// //                     playsInline
// //                     style={{ width: "80px", height: "80px", borderRadius: "50%" }}
// //                   />
// //                 </div>
// //                 <h3 className="pace-card-title">{item.title}</h3>
// //                 <p className="pace-card-desc">{item.desc}</p>
// //               </div>
// //             ))}
// //           </div>

// //         </div>
// //       </section>

// //       <section className="love-section">
// //         <h2 className="love-title">
// //           Why we{" "}
// //           <span
// //             style={{
// //               background: "linear-gradient(135deg, #2196F3, #3F51B5)",
// //               WebkitBackgroundClip: "text",
// //               WebkitTextFillColor: "transparent",
// //               display: "inline-block"
// //             }}
// //           >
// //             love
// //           </span>{" "}
// //           what we do
// //         </h2>

// //         <div className="video-scroll-container">
// //           <div className="video-scroll-wrapper">
// //             <button className="scroll-btn left" onClick={() => scrollVideos('left')}>
// //               <ChevronLeft size={24} color="#2196F3" />
// //             </button>

// //             <div className="video-scroll" ref={scrollContainerRef}>
// //               <div className="video-item">
// //                 <iframe
// //                   src="https://www.youtube.com/embed/iG6jNMQVZn4?mute=1&loop=1&playlist=iG6jNMQVZn4&controls=1&showinfo=0&rel=0&modestbranding=1&start=6"
// //                   title="Video 1"
// //                   frameBorder="0"
// //                   allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// //                   allowFullScreen
// //                   className="video-iframe"
// //                 />
// //               </div>
// //               <div className="video-item">
// //                 <iframe
// //                   src="https://www.youtube.com/embed/fpjq7rZ9N0M?controls=1&showinfo=0&rel=0&modestbranding=1"
// //                   title="Video 2"
// //                   frameBorder="0"
// //                   allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// //                   allowFullScreen
// //                   className="video-iframe"
// //                 />
// //               </div>
// //               <div className="video-item">
// //                 <iframe
// //                   src="https://www.youtube.com/embed/iG6jNMQVZn4?mute=1&loop=1&playlist=iG6jNMQVZn4&controls=1&showinfo=0&rel=0&modestbranding=1"
// //                   title="Video 3"
// //                   frameBorder="0"
// //                   allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
// //                   allowFullScreen
// //                   className="video-iframe"
// //                 />
// //               </div>
// //             </div>

// //             <button className="scroll-btn right" onClick={() => scrollVideos('right')}>
// //               <ChevronRight size={24} color="#2196F3" />
// //             </button>
// //           </div>
// //         </div>

// //         <div className="cards-grid-wrapper">
// //           <div className="cards-grid animated-scroll">
// //             {[
// //               { id: 'storytelling', icon: FileText, title: 'Storytelling', desc: 'Memorable stories of your success & work that customers would remember and narrate.' },
// //               { id: 'content', icon: Layout, title: 'Content', desc: 'Relevant, appropriate & contextual content for effective communication.' },
// //               { id: 'technology', icon: Smartphone, title: 'Technology', desc: 'Innovative technical solutions that enhance your digital presence and user experience.' },
// //               { id: 'creativity', icon: Palette, title: 'Creativity', desc: 'Unique and imaginative approaches that help your brand stand out in a crowded marketplace.' }
// //             ].map(card => (
// //               <div
// //                 key={card.id}
// //                 onClick={() => setActiveCard(card.id)}
// //                 className={`feature-card ${activeCard === card.id ? 'active' : ''}`}
// //               >
// //                 <div className="card-content">
// //                   <div className="card-icon">
// //                     <card.icon size={28} />
// //                   </div>
// //                   <div className="card-text">
// //                     <h3 className="feature-card-title">{card.title}</h3>
// //                     <p className="card-desc">{card.desc}</p>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //             {/* Duplicate cards for seamless loop */}
// //             {[
// //               { id: 'storytelling-2', icon: FileText, title: 'Storytelling', desc: 'Memorable stories of your success & work that customers would remember and narrate.' },
// //               { id: 'content-2', icon: Layout, title: 'Content', desc: 'Relevant, appropriate & contextual content for effective communication.' },
// //               { id: 'technology-2', icon: Smartphone, title: 'Technology', desc: 'Innovative technical solutions that enhance your digital presence and user experience.' },
// //               { id: 'creativity-2', icon: Palette, title: 'Creativity', desc: 'Unique and imaginative approaches that help your brand stand out in a crowded marketplace.' }
// //             ].map(card => (
// //               <div
// //                 key={card.id}
// //                 onClick={() => setActiveCard(card.id.replace('-2', ''))}
// //                 className={`feature-card ${activeCard === card.id.replace('-2', '') ? 'active' : ''}`}
// //               >
// //                 <div className="card-content">
// //                   <div className="card-icon">
// //                     <card.icon size={28} />
// //                   </div>
// //                   <div className="card-text">
// //                     <h3 className="feature-card-title">{card.title}</h3>
// //                     <p className="card-desc">{card.desc}</p>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>
// //       </section>
// //     </div>
// //   );
// // };

// // export default ModernLandingPage;


// import React, { useState, useEffect, useRef } from 'react';
// import {
//   FileText, Layout, Smartphone, Palette,
//   Eye, Flame, ChevronLeft, ChevronRight, ArrowRight
// } from 'lucide-react';
// import "../style/Landing.css";

// const stages = [
//   { label: 'Learn', overlay: 'linear-gradient(135deg, rgba(33,150,243,0.55), rgba(0,0,0,0.35))' },
//   { label: 'Develop', overlay: 'linear-gradient(135deg, rgba(156,39,176,0.55), rgba(0,0,0,0.35))' },
//   { label: 'Grow', overlay: 'linear-gradient(135deg, rgba(0,188,140,0.55), rgba(0,0,0,0.35))' },
// ];

// const ModernLandingPage = () => {
//   const [activeTab, setActiveTab] = useState("mission");
//   const [activeCard, setActiveCard] = useState('storytelling');
//   const [scrollY, setScrollY] = useState(0);
//   const [activeStage, setActiveStage] = useState(0);
//   const scrollContainerRef = useRef(null);

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrollY(window.scrollY);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   // Cycle Learn -> Develop -> Grow, syncing the highlighted word with the background tint
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveStage((prev) => (prev + 1) % stages.length);
//     }, 2200);
//     return () => clearInterval(interval);
//   }, []);

//   const scrollVideos = (direction) => {
//     if (scrollContainerRef.current) {
//       const scrollAmount = direction === 'left' ? -400 : 400;
//       scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
//     }
//   };

//   return (
//     <div className="modern-landing">
//       <section className="hero-section">
//         <video autoPlay loop muted playsInline className="hero-video">
//           <source src="/videoMC.mp4" type="video/mp4" />
//         </video>
//         <div
//           className="hero-overlay"
//           // style={{ background: stages[activeStage].overlay }}
//         />
//         <div className="hero-content-transparent">
//           <h1 className="hero-journey">
//             {stages.map((stage, i) => (
//               <React.Fragment key={stage.label}>
//                 <span className={activeStage === i ? 'active' : ''}>
//                   {stage.label}
//                 </span>
//                 {i < stages.length - 1 && (
//                   <ArrowRight
//                     size={28}
//                     className={`arrow-animate ${activeStage === i ? 'active' : ''}`}
//                   />
//                 )}
//               </React.Fragment>
//             ))}
//           </h1>
//           <p className="hero-description">
//             We are here to cater the talent development need's of the generations to come in
//             By complementing the mainstream education and thereby upskill human capital to aid the inclusive growth of any society.
//           </p>
//         </div>
//       </section>

//       <section className="about-overlap-section">
//         <div className="about-container">
//           <div className="about-card">
//             <div className="about-header">
//               <h2 className="about-title">
//                 About <span className="text-gradient">MentorCrew</span>
//               </h2>
//             </div>
//             <p className="about-text">
//               MentorCrew envisions what India envisions for its current and future workforce - Addressing the Employability Gap and building a qualified and sustainable workforce to meet global demands. MentorCrew endeavors to contribute to this collective vision with its refreshing ideas, proven and improved pedagogical practices and championing innovative and practical approaches to skill development. We at MentorCrew strongly believe that scalability and agility in our solutions can receive a positive stimulus effect by building and leveraging IT tools and digital platforms.
//             </p>
//           </div>
//         </div>
//       </section>

//       <section className="mission-section-modern">
//         <div className="section-container">
//           <div className="mission-grid">
//             <div className="mission-content-side">
//               <div
//                 className={`mission-card ${activeTab === 'mission' ? 'active' : ''}`}
//                 onClick={() => setActiveTab('mission')}
//               >
//                 <div className="card-header">
//                   <div className="card-icon-wrapper">
//                     <Flame size={24} />
//                   </div>
//                   <h3 className="card-title">Mission</h3>
//                 </div>
//                 <p className="card-description">
//                   A dynamic, vibrant, value-based organization that is committed to deliver learning and counsel of the highest excellence to prepare students and professionals for career readiness and successfully leverage entrepreneurial avenues/opportunities. MentorCrew is astute in spotting lacunae and opportunity in addressing the skill gaps and promoting continuous learning & development for workforce and businesses alike, now and for the future.
//                 </p>
//               </div>

//               <div
//                 className={`mission-card ${activeTab === 'vision' ? 'active' : ''}`}
//                 onClick={() => setActiveTab('vision')}
//               >
//                 <div className="card-header">
//                   <div className="card-icon-wrapper">
//                     <Eye size={24} />
//                   </div>
//                   <h3 className="card-title">Vision</h3>
//                 </div>
//                 <p className="card-description">
//                   Educate, Empower and Inspire to build a truly transformational, self-sufficient and valuable Human capital and thereby achieve holistic and equitable socio-economic development.
//                 </p>
//               </div>
//             </div>

//             <div className="mission-video-side">
//               <video
//                 key={activeTab}
//                 // src={activeTab === 'mission' ? '/mission.mp4' : '/vision.mp4'}
//                 src="/mission.mp4"
//                 autoPlay
//                 loop
//                 muted
//                 className="mission-video"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="pace-section">
//         <div className="section-container">
//           <h2 className="section-title">
//             Why Choose <span className="text-gradient">MentorCrew?</span>
//           </h2>
//           <p className="section-subtitle">
//             We promise <strong>PACE</strong> in our trainings - Experience excellence through our comprehensive training methodology
//           </p>

//           <div className="pace-grid">
//             {[
//               {
//                 letter: 'P',
//                 video: '/letter-p.mp4',
//                 title: 'Personalized Focus',
//                 desc: 'Tailored learning paths designed specifically for your unique career goals and learning style',
//                 gradient: 'linear-gradient(135deg, #2196F3, #00BCD4)'
//               },
//               {
//                 letter: 'A',
//                 video: '/letter-a.mp4',
//                 title: 'Applied Learning',
//                 desc: 'Hands-on practical experience with real-world projects and industry-relevant case studies',
//                 gradient: 'linear-gradient(135deg, #3F51B5, #2196F3)'
//               },
//               {
//                 letter: 'C',
//                 video: '/letter-c.mp4',
//                 title: 'Career Assistance',
//                 desc: 'Comprehensive support including resume building, interview preparation, and job placement',
//                 gradient: 'linear-gradient(135deg, #9C27B0, #3F51B5)'
//               },
//               {
//                 letter: 'E',
//                 video: '/letter-e.mp4',
//                 title: 'Extended Query Assistance',
//                 desc: 'Continuous mentorship and support even after course completion for long-term success',
//                 gradient: 'linear-gradient(135deg, #E91E63, #9C27B0)'
//               }
//             ].map((item, i) => (
//               <div key={i} className="pace-card">
//                 <div className="pace-icon" style={{ background: item.gradient }}>
//                   <video
//                     src={item.video}
//                     autoPlay
//                     loop
//                     muted
//                     playsInline
//                     style={{ width: "80px", height: "80px", borderRadius: "50%" }}
//                   />
//                 </div>
//                 <h3 className="pace-card-title">{item.title}</h3>
//                 <p className="pace-card-desc">{item.desc}</p>
//               </div>
//             ))}
//           </div>

//         </div>
//       </section>

//       <section className="love-section">
//         <h2 className="love-title">
//           Why we{" "}
//           <span
//             style={{
//               background: "linear-gradient(135deg, #2196F3, #3F51B5)",
//               WebkitBackgroundClip: "text",
//               WebkitTextFillColor: "transparent",
//               display: "inline-block"
//             }}
//           >
//             love
//           </span>{" "}
//           what we do
//         </h2>

//         <div className="video-scroll-container">
//           <div className="video-scroll-wrapper">
//             <button className="scroll-btn left" onClick={() => scrollVideos('left')}>
//               <ChevronLeft size={24} color="#2196F3" />
//             </button>

//             <div className="video-scroll" ref={scrollContainerRef}>
//               <div className="video-item">
//                 <iframe
//                   src="https://www.youtube.com/embed/iG6jNMQVZn4?mute=1&loop=1&playlist=iG6jNMQVZn4&controls=1&showinfo=0&rel=0&modestbranding=1&start=6"
//                   title="Video 1"
//                   frameBorder="0"
//                   allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                   className="video-iframe"
//                 />
//               </div>
//               <div className="video-item">
//                 <iframe
//                   src="https://www.youtube.com/embed/fpjq7rZ9N0M?controls=1&showinfo=0&rel=0&modestbranding=1"
//                   title="Video 2"
//                   frameBorder="0"
//                   allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                   className="video-iframe"
//                 />
//               </div>
//               <div className="video-item">
//                 <iframe
//                   src="https://www.youtube.com/embed/iG6jNMQVZn4?mute=1&loop=1&playlist=iG6jNMQVZn4&controls=1&showinfo=0&rel=0&modestbranding=1"
//                   title="Video 3"
//                   frameBorder="0"
//                   allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                   className="video-iframe"
//                 />
//               </div>
//             </div>

//             <button className="scroll-btn right" onClick={() => scrollVideos('right')}>
//               <ChevronRight size={24} color="#2196F3" />
//             </button>
//           </div>
//         </div>

//         <div className="cards-grid-wrapper">
//           <div className="cards-grid animated-scroll">
//             {[
//               { id: 'storytelling', icon: FileText, title: 'Storytelling', desc: 'Memorable stories of your success & work that customers would remember and narrate.' },
//               { id: 'content', icon: Layout, title: 'Content', desc: 'Relevant, appropriate & contextual content for effective communication.' },
//               { id: 'technology', icon: Smartphone, title: 'Technology', desc: 'Innovative technical solutions that enhance your digital presence and user experience.' },
//               { id: 'creativity', icon: Palette, title: 'Creativity', desc: 'Unique and imaginative approaches that help your brand stand out in a crowded marketplace.' }
//             ].map(card => (
//               <div
//                 key={card.id}
//                 onClick={() => setActiveCard(card.id)}
//                 className={`feature-card ${activeCard === card.id ? 'active' : ''}`}
//               >
//                 <div className="card-content">
//                   <div className="card-icon">
//                     <card.icon size={28} />
//                   </div>
//                   <div className="card-text">
//                     <h3 className="feature-card-title">{card.title}</h3>
//                     <p className="card-desc">{card.desc}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//             {/* Duplicate cards for seamless loop */}
//             {[
//               { id: 'storytelling-2', icon: FileText, title: 'Storytelling', desc: 'Memorable stories of your success & work that customers would remember and narrate.' },
//               { id: 'content-2', icon: Layout, title: 'Content', desc: 'Relevant, appropriate & contextual content for effective communication.' },
//               { id: 'technology-2', icon: Smartphone, title: 'Technology', desc: 'Innovative technical solutions that enhance your digital presence and user experience.' },
//               { id: 'creativity-2', icon: Palette, title: 'Creativity', desc: 'Unique and imaginative approaches that help your brand stand out in a crowded marketplace.' }
//             ].map(card => (
//               <div
//                 key={card.id}
//                 onClick={() => setActiveCard(card.id.replace('-2', ''))}
//                 className={`feature-card ${activeCard === card.id.replace('-2', '') ? 'active' : ''}`}
//               >
//                 <div className="card-content">
//                   <div className="card-icon">
//                     <card.icon size={28} />
//                   </div>
//                   <div className="card-text">
//                     <h3 className="feature-card-title">{card.title}</h3>
//                     <p className="card-desc">{card.desc}</p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default ModernLandingPage;


import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Layout, Smartphone, Palette,
  Eye, Flame, ChevronLeft, ChevronRight, ArrowRight,
  CheckCircle2, Sparkles, Layers,
  GraduationCap, TrendingUp, Users
} from 'lucide-react';
import "../style/Landing.css";
import CountUp from './CountUp';
import HeroHeadline from './HeroHeadline';
import RotatingText from './RotatingText';
import AboutHeadline from './AboutHeadline';
import ImpactHeadline from './ImpactHeadline';

// Three structured Business Ecosystem showcases matching header navigation order: L&D, Staffing, Products
const productShowcases = [
  {
    id: 'product-01',
    number: '01',
    icon: TrendingUp,
    badge: '',
    title: 'L & D',
    category: 'Talent Intelligence',
    description:
      'Help organizations build stronger teams through targeted upskilling, competency development, and measurable learning outcomes. Align employee capabilities with evolving business and technology needs.',
    bullets: [
      'Workforce skill-gap identification and competency assessment',
      'Customized employee training and upskilling programs',
      'Learning progress tracking and performance insights',
    ],
    ctaText: 'Explore L&D Solutions',
    ctaLink: '/products',
    layout: 'image-left',
    image: '/l&D image.png',
    alt: 'MentorCrew Learning and Development Solutions',
    width: 1672,
    height: 941,
  },
  {
    id: 'product-02',
    number: '02',
    icon: Users,
    badge: '',
    title: 'Staffing',
    category: 'Deployment Hub',
    description:
      'Connect organizations with capable, opportunity-ready talent. MentorCrew brings skills development, candidate assessment, and talent matching together to help businesses meet their workforce requirements.',
    bullets: [
      'Skills-based candidate screening and talent evaluation',
      'Talent matching aligned with role requirements',
      'Workforce placement and ongoing professional development',
    ],
    ctaText: 'Find Talent',
    ctaLink: 'https://tecruit.co/',
    layout: 'content-left',
    image: '/staffing.png',
    alt: 'MentorCrew Staffing and Talent Matching Platform',
    width: 1600,
    height: 900,
  },
  {
    id: 'product-03',
    number: '03',
    icon: GraduationCap,
    badge: '',
    title: 'Products',
    category: 'Enterprise LMS Suite',
    description:
      'Explore the solutions built to simplify workflows, strengthen capabilities, and create meaningful opportunities for career and organizational growth.',
    bullets: [
      'Modular digital platforms for structured skill development and readiness',
      'Hands-on project workflows and practical capability building',
      'Mentor-guided progression connecting talent with real opportunities',
    ],
    ctaText: 'Explore Products',
    ctaLink: 'https://lnd.mentorcrew.co/',
    layout: 'image-left',
    image: '/cources and services.png',
    alt: 'MentorCrew Courses, Services, and Enterprise LMS Platform',
    width: 1672,
    height: 941,
  },
];

// Product visual showcase card with actual platform images
const ProductVisualImage = ({ product }) => {
  return (
    <div className="product-visual-card">
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.alt || product.title}
          width={product.width}
          height={product.height}
          className="product-showcase-img"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
};
// Replace these values with verified MentorCrew statistics.
const sessions = 10;
const STUDENTS_ENROLLED = 500;
const STUDENTS_PLACED = 5;

const stats = [
  {
    value: 5,
    suffix: '+',
    label: 'Years of Experience'
  },
  {
    value: sessions,
    suffix: '+',
    label: 'Sessions Conducted'
  },
  {
    value: STUDENTS_ENROLLED,
    suffix: '+',
    label: 'Students Enrolled'
  },
  {
    value: STUDENTS_PLACED,
    suffix: '+',
    label: 'Students Placed'
  }
];

const stages = [
  { label: 'Learn', overlay: 'linear-gradient(135deg, rgba(33,150,243,0.55), rgba(0,0,0,0.35))' },
  { label: 'Develop', overlay: 'linear-gradient(135deg, rgba(156,39,176,0.55), rgba(0,0,0,0.35))' },
  { label: 'Grow', overlay: 'linear-gradient(135deg, rgba(0,188,140,0.55), rgba(0,0,0,0.35))' },
];

const testimonialVideos = [
  {
    id: 'mc-video-1',
    src: 'https://www.youtube.com/embed/iG6jNMQVZn4?mute=1&loop=1&playlist=iG6jNMQVZn4&controls=1&showinfo=0&rel=0&modestbranding=1&start=6',
    title: 'MentorCrew Customer Testimonial Video 1',
  },
  {
    id: 'mc-video-2',
    src: 'https://www.youtube.com/embed/fpjq7rZ9N0M?controls=1&showinfo=0&rel=0&modestbranding=1',
    title: 'MentorCrew Customer Testimonial Video 2',
  },
  {
    id: 'mc-video-3',
    src: 'https://www.youtube.com/embed/PQ03xR_Hvlk?mute=1&loop=1&playlist=PQ03xR_Hvlk&controls=1&showinfo=0&rel=0&modestbranding=1&start=6',
    title: 'MentorCrew Customer Testimonial Video 3',
  },
];

const ModernLandingPage = ({ entranceStage = 'completed', onVideoStarted }) => {
  const [activeTab, setActiveTab] = useState("mission");
  const [activeCard, setActiveCard] = useState('storytelling');
  const [scrollY, setScrollY] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const scrollContainerRef = useRef(null);
  const videoRef = useRef(null);
  const journeyContainerRef = useRef(null);
  const stageRefs = useRef([]);
  const [gliderStyle, setGliderStyle] = useState({ transform: 'translateX(0px)', width: 0, opacity: 0 });
  const [activeStoryPart, setActiveStoryPart] = useState('about');
  const aboutRef = useRef(null);
  const flywheelRef = useRef(null);
  const productsRef = useRef(null);
  const productRowRefs = useRef([]);
  const missionRef = useRef(null);
  const orbRef = useRef(null);
  const visionRef = useRef(null);
  const mvSectionRef = useRef(null);

  const [aboutVisible, setAboutVisible] = useState(true);
  const [flywheelVisible, setFlywheelVisible] = useState(false);
  const [productsVisible, setProductsVisible] = useState(true);
  const [visibleProductRows, setVisibleProductRows] = useState([false, false, false]);
  const [missionVisible, setMissionVisible] = useState(false);
  const [orbVisible, setOrbVisible] = useState(false);
  const [visionVisible, setVisionVisible] = useState(false);
  const [mvVisible, setMvVisible] = useState(false);

  // Why Choose MentorCrew? (PACE) section reveal state & ref
  const paceRef = useRef(null);
  const [paceVisible, setPaceVisible] = useState(true);

  // Statistics / Impact section reveal state & ref
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  // Why We Love What We Do Video Testimonial Carousel state & refs (safe visible default)
  const loveSectionRef = useRef(null);
  const [loveSectionVisible, setLoveSectionVisible] = useState(true);
  const [activeVideoIndex, setActiveVideoIndex] = useState(1);
  const [touchStartX, setTouchStartX] = useState(null);

  const updateGlider = useCallback(() => {
    const container = journeyContainerRef.current;
    const currentSpan = stageRefs.current[activeStage];
    if (!container || !currentSpan) return;

    const containerRect = container.getBoundingClientRect();
    const spanRect = currentSpan.getBoundingClientRect();
    const left = spanRect.left - containerRect.left;
    const width = spanRect.width;

    setGliderStyle({
      transform: `translateX(${left}px)`,
      width: `${width}px`,
      opacity: 1,
    });
  }, [activeStage]);

  useEffect(() => {
    updateGlider();
    const timer = setTimeout(updateGlider, 100);
    window.addEventListener('resize', updateGlider);
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateGlider).catch(() => { });
    }
    return () => {
      window.removeEventListener('resize', updateGlider);
      clearTimeout(timer);
    };
  }, [updateGlider]);



  // Synchronize Learn -> Develop -> Grow with actual video playback position
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const handleTimeUpdate = () => {
      const { currentTime, duration } = video;
      if (!duration || duration <= 0) return;

      // 3 stages: 0 (Learn), 1 (Develop), 2 (Grow)
      const progress = currentTime / duration;
      const newStage = progress >= 0.67 ? 2 : progress >= 0.33 ? 1 : 0;

      setActiveStage((prev) => (prev !== newStage ? newStage : prev));
    };

    video.addEventListener('timeupdate', handleTimeUpdate);

    // 0.0s: Video MUST start playing immediately without delay or pause!
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn("Hero video autoplay was delayed or prevented:", err);
      });
    }

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  // Synchronize story progression & section entrance animations with scroll (replays on every entry)
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15,
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        const isTargetAbout = entry.target === aboutRef.current;
        const isTargetFlywheel = entry.target === flywheelRef.current;
        const isTargetProducts = entry.target === productsRef.current;
        const isTargetMvSection = entry.target === mvSectionRef.current;
        const isTargetMission = entry.target === missionRef.current;
        const isTargetOrb = entry.target === orbRef.current;
        const isTargetVision = entry.target === visionRef.current;
        const isTargetPace = entry.target === paceRef.current;
        const isTargetStats = entry.target === statsRef.current;
        const isTargetLove = entry.target === loveSectionRef.current;

        if (entry.isIntersecting) {
          if (isTargetAbout) {
            setAboutVisible(true);
            setActiveStoryPart('about');
          } else if (isTargetFlywheel) {
            setFlywheelVisible(true);
            setActiveStoryPart('flywheel');
          } else if (isTargetProducts) {
            setProductsVisible(true);
          } else if (isTargetMvSection || isTargetMission || isTargetOrb || isTargetVision) {
            setMvVisible(true);
            setMissionVisible(true);
            setOrbVisible(true);
            setVisionVisible(true);
            if (isTargetVision) {
              setActiveStoryPart('vision');
            } else {
              setActiveStoryPart('mission');
            }
          } else if (isTargetPace) {
            setPaceVisible(true);
          } else if (isTargetStats) {
            setStatsVisible(true);
          } else if (isTargetLove) {
            setLoveSectionVisible(true);
          }
        } else {
          // Replay entrance animations when scrolled out of view for other sections
          // Keep rendered sections visible once reached to prevent blank voids
          if (isTargetAbout) {
            setAboutVisible(false);
          } else if (isTargetFlywheel) {
            setFlywheelVisible(false);
          } else if (isTargetProducts) {
            setProductsVisible(false);
          } else if (isTargetMvSection || isTargetMission || isTargetOrb || isTargetVision) {
            setMvVisible(false);
            setMissionVisible(false);
            setOrbVisible(false);
            setVisionVisible(false);
          } else if (isTargetStats) {
            setStatsVisible(false);
          } else if (isTargetLove) {
            setLoveSectionVisible(false);
          }
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    if (aboutRef.current) observer.observe(aboutRef.current);
    if (flywheelRef.current) observer.observe(flywheelRef.current);
    if (productsRef.current) observer.observe(productsRef.current);
    if (mvSectionRef.current) observer.observe(mvSectionRef.current);
    if (missionRef.current) observer.observe(missionRef.current);
    if (orbRef.current) observer.observe(orbRef.current);
    if (visionRef.current) observer.observe(visionRef.current);
    if (paceRef.current) observer.observe(paceRef.current);
    if (statsRef.current) observer.observe(statsRef.current);
    if (loveSectionRef.current) observer.observe(loveSectionRef.current);

    // Dedicated IntersectionObserver for product showcase cards
    let productObserver = null;
    const getProductCards = () => {
      const cards = new Set([
        ...Array.from(document.querySelectorAll('.product-showcase-card, .product-showcase-row')),
        ...productRowRefs.current.filter(Boolean),
      ]);
      return Array.from(cards);
    };
    const domProductCards = getProductCards();

    if ('IntersectionObserver' in window) {
      productObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target;
            const cardIdx = el.getAttribute('data-card-index') || el.getAttribute('data-row-index');
            const idx = cardIdx !== null ? parseInt(cardIdx, 10) : -1;

            if (entry.isIntersecting) {
              el.classList.add('is-visible');
              if (idx !== -1) {
                setVisibleProductRows((prev) => {
                  if (prev[idx]) return prev;
                  const next = [...prev];
                  next[idx] = true;
                  return next;
                });
              }
            } else {
              el.classList.remove('is-visible');
              if (idx !== -1) {
                setVisibleProductRows((prev) => {
                  if (!prev[idx]) return prev;
                  const next = [...prev];
                  next[idx] = false;
                  return next;
                });
              }
            }
          });
        },
        {
          root: null,
          rootMargin: '0px 0px -40px 0px',
          threshold: 0.1,
        }
      );

      domProductCards.forEach((card) => productObserver.observe(card));
    } else {
      // Direct visibility fallback if IntersectionObserver is unsupported
      domProductCards.forEach((card) => card.classList.add('is-visible'));
      setVisibleProductRows([true, true, true]);
    }

    return () => {
      observer.disconnect();
      if (productObserver) productObserver.disconnect();
    };
  }, []);

  const scrollToStoryPart = (part) => {
    let targetEl = null;
    if (part === 'about') targetEl = aboutRef.current;
    else if (part === 'mission') targetEl = mvSectionRef.current || missionRef.current;
    else if (part === 'vision') targetEl = visionRef.current || mvSectionRef.current;

    if (targetEl) {
      const rect = targetEl.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      window.scrollTo({ top: rect.top + scrollTop - 100, behavior: 'smooth' });
      setActiveStoryPart(part);
    }
  };

  const handlePrevVideo = () => {
    setActiveVideoIndex((prev) => (prev === 0 ? testimonialVideos.length - 1 : prev - 1));
  };

  const handleNextVideo = () => {
    setActiveVideoIndex((prev) => (prev === testimonialVideos.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e) => {
    if (e.touches && e.touches[0]) {
      setTouchStartX(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    if (e.changedTouches && e.changedTouches[0]) {
      const deltaX = e.changedTouches[0].clientX - touchStartX;
      if (deltaX > 45) {
        handlePrevVideo();
      } else if (deltaX < -45) {
        handleNextVideo();
      }
    }
    setTouchStartX(null);
  };

  const scrollVideos = (direction) => {
    if (direction === 'left') {
      handlePrevVideo();
    } else {
      handleNextVideo();
    }
  };

  return (
    <main className="modern-landing">
      <section className="hero-section">

        <video
          ref={videoRef}
          src="/videoMC.mp4"
          loop
          muted
          playsInline
          preload="auto"
          className="hero-video"
        >
          <source src="/videoMC.mp4" type="video/mp4" />
        </video>

        <div className="hero-overlay" />

        <div className={`hero-content-transparent ${entranceStage === 'waiting'
            ? 'hero-entrance-waiting'
            : entranceStage === 'animating'
              ? 'hero-entrance-animating'
              : 'hero-entrance-done'
          }`}>

          {/* Learn → Develop → Grow */}
          <h1 className="hero-journey" ref={journeyContainerRef}>
            <span className="hero-journey-glider" style={gliderStyle} />

            {stages.map((stage, i) => (
              <React.Fragment key={stage.label}>

                <span
                  ref={(el) => (stageRefs.current[i] = el)}
                  className={`hero-stage-item ${activeStage === i ? 'active' : ''}`}
                >
                  {stage.label}
                </span>

                {i < stages.length - 1 && (
                  <ArrowRight
                    size={28}
                    className={`arrow-animate ${activeStage === i ? 'active' : ''
                      }`}
                  />
                )}

              </React.Fragment>
            ))}

          </h1>

          {/* Tagline */}
          <HeroHeadline />
          {/* CTA */}
          <a
            href="#about-mentorcrew"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('about-mentorcrew') || aboutRef.current;
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="hero-explore-btn"
          >
            <span>Explore Our Solutions</span>
            <ArrowRight size={20} aria-hidden="true" />
          </a>

        </div>

      </section>

      {/* SECTION 1: ABOUT MENTORCREW (TEXT ONLY — STANDALONE & CENTERED) */}
      <section className="standalone-about-section" id="about-mentorcrew" ref={aboutRef}>
        <div className="standalone-about-container">
          <span className="standalone-about-eyebrow">ABOUT MENTORCREW</span>
          <AboutHeadline />
          <p className="standalone-about-desc">
            MentorCrew envisions what India envisions for its current and future workforce - Addressing the Employability Gap and building a qualified and sustainable workforce to meet global demands. MentorCrew endeavors to contribute to this collective vision with its refreshing ideas, proven and improved pedagogical practices and championing innovative and practical approaches to skill development. We at MentorCrew strongly believe that scalability and agility in our solutions can receive a positive stimulus effect by building and leveraging IT tools and digital platforms.
          </p>
        </div>
      </section>

      {/* SECTION 2: FLYWHEEL + ABOUT CONTENT (TWO COLUMNS) */}
      <section className="flywheel-about-section" id="flywheel-about" ref={flywheelRef}>
        <div className="flywheel-about-container">
          {/* LEFT COLUMN: LARGE FLYWHEEL (~55-60% WIDTH) */}
          <div className={`flywheel-about-visual-col ${flywheelVisible ? 'is-revealed' : ''}`}>
            <div className="flywheel-about-video-wrap">
              <video
                src="/perfect_flywheel.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="flywheel-about-video"
                aria-label="MentorCrew Business Flywheel"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: REPEATED ABOUT CONTENT (~40-45% WIDTH) */}
          <div className={`flywheel-about-content-col ${flywheelVisible ? 'is-revealed' : ''}`}>
            <span className="flywheel-about-eyebrow">ABOUT MENTORCREW</span>
            <AboutHeadline className="flywheel-about-heading" />
            <p className="flywheel-about-desc">
              MentorCrew envisions what India envisions for its current and future workforce - Addressing the Employability Gap and building a qualified and sustainable workforce to meet global demands. MentorCrew endeavors to contribute to this collective vision with its refreshing ideas, proven and improved pedagogical practices and championing innovative and practical approaches to skill development. We at MentorCrew strongly believe that scalability and agility in our solutions can receive a positive stimulus effect by building and leveraging IT tools and digital platforms.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: BUSINESS ECOSYSTEM (STANDALONE SECTION AFTER FLYWHEEL) */}
      <section className="business-ecosystem-section" id="business-ecosystem">
        <div className="business-ecosystem-container">
          <span className="business-ecosystem-eyebrow">
            <Layers size={14} style={{ marginRight: '6px' }} />
            BUSINESS ECOSYSTEM
          </span>
          <h2 className="business-ecosystem-heading">
            Integrated Solutions for <span className="text-gradient">Next-Gen Talent</span>
          </h2>
          <p className="business-ecosystem-desc">
            Modular platforms and intelligence suites built to empower educators, institutions, and modern enterprises.
          </p>
        </div>
      </section>

      {/* 4. PRODUCTS ECOSYSTEM — THREE ALTERNATING PRODUCT SHOWCASES */}
      <section className="products-showcase-section" id="products-showcase" ref={productsRef}>
        <div className="products-rows-container">
          {productShowcases.map((product, idx) => {
            const isImageLeft = product.layout === 'image-left';
            const isRowVisible = visibleProductRows[idx];
            // Alternating entrance direction: Product 1 & 3 from left, Product 2 from right
            const directionClass = idx % 2 === 0 ? 'from-left' : 'from-right';

            return (
              <article
                key={product.id}
                data-row-index={idx}
                ref={(el) => (productRowRefs.current[idx] = el)}
                className={`product-showcase-row ${isImageLeft ? 'product-row-image-left' : 'product-row-content-left'
                  } ${directionClass} ${isRowVisible ? 'is-visible' : ''}`}
              >
                {isImageLeft ? (
                  <>
                    <div className="product-visual-col">
                      <ProductVisualImage product={product} />
                    </div>
                    <div className="product-content-col">
                      {product.badge?.trim() && (
                        <div className="product-badge">
                          {product.badge}
                        </div>
                      )}
                      <h3 className="product-title">
                        <span className="product-title-icon-badge">
                          <product.icon size={22} />
                        </span>
                        <span>{product.title}</span>
                      </h3>
                      <p className="product-description">{product.description}</p>
                      <ul className="product-bullets-list">
                        {product.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="product-bullet-item">
                            <CheckCircle2 size={16} className="product-bullet-icon" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="product-cta-wrap">
                        {product.ctaLink.startsWith('http') ? (
                          <a href={product.ctaLink} target="_blank" rel="noopener noreferrer" className="product-cta-button">
                            <span>{product.ctaText}</span>
                            <ArrowRight size={16} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link to={product.ctaLink} className="product-cta-button">
                            <span>{product.ctaText}</span>
                            <ArrowRight size={16} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="product-content-col">
                      {product.badge?.trim() && (
                        <div className="product-badge">
                          {product.badge}
                        </div>
                      )}
                      <h3 className="product-title">
                        <span className="product-title-icon-badge">
                          <product.icon size={22} />
                        </span>
                        <span>{product.title}</span>
                      </h3>
                      <p className="product-description">{product.description}</p>
                      <ul className="product-bullets-list">
                        {product.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="product-bullet-item">
                            <CheckCircle2 size={16} className="product-bullet-icon" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="product-cta-wrap">
                        {product.ctaLink.startsWith('http') ? (
                          <a href={product.ctaLink} target="_blank" rel="noopener noreferrer" className="product-cta-button">
                            <span>{product.ctaText}</span>
                            <ArrowRight size={16} aria-hidden="true" />
                          </a>
                        ) : (
                          <Link to={product.ctaLink} className="product-cta-button">
                            <span>{product.ctaText}</span>
                            <ArrowRight size={16} aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </div>
                    <div className="product-visual-col">
                      <ProductVisualImage product={product} />
                    </div>
                  </>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. MENTORCREW CONVOCATION & PODCAST */}
      <section className="convocation-section" id="convocation">
        <div className="section-container" style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem' }}>
          <div className="convocation-grid">
            <div className="convocation-left">
              <img
                src="/logoRRR.png"
                alt="MentorCrew — Empowering Talent Through Mentorship"
                width={641}
                height={267}
                loading="lazy"
                decoding="async"
                className="convocation-logo"
              />
              <p className="convocation-logo-desc">
                Empowering talent through meaningful mentorship, industry-focused learning and career opportunities.
              </p>
            </div>
            <div className="convocation-right">
              <div className="convocation-video-wrap">
                <iframe
                  src="https://www.youtube.com/embed/jwX4XdGvqWI?controls=1&showinfo=0&rel=0&modestbranding=1"
                  title="MC Conversations Podcast"
                  loading="lazy"
                  frameBorder="0"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="convocation-iframe"
                />
              </div>
              <p className="convocation-video-desc">
                Real conversations. Industry perspectives. Inspiring stories that connect people, ideas and opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR IMPACT */}
      <section className="stats-ribbon-section" id="our-impact" ref={statsRef}>
        <div className="section-container">
          <div className="stats-header stats-reveal-header is-visible">
            <span className="stats-badge">Our Impact</span>
            <ImpactHeadline isVisible={statsVisible} />
          </div>

          <div className="stats-ribbons-grid">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-ribbon-card is-visible"
              >
                <div className="stat-ribbon-accent" />
                <div className="stat-number-wrapper">
                  <span className="stat-number">{stat.value}</span>
                  {stat.suffix && <span className="stat-suffix">{stat.suffix}</span>}
                </div>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. WHY WE LOVE WHAT WE DO (TESTIMONIAL VIDEO CAROUSEL) */}
      <section className="love-section" id="why-we-love" ref={loveSectionRef}>
        <h2 className={`love-title love-reveal-title ${loveSectionVisible ? 'is-visible' : 'is-hidden'}`}>
          Why we{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #2196F3, #3F51B5)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              display: "inline-block"
            }}
          >
            love
          </span>{" "}
          what we do
        </h2>

        <div
          className={`love-subtitle love-reveal-title ${loveSectionVisible ? 'is-visible' : 'is-hidden'}`}
          style={{
            fontSize: '1.45rem',
            fontWeight: 600,
            textAlign: 'center',
            color: '#073763',
            marginTop: '-1.5rem',
            marginBottom: '2.5rem',
            letterSpacing: '-0.01em',
          }}
        >
          — Here From Our Customers
        </div>

        <div className={`video-carousel-container love-reveal-carousel ${loveSectionVisible ? 'is-visible' : 'is-hidden'}`}>
          <div
            className="video-carousel-wrapper"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              className="video-nav-arrow arrow-left scroll-btn left"
              onClick={handlePrevVideo}
              aria-label="Previous video testimonial"
            >
              <ChevronLeft size={24} />
            </button>

            <div
              className={`video-carousel-track active-index-${activeVideoIndex}`}
              ref={scrollContainerRef}
            >
              {testimonialVideos.map((video, index) => {
                const isActive = index === activeVideoIndex;
                return (
                  <div
                    key={video.id}
                    className={`video-card-item ${isActive ? 'active-video' : 'side-video'}`}
                    onClick={() => {
                      if (!isActive) setActiveVideoIndex(index);
                    }}
                  >
                    <div className="video-card-inner">
                      <iframe
                        src={video.src}
                        title={video.title}
                        loading="lazy"
                        frameBorder="0"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="video-iframe"
                      />
                      {!isActive && (
                        <div
                          className="video-click-guard"
                          title={`Click to focus ${video.title}`}
                          aria-label={`Click to focus ${video.title}`}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="video-nav-arrow arrow-right scroll-btn right"
              onClick={handleNextVideo}
              aria-label="Next video testimonial"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Minimal Glass Pagination Indicators */}
          <div className="video-carousel-dots" role="tablist" aria-label="Video carousel navigation">
            {testimonialVideos.map((video, index) => (
              <button
                key={`dot-${video.id}`}
                type="button"
                className={`video-carousel-dot ${index === activeVideoIndex ? 'active' : ''}`}
                onClick={() => setActiveVideoIndex(index)}
                aria-label={`Select ${video.title}`}
                role="tab"
                aria-selected={index === activeVideoIndex}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Secondary / Archive Sections - Preserved for future restoration */}
      {/* 
      <section className="pace-section" id="why-choose-mentorcrew" ref={paceRef}>
        <div className="section-container">
          ...
        </div>
      </section>
      */}
    </main>
  );
};

export default ModernLandingPage;