const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// 为所有输入框添加实时验证事件（输入时和失焦时）
[username, email, password, confirmPassword].forEach(input => {
  input.addEventListener('input', validateInput); // 输入时实时验证
  input.addEventListener('blur', validateInput);   // 失焦时再次验证
});

// 表单提交事件处理
form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (validateForm()) {
    alert("Registration successful!");
    form.reset();
    document.querySelectorAll(".form-item").forEach(group => {
      group.className = "form-item";
    });
  }
});

// 验证单个输入框
function validateInput(e) {
  const input = e.target;
  switch(input.id) {
    case 'username':
      checkRequired([input]);
      if (input.value.trim() !== "") checkLength(input, 3, 15);
      break;
    case 'email':
      checkRequired([input]);
      if (input.value.trim() !== "") checkEmail(input);
      break;
    case 'password':
      checkRequired([input]);
      if (input.value.trim() !== "") checkLength(input, 6, 15);
      // 密码变化时同步验证确认密码
      if (confirmPassword.value.trim() !== "") checkPasswordsMatch(password, confirmPassword);
      break;
    case 'confirmPassword':
      checkRequired([input]);
      if (input.value.trim() !== "") checkPasswordsMatch(password, confirmPassword);
      break;
  }
}

// 验证整个表单（提交时使用）
function validateForm() {
  const isRequiredValid = checkRequired([username, email, password, confirmPassword]);
  if (!isRequiredValid) return false;

  const isUsernameValid = checkLength(username, 3, 15);
  const isEmailValid = checkEmail(email);
  const isPasswordValid = checkLength(password, 6, 15);
  const isPasswordsMatch = checkPasswordsMatch(password, confirmPassword);

  return isUsernameValid && isEmailValid && isPasswordValid && isPasswordsMatch;
}

// 检查必填项
function checkRequired(inputArray) {
  let isValid = true;
  inputArray.forEach(input => {
    if (input.value.trim() === "") {
      showError(input, `${formatFieldName(input)} is required`);
      isValid = false;
    } else {
      showSuccess(input);
    }
  });
  return isValid;
}

// 检查输入长度
function checkLength(input, min, max) {
  if (input.value.length < min) {
    showError(input, `${formatFieldName(input)} must be at least ${min} characters.`);
    return false;
  } else if (input.value.length > max) {
    showError(input, `${formatFieldName(input)} must be less than ${max} characters.`);
    return false;
  } else {
    showSuccess(input);
    return true;
  }
}

// 格式化字段名称（首字母大写）
function formatFieldName(input) {
  return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

// 检查邮箱格式
function checkEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailRegex.test(email.value.trim())) {
    showSuccess(email);
    return true;
  } else {
    showError(email, "Email is not valid");
    return false;
  }
}

// 检查密码是否匹配
function checkPasswordsMatch(input1, input2) {
  if (input1.value !== input2.value) {
    showError(input2, "Passwords do not match");
    return false;
  }
  showSuccess(input2);
  return true;
}

// 显示错误信息
function showError(input, message) {
  const formGroup = input.parentElement;
  formGroup.className = "form-item error";
  const small = formGroup.querySelector("small");
  small.innerText = message;
}

// 显示成功状态
function showSuccess(input) {
  const formGroup = input.parentElement;
  formGroup.className = "form-item success";
}
