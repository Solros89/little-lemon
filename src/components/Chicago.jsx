import marioAdrian from '../assets/mario-adrian-a.jpg';
import chef from '../assets/chef.jpg';

// h2 on the home page (CallToAction has the h1), h1 on /about.
function Chicago({ headingLevel = 'h2' }) {
  const Heading = headingLevel;
  const SubHeading = headingLevel === 'h1' ? 'h2' : 'h3';

  return (
    <section className="about" aria-labelledby="about-title">
      <div className="wrap about-inner">
        <div>
          <hgroup>
            <Heading id="about-title" className="display">Little Lemon</Heading>
            <p className="subtitle">Chicago</p>
          </hgroup>
          <p>
            Little Lemon is a charming neighborhood bistro that serves simple food and classic cocktails in a
            lively but casual environment.
          </p>
          <p>
            The restaurant is run by Mario and Adrian, who brought their family recipes from Italy and Greece.
            The menu is built on locally sourced ingredients, with new specials every day.
          </p>
          <aside className="hours" aria-labelledby="hours-title">
            <SubHeading id="hours-title" className="category">Opening hours</SubHeading>
            <p>
              Mon–Fri <time dateTime="11:00">11 am</time>–<time dateTime="22:00">10 pm</time>
              <br />
              Sat–Sun <time dateTime="12:00">12 pm</time>–<time dateTime="23:00">11 pm</time>
            </p>
          </aside>
        </div>
        <div className="photos">
          <img className="photo photo-a" src={marioAdrian} alt="Mario and Adrian in the kitchen" loading="lazy" />
          <img className="photo photo-b" src={chef} alt="The chef preparing a dish" loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export default Chicago;
