const template = document.createElement('template');
template.innerHTML = `
<section class="main-content menu-main">
  <h1>Vår meny</h1>
  <div class="menu-container">
    <div class="appetizers">
      <h2>Förrätter</h2>
      <div class="appetizers-content"></div>
    </div>
    <div class="mains">
      <h2>Huvudrätter</h2>
      <div class="mains-content"></div>
      </div>
    <div class="desserts">
      <h2>Desserter</h2>
      <div class="desserts-content"></div>
    </div>
    <div class="drinks">
      <h2>Dryck</h2>
      <div class="drinks-content"></div>
    </div>
  </div>
</section>
`;
export const pageTemplate = template;