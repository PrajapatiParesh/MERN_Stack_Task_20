const menuIcon = document.getElementById("hamburgerIcon");
const menu = document.getElementById("hamburgerMenu");

menuIcon.addEventListener("click", () => {
  menu.style.display = menu.style.display === "block" ? "none" : "block";
});

const services = [
  {
    id: 1,
    name: "Dry Cleaning",
    image: "https://cdn-icons-png.flaticon.com/512/3085/3085554.png",
    imageAlt: "Dry Cleaning Icon",
    price: 200.0,
  },
  {
    id: 2,
    name: "Wash & Fold",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/046/598/433/small/colorful-clothes-in-a-laundry-basket-neural-network-photo.jpg",
    imageAlt: "Wash & Fold Icon",
    price: 100.0,
  },
  {
    id: 3,
    name: "Ironing",
    image:
      "https://img.magnific.com/free-photo/female-hands-ironing-wrinkled-clothes-ironing-board_259150-58449.jpg",
    imageAlt: "Ironing Icon",
    price: 30.0,
  },
  {
    id: 4,
    name: "Stain Removal",
    image:
      "https://drfabriclaundry.com/wp-content/uploads/2024/05/Stain-Removl.webp",
    imageAlt: "Stain Removal Icon",
    price: 500.0,
  },
  {
    id: 5,
    name: "Lather & Suede Cleaning",
    image:
      "https://www.autofresh.in/wp-content/uploads/2024/01/suede-cloth-fabric-grey-jpg.webp",
    imageAlt: "Lather & Suede Cleaning Icon",
    price: 999.0,
  },
  {
    id: 6,
    name: "Wedding Dress Cleaning",
    image:
      "https://thedresscleaningcompany.co.uk/cdn/shop/files/DIAMOND_Clean_box_2.jpg",
    imageAlt: "Wedding Dress Cleaning Icon",
    price: 2800.0,
  },
];

const cartItem = [];

const serviceDetails = document.getElementById("serviceDetails");
const cartDetails = document.getElementById("cartDetails");
const divServiceItems = document.getElementById("divServiceItems");
const frmBookNow = document.getElementById("frmBookNow");
const frmWarningMessage = document.getElementById("frmWarningMessage");
const frmSuccessMessage = document.getElementById("frmSuccessMessage");

refreshCartTableContent();

frmBookNow.addEventListener("submit", (event)=>{

  if(cartItem.length > 0 && frmBookNow.checkValidity()){
    frmSuccessMessage.style.display = "block";
    frmWarningMessage.style.display = "none";
  }
  else{
    frmWarningMessage.style.display = "block";
    frmSuccessMessage.style.display = "none";
    event.preventDefault();
  }
});

const serviceItemsContent = services
  .map((item) => {
    return `<div class="itemDetails">
            <p>
              <img
                src="${item.image}"
                alt="${item.imageAlt}"
              />
              ${item.name} • <span>₹ ${item.price.toFixed(2)}</span>
            </p>
            <button class="btnAddItem" id="btnAddItem${item.id}" onclick="addItemToCart(${item.id})">Add Item ⨁</button>
            <button class="btnRemoveItem" style="display:none;" id="btnRemoveItem${item.id}" onclick="removeItemFromCart(${item.id})">Remove Item ⊖</button>
          </div>`;
  })
  .join("");

divServiceItems.innerHTML = serviceItemsContent;

function addItemToCart(itemId) {
  const btnAdd = document.getElementById(`btnAddItem${itemId}`);
  const btnRemove = document.getElementById(`btnRemoveItem${itemId}`);
  const item = services.find((item) => item.id === itemId);

  cartItem.push(item);

  btnAdd.style.display = "none";
  btnRemove.style.display = "block";

  refreshCartTableContent();
}

function removeItemFromCart(itemId) {
  const btnAdd = document.getElementById(`btnAddItem${itemId}`);
  const btnRemove = document.getElementById(`btnRemoveItem${itemId}`);
  const item = cartItem.find((item) => item.id === itemId);

  cartItem.pop(item);

  btnAdd.style.display = "block";
  btnRemove.style.display = "none";

  refreshCartTableContent();
}

function refreshCartTableContent() {
  const divTableAddItems = document.getElementById("divTableAddItems");

  let tblContent = `<table class="tblAddItems">
            <caption class="tblTitle">
              Added Items
            </caption>
            <thead class="tblHeading">
              <tr>
                <th>S.No</th>
                <th>Service Name</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody class="tblBody">`;

  tblContent += cartItem
    .map((item, index) => {
      return `<tr>
                <td>${index + 1}</td>
                <td>${item.name}</td>
                <td>₹ ${item.price.toFixed(2)}</td>
              </tr>`;
    })
    .join("");

  tblContent += `
            </tbody>
          </table>
          <div class="totalAmount">
            <p>Total Amount</p>
            <p>₹ ${cartItem.reduce((prev, curr) => {
              return prev + curr.price;
            }, 0).toFixed(2)}</p>
          </div>`;

  divTableAddItems.innerHTML = tblContent;
}
