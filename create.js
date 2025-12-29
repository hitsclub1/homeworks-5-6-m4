const createProduct = async () => {
  const form = document.querySelector("#create-form");

  try {
    const formData = new FormData(form);

    const response = await fetch("http://localhost:8000/products", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to create product", response.status);
    }
    const data = await response.json();
    window.location.href = '/index.html';
  } catch (err) {
    console.error(err);
  }
};

document.querySelector("#create-form").addEventListener("submit", (event) => {
  event.preventDefault();
  createProduct();
});
const form = document.getElementById('productForm');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  
  let isValid = true;


  const setError = (id, message) => {
    const input = document.getElementById(id);
    const errorDisplay = input.parentElement.querySelector('.error-text');
    errorDisplay.innerText = message;
    input.style.borderColor = message ? 'red' : '#ccc';
    if (message) isValid = false;
  };

  
  const title = document.getElementById('title').value.trim();
  if (title.length < 4) {
    setError('title', 'Title  должен быть больше 4 символов');
  } else {
    setError('title', '');
  }

  
  const desc = document.getElementById('description').value.trim();
  if (!desc) {
    setError('description', 'Description пустой');
  } else {
    setError('description', '');
  }

  const price = document.getElementById('price').value.trim();
  if (isNaN(price) || price <= 0) {
    setError('price', 'введите цену больше 0');
  } else {
    setError('price', '');
  }


  const image = document.getElementById('image').files[0];
  if (!image) {
    setError('image', 'добавьте image');
  } else {
    setError('image', '');
  }


  if (isValid) {
    console.log("Hit-Suli разрешает вам это действие:", { title, desc, price, image });
    
  }
});