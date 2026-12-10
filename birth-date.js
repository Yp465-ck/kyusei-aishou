'use strict';

function setupBirthDate(fields) {
  const startYear = 1900;
  const endYear = 2100;
  const currentYear = Number(new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric'
  }).format(new Date()));
  const yearButton = fields.querySelector('[data-part="year"]');
  const month = fields.querySelector('[data-part="month"]');
  const day = fields.querySelector('[data-part="day"]');
  let year = null;

  const dialog = document.createElement('dialog');
  dialog.id = 'birth-year-dialog';
  dialog.className = 'birth-year-dialog';
  dialog.setAttribute('aria-labelledby', 'birth-year-title');
  dialog.innerHTML = '<div class="birth-year-heading"><h2 id="birth-year-title">生まれ年</h2>'+
    '<button type="button" class="birth-year-close">閉じる</button></div>'+
    '<div class="birth-year-options" role="group" aria-label="生まれ年の一覧"></div>';
  document.body.append(dialog);
  const list = dialog.querySelector('.birth-year-options');
  for (let optionYear = endYear; optionYear >= startYear; optionYear--) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.year = optionYear;
    button.textContent = optionYear+'年';
    list.append(button);
  }

  function updateDays() {
    const previousDay = day.value;
    const lastDay = month.value ? new Date(Date.UTC(year ?? 2000, Number(month.value), 0)).getUTCDate() : 31;
    day.replaceChildren(new Option('日', ''));
    for (let n = 1; n <= lastDay; n++) day.add(new Option(n+'日', String(n)));
    if (Number(previousDay) <= lastDay) day.value = previousDay;
  }

  function notifyChange() {
    fields.dispatchEvent(new Event('birth-date-change'));
  }

  for (let n = 1; n <= 12; n++) month.add(new Option(n+'月', String(n)));
  updateDays();
  month.addEventListener('change', () => {
    updateDays();
    notifyChange();
  });
  day.addEventListener('change', notifyChange);
  yearButton.addEventListener('click', () => {
    const initialYear = year ?? Math.max(startYear, Math.min(endYear, currentYear - 50));
    const initialOption = list.querySelector('[data-year="'+initialYear+'"]');
    dialog.showModal();
    initialOption.focus({preventScroll:true});
    initialOption.scrollIntoView({block:'center'});
  });
  dialog.querySelector('.birth-year-close').addEventListener('click', () => dialog.close());
  list.addEventListener('click', event => {
    const choice = event.target.closest('[data-year]');
    if (!choice) return;
    list.querySelector('[aria-pressed="true"]')?.removeAttribute('aria-pressed');
    year = Number(choice.dataset.year);
    choice.setAttribute('aria-pressed', 'true');
    yearButton.textContent = year+'年';
    yearButton.setAttribute('aria-label', '生まれ年 '+year+'年');
    updateDays();
    dialog.close();
    notifyChange();
  });
  dialog.addEventListener('close', () => yearButton.focus());

  return {
    value() {
      if (!year || !month.value || !day.value) return '';
      return [year, month.value.padStart(2, '0'), day.value.padStart(2, '0')].join('-');
    }
  };
}
