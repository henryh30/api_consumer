const minecraftItemUrl = "https://api.astroworldmc.com/api/v1/items";
const minecraftMobsUrl = "https://api.astroworldmc.com/api/v1/mobs";

const targetName = document.querySelector(".targetName");
const targetCategory = document.querySelector(".targetCategory");
const targetItemList = document.querySelector(".targetItemList");
const targetDescription = document.querySelector(".targetDescription");
const bodyElement = document.querySelector("body");

let dataLength;
let minecraftItemData;
let minecraftMobData;
let guessData;

async function fetchMinecraftItemsData() {
  try {
    const apiData = await fetch(minecraftItemUrl);
    minecraftItemData = await apiData.json();
  } catch (error) {
    console.log("Failed to fetch" + response.status);
  }

  console.log(minecraftItemData);
  getRandomData(minecraftItemData);

  updateGuessingPageInfo("items", guessData);
  //console.log(gameData.data[0].name);
  minecraftItemData.data.forEach((item) => {
    console.log(item);
  });
}
//This function is gonna run later compared to the one fetching mc mobs data since its called here and the
// .then function to fetch mob data is called simultaneously as it is being defined

async function fetchMinecraftMobsData() {
  try {
    const mobsData = await fetch(minecraftMobsUrl);
    minecraftMobData = await mobsData.json();
  } catch (error) {
    console.log("Failed to fetch mobs data: " + error.status);
  }

  console.log(minecraftMobData);
}

fetchMinecraftMobsData();
fetchMinecraftItemsData();

/* fetch(minecraftMobsUrl)
  .then((response) => response.json())
  .then((resultData) => (minecraftMobData = resultData))
  .then((data) => console.log(data))
  .then(() => {
    minecraftMobData.data.forEach((mob) => {
      console.log(mob);
    });
  }); */

function getRandomData(arrayOfData) {
  dataLength = arrayOfData.data.length - 1;
  guessData = arrayOfData.data[Math.floor(Math.random() * dataLength)];
  /* Debugging
  console.log(Math.floor(Math.random() * dataLength));
  console.log(arrayOfData[Math.floor(Math.random() * dataLength)]);
  console.log("Guess data: " + guessData); */
}

function updateGuessingPageInfo(type, targetData) {
  targetName.textContent = guessData.name;
  if (type === "mobs") {
    targetCategory.textContent = "What mob is this?";
    targetDescription.textContent = targetData.behavior;
    targetData.drops.forEach((drop) => {
      const itemName = document.createElement("li");
      itemName.textContent = drop.item;
      targetItemList.append(itemName);
    });
  } else if (type === "items") {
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
