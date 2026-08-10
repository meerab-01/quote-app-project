const btn = document.querySelector('#getQuotesBtn');
const container = document.querySelector('#quoteContainer');

btn.addEventListener('click', () => {
  fetch('https://dummyjson.com/quotes')
   .then(response => response.json())
   .then(data => {
      container.innerHTML = ''; // pehle wale cards clear kar do
      const quotes = data.quotes;
      
      quotes.forEach(quote => {
        const card = document.createElement('div');
        card.classList.add('quote-card');
        
        card.innerHTML = `
          <p>"${quote.quote}"</p>
          <p class="author">- ${quote.author}</p>
        `;
        
        container.appendChild(card);
      });
    })
   .catch(error => console.log('Error:', error));
});