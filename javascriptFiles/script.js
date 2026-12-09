const minecraftItemUrl = "https://api.astroworldmc.com/api/v1/items";
const minecraftMobsUrl = "https://api.astroworldmc.com/api/v1/mobs";

const targetName = document.querySelector(".targetName");
const targetCategory = document.querySelector(".targetCategory");
const targetItemList = document.querySelector(".targetItemList");
const targetDescription = document.querySelector(".targetDescription");
const bodyElement = document.querySelector("body");
const displayItemContainer = document.querySelector(".displayItems");
const displayMobContainer = document.querySelector(".displayMobs");

let category = ["item", "mob"];
let type; // This variable will hold the value of the type the user chooses on the drop down selector

let dataLength;
let minecraftItemData;
let minecraftMobData;
let randomizedData;

async function fetchMinecraftItemsData() {
  try {
    const apiData = await fetch(minecraftItemUrl);
    minecraftItemData = await apiData.json();
  } catch (error) {
    console.log("Failed to fetch" + response.status);
  }

  console.log(minecraftItemData);
  getRandomData(minecraftItemData);

  updateGuessingPageInfo(category[0], randomizedData);
  type = "item";
  initiateAllItemAndMobsDisplay(minecraftItemData);
  //console.log(gameData.data[0].name);
  minecraftItemData.data.forEach((item) => {
    console.log(item);
  });
}
//This function is gonna run later compared to the one fetching mc mobs data since its called here and the
// .then function to fetch mob data is called simultaneously as it is being defined
/* fetch(minecraftMobsUrl)
  .then((response) => response.json())
  .then((resultData) => (minecraftMobData = resultData))
  .then((data) => console.log(data))
  .then(() => {
    minecraftMobData.data.forEach((mob) => {
      console.log(mob);
    });
  }); */

function initiateAllItemAndMobsDisplay(dataArray) {
  dataArray.data.forEach((item) => {
    const card = document.createElement("div");
    const label = document.createElement("div");
    const labelContent = document.createElement("span");

    const cardName = document.createElement("h2");
    const cardItemList = document.createElement("ul");
    const cardDescription = document.createElement("p");

    if (type === category[0]) {
      Object.values(item.craftingRecipe.ingredients).forEach((ingredient) => {
        const ingredientItem = document.createElement("li");
        ingredientItem.textContent = ingredient;
        cardItemList.append(ingredientItem);
      });
    } else {
      item.drops.forEach((itemDrop) => {
        const ingredientItem = document.createElement("li");
        ingredientItem.textContent = itemDrop;
        cardItemList.append(ingredientItem);
      });
    }

    label.append(labelContent);

    if (type === category[0]) {
      labelContent.textContent = category[0];
      cardDescription.textContent = item.description;
    } else {
      labelContent.textContent = category[1];
      cardDescription.textContent = item.behavior;
    }
    cardName.textContent = item.name;

    card.append(label);
    card.append(cardName);
    card.append(cardItemList);
    card.append(cardDescription);
    if (type === category[0]) {
      displayItemContainer.append(card);
    } else {
      displayMobContainer.append(card);
    }
  });
}

async function fetchMinecraftMobsData() {
  try {
    const mobsData = await fetch(minecraftMobsUrl);
    minecraftMobData = await mobsData.json();
  } catch (error) {
    console.log("Failed to fetch mobs data: " + error.status);
  }

  type = "mob";
  initiateAllItemAndMobsDisplay(minecraftMobData);
  console.log(minecraftMobData);
}

fetchMinecraftMobsData();
fetchMinecraftItemsData();

function getRandomData(arrayOfData) {
  dataLength = arrayOfData.data.length - 1;
  randomizedData = arrayOfData.data[Math.floor(Math.random() * dataLength)];
  /* Debugging
  console.log(Math.floor(Math.random() * dataLength));
  console.log(arrayOfData[Math.floor(Math.random() * dataLength)]);
  console.log("Guess data: " + guessData); */
}

function updateGuessingPageInfo(type, targetData) {
  targetName.textContent = randomizedData.name;
  if (type === category[1]) {
    targetCategory.textContent = "What mob is this?";
    targetDescription.textContent = targetData.behavior;
    targetData.drops.forEach((drop) => {
      const itemName = document.createElement("li");
      itemName.textContent = drop.item;
      targetItemList.append(itemName);
    });
  } else if (type === category[0]) {
    targetCategory.textContent = "What item is this";
    targetDescription.textContent = targetData.description;
    Object.values(targetData.craftingRecipe.ingredients).forEach(
      (ingredientItem) => {
        const itemName = document.createElement("li");
        itemName.textContent = ingredientItem;
        targetItemList.append(itemName);
      },
    );
  }
}
