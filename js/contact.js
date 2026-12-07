const form = document.querySelector('#contact-form');
const confirmation = document.querySelector('#contact-confirm');
const requiredFields = [...form.querySelectorAll('[required]')];
const email = form.elements.namedItem('email');

function validate(field) {
  const error = document.getElementById(field.id + '-error');
  let message = '';
  if (!field.value.trim()) message = '入力してください。空白のみでは入力できません。';
  else if (field === email && field.validity.typeMismatch) message = 'メールアドレスの形式を確認してください。';
  error.textContent = message;
  error.hidden = !message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !message;
}

for (const field of requiredFields) {
  field.addEventListener('input', () => {
    if (field.hasAttribute('aria-invalid')) validate(field);
  });
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalidFields = requiredFields.filter(field => !validate(field));
  if (invalidFields.length) {
    invalidFields[0].focus();
    return;
  }
  confirmation.querySelectorAll('[data-value]').forEach(item => {
    item.textContent = form.elements.namedItem(item.dataset.value).value.trim() || '（未入力）';
  });
  form.hidden = true;
  confirmation.hidden = false;
  document.querySelector('#confirmation-title').focus();
});
document.querySelector('#edit-contact').addEventListener('click', () => {
  confirmation.hidden = true;
  form.hidden = false;
  requiredFields[0].focus();
});

// 接入发送服务后，在确认按钮的 click 中发送。等待响应时保持按钮禁用；
// 仅在服务确认成功后显示发送成功，失败时恢复按钮并保留表单内容。
form.hidden = false;
