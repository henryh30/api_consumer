const minecraftItemUrl = "https://api.astroworldmc.com/api/v1/items";
const minecraftMobsUrl = "https://api.astroworldmc.com/api/v1/mobs";
const bodyElement = document.querySelector("body");
let minecraftItemData;
let minecraftMobData;
let hasPrintedMobData = false;

async function FetchMineCraftItemData() {
  try {
    const apiData = await fetch(minecraftItemUrl);
    minecraftItemData = await apiData.json();
  } catch (error) {
    console.log("Failed to fetch" + response.status);
  }

  console.log(minecraftItemData);
  //console.log(gameData.data[0].name);
  minecraftItemData.data.forEach((item) => {
    console.log(item);
  });
}
//This function is gonna run later compared to the one fetching mc mobs data
FetchMineCraftItemData();

fetch(minecraftMobsUrl)
  .then((response) => response.json())
  .then((resultData) => (minecraftMobData = resultData))
  .then((data) => console.log(data))
  .then(() => {
    minecraftMobData.data.forEach((mob) => {
      console.log(mob);
    });
  });
