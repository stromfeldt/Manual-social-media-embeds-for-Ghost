// DATE-TIME DISPLAY

(function () {
	function convertUTCDateToLocalDate(date) {
		return new Date(date.getTime() - (date.getTimezoneOffset() * 60 * 1000));
	}

	const dateFormatter = new Intl.DateTimeFormat(undefined, {dateStyle: 'medium'});
	const timeFormatter = new Intl.DateTimeFormat('en-US', {hour: 'numeric', minute: 'numeric', hour12: true});
	// eslint-disable-next-line unicorn/no-array-for-each
	document.querySelectorAll('.msme-date').forEach(msme => {
		const parent = msme.parentElement;
		const date = parent.getAttribute('datetime');
		if (!date) {
			return;
		}

		const relativeDate = convertUTCDateToLocalDate(new Date(date));
		parent.querySelector('.msme-time').textContent = timeFormatter.format(relativeDate);
		msme.textContent = dateFormatter.format(relativeDate);
	});

	globalThis.convertUTCDateToLocalDate = convertUTCDateToLocalDate;
})();



// DUPLICATES HREF LINK FROM MAIN CARD TO SOCIAL TOOLBAR

const components = document.querySelectorAll('.msme-card');

components.forEach(container => {
  const sourceElement = container.querySelector('.msme-card > a');
  const targetElement = container.querySelector('.msme-social-toolbar');

  if (sourceElement && targetElement) {
    const sourceHref = sourceElement.getAttribute('href');
    targetElement.setAttribute('href', sourceHref);
  }
});



// SHOW MORE BUTTON

function showMore(btn) {
  const container = btn.parentElement;
  const ellipsis = container.querySelector(".msme-ellipsis");
  const moreText = container.querySelector(".more-msme-text");
  const moreParagraphs = container.querySelector(".more-msme-paragraphs");

  ellipsis.style.display = "none";
  btn.style.display = "none";
  moreText.style.display = "inline";
  moreParagraphs.style.display = "block";
}