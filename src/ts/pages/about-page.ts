import { getOptimizedImage } from "../image-optimizer";

import burgersURL from '../../assets/pictures/burgers.jpg?w=400;600;800;1200;1600;2000&format=avif;webp;jpg&as=metadata';

import restaurantURL from '../../assets/pictures/restaurant.jpg?w=400;600;800;1200;1600;2000&format=avif;webp;jpg&as=metadata';

import makingBurgersURL from '../../assets/pictures/making-burgers.jpg?w=400;600;800;1200;1600;2000&format=avif;webp;jpg&as=metadata';

import annaURL from '../../assets/pictures/anna.jpg?w=400;600;800&format=avif;webp;jpg&as=metadata';

import johanURL from '../../assets/pictures/johan.jpg?w=400;600;800&format=avif;webp;jpg&as=metadata';


const template = document.createElement('template');
template.innerHTML = `
<section class="main-content about-main">
	<section class="about-hero">
		<h1>Om Skafferiet</h1>
		<p class="hero-subtitle">Vår passion för råvaror, tradition och gemenskap.</p>
	</section>
		
		${getOptimizedImage(burgersURL, {alt: "Hamburgare på fat", layout: "full", lazy: false, priority: true})}

	<section class="about-story">
		<div class="story-content">
			<h2>Från jord till bord – på riktigt</h2>
			<p>
				Restaurang Skafferiet föddes ur en enkel idé: att samla säsongens absolut bästa råvaror under ett och samma tak. För oss är ett skafferi inte bara en förvaringsplats, det är en skattkista fylld av smaker, minnen och hantverk. 
			</p>
			<p>
				Vi samarbetar tätt med lokala bönder, uppfödare och mejerier i närområdet. Det betyder att vår meny lever och förändras i takt med veckorna och årstiderna. När du äter hos oss vet du exakt var maten på din tallrik kommer ifrån.
			</p>
		</div>
	</section>
			
			${getOptimizedImage(restaurantURL, {alt: "Restaurang interiör", layout: "full", lazy: false, priority: true})}

	<section class="about-values">
		<h2>Vad vi tror på</h2>
		<div class="values-grid">
			<article class="value-card">
				<h3>Hållbarhet</h3>
				<p>Vi minimerar matsvinn genom att planera våra menyer veckovis och ta tillvara på hela råvaran.</p>
			</article>

			<article class="value-card">
				<h3>Lokalt fokus</h3>
				<p>Våra ingredienser färdas aldrig längre än nödvändigt. Det gynnar både miljön och smaken.</p>
			</article>

			<article class="value-card">
				<h3>Gemenskap</h3>
				<p>Skafferiet ska kännas som ditt förlängda hem. Hos oss är alla välkomna runt bordet.</p>
			</article>
		</div>
	</section>
		
		${getOptimizedImage(makingBurgersURL, {alt: "Man som serverar hamburgare", layout: "full", lazy: true, priority: true})}

	<section class="about-team">
		<h2>Möt våra kockar</h2>
		<div class="team-container">
			<div class="team-member">
				${getOptimizedImage(annaURL, {alt: "Anna Larsson", layout: "third", lazy: true, priority: true})}
				<h3>Anna Larsson</h3>
				<p class="role">Köksmästare & Grundare</p>
				<p>Anna har över 10 års erfarenhet och brinner extra mycket för nordiska smaker och syrningstekniker.</p>
			</div>

			<div class="team-member">
				${getOptimizedImage(johanURL, {alt: "Johan Lindqvist", layout: "third", lazy: true, priority: true})}
				<h3>Johan Lindqvist</h3>
				<p class="role">Souschef</p>
				<p>Johan är expert på kött och hantverksmässig charkuteri, och ser till att varje detalj sitter på tallriken.</p>
			</div>
		</div>
	</section>
</section>
`;
export const pageTemplate = template;