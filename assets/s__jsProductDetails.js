document.addEventListener("DOMContentLoaded", function () {
  const headings = document.querySelectorAll(".tab-heading");
  const contents = document.querySelectorAll(".tab-content");

  headings.forEach((heading) => {
    heading.addEventListener("click", function () {
      let tabId = this.dataset.tabId;

      // Remove active from all
      headings.forEach((h) => h.classList.remove("active"));
      contents.forEach((c) => c.classList.remove("active"));

      // Add active to selected
      this.classList.add("active");
      document
        .querySelector('.tab-content[data-tab-id="' + tabId + '"]')
        .classList.add("active");
    });
  });
});

// $(document).ready(function () {
//   $('.tab-contents .tab-content').each(function () {
//     var $tabContent = $(this);
//     var tabId = $tabContent.data('tab-id');
//     var $richText = $tabContent.find('.tab-richtext');
//     var hasContactInfo = $tabContent.find('.tab-contact-info').length > 0;

//     // Only remove if .tab-richtext is empty AND .tab-contact-info does NOT exist
//     if ($.trim($richText.html()) === '' && !hasContactInfo) {
//       // Remove matching tab content
//       $('.tab-contents .tab-content[data-tab-id="' + tabId + '"]').remove();

//       // Remove matching tab link
//       $('.product-tab-container a[data-tab-id="' + tabId + '"]').remove();
//     }
//   });
// });


