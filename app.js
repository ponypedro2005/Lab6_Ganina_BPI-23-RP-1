'use strict';

const form = document.getElementById('comment-form');
const nameInput = document.getElementById('name');
const commentInput = document.getElementById('comment');
const message = document.getElementById('form-message');
const commentsList = document.getElementById('comments-list');
const countElement = document.getElementById('comment-count');

let comments = [];
let nextId = 1;

function showMessage(text, isSuccess = false) {
  message.textContent = text;
  message.classList.toggle('success', isSuccess);
}

function renderComments() {
  // Создаём DOM-элементы заново; пользовательские данные добавляются только через textContent.
  commentsList.replaceChildren();

  if (comments.length === 0) {
    const emptyState = document.createElement('li');
    emptyState.className = 'empty-state';
    emptyState.textContent = 'Пока комментариев нет. Будьте первым!';
    commentsList.append(emptyState);
  } else {
    comments.forEach((item, index) => {
      const card = document.createElement('li');
      card.className = 'comment-card';

      const top = document.createElement('div');
      top.className = 'comment-top';

      const author = document.createElement('span');
      author.className = 'comment-author';
      author.textContent = item.name;

      const number = document.createElement('span');
      number.className = 'comment-number';
      number.textContent = `№ ${index + 1}`;

      const text = document.createElement('p');
      text.className = 'comment-text';
      text.textContent = item.text;

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'delete-button';
      deleteButton.textContent = 'Удалить';
      deleteButton.setAttribute('aria-label', `Удалить комментарий № ${index + 1}`);
      deleteButton.addEventListener('click', () => {
        comments = comments.filter(comment => comment.id !== item.id);
        renderComments();
      });

      top.append(author, number);
      card.append(top, text, deleteButton);
      commentsList.append(card);
    });
  }

  countElement.textContent = String(comments.length);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  // Точка останова для отладки: поставьте breakpoint на следующей строке.
  const name = nameInput.value.trim();
  const comment = commentInput.value.trim();

  if (name.length < 2 || name.length > 30) {
    showMessage('Имя должно содержать от 2 до 30 символов.');
    nameInput.focus();
    return;
  }

  if (comment.length < 1 || comment.length > 200) {
    showMessage('Комментарий должен содержать от 1 до 200 символов.');
    commentInput.focus();
    return;
  }

  comments.push({ id: nextId++, name, text: comment });
  renderComments();
  form.reset();
  showMessage('Комментарий успешно добавлен.', true);
  nameInput.focus();
});

renderComments();
