// Accordion functionality
document.addEventListener('DOMContentLoaded', function() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');
  
  accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
      const accordionItem = this.parentElement;
      const isActive = accordionItem.classList.contains('active');
      
 
      document.querySelectorAll('.accordion-item').forEach(item => {
        item.classList.remove('active');
      });
      
     
      if (!isActive) {
        accordionItem.classList.add('active');
      }
    });
  });

 
  accordionHeaders.forEach(header => {
    header.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.click();
      }
    });
  });




});