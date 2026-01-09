const form = document.querySelector("form");
const submit = document.querySelector(".form__submit");
const errorMessage = document.querySelector(".validate");

const firstName = form.name;
const lastName = form.surname;
const email = form.mail;
const queryType = form.query;
const message = form.message;
const consent = form.confirm;

const result = {
  firstName: "",
  lastName: "",
  email: "",
  queryType: "",
  message: "",
  consent: "",
};

function isValidate(elem, text) {
  if (text.length < 5 || text.length > 30 || /[`@#$%&*()_+="]/.test(text)) {
    elem.classList.add("errorValidate");
    return false;
  } else {
    elem.classList.remove("errorValidate");
    return true;
  }
}

function isEmailValidate(elem, text) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //взял готовую проверку имейла, тяжело написать такое пока что

  if (!emailRegex.test(text)) {
    elem.classList.add("errorValidate");
    return false;
  } else {
    elem.classList.remove("errorValidate");
    return true;
  }
}

firstName.addEventListener("change", (e) => {
  const text = e.target.value;
  if (isValidate(firstName, text)) {
    result.firstName = text;
  }
});

lastName.addEventListener("change", (e) => {
  const text = e.target.value;
  if (isValidate(lastName, text)) {
    result.lastName = text;
  }
});

email.addEventListener("change", (e) => {
  const text = e.target.value;
  if (isEmailValidate(email, text)) {
    result.email = text;
  }
});

message.addEventListener("change", (e) => {
  const text = e.target.value;
  if (isValidate(message, text)) {
    result.message = text;
  }
});

queryType.forEach((radio) => {
  radio.addEventListener("change", (e) => {
    result.queryType = e.target.value;
  });
});

consent.addEventListener("change", (e) => {
  result.consent = e.target.checked;
});

submit.addEventListener("click", (e) => {
  e.preventDefault();

  let emptyElems = 0;
  for (let key in result) {
    if (result[key] === "") {
      emptyElems += 1;
    }
  }

  if (emptyElems > 0) {
    errorMessage.classList.add("validateOn");
  } else {
    errorMessage.classList.remove("validateOn");
  }

  console.log(result);
});
