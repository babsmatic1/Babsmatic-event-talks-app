document.addEventListener('DOMContentLoaded', () => {
  const talks = JSON.parse(document.getElementById('talks-data').textContent);
  const scheduleContainer = document.getElementById('schedule');
  const searchInput = document.getElementById('search');

  const schedule = [
    { time: '10:00 - 11:00', talk: talks[0] },
    { time: '11:00 - 11:10', break: 'Break' },
    { time: '11:10 - 12:10', talk: talks[1] },
    { time: '12:10 - 12:20', break: 'Break' },
    { time: '12:20 - 13:20', talk: talks[2] },
    { time: '13:20 - 14:20', break: 'Lunch Break' },
    { time: '14:20 - 15:20', talk: talks[3] },
    { time: '15:20 - 15:30', break: 'Break' },
    { time: '15:30 - 16:30', talk: talks[4] },
    { time: '16:30 - 16:40', break: 'Break' },
    { time: '16:40 - 17:40', talk: talks[5] }
  ];

  function renderSchedule(filter = '') {
    scheduleContainer.innerHTML = '';
    schedule.forEach(item => {
      const itemElement = document.createElement('div');
      itemElement.className = 'schedule-item';

      if (item.talk) {
        const categories = item.talk.categories.map(c => c.toLowerCase());
        if (filter && !categories.some(c => c.includes(filter.toLowerCase()))) {
          return;
        }

        itemElement.innerHTML = `
          <div class="time">${item.time}</div>
          <div class="talk-details">
            <h3>${item.talk.title}</h3>
            <p class="speakers">${item.talk.speakers.join(', ')}</p>
            <p>${item.talk.description}</p>
            <div class="categories">
              ${item.talk.categories.map(cat => `<span class="category">${cat}</span>`).join('')}
            </div>
          </div>
        `;
      } else {
        itemElement.innerHTML = `
          <div class="time">${item.time}</div>
          <div class="talk-details break">${item.break}</div>
        `;
      }
      scheduleContainer.appendChild(itemElement);
    });
  }

  searchInput.addEventListener('input', () => {
    renderSchedule(searchInput.value);
  });

  renderSchedule();
});