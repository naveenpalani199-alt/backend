import { useRef } from "react";

const Task2 = () => {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);
  const topRef = useRef(null);

  const handleScroll = (sectionRef) => {
    sectionRef.current.scrollIntoView({
      behavior: "smooth"
    });
  };

  return (
    <div>
      <div ref={topRef}>
        <h1>Scroll to Content</h1>

        <button onClick={() => handleScroll(homeRef)}>
          Home
        </button>

        <button onClick={() => handleScroll(aboutRef)}>
          About
        </button>

        <button onClick={() => handleScroll(contactRef)}>
          Contact
        </button>
      </div>

      <section ref={homeRef} style={{ height: "50vh" }}>
        <h1>Home Section</h1>
        <p>Welcome to the Home Page</p>
      </section>

      <section ref={aboutRef} style={{ height: "50vh" }}>
        <h1>About Section</h1>
        <p>Learn more about us</p>
      </section>

      <section ref={contactRef} style={{ minHeight: "50vh" }}>
        <h1>Contact Section</h1>
        <p>Contact us for more information</p>

        <button onClick={() => handleScroll(topRef)}>
          Back to Top
        </button>
      </section>
    </div>
  );
};

export default Task2;