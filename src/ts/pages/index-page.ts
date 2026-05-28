import { getOptimizedImage } from "../image-optimizer";

import titleURL from '../../assets/pictures/logo3.png?w=400;600;800;1000&format=avif;webp;jpg&as=metadata';

const template = document.createElement('template');
template.innerHTML = `
<section class="main-content index-main">
  <div class="hero-container">
    ${getOptimizedImage(titleURL, {alt: "Skafferiet logga", layout: "full", lazy: false, priority: true})}
  </div>
</section>

<section class="welcome-container">
  <p>
    Välkommen till Skafferiet. Vi är en modern bistro där kärleken till de lokala råvarorna står i centrum. Här samlas vi kring ärlig mat, goda drycker och stunderna som uppstår när vi delar en måltid tillsammans.
  </p>
  <div class="link-container">
    <a href="/" data-page="menu">Vår meny</a>
    <a href="/" data-page="about">Om oss</a>
  </div>
</section>



<div class="info-content">
  <ul>
    <li>
    <h3>Öppetider:</h3>
      <ul class="times-list">
        <li><b>M: </b>11:00 - 22:00</li>
        <li><b>T: </b>11:00 - 22:00</li>
        <li><b>O: </b>11:00 - 22:00</li>
        <li><b>T: </b>11:00 - 22:00</li>
        <li><b>F: </b>11:00 - 23:00</li>
        <li><b>L: </b>12:00 - 23:00</li>
        <li><b>S: </b>12:00 - 20:00</li>
      </ul>
    </li>
    <li>
      <h3>Hitta hit</h3>
      <p>Address: <a href="https://www.google.com/maps" target="_blank">Skafferivägen 1</a></p>
    </li>
    <li>
      <h3>Kontakt</h3>
      <ul>
        <li><b>Tel: </b>012-345 67 89</li>
        <li><b>E-post: </b>restaurang@skafferiet.se</li>
      </ul>
    </li>
  </ul>
</div>
`;
export const pageTemplate = template;