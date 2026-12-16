const baseDataUrl = "https://api.astroworldmc.com/api/v1";

const targetName = document.querySelector(".targetName");
const targetCategory = document.querySelector(".targetCategory");
const targetItemList = document.querySelector(".targetItemList");
const targetDescription = document.querySelector(".targetDescription");
const bodyElement = document.querySelector("body");
const dropDownMenu = document.querySelector(".navContainer button");
const itemsContainer = document.querySelector(".displayItems");
const mobsContainer = document.querySelector(".displayMobs");
const startButton = document.querySelector(".gameButton");
const gameButton = document.querySelector(".guessPanel button");
const gamePanel = document.querySelector(".guessPanel");
const displayPanels = document.querySelectorAll(".cardsContainer > div > div");
const displayCategoryButtons = document.querySelectorAll(
  ".displayButtons > button",
);

let category = ["item", "mob"];
let displayButtonsContents = ["Mobs", "Items", "All"];
let type; // This variable will hold the value of the type the user chooses on the drop down selector

let dataLength;
let data;
let randomizedData;
let isRevealed = false;

async function initiateDataToDisplay(type) {
  await removeAllDisplayingItems();
  type = type.slice(0, -1);
  await fetchSelectedData(type);
  loadAllDataOnDisplay(type, data);
}

function displayVisible(name) {
  console.log(name);
  displayPanels.forEach((panel) => {
    if (panel.classList.contains(`display${name}`)) {
      panel.classList.remove("hidden");
    }
  });
}

function loadAllDataOnDisplay(type, dataArray) {
  dataArray.data.forEach((item) => {
    const card = document.createElement("div");
    const label = document.createElement("div");
    const labelContent = document.createElement("span");

    const cardName = document.createElement("h2");
    const cardItemList = document.createElement("ul");
    const cardDescription = document.createElement("p");

    if (type === category[0]) {
      if (item.craftingRecipe !== null) {
        Object.values(item.craftingRecipe.ingredients).forEach((ingredient) => {
          const ingredientItem = document.createElement("li");
          ingredientItem.textContent = ingredient;
          cardItemList.append(ingredientItem);
        });
      }
    } else {
      item.drops.forEach((itemDrop) => {
        const ingredientItem = document.createElement("li");
        ingredientItem.textContent = itemDrop.item;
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
      itemsContainer.append(card);
    } else {
      mobsContainer.append(card);
    }
  });
}

function removeAllDisplayingItems() {
  const remainingItems = document.querySelectorAll(".displayItems > div");
  const remainingMobs = document.querySelectorAll(".displayMobs > div");

  remainingItems.forEach((item) => {
    item.remove();
  });
  remainingMobs.forEach((item) => {
    item.remove();
  });
}

/*async function fetchMinecraftItemsData() {
  try {
    const apiData = await fetch(minecraftItemUrl);
    minecraftItemData = await apiData.json();
  } catch (error) {
    console.log("Failed to fetch" + response.status);
    }
    
    console.log(minecraftItemData);
    type = "item";
  initiateAllDataToDisplay(type, minecraftItemData);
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
    }); 
    
    async function fetchMinecraftMobsData() {
      try {
        const mobsData = await fetch(minecraftMobsUrl);
    minecraftMobData = await mobsData.json();
  } catch (error) {
    console.log("Failed to fetch mobs data: " + error.status);
  }

  type = "mob";
  initiateAllDataToDisplay(type, minecraftMobData);
  console.log(minecraftMobData);
} */

//fetchMinecraftMobsData();
//fetchMinecraftItemsData();

async function fetchSelectedData(type) {
  try {
    targetName.textContent = "Loading...";
    const selectedData = await fetch(`${baseDataUrl}/${type}s`);
    data = await selectedData.json();
    console.log(data);
  } catch (error) {
    console.log(error.status);
    targetName.textContent = "Failed to load, trying again in 3 seconds...";

    //setInterval(fetchSelectedData, 3000);
  }
}

async function startGame(type) {
  console.log(gameButton);
  removeAllDisplayingItems();
  if (!gameButton.classList.contains("hidden")) {
    gameButton.classList.add("hidden");
  }
  await fetchSelectedData(type);
  getRandomData(data);
  updateGuessingPageInfo(type, randomizedData);
}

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
  const currentItemList = document.querySelectorAll(".targetItemList li");
  currentItemList.forEach((item) => {
    item.remove();
  });

  if (type === category[1]) {
    targetCategory.textContent = `What ${category[1]} is this?`;
    targetDescription.textContent = targetData.behavior;
    targetData.drops.forEach((drop) => {
      const itemName = document.createElement("li");
      itemName.textContent = drop.item;
      targetItemList.append(itemName);
    });
  } else if (type === category[0]) {
    targetCategory.textContent = `What ${category[0]} is this`;
    targetDescription.textContent = targetData.description;
    if (targetData.craftingRecipe !== null) {
      Object.values(targetData.craftingRecipe.ingredients).forEach(
        (ingredientItem) => {
          const itemName = document.createElement("li");
          itemName.textContent = ingredientItem;
          targetItemList.append(itemName);
        },
      );
    }
  }
  if (!targetName.classList.contains("unGuessed")) {
    targetName.classList.add("unGuessed");
  }
  gameButton.classList.remove("hidden");
  gameButton.textContent = "Reveal";
  isRevealed = false;
}

function revealTargetName() {
  targetName.classList.remove("unGuessed");
  isRevealed = true;
  gameButton.textContent = `New game`;
}

// Event listeners

startButton.addEventListener("click", (event) => {
  const targetType = document.querySelector("select").value;
  if (gamePanel.classList.contains("hidden")) {
    gamePanel.classList.remove("hidden");
  }
  displayPanels.forEach((panel) => {
    if (panel.classList.contains("hidden")) {
      panel.classList.add("hidden");
    }
  });
  startGame(targetType);
});

displayCategoryButtons.forEach((button) => {
  let letters;
  button.addEventListener("click", (event) => {
    gamePanel.classList.add("hidden");
    displayPanels.forEach((panel) => {
      if (!panel.classList.contains("hidden")) {
        panel.classList.add("hidden");
      }
      /*if (panel.classList.contains(`display${button.textContent}`)) {
        
      if (panel.classList.contains("hidden")) {
          panel.classList.remove("hidden");
        }
        } else {
          if (!panel.classList.contains("hidden")) {
            panel.classList.add("hidden");
          }
      } */
    });

    if (button.textContent === displayButtonsContents[2]) {
      category.forEach((category) => {
        initiateDataToDisplay(`${category}s`);
        letters = category.split("");
        letters[0] = letters[0].toUpperCase();
        category = letters.join("");
        displayVisible(`${category}s`);
      });
    } else {
      initiateDataToDisplay(`${button.textContent.toLowerCase()}`);
      displayVisible(button.textContent);
    }
  });
});

gameButton.addEventListener("click", (event) => {
  if (!isRevealed) {
    revealTargetName();
  } else {
    type = document.querySelector("select").value;
    startGame(type);
  }
});

dropDownMenu.addEventListener("click", (event) => {
  const dropDown = document.querySelector(".dropDown");
  dropDown.classList.toggle("hidden");
});
